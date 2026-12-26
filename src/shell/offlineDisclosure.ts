import { el } from "../ui/dom";

export interface DisclosureController {
  banner: HTMLElement;
  modal: HTMLElement;
  open: (trigger?: HTMLElement | null) => void;
  close: () => void;
}

export function createOfflineDisclosure(): DisclosureController {
  let lastTrigger: HTMLElement | null = null;
  let closeButtonRef: HTMLButtonElement | null = null;

  const modal = el("div", {
    className: "modal-backdrop",
    attrs: {
      hidden: true,
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": "offline-limits-title"
    },
    on: {
      click: (event) => {
        if (event.target === modal) {
          close();
        }
      },
      keydown: (event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          close();
        }
      }
    }
  });

  const dialog = el(
    "div",
    { className: "modal-dialog" },
    el(
      "div",
      { className: "modal-header" },
      el("h2", {
        id: "offline-limits-title",
        className: "modal-title",
        text: "Honest Offline Limits"
      }),
      el("button", {
        className: "btn-secondary",
        attrs: { type: "button", "aria-label": "Close honest offline limits dialog" },
        text: "Close",
        ref: (btn) => {
          closeButtonRef = btn;
        },
        on: { click: () => close() }
      })
    ),
    el(
      "ul",
      { className: "modal-list" },
      el(
        "li",
        {},
        el("strong", { text: "Built-in library scope: " }),
        "Only topics in the bundled library produce a full Explained Card with Kid/Teen/Adult levels, analogies, and a 3-question quiz."
      ),
      el(
        "li",
        {},
        el("strong", { text: "Everything else goes to Simplify: " }),
        "If you ask about a topic outside the library, Concept Translator tells you honestly and invites you to paste or import a passage into Simplify rather than guessing."
      ),
      el(
        "li",
        {},
        el("strong", { text: "100% offline, zero AI cloud calls: " }),
        "No live LLM, no external APIs, no accounts, and no telemetry. Everything runs locally on your device after install."
      )
    ),
    el(
      "div",
      { className: "modal-actions" },
      el("button", {
        className: "btn-primary",
        attrs: { type: "button" },
        text: "Got it",
        on: { click: () => close() }
      })
    )
  );

  modal.appendChild(dialog);

  function open(trigger?: HTMLElement | null): void {
    lastTrigger = trigger ?? (document.activeElement as HTMLElement | null);
    modal.removeAttribute("hidden");
    closeButtonRef?.focus();
  }

  function close(): void {
    modal.setAttribute("hidden", "");
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
    lastTrigger = null;
  }

  const banner = el(
    "aside",
    {
      className: "disclosure-banner",
      attrs: { "aria-label": "Offline-first disclosure" }
    },
    el(
      "div",
      { className: "disclosure-banner-text" },
      el("strong", { text: "100% offline · No live AI: " }),
      "Full explained cards cover our built-in library. For any other topic, paste or import text in Simplify."
    ),
    el("button", {
      className: "btn-secondary",
      attrs: { type: "button" },
      text: "Read honest limits",
      on: {
        click: (event) => open(event.currentTarget as HTMLElement)
      }
    })
  );

  return { banner, modal, open, close };
}
