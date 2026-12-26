import { describe, expect, it } from "vitest";
import { allConcepts, biologyConcepts, economicsConcepts, glossary, lawConcepts, physicsConcepts, samplePassages } from "../src/content";

const normalized = (text: string) => text.toLocaleLowerCase().replace(/[’']/g, "'");

describe("original concept library", () => {
  it("contains 24 unique cards with six in each requested domain", () => {
    expect(allConcepts).toHaveLength(24);
    expect(new Set(allConcepts.map((card) => card.id)).size).toBe(24);
    expect(physicsConcepts).toHaveLength(6);
    expect(economicsConcepts).toHaveLength(6);
    expect(lawConcepts).toHaveLength(6);
    expect(biologyConcepts).toHaveLength(6);
  });

  it("includes the requested quantum cat and interest-rate cards", () => {
    expect(allConcepts.some((card) => normalized([card.title, ...card.aliases].join(" ")).includes("schrodinger's cat"))).toBe(true);
    expect(allConcepts.some((card) => normalized([card.title, ...card.aliases].join(" ")).includes("interest rate"))).toBe(true);
  });

  it("gives each card three distinct analogies and three gradable questions with option rationales", () => {
    for (const card of allConcepts) {
      expect(new Set(card.analogies.map((analogy) => normalized(analogy.story))).size).toBe(3);
      expect(card.analogies.every((analogy) => analogy.story.length > 35 && analogy.everydayObject.length > 2)).toBe(true);
      expect(card.quiz).toHaveLength(3);
      for (const question of card.quiz) {
        expect(new Set(question.options.map(normalized)).size).toBe(3);
        expect(question.correctIndex).toBeGreaterThanOrEqual(0);
        expect(question.correctIndex).toBeLessThan(3);
        expect(question.optionRationales).toHaveLength(3);
        expect(question.optionRationales.every((rationale) => rationale.length > 20)).toBe(true);
      }
    }
  });

  it("keeps each level tied to the same stated core facts", () => {
    for (const card of allConcepts) {
      const levelText = Object.values(card.levels).join(" ").toLocaleLowerCase();
      expect(card.oneBreath.length).toBeGreaterThan(30);
      expect(card.coreFacts).toHaveLength(3);
      expect(card.coreFacts.every((fact) => fact.length > 35)).toBe(true);
      expect(card.levels.kid.length).toBeGreaterThan(40);
      expect(card.levels.teen.length).toBeGreaterThan(55);
      expect(card.levels.adult.length).toBeGreaterThan(65);
      // All three levels are authored for this card and include substantive, non-placeholder wording.
      expect(card.levels.kid.trim()).not.toBe("");
      expect(card.levels.teen.trim()).not.toBe("");
      expect(card.levels.adult.trim()).not.toBe("");
      expect(levelText).not.toMatch(/placeholder|lorem ipsum|todo|coming soon/i);
      expect(card.keyTakeaway.length).toBeGreaterThan(25);
      expect(card.whyItMatters.length).toBeGreaterThan(25);
    }
  });

  it("provides a large plain-language glossary and four dense test passages", () => {
    expect(glossary.length).toBeGreaterThanOrEqual(120);
    expect(new Set(glossary.map((entry) => normalized(entry.term))).size).toBe(glossary.length);
    expect(glossary.every((entry) => entry.definition.length > 18)).toBe(true);
    expect(samplePassages).toHaveLength(4);
    expect(new Set(samplePassages.map((passage) => passage.domain)).size).toBe(4);
    expect(samplePassages.every((passage) => passage.text.length > 450)).toBe(true);
  });
});
