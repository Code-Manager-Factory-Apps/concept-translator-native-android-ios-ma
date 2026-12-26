import type { RuntimeInfo } from "../platform";
import { el, setChildren, svgEl } from "../ui/dom";
import { NAV_SECTIONS, type SectionId } from "./navigation";
import { createOfflineDisclosure } from "./offlineDisclosure";
import { createSimplifyView } from "../views/simplifyView";

export interface AppShellController {
  activeSection: SectionId;
  setActiveSection: (id: SectionId) => void;
  getPanel: (id: SectionId) => HTMLElement;
}

function createBrandLogo(): SVGSVGElement {
  return svgEl(
    "svg",
    {
      class: "brand-logo",
      viewBox: "0 0 36 36",
      fill: "none",
      "aria-hidden": "true"
    },
    [
      svgEl("rect", {
        x: "1",
        y: "1",
        width: "34",
        height: "34",
        rx: "8",
        fill: "#243269"
      }),
      svgEl("polygon", {
        points: "18,8 27,23 9,23",
        fill: "#f59e0b"
      }),
      svgEl("rect", {
        x: "11",
        y: "25.5",
        width: "14",
        height: "3",
        rx: "1.5",
        fill: "#fde68a"
      })
    ]
  );
}

function createPlaceholderPanel(
  sectionId: SectionId,
  title: string,
  lead: string,
  cards: Array<{ heading: string; body: string }>
): HTMLElement {
  return el(
    "section",
    {
      id: `panel-${sectionId}`,
      className: "section-panel",
      attrs: {
        role: "region",
        "aria-labelledby": `heading-${sectionId}`,
        hidden: sectionId !== "explain"
      }
    },
    el(
      "div",
      { className: "surface-card" },
      el("h2", {
        id: `heading-${sectionId}`,
        className: "section-heading",
        text: title
      }),
      el("p", { className: "section-lead", text: lead })
    ),
    el(
      "div",
      { className: "surface-card" },
      el(
        "div",
        { className: "placeholder-grid" },
        ...cards.map((card) =>
          el(
            "div",
            { className: "placeholder-item" },
            el("h3", { text: card.heading }),
            el("p", { text: card.body })
          )
        )
      )
    )
  );
}

