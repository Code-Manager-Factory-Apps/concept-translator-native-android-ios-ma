import { describe, expect, it } from "vitest";
import { DENSE_SAMPLES, MAX_INPUT_BYTES, simplifyText, splitSentences } from "../src/simplifier/engine";
import { createSimplifyView } from "../src/views/simplifyView";

describe("offline text simplifier", () => {
  it("improves readability for the included dense domain passages", () => {
    for (const sample of DENSE_SAMPLES) {
      const result = simplifyText(sample.text, 1);
      expect(result.after.fleschReadingEase, sample.title).toBeGreaterThan(result.before.fleschReadingEase);
      expect(result.after.averageSentenceLength).toBeLessThanOrEqual(result.before.averageSentenceLength);
    }
  });

  it("reflows at each level without losing negations, names, or quantities", () => {
    const text = "Dr. Ada said the tenant shall not pay more than 30 dollars, notwithstanding the clause, because the contract remains valid.";
    const kid = simplifyText(text, 1).simplifiedText;
    const adult = simplifyText(text, 3).simplifiedText;
    expect(kid).toContain("not");
    expect(kid).toContain("30 dollars");
    expect(kid).toContain("Dr. Ada");
    expect(adult).toContain("not");
    expect(adult).toContain("30 dollars");
    expect(adult).not.toEqual(kid);
  });

  it("splits long clause chains and handles empty and short text safely", () => {
    expect(splitSentences("")).toEqual([]);
    expect(simplifyText("No." ).after.ageLabel).toBe("About age 10–11");
    const long = "Plants use light, which they capture in leaves, while water enters through roots, and the plant stores sugar, because this process helps it grow.";
    expect(splitSentences(long).length).toBeGreaterThan(1);
  });

  it("renders pasted HTML as inert text and gives jargon buttons keyboard semantics", () => {
    const view = createSimplifyView();
    const input = view.querySelector<HTMLTextAreaElement>("textarea");
    expect(input).not.toBeNull();
    input!.value = "Photosynthesis converts light into energy.";
    input!.dispatchEvent(new Event("input", { bubbles: true }));
    expect(view.querySelector("script")).toBeNull();
    input!.value = "<script>alert(1)</script> Photosynthesis is important.";
    input!.dispatchEvent(new Event("input", { bubbles: true }));
    expect(view.querySelector("script")).toBeNull();
    expect(view.textContent).toContain("<script>alert(1)</script>");
    const jargon = view.querySelector<HTMLButtonElement>(".jargon-chip");
    expect(jargon?.tagName).toBe("BUTTON");
    jargon?.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    jargon?.click();
    expect(view.querySelector(".jargon-meaning")?.textContent).toContain("photosynthesis");
  });

  it("uses a 256 KB import ceiling", () => {
    expect(MAX_INPUT_BYTES).toBe(262144);
    const view = createSimplifyView();
    const file = view.querySelector<HTMLInputElement>('input[type="file"]');
    expect(file?.accept).toContain(".txt");
    expect(file?.accept).toContain(".md");
  });
});
