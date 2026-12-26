import { el, setChildren } from "../ui/dom";
import { DENSE_SAMPLES, MAX_INPUT_BYTES, simplifyText, type SimplificationResult, type SimplifyLevel } from "../simplifier/engine";
import "../styles/simplify.css";

function scoreCard(title: string, value: number, grade: number, asl: number, hard: number, label: string): HTMLElement {
  return el("div", { className: "readability-card" },
    el("h3", { text: title }),
    el("p", { className: "readability-main", text: `${value} · ${label}` }),
    el("p", { text: `About grade ${grade} · ${asl} words per sentence · ${hard} hard words` })
  );
}

export function createSimplifyView(): HTMLElement {
  let level: SimplifyLevel = 1;
  let currentResult: SimplificationResult | null = null;
  const textarea = el("textarea", { className: "simplify-input", attrs: { id: "simplify-text", rows: "9", maxlength: String(MAX_INPUT_BYTES), "aria-describedby": "simplify-hint", placeholder: "Paste a paragraph or choose a sample passage…" } });
  const status = el("p", { className: "simplify-status", attrs: { role: "status", "aria-live": "polite" }, text: "Paste text or choose a sample to begin." });
  const resultArea = el("div", { className: "simplify-results" });
  const levelValue = el("span", { id: "simplify-level-value", text: "Kid-friendly" });

  const renderResult = (): void => {
    const raw = textarea.value;
    if (!raw.trim()) {
      currentResult = null;
      setChildren(resultArea);
      status.textContent = "Add some text to see a simpler version.";
      return;
    }
    currentResult = simplifyText(raw, level);
    status.textContent = currentResult.before.fleschReadingEase < currentResult.after.fleschReadingEase
      ? `Readability improved by ${currentResult.after.fleschReadingEase - currentResult.before.fleschReadingEase} points.`
      : "Text simplified with sentence breaks and plain-language definitions.";
    const afterText = el("p", { className: "simplify-output" });
    let cursor = 0;
    for (const match of currentResult.replacements) {
      if (match.startIndex < cursor) continue;
      afterText.appendChild(document.createTextNode(currentResult.simplifiedText.slice(cursor, match.startIndex)));
      afterText.appendChild(el("button", {
        className: "jargon-chip",
        attrs: { type: "button", "aria-label": `${match.term}. Show meaning: ${match.plainMeaning}`, title: match.plainMeaning },
        on: { click: (event) => {
          const button = event.currentTarget as HTMLButtonElement;
          const meaning = button.nextElementSibling;
          if (meaning?.classList.contains("jargon-meaning")) meaning.remove();
          else button.after(el("span", { className: "jargon-meaning", attrs: { role: "status" }, text: match.plainMeaning }));
        } },
        text: match.term
      }));
      cursor = match.endIndex;
    }
    afterText.appendChild(document.createTextNode(currentResult.simplifiedText.slice(cursor)));
    const before = currentResult.before;
    const after = currentResult.after;
    setChildren(resultArea,
      el("div", { className: "readability-grid" },
        scoreCard("Before", before.fleschReadingEase, before.gradeLevel, before.averageSentenceLength, before.hardWordCount, before.label),
        scoreCard("After", after.fleschReadingEase, after.gradeLevel, after.averageSentenceLength, after.hardWordCount, after.label)),
      el("section", { className: "rewrite-card", attrs: { "aria-labelledby": "rewrite-heading" } },
        el("h3", { id: "rewrite-heading", text: "Plain-language version" }),
        el("p", { className: "term-instruction", text: "Select an underlined phrase to see the original term and meaning." }), afterText));
  };

  const fileInput = el("input", { attrs: { type: "file", accept: ".txt,.md,text/plain,text/markdown", "aria-label": "Import a text or Markdown file" }, on: { change: async (event) => {
    const file = (event.currentTarget as HTMLInputElement).files?.[0];
    if (!file) return;
    if (file.size > MAX_INPUT_BYTES) { status.textContent = "That file is over the 256 KB limit. Choose a smaller text file."; return; }
    try {
      const bytes = await file.arrayBuffer();
      const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
      textarea.value = text;
      renderResult();
    } catch {
      status.textContent = "This file is not valid UTF-8 text. Save it as UTF-8 and try again.";
    }
  } } });
  const slider = el("input", { attrs: { type: "range", min: "1", max: "3", step: "1", value: "1", "aria-label": "Rewrite detail level", "aria-valuetext": "Kid-friendly" } });
  slider.addEventListener("input", () => {
    level = Number(slider.value) as SimplifyLevel;
    const labels = ["Kid-friendly", "Teen", "Adult detail"];
    levelValue.textContent = labels[level - 1];
    slider.setAttribute("aria-valuetext", labels[level - 1]);
    if (currentResult) renderResult();
  });
  textarea.addEventListener("input", renderResult);

  const sampleButtons = DENSE_SAMPLES.map((sample) => el("button", {
    className: "sample-button", attrs: { type: "button" }, text: sample.title,
    on: { click: () => { textarea.value = sample.text; renderResult(); } }
  }));
  return el("section", { id: "panel-simplify", className: "section-panel simplify-panel", attrs: { role: "region", "aria-labelledby": "heading-simplify", hidden: true } },
    el("div", { className: "surface-card" },
      el("h2", { id: "heading-simplify", className: "section-heading", text: "Simplify Any Text" }),
      el("p", { className: "section-lead", text: "Paste or import a dense passage. Everything is processed on this device." }),
      el("label", { className: "simplify-label", attrs: { for: "simplify-text" }, text: "Your passage" }),
      textarea,
      el("p", { id: "simplify-hint", className: "simplify-hint", text: "Plain text or Markdown · UTF-8 · up to 256 KB" }),
      el("div", { className: "simplify-actions" }, fileInput,
        el("label", { className: "level-control" }, "Detail level ", levelValue, slider),
        el("button", { className: "btn-secondary", attrs: { type: "button" }, text: "Clear", on: { click: () => { textarea.value = ""; renderResult(); } } })),
      el("div", { className: "sample-list", attrs: { "aria-label": "Dense sample passages" } }, el("span", { className: "simplify-hint", text: "Try a sample:" }), ...sampleButtons),
      status),
    resultArea
  );
}
