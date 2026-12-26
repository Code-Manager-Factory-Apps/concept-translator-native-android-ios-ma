import { describe, expect, it, vi } from "vitest";
import type { ConceptCard, ExplanationLevel } from "../src/contracts/domain";
import { generateCardPdf } from "../src/export/pdf";
import { shareCardPdf } from "../src/export";

const card: ConceptCard = {
  id: "schrodinger-cat", slug: "schrodingers-cat", title: "Schrödinger's cat", domain: "physics", aliases: [],
  oneBreath: "A tiny system can be described by several possible outcomes until it is measured.",
  levels: {
    kid: "Imagine a cat in a closed box; the story keeps two possible outcomes until we look.",
    teen: "A quantum system can be in a combination of states, represented by a wave function.",
    adult: "A superposition is a linear combination of states; measurement yields an outcome with probabilities.",
  },
  coreFacts: [],
  analogies: [{ id: "box", title: "A mystery box", story: "A sealed box keeps the result unknown.", everydayObject: "Opening it is like checking a wrapped gift." }],
  keyTakeaway: "The thought experiment shows how quantum rules challenge everyday intuition.",
  whyItMatters: "It helps explain what measurement means in quantum physics.",
  quiz: [
    { id: "q1", prompt: "", options: ["", "", ""], correctIndex: 0, explanation: "" },
    { id: "q2", prompt: "", options: ["", "", ""], correctIndex: 0, explanation: "" },
    { id: "q3", prompt: "", options: ["", "", ""], correctIndex: 0, explanation: "" },
  ],
};

const hex = (text: string): string => Array.from(text, (char) => {
  const cp = char.codePointAt(0) ?? 63;
  const special: Record<number, number> = { 0xf6: 0xf6, 0x2019: 0x92 };
  return (special[cp] ?? (cp <= 0xff ? cp : 63)).toString(16).padStart(2, "0");
}).join("").toUpperCase();

describe("one-page card PDF", () => {
  it.each<ExplanationLevel>(["kid", "teen", "adult"])("exports the active %s explanation as selectable WinAnsi text", (level) => {
    const pdf = new TextDecoder("latin1").decode(generateCardPdf({ card, level, analogyIndex: 0 }));
    expect(pdf.startsWith("%PDF-1.4")).toBe(true);
    expect(pdf.trimEnd().endsWith("%%EOF")).toBe(true);
    expect(pdf).toContain("/Count 1");
    expect(pdf).toContain("/Encoding /WinAnsiEncoding");
    expect(pdf).toContain(hex(card.levels[level]));
    expect(pdf).toContain(hex(card.analogies[0].title));
    expect(pdf).toContain(hex(card.keyTakeaway));
    expect(pdf).toContain("53636872F664696E676572"); // Schrödinger's ö is WinAnsi 0xF6.
  });

  it("leaves the source card unchanged when share is cancelled", async () => {
    const before = JSON.stringify(card);
    const oldShare = navigator.share;
    const share = vi.fn().mockRejectedValue(new DOMException("Cancelled", "AbortError"));
    Object.defineProperty(navigator, "share", { configurable: true, value: share });
    try {
      await expect(shareCardPdf({ card, level: "kid", analogyIndex: 0 })).resolves.toBe("cancelled");
    } finally {
      Object.defineProperty(navigator, "share", { configurable: true, value: oldShare });
    }
    expect(JSON.stringify(card)).toBe(before);
  });
});
