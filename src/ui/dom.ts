/**
 * Safe, zero-innerHTML DOM construction utilities.
 * All text is inserted via text nodes or element.textContent to prevent XSS.
 */

export type DomChild = Node | string | number | null | undefined | false;

export interface ElementOptions<K extends keyof HTMLElementTagNameMap> {
  className?: string;
  id?: string;
  attrs?: Record<string, string | boolean | number | undefined>;
  dataset?: Record<string, string | undefined>;
  text?: string;
  on?: Partial<{
    [E in keyof HTMLElementEventMap]: (event: HTMLElementEventMap[E]) => void;
  }>;
  children?: DomChild[];
  ref?: (element: HTMLElementTagNameMap[K]) => void;
}

function appendChildSafe(parent: Node, child: DomChild): void {
  if (child === null || child === undefined || child === false) {
    return;
  }
  if (typeof child === "string" || typeof child === "number") {
    parent.appendChild(document.createTextNode(String(child)));
    return;
  }
  parent.appendChild(child);
}

/**
 * Create an HTML element safely without innerHTML.
 */
export function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  options: ElementOptions<K> = {},
  ...restChildren: DomChild[]
): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag);

  if (options.id) {
    element.id = options.id;
  }
  if (options.className) {
    element.className = options.className;
  }
  if (options.text !== undefined) {
    element.textContent = options.text;
  }

  if (options.attrs) {
    for (const [key, value] of Object.entries(options.attrs)) {
      if (value === undefined || value === false) continue;
      if (value === true) {
        element.setAttribute(key, "");
      } else {
        element.setAttribute(key, String(value));
      }
    }
  }

  if (options.dataset) {
    for (const [key, value] of Object.entries(options.dataset)) {
      if (value !== undefined) {
        element.dataset[key] = value;
      }
    }
  }

  if (options.on) {
    for (const [eventName, handler] of Object.entries(options.on)) {
      if (typeof handler === "function") {
        element.addEventListener(eventName, handler as EventListener);
      }
    }
  }

  if (options.children) {
    for (const child of options.children) {
      appendChildSafe(element, child);
    }
  }

  for (const child of restChildren) {
    appendChildSafe(element, child);
  }

  if (options.ref) {
    options.ref(element);
  }

  return element;
}

const SVG_NS = "http://www.w3.org/2000/svg";

/**
 * Create an SVG element safely without innerHTML.
 */
export function svgEl<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs: Record<string, string | number> = {},
  children: SVGElement[] = []
): SVGElementTagNameMap[K] {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attrs)) {
    node.setAttribute(key, String(value));
  }
  for (const child of children) {
    node.appendChild(child);
  }
  return node;
}

/**
 * Replace all children of a container safely.
 */
export function setChildren(container: Element, ...children: DomChild[]): void {
  const fragment = document.createDocumentFragment();
  for (const child of children) {
    appendChildSafe(fragment, child);
  }
  container.replaceChildren(fragment);
}
