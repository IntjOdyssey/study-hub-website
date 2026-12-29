import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, Circle, ClipboardCheck, ChevronDown, RotateCcw, Target } from "lucide-react";
import "../styles/learning-activities.css";

type Question = {
  id: string;
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
};

const DEMO_SUBJECT = "principles-of-microeconomics";
const DEMO_CHAPTER = 6;
const STORAGE_KEY = "study-hub-learning-activities-v1";

const demoObjectives = [
  "Identify the main characteristics of different market structures.",
  "Distinguish between perfect competition and monopoly.",
  "Explain how firms make output and pricing decisions.",
];

const demoQuestions: Question[] = [
  {
    id: "q1",
    prompt: "Which feature is most closely associated with perfect competition?",
    options: [
      "A single seller controls the market",
      "Many buyers and sellers trade a homogeneous product",
      "Firms face no competition",
      "One firm determines the market price",
    ],
    answer: 1,
    explanation: "Perfect competition is characterized by many buyers and sellers and a homogeneous product.",
  },
  {
    id: "q2",
    prompt: "A monopoly is a market structure with:",
    options: [
      "Many small sellers",
      "Two equally sized firms only",
      "A single seller with no close substitutes",
      "Perfectly identical competing firms",
    ],
    answer: 2,
    explanation: "A monopoly has one seller and significant barriers that prevent close competition.",
  },
  {
    id: "q3",
    prompt: "In a perfectly competitive market, an individual firm is generally a:",
    options: [
      "Price taker",
      "Price maker",
      "Market regulator",
      "Sole supplier",
    ],
    answer: 0,
    explanation: "An individual competitive firm accepts the market price because it is too small to influence it.",
  },
];

type StoredActivityState = {
  objectives: Record<string, boolean>;
  answers: Record<string, number>;
  submitted: boolean;
  bestScore: number | null;
};

function readState(key: string): StoredActivityState {
  if (typeof window === "undefined") {
    return { objectives: {}, answers: {}, submitted: false, bestScore: null };
  }
  try {
    const parsed = JSON.parse(localStorage.getItem(key) || "null");
    return {
      objectives: parsed?.objectives ?? {},
      answers: parsed?.answers ?? {},
      submitted: parsed?.submitted ?? false,
      bestScore: typeof parsed?.bestScore === "number" ? parsed.bestScore : null,
    };
  } catch {
    return { objectives: {}, answers: {}, submitted: false, bestScore: null };
  }
}

