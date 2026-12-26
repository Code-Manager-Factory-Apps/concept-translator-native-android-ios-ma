import { beforeEach, describe, expect, it, vi } from "vitest";
import type { ConceptCard } from "../src/contracts/domain";
import type { PortableBundle, StorageAdapter, StoredRecord } from "../src/contracts/storage";
import { QuizAttempt, recordQuizCompletion, type QuizCompletionStats } from "../src/quiz/engine";
import { mountQuizView } from "../src/views/quizView";

const card: ConceptCard = {
  id: "schrodingers-cat",
  slug: "schrodingers-cat",
  title: "Schrödinger’s cat",
  domain: "physics",
  aliases: [],
  oneBreath: "A thought experiment about quantum uncertainty.",
  levels: { kid: "A story about a cat and an unknown box.", teen: "A quantum thought experiment.", adult: "A measurement problem thought experiment." },
  coreFacts: [],
  analogies: [],
  keyTakeaway: "The story highlights what quantum rules mean before a measurement.",
  whyItMatters: "It helps explain a puzzle in quantum physics.",
  quiz: [
    { id: "q1", prompt: "What is the cat story mainly used to show?", options: ["A quantum puzzle", "How cats sleep", "A lab recipe"], correctIndex: 0, explanation: "It is a thought experiment about quantum uncertainty." },
    { id: "q2", prompt: "What does opening the box represent?", options: ["Making a guess", "Taking a measurement", "Changing the cat"], correctIndex: 1, explanation: "Opening the box stands for checking the system." },
    { id: "q3", prompt: "Is the story a real experiment with a cat?", options: ["Yes, always", "No, it is a thought experiment", "Only on Tuesdays"], correctIndex: 1, explanation: "It is an imagined example used to discuss quantum ideas." }
  ]
};

class MemoryAdapter<T> implements StorageAdapter<T> {
  readonly tier = 1 as const;
  readonly records = new Map<string, StoredRecord<T>>();
  async list(): Promise<StoredRecord<T>[]> { return [...this.records.values()]; }
  async get(id: string): Promise<StoredRecord<T> | null> { return this.records.get(id) ?? null; }
  async upsert(id: string, data: T): Promise<StoredRecord<T>> {
    const record = { id, updatedAt: new Date().toISOString(), data };
    this.records.set(id, record);
    return record;
  }
  async remove(id: string): Promise<boolean> { return this.records.delete(id); }
  subscribe(): () => void { return () => undefined; }
  async exportBundle(): Promise<PortableBundle<T>> { return { schemaVersion: 1, appId: "test", exportedAt: new Date().toISOString(), records: await this.list() }; }
  async importBundle(bundle: PortableBundle<T>): Promise<number> { for (const record of bundle.records) this.records.set(record.id, record); return bundle.records.length; }
}

describe("Quick Check engine", () => {
  beforeEach(() => { document.body.replaceChildren(); });

  it("locks repeated answers and calculates a mixed score exactly once", () => {
    const attempt = new QuizAttempt(card);
    expect(attempt.answer(0).accepted).toBe(true);
    expect(attempt.answer(2).accepted).toBe(false);
    attempt.advance();
    expect(attempt.answer(0).correct).toBe(false);
    attempt.advance();
    expect(attempt.answer(1).correct).toBe(true);
    expect(attempt.score).toBe(2);
    attempt.advance();
    expect(attempt.isFinished).toBe(true);
    expect(attempt.answer(0).accepted).toBe(false);
    expect(attempt.score).toBe(2);
  });

  it("shows instant explanation, summary, retry reset, and persists each completion", async () => {
    const storage = new MemoryAdapter<QuizCompletionStats>();
    const container = document.createElement("div");
    document.body.append(container);
    const returnToCard = vi.fn();
    const controller = mountQuizView(container, card, { storage, onReturnToCard: returnToCard, source: "card" });

    const optionButtons = () => [...container.querySelectorAll<HTMLButtonElement>(".quiz-option")];
    optionButtons()[0].click();
    optionButtons()[2].click(); // ignored after the first selection
    expect(container.querySelector("[aria-live]")?.textContent).toContain("thought experiment about quantum uncertainty");
    expect(optionButtons().every((button) => button.disabled)).toBe(true);
    (container.querySelector(".quiz-next") as HTMLButtonElement).click();
    optionButtons()[0].click();
    (container.querySelector(".quiz-next") as HTMLButtonElement).click();
    optionButtons()[1].click();
    (container.querySelector(".quiz-next") as HTMLButtonElement).click();
    await Promise.resolve();
    expect(container.querySelector(".quiz-title")?.textContent).toBe("You got 2 out of 3");
    expect((await storage.get("quiz:schrodingers-cat"))?.data).toMatchObject({ attempts: 1, bestScore: 2, lastScore: 2 });

    (container.querySelector(".quiz-summary-actions .button-primary") as HTMLButtonElement).click();
    expect(container.querySelector(".quiz-title")?.textContent).toBe("Question 1 of 3");
    expect(optionButtons().every((button) => !button.disabled)).toBe(true);

    // A new mount from a buddy invite has no carried answers or score.
    mountQuizView(container, card, { storage, onReturnToCard: returnToCard, source: "buddy" });
    expect(container.querySelector(".quiz-title")?.textContent).toBe("Question 1 of 3");
    expect(optionButtons().every((button) => !button.disabled)).toBe(true);
    expect(returnToCard).not.toHaveBeenCalled();
    controller.destroy();
  });

  it("updates aggregate stats using the StorageAdapter", async () => {
    const storage = new MemoryAdapter<QuizCompletionStats>();
    await recordQuizCompletion(storage, card.id, 1, "2026-01-01T00:00:00.000Z");
    await recordQuizCompletion(storage, card.id, 3, "2026-01-02T00:00:00.000Z");
    expect((await storage.get("quiz:schrodingers-cat"))?.data).toEqual({
      conceptId: card.id,
      attempts: 2,
      bestScore: 3,
      lastScore: 3,
      lastCompletedAt: "2026-01-02T00:00:00.000Z"
    });
  });
});
