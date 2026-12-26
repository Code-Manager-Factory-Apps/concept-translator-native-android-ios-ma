import { svgEl } from "../ui/dom";

export type SectionId = "explain" | "simplify" | "library" | "buddies";

export interface NavSection {
  id: SectionId;
  label: string;
  description: string;
  icon: () => SVGSVGElement;
}

function makeIcon(paths: Array<{ tag: "path" | "circle" | "rect"; attrs: Record<string, string | number> }>): SVGSVGElement {
  return svgEl(
    "svg",
    {
      class: "nav-icon",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": "2",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true"
    },
    paths.map((item) => svgEl(item.tag, item.attrs))
  );
}

export const NAV_SECTIONS: readonly NavSection[] = [
  {
    id: "explain",
    label: "Explain",
    description: "Ask about a concept and step between Kid, Teen, and Adult levels.",
    icon: () =>
      makeIcon([
        { tag: "path", attrs: { d: "M9 18h6" } },
        { tag: "path", attrs: { d: "M10 22h4" } },
        {
          tag: "path",
          attrs: {
            d: "M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"
          }
        }
      ])
  },
  {
    id: "simplify",
    label: "Simplify",
    description: "Paste or import any dense passage to turn jargon into plain words.",
    icon: () =>
      makeIcon([
        { tag: "path", attrs: { d: "M4 7V4h16v3" } },
        { tag: "path", attrs: { d: "M9 20h6" } },
        { tag: "path", attrs: { d: "M12 4v16" } }
      ])
  },
  {
    id: "library",
    label: "Library",
    description: "Review saved concept cards, simplified notes, and one-page PDFs.",
    icon: () =>
      makeIcon([
        { tag: "path", attrs: { d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" } }
      ])
  },
  {
    id: "buddies",
    label: "Buddies",
    description: "Pair with study buddies by QR or room code — no server or account.",
    icon: () =>
      makeIcon([
        { tag: "circle", attrs: { cx: "9", cy: "7", r: "4" } },
        { tag: "path", attrs: { d: "M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2" } },
        { tag: "path", attrs: { d: "M19 8v6" } },
        { tag: "path", attrs: { d: "M22 11h-6" } }
      ])
  }
];
