import { biologyConcepts } from "./biology";
import { economicsConcepts } from "./economics";
import { lawConcepts } from "./law";
import { physicsConcepts } from "./physics";
import { glossary } from "./glossary";
import { samplePassages } from "./samplePassages";
import type { ConceptEntry } from "./types";

export { biologyConcepts, economicsConcepts, lawConcepts, physicsConcepts, glossary, samplePassages };
export type { ConceptEntry, ContentAnalogy, ContentQuizQuestion, GlossaryEntry, SamplePassage } from "./types";
export const allConcepts: ConceptEntry[] = [...physicsConcepts, ...economicsConcepts, ...lawConcepts, ...biologyConcepts];
export const findConceptByAlias = (query: string): ConceptEntry | undefined => {
  const normalized = query.trim().toLocaleLowerCase().replace(/[’']/g, "'");
  return allConcepts.find((card) => [card.title, card.slug, ...card.aliases, ...card.keywords]
    .some((value) => value.toLocaleLowerCase().replace(/[’']/g, "'") === normalized));
};
