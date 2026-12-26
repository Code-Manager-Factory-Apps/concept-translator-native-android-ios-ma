import type { ConceptCard } from "../contracts/domain";
import type { StorageAdapter } from "../contracts/storage";
import { el, setChildren } from "../ui/dom";
import { QuizAttempt, recordQuizCompletion, type QuizCompletionStats } from "../quiz/engine";

export interface QuizViewOptions {
  storage: StorageAdapter<QuizCompletionStats>;
  /** Called when the learner chooses to return to the originating concept card. */
  onReturnToCard: () => void;
  /** The caller should create a new view for each card or buddy invite. */
  source?: "card" | "buddy";
}

export interface QuizViewController {
  retry: () => void;
  destroy: () => void;
}

/** Mounts a fresh, independent Quick Check attempt in the supplied container. */
export function mountQuizView(
  container: HTMLElement,
  card: ConceptCard,
  options: QuizViewOptions
): QuizViewController {
  if (card.quiz.length !== 3) throw new Error("Quick Check requires exactly three questions.");

  let attempt = new QuizAttempt(card);
  let completionWrite: Promise<unknown> | null = null;
  const view = el("section", {
    className: "quiz-view",
    attrs: { "aria-labelledby": "quiz-title" }
  });
  const liveRegion = el("div", {
    className: "quiz-feedback",
    attrs: { "aria-live": "polite", "aria-atomic": "true", role: "status" }
  });
  const content = el("div", { className: "quiz-content" });

  function showQuestion(): void {
    const question = attempt.currentQuestion;
    if (!question) {
      void showSummary();
      return;
    }
    const index = attempt.questionIndex;
    const progress = el("progress", {
      className: "quiz-progress",
      attrs: { max: 3, value: index + 1, "aria-label": `Question ${index + 1} of 3` }
    });
    const choices = question.options.map((choice, optionIndex) => el("button", {
      className: "quiz-option",
      attrs: { type: "button", "aria-pressed": "false" },
      text: choice,
      on: {
        click: () => {
          const result = attempt.answer(optionIndex);
          if (!result.accepted) return;
          for (const button of choices) button.disabled = true;
          const selected = choices[optionIndex];
          selected.setAttribute("aria-pressed", "true");
          selected.classList.add(result.correct ? "is-correct" : "is-incorrect");
          liveRegion.textContent = `${result.correct ? "Correct." : "Not quite."} ${result.explanation}`;
          nextButton.disabled = false;
          nextButton.textContent = index === 2 ? "See my score" : "Next question";
        }
      }
    }));
    const nextButton = el("button", {
      className: "button button-primary quiz-next",
      attrs: { type: "button", disabled: true },
      text: "Choose an answer",
      on: {
        click: () => {
          if (!attempt.advance()) return;
          liveRegion.textContent = "";
          showQuestion();
        }
      }
    });

    setChildren(content,
      el("p", { className: "quiz-eyebrow", text: `${card.title} · Quick Check` }),
      el("h2", { id: "quiz-title", className: "quiz-title", text: `Question ${index + 1} of 3` }),
      progress,
      el("p", { className: "quiz-prompt", text: question.prompt }),
      el("div", { className: "quiz-options", attrs: { role: "group", "aria-label": "Answer choices" } }, ...choices),
      nextButton
    );
  }

  async function showSummary(): Promise<void> {
    if (!completionWrite) {
      completionWrite = recordQuizCompletion(options.storage, card.id, attempt.score).catch((error: unknown) => {
        liveRegion.textContent = "Your score is shown, but it could not be saved on this device.";
        throw error;
      });
    }
    const score = attempt.score;
    const retryButton = el("button", {
      className: "button button-primary",
      attrs: { type: "button" },
      text: "Retry",
      on: { click: () => controller.retry() }
    });
    setChildren(content,
      el("p", { className: "quiz-eyebrow", text: `${card.title} · Quick Check complete` }),
      el("h2", { id: "quiz-title", className: "quiz-title", text: `You got ${score} out of 3` }),
      el("p", { className: "quiz-summary-copy", text: score === 3 ? "Great work. You have the key idea." : "Every try helps the idea stick. Give it another go when you’re ready." }),
      el("div", { className: "quiz-summary-actions" },
        retryButton,
        el("button", {
          className: "button button-secondary",
          attrs: { type: "button" },
          text: "Return to card",
          on: { click: options.onReturnToCard }
        })
      )
    );
    liveRegion.textContent = `Quiz complete. Score: ${score} out of 3.`;
    void completionWrite.catch(() => undefined);
  }

  const controller: QuizViewController = {
    retry: () => {
      attempt = new QuizAttempt(card);
      completionWrite = null;
      liveRegion.textContent = "A new attempt has started.";
      showQuestion();
    },
    destroy: () => view.remove()
  };

  view.append(content, liveRegion);
  setChildren(container, view);
  showQuestion();
  return controller;
}
