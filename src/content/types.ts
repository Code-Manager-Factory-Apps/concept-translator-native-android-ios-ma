import type { ConceptDomain, ExplanationLevel } from "../contracts/domain";

export interface ContentAnalogy {
  id: string;
  title: string;
  story: string;
  everydayObject: string;
}

export interface ContentQuizQuestion {
  id: string;
  prompt: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  optionRationales: [string, string, string];
}

export interface ConceptEntry {
  id: string;
  slug: string;
  title: string;
  domain: Exclude<ConceptDomain, "computing">;
  aliases: string[];
  keywords: string[];
  coreFacts: [string, string, string];
  oneBreath: string;
  levels: Record<ExplanationLevel, string>;
  analogies: [ContentAnalogy, ContentAnalogy, ContentAnalogy];
  keyTakeaway: string;
  whyItMatters: string;
  quiz: [ContentQuizQuestion, ContentQuizQuestion, ContentQuizQuestion];
}

export interface GlossaryEntry {
  term: string;
  definition: string;
  domain: Exclude<ConceptDomain, "computing"> | "general";
}

export interface SamplePassage {
  id: string;
  title: string;
  domain: Exclude<ConceptDomain, "computing">;
  text: string;
}
