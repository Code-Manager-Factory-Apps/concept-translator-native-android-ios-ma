import type { ConceptCard, QuizQuestion } from "../contracts/domain";
import type { StorageAdapter } from "../contracts/storage";

export interface QuizCompletionStats {
  conceptId: string;
  attempts: number;
  bestScore: number;
  lastScore: number;
  lastCompletedAt: string;
}

export interface QuizSnapshot {
  questionIndex: number;
  answers: Array<number | null>;
  score: number;
  finished: boolean;
  locked: boolean;
}

/** One independent three-question attempt. Each question accepts only its first answer. */
export class QuizAttempt {
  readonly questions: readonly QuizQuestion[];
  private answers: Array<number | null>;
  private finished = false;
  private locked = false;

  constructor(readonly card: ConceptCard) {
    this.questions = card.quiz;
    this.answers = [null, null, null];
  }

  get currentQuestion(): QuizQuestion | null {
    return this.finished ? null : this.questions[this.answers.findIndex((answer) => answer === null)];
  }

  get questionIndex(): number {
    const next = this.answers.findIndex((answer) => answer === null);
    return next === -1 ? this.questions.length - 1 : next;
  }

  get score(): number {
    return this.answers.reduce<number>((total, answer, index) =>
      total + (answer !== null && answer === this.questions[index].correctIndex ? 1 : 0), 0);
  }

  get isFinished(): boolean {
    return this.finished;
  }

  get isLocked(): boolean {
    return this.locked;
  }

  answer(optionIndex: number): { accepted: boolean; correct: boolean; explanation: string } {
    const question = this.currentQuestion;
    if (!question || this.locked || !Number.isInteger(optionIndex) || optionIndex < 0 || optionIndex > 2) {
      return { accepted: false, correct: false, explanation: "" };
    }
    this.locked = true;
    this.answers[this.questionIndex] = optionIndex;
    return {
      accepted: true,
      correct: optionIndex === question.correctIndex,
      explanation: question.explanation
    };
  }

  advance(): boolean {
    if (!this.locked || this.finished) return false;
    if (this.answers.every((answer) => answer !== null)) {
      this.finished = true;
      return true;
    }
    this.locked = false;
    return true;
  }

  snapshot(): QuizSnapshot {
    return {
      questionIndex: this.questionIndex,
      answers: [...this.answers],
      score: this.score,
      finished: this.finished,
      locked: this.locked
    };
  }
}

/** Persist one aggregate completion record for the concept through the Tier 1 adapter. */
export async function recordQuizCompletion(
  storage: StorageAdapter<QuizCompletionStats>,
  conceptId: string,
  score: number,
  completedAt = new Date().toISOString()
): Promise<QuizCompletionStats> {
  const id = `quiz:${conceptId}`;
  const previous = await storage.get(id);
  const stats: QuizCompletionStats = {
    conceptId,
    attempts: (previous?.data.attempts ?? 0) + 1,
    bestScore: Math.max(previous?.data.bestScore ?? 0, score),
    lastScore: score,
    lastCompletedAt: completedAt
  };
  await storage.upsert(id, stats);
  return stats;
}