export default function LearningActivityPanel({
  subjectId,
  chapterNumber,
  mode,
}: {
  subjectId: string;
  chapterNumber: number;
  mode: "objectives" | "assessment";
}) {
  const isDemoChapter = subjectId === DEMO_SUBJECT && chapterNumber === DEMO_CHAPTER;
  const storageKey = `${STORAGE_KEY}:${subjectId}:${chapterNumber}:${mode}`;
  const [state, setState] = useState<StoredActivityState>(() => readState(storageKey));
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(state));
  }, [state, storageKey]);

  const objectivesCompleted = useMemo(
    () => demoObjectives.filter((_, index) => state.objectives[`objective-${index + 1}`]).length,
    [state.objectives]
  );

  if (!isDemoChapter) {
    const title = mode === "objectives" ? "Check Your Understanding" : "Self-Assessment";
    return (
      <section className={`learning-activities-panel is-collapsible ${mode === "assessment" ? "is-assessment" : "is-objectives"}`} aria-label={title}>
        <button
          type="button"
          className="learning-activities-toggle"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className="learning-activities-toggle-copy">
            <span>{mode === "objectives" ? "LEARNING OBJECTIVES" : "CHAPTER SELF-ASSESSMENT"}</span>
            <strong>{title}</strong>
            <small>Learning activities have not been configured for this chapter yet.</small>
          </span>
          <span className={`learning-activities-chevron${isOpen ? " is-open" : ""}`} aria-hidden="true">
            <ChevronDown size={18} strokeWidth={2.1} />
          </span>
        </button>
        {isOpen && (
          <div className="learning-activities-collapsible-content">
            <div className="learning-activities-empty">
              {mode === "objectives"
                ? "Learning objectives have not been configured for this chapter yet."
                : "Self-assessment questions have not been configured for this chapter yet."}
            </div>
          </div>
        )}
      </section>
    );
  }

  const toggleObjective = (index: number) => {
    const id = `objective-${index + 1}`;
    setState((current) => ({
      ...current,
      objectives: { ...current.objectives, [id]: !current.objectives[id] },
    }));
  };

  const chooseAnswer = (questionId: string, answer: number) => {
    if (state.submitted) return;
    setState((current) => ({
      ...current,
      answers: { ...current.answers, [questionId]: answer },
    }));
  };

  const score = demoQuestions.reduce(
    (total, question) => total + (state.answers[question.id] === question.answer ? 1 : 0),
    0
  );

  const submitQuiz = () => {
    if (Object.keys(state.answers).length !== demoQuestions.length) return;
    setState((current) => ({
      ...current,
      submitted: true,
      bestScore: Math.max(current.bestScore ?? 0, score),
    }));
  };

  const retakeQuiz = () => {
    setState((current) => ({ ...current, answers: {}, submitted: false }));
  };

  return (
    <section className={`learning-activities-panel is-collapsible ${mode === "assessment" ? "is-assessment" : "is-objectives"}`} aria-label={mode === "objectives" ? "Learning objectives" : "Self-assessment"}>
      <button
        type="button"
        className="learning-activities-toggle"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      >
        <span className="learning-activities-toggle-copy">
          <span>{mode === "objectives" ? "LEARNING OBJECTIVES · DEMO" : "CHAPTER SELF-ASSESSMENT · DEMO"}</span>
          <strong>{mode === "objectives" ? "Check Your Understanding" : "Self-Assessment"}</strong>
          <small>{mode === "objectives"
            ? `${objectivesCompleted} of ${demoObjectives.length} objectives reviewed`
            : `${demoQuestions.length} temporary multiple-choice questions`}</small>
        </span>
        <span className={`learning-activities-chevron${isOpen ? " is-open" : ""}`} aria-hidden="true">
            <ChevronDown size={18} strokeWidth={2.1} />
          </span>
      </button>
      {isOpen && <div className="learning-activities-collapsible-content">
      {mode === "objectives" ? (
      <section className="learning-objectives-block">
        <div className="learning-activity-section-heading">
          <div className="learning-activity-section-icon"><Target size={17} /></div>
          <div>
            <h3>Learning Objectives</h3>
            <p>{objectivesCompleted} of {demoObjectives.length} reviewed</p>
          </div>
        </div>
        <div className="learning-objective-list">
          {demoObjectives.map((objective, index) => {
            const checked = Boolean(state.objectives[`objective-${index + 1}`]);
            return (
              <button
                type="button"
                key={objective}
                className={`learning-objective-item${checked ? " is-checked" : ""}`}
                onClick={() => toggleObjective(index)}
                aria-pressed={checked}
              >
                {checked ? <CheckCircle2 size={18} /> : <Circle size={18} />}
                <span>{objective}</span>
              </button>
            );
          })}
        </div>
      </section>
      ) : (
      <section className="self-assessment-block">
        <div className="learning-activity-section-heading">
          <div className="learning-activity-section-icon"><ClipboardCheck size={17} /></div>
          <div>
            <h3>Self-Assessment</h3>
            <p>{demoQuestions.length} temporary multiple-choice questions</p>
          </div>
        </div>

        {demoQuestions.map((question, questionIndex) => (
          <fieldset className="learning-quiz-question" key={question.id}>
            <legend>
              <span>Q{questionIndex + 1}</span>
              {question.prompt}
            </legend>
            <div className="learning-quiz-options">
              {question.options.map((option, optionIndex) => {
                const selected = state.answers[question.id] === optionIndex;
                const correct = state.submitted && question.answer === optionIndex;
                const incorrect = state.submitted && selected && question.answer !== optionIndex;
                return (
                  <label
                    key={option}
                    className={`learning-quiz-option${selected ? " is-selected" : ""}${correct ? " is-correct" : ""}${incorrect ? " is-incorrect" : ""}`}
                  >
                    <input
                      type="radio"
                      name={`${question.id}-${subjectId}-${chapterNumber}`}
                      checked={selected}
                      disabled={state.submitted}
                      onChange={() => chooseAnswer(question.id, optionIndex)}
                    />
                    <span>{option}</span>
                    {correct && <CheckCircle2 size={16} />}
                  </label>
                );
              })}
            </div>
            {state.submitted && (
              <p className="learning-quiz-explanation">
                {question.explanation}
              </p>
            )}
          </fieldset>
        ))}

        {state.submitted ? (
          <div className="learning-quiz-result" role="status">
            <div>
              <span>Your score</span>
              <strong>{score} / {demoQuestions.length} ({Math.round(score / demoQuestions.length * 100)}%)</strong>
              {state.bestScore !== null && <small>Best score: {state.bestScore} / {demoQuestions.length}</small>}
            </div>
            <button type="button" className="learning-quiz-secondary-button" onClick={retakeQuiz}>
              <RotateCcw size={15} /> Retake assessment
            </button>
          </div>
        ) : (
          <div className="learning-quiz-submit-row">
            <span>{Object.keys(state.answers).length} of {demoQuestions.length} answered</span>
            <button
              type="button"
              className="learning-quiz-submit-button"
              onClick={submitQuiz}
              disabled={Object.keys(state.answers).length !== demoQuestions.length}
            >
              Submit answers
            </button>
          </div>
        )}
      </section>
      )}
      <p className="learning-activities-disclaimer">
        Demo only: replace these sample objectives and questions with verified course material before academic use.
      </p>
      </div>}
    </section>
  );
}
