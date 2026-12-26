/**
 * Core domain contracts for Concept Translator.
 * Shared across Explain, Simplify, Quiz, Library, Export, and Buddies modules.
 */

export type ConceptDomain = "physics" | "economics" | "law" | "biology" | "computing";

export type ExplanationLevel = "kid" | "teen" | "adult";

export interface Analogy {
  id: string;
  title: string;
  story: string;
  everydayObject: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanation: string;
}

export interface ConceptCard {
  id: string;
  slug: string;
  title: string;
  domain: ConceptDomain;
  aliases: string[];
  oneBreath: string;
  levels: Record<ExplanationLevel, string>;
  coreFacts: string[];
  analogies: Analogy[];
  keyTakeaway: string;
  whyItMatters: string;
  quiz: [QuizQuestion, QuizQuestion, QuizQuestion];
}

export interface ReadabilityScore {
  gradeLevel: number;
  avgWordsPerSentence: number;
  avgSyllablesPerWord: number;
  jargonCount: number;
  label: "Easy" | "Moderate" | "Dense";
}

export interface GlossaryMatch {
  term: string;
  plainMeaning: string;
  startIndex: number;
  endIndex: number;
}

export interface SimplificationResult {
  originalText: string;
  simplifiedText: string;
  sentences: string[];
  matchedTerms: GlossaryMatch[];
  beforeScore: ReadabilityScore;
  afterScore: ReadabilityScore;
  improvementSummary: string;
}

export interface SavedCard {
  id: string;
  kind: "concept" | "simplified";
  title: string;
  summary: string;
  level: ExplanationLevel;
  conceptId?: string;
  domain?: ConceptDomain;
  analogyIndex?: number;
  simplification?: SimplificationResult;
  quizBestScore?: number;
  savedAt: string;
  updatedAt: string;
}

export interface PairedBuddy {
  id: string;
  displayName: string;
  roomCode: string;
  fingerprint: string;
  pairedAt: string;
  lastSeenAt: string;
  transport: "lan" | "broadcast" | "manual";
}

export interface SharedPayload {
  schemaVersion: 1;
  payloadId: string;
  senderName: string;
  senderFingerprint: string;
  roomCode: string;
  sentAt: string;
  card: SavedCard;
}