export function mountAppShell(
  root: HTMLElement,
  runtimeInfo: RuntimeInfo
): AppShellController {
  let activeSection: SectionId = "explain";
  const disclosure = createOfflineDisclosure();

  const navButtons = new Map<SectionId, HTMLButtonElement>();
  const panels = new Map<SectionId, HTMLElement>();

  const runtimeLabel =
    runtimeInfo.platform === "web"
      ? "Offline · Web"
      : `Offline · ${runtimeInfo.platform}`;

  const header = el(
    "header",
    { className: "app-header" },
    el(
      "div",
      { className: "brand-lockup" },
      createBrandLogo(),
      el(
        "div",
        { className: "brand-text" },
        el("h1", { className: "brand-title", text: "Concept Translator" }),
        el("p", {
          className: "brand-subtitle",
          text: "Plain-language teacher · No cloud required"
        })
      )
    ),
    el(
      "div",
      { className: "header-actions" },
      el(
        "button",
        {
          className: "offline-pill",
          attrs: {
            type: "button",
            "aria-label": `${runtimeLabel}. View honest offline limits.`
          },
          on: {
            click: (event) => disclosure.open(event.currentTarget as HTMLElement)
          }
        },
        el("span", { className: "offline-dot", attrs: { "aria-hidden": "true" } }),
        runtimeLabel
      )
    )
  );

  const navList = el("ul", { className: "nav-list" });
  const orderedIds = NAV_SECTIONS.map((s) => s.id);

  for (const section of NAV_SECTIONS) {
    const button = el(
      "button",
      {
        className: "nav-button",
        attrs: {
          type: "button",
          "aria-current": section.id === activeSection ? "page" : undefined,
          "aria-controls": `panel-${section.id}`
        },
        on: {
          click: () => setActiveSection(section.id),
          keydown: (event) => {
            const index = orderedIds.indexOf(section.id);
            let nextIndex: number | null = null;
            if (event.key === "ArrowRight" || event.key === "ArrowDown") {
              nextIndex = (index + 1) % orderedIds.length;
            } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
              nextIndex = (index - 1 + orderedIds.length) % orderedIds.length;
            } else if (event.key === "Home") {
              nextIndex = 0;
            } else if (event.key === "End") {
              nextIndex = orderedIds.length - 1;
            }
            if (nextIndex !== null) {
              event.preventDefault();
              const nextId = orderedIds[nextIndex];
              setActiveSection(nextId);
              navButtons.get(nextId)?.focus();
            }
          }
        }
      },
      section.icon(),
      el("span", { className: "nav-label", text: section.label })
    );

    navButtons.set(section.id, button);
    navList.appendChild(el("li", { className: "nav-item" }, button));
  }

  const nav = el(
    "nav",
    {
      className: "app-nav",
      attrs: { "aria-label": "Primary sections" }
    },
    navList,
    el(
      "div",
      { className: "nav-footer-card" },
      el("strong", { text: "Offline-First Promise" }),
      "Zero accounts, zero live AI calls. Everything stays on your device."
    )
  );

  const sectionSpecs: Record<
    SectionId,
    { title: string; lead: string; cards: Array<{ heading: string; body: string }> }
  > = {
    explain: {
      title: "Explain a Topic",
      lead: "Ask about a concept in physics, economics, law, or biology and step from Kid to Teen to Adult detail.",
      cards: [
        {
          heading: "Built-in Concept Library",
          body: "Search or speak a topic to get a one-breath answer, everyday story analogy, and key takeaway."
        },
        {
          heading: "Level Slider & Quick Check",
          body: "Adjust complexity without losing accuracy, swap analogies, and test yourself with a 3-question quiz."
        }
      ]
    },
    simplify: {
      title: "Simplify Any Text",
      lead: "Paste or import a dense paragraph to break up long sentences and replace jargon with plain words.",
      cards: [
        {
          heading: "Plain-Words Rewriter",
          body: "Splits tangled sentences and highlights technical terms with tap-for-meaning definitions."
        },
        {
          heading: "Before & After Readability",
          body: "Compares reading grade level before and after simplification so you can see the clarity gain."
        }
      ]
    },
    library: {
      title: "Saved Library",
      lead: "Keep your favorite explained cards and simplified passages ready offline, or export a clean one-page PDF.",
      cards: [
        {
          heading: "Local-First Storage",
          body: "Saved cards live on your device via the StorageAdapter boundary with portable JSON backup."
        },
        {
          heading: "One-Page PDF & Share",
          body: "Generate a crisp, selectable-text one-page study card for printing or sharing."
        }
      ]
    },
    buddies: {
      title: "Study Buddies",
      lead: "Share a concept card or quiz with a friend using a QR code or short room code — no server needed.",
      cards: [
        {
          heading: "Serverless Pairing",
          body: "Connect directly with nearby buddies or across browser tabs using a room code."
        },
        {
          heading: "Trusted Devices List",
          body: "See paired study buddies and unpair any device at any time."
        }
      ]
    }
  };

  const mainContainer = el("div", { className: "main-container" }, disclosure.banner);

  for (const section of NAV_SECTIONS) {
    const spec = sectionSpecs[section.id];
    const panel = section.id === "simplify"
      ? createSimplifyView()
      : createPlaceholderPanel(section.id, spec.title, spec.lead, spec.cards);
    panels.set(section.id, panel);
    mainContainer.appendChild(panel);
  }

  const main = el(
    "main",
    {
      id: "main-content",
      className: "app-main",
      attrs: { tabindex: "-1" }
    },
    mainContainer
  );

  const shell = el(
    "div",
    { className: "app-shell" },
    el("a", {
      className: "skip-link",
      attrs: { href: "#main-content" },
      text: "Skip to content"
    }),
    header,
    el("div", { className: "app-body" }, nav, main),
    disclosure.modal
  );

  function setActiveSection(id: SectionId): void {
    activeSection = id;
    for (const [sectionId, btn] of navButtons.entries()) {
      if (sectionId === id) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    }
    for (const [sectionId, panel] of panels.entries()) {
      if (sectionId === id) {
        panel.removeAttribute("hidden");
      } else {
        panel.setAttribute("hidden", "");
      }
    }
  }

  function getPanel(id: SectionId): HTMLElement {
    const panel = panels.get(id);
    if (!panel) {
      throw new Error(`Unknown shell section: ${id}`);
    }
    return panel;
  }

  setChildren(root, shell);

  return {
    get activeSection() {
      return activeSection;
    },
    setActiveSection,
    getPanel
  };
}
