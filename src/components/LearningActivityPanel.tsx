import { useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  Circle,
  ClipboardCheck,
  ChevronDown,
  RotateCcw,
  Target,
  History,
  Trophy,
  Clock3,
  BookOpenCheck,
} from "lucide-react";
import { principlesMicroLearningActivities } from "../data/principlesMicroLearningActivities";
import { getCoreEconomicsLearningActivity, isCoreEconomicsLearningCourse } from "../data/coreEconomicsLearningActivities";
import { getAuthoredCourseLearningActivity } from "../data/courseLearningActivities";
import "../styles/learning-activities.css";

type StoredActivityState = {
  objectives: Record<string, boolean>;
  answers: Record<string, number>;
  submitted: boolean;
  bestScore: number | null;
  attempts: Array<{ score: number; total: number; completedAt: string; answers?: Record<string, number>; questionOrder?: string[]; durationSeconds?: number }>;
  questionOrder: string[];
  startedAt: number | null;
};

const STORAGE_KEY = "study-hub-learning-activities-v1";
const STUDY_DAYS_KEY = "study-hub-study-days-v1";

function recordStudyActivity() {
  if (typeof window === "undefined") return;
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  try {
    const saved = JSON.parse(localStorage.getItem(STUDY_DAYS_KEY) || "[]");
    const days = Array.isArray(saved) ? saved.filter((day) => typeof day === "string") : [];
    if (!days.includes(today)) {
      days.push(today);
      localStorage.setItem(STUDY_DAYS_KEY, JSON.stringify(days.slice(-365)));
    }
  } catch {
    localStorage.setItem(STUDY_DAYS_KEY, JSON.stringify([today]));
  }
}

function getStudyConsistency() {
  if (typeof window === "undefined") return { streak: 0, activeDays: 0, studiedToday: false };
  try {
    const saved = JSON.parse(localStorage.getItem(STUDY_DAYS_KEY) || "[]");
    const days = [...new Set((Array.isArray(saved) ? saved : []).filter((day) => typeof day === "string"))].sort();
    const today = new Date();
    const todayKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayKey = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, "0")}-${String(yesterday.getDate()).padStart(2, "0")}`;
    const studiedToday = days.includes(todayKey);
    let cursor = new Date(studiedToday ? todayKey : yesterdayKey);
    let streak = 0;
    const daySet = new Set(days);
    while (daySet.has(`${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, "0")}-${String(cursor.getDate()).padStart(2, "0")}`)) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }
    return { streak, activeDays: days.length, studiedToday };
  } catch {
    return { streak: 0, activeDays: 0, studiedToday: false };
  }
}
const EMPTY_STATE: StoredActivityState = {
  objectives: {},
  answers: {},
  submitted: false,
  bestScore: null,
  attempts: [],
  questionOrder: [],
  startedAt: null,
};

function readState(key: string): StoredActivityState {
  if (typeof window === "undefined") return EMPTY_STATE;
  try {
    const parsed = JSON.parse(localStorage.getItem(key) || "null");
    return {
      objectives: parsed?.objectives ?? {},
      answers: parsed?.answers ?? {},
      submitted: parsed?.submitted ?? false,
      bestScore: typeof parsed?.bestScore === "number" ? parsed.bestScore : null,
      attempts: Array.isArray(parsed?.attempts)
        ? parsed.attempts.filter((attempt: any) =>
            typeof attempt?.score === "number" &&
            typeof attempt?.total === "number" &&
            typeof attempt?.completedAt === "string"
          )
        : [],
      questionOrder: Array.isArray(parsed?.questionOrder) ? parsed.questionOrder : [],
      startedAt: typeof parsed?.startedAt === "number" ? parsed.startedAt : null,
    };
  } catch {
    return EMPTY_STATE;
  }
}

export default function LearningActivityPanel({
  subjectId,
  chapterNumber,
  mode,
  topics,
}: {
  subjectId: string;
  chapterNumber: number;
  mode: "objectives" | "assessment";
  topics: string[];
}) {
  // Priority: manually authored course/chapter content, then existing course activity.
  const activity = subjectId === "principles-of-microeconomics"
    ? principlesMicroLearningActivities[chapterNumber]
    : getAuthoredCourseLearningActivity(subjectId, chapterNumber)
      ?? getCoreEconomicsLearningActivity(subjectId, chapterNumber);
  const objectives = activity?.objectives ?? [];
  const questions = activity?.questions ?? [];
  const storageKey = `${STORAGE_KEY}:${subjectId}:${chapterNumber}:${mode}`;
  const [state, setState] = useState<StoredActivityState>(() => readState(storageKey));
  const [isOpen, setIsOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [expandedAttempt, setExpandedAttempt] = useState<number | null>(null);
  const [remainingSeconds, setRemainingSeconds] = useState(600);
  const [studyConsistency, setStudyConsistency] = useState(getStudyConsistency);
  const assessmentState = readState(`${STORAGE_KEY}:${subjectId}:${chapterNumber}:assessment`);

  const topicCompletedCount = useMemo(() => {
    if (typeof window === "undefined") return 0;
    return topics.filter((topic) => {
      try {
        const raw = localStorage.getItem("study-hub-topic-progress-v1");
        const progress = raw ? JSON.parse(raw) : {};
        const slug = topic.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
        return progress[`${subjectId}::${chapterNumber}::${slug}`] === true;
      } catch {
        return false;
      }
    }).length;
  }, [topics, subjectId, chapterNumber]);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(state));
  }, [state, storageKey]);

  const objectivesCompleted = useMemo(
    () => objectives.filter((_, index) => state.objectives[`objective-${index + 1}`]).length,
    [objectives, state.objectives]
  );

  if (!activity) {
    const title = mode === "objectives" ? "Check Your Understanding" : "Self-Assessment";
    return (
      <section className={`learning-activities-panel is-collapsible ${mode === "assessment" ? "is-assessment" : "is-objectives"}`} aria-label={title}>
        <button type="button" className="learning-activities-toggle" aria-expanded={isOpen} onClick={() => setIsOpen((open) => !open)}>
          <span className="learning-activities-toggle-copy">
            <span>{mode === "objectives" ? "LEARNING OBJECTIVES" : "CHAPTER SELF-ASSESSMENT"}</span>
            <strong>{title}</strong>
            <small>{isCoreEconomicsLearningCourse(subjectId) ? "Learning objectives and syllabus focus are being prepared for this chapter." : "Learning activities have not been configured for this chapter yet."}</small>
          </span>
          <span className={`learning-activities-chevron${isOpen ? " is-open" : ""}`} aria-hidden="true"><ChevronDown size={18} strokeWidth={2.1} /></span>
        </button>
        {isOpen && <div className="learning-activities-collapsible-content"><div className="learning-activities-empty">{mode === "objectives" && isCoreEconomicsLearningCourse(subjectId) ? "No syllabus topics are available for this chapter yet." : mode === "assessment" && isCoreEconomicsLearningCourse(subjectId) ? "Course-specific assessment questions will be added after the learning objectives are reviewed." : mode === "objectives" ? "Learning objectives have not been configured for this chapter yet." : "Self-assessment questions have not been configured for this chapter yet."}</div></div>}
      </section>
    );
  }

  const toggleObjective = (index: number) => {
    recordStudyActivity();
    setStudyConsistency(getStudyConsistency());
    const id = `objective-${index + 1}`;
    setState((current) => ({ ...current, objectives: { ...current.objectives, [id]: !current.objectives[id] } }));
  };

  const chooseAnswer = (questionId: string, answer: number) => {
    if (state.submitted) return;
    setState((current) => ({ ...current, answers: { ...current.answers, [questionId]: answer } }));
  };

  const orderedQuestions = useMemo(() => {
    const byId = new Map(questions.map((question) => [question.id, question]));
    const saved = state.questionOrder.map((id) => byId.get(id)).filter(Boolean);
    return saved.length === questions.length ? saved as typeof questions : questions;
  }, [questions, state.questionOrder]);
  const score = questions.reduce(
    (total, question) => total + (state.answers[question.id] === question.answer ? 1 : 0),
    0
  );

  useEffect(() => {
    if (mode !== "assessment" || state.submitted || !state.startedAt) return;
    const update = () => {
      const remaining = Math.max(0, 600 - Math.floor((Date.now() - (state.startedAt as number)) / 1000));
      setRemainingSeconds(remaining);
      if (remaining === 0) {
        const completedScore = questions.reduce((total, question) => total + (state.answers[question.id] === question.answer ? 1 : 0), 0);
        recordStudyActivity();
        setStudyConsistency(getStudyConsistency());
        setState((current) => ({
          ...current,
          submitted: true,
          bestScore: Math.max(current.bestScore ?? 0, completedScore),
          attempts: [...current.attempts, { score: completedScore, total: questions.length, completedAt: new Date().toISOString(), answers: current.answers, questionOrder: current.questionOrder, durationSeconds: 600 }],
        }));
      }
    };
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [mode, state.startedAt, state.submitted, state.answers, state.questionOrder, questions]);

  const submitQuiz = () => {
    if (questions.length === 0 || questions.some((question) => state.answers[question.id] === undefined)) return;
    const durationSeconds = state.startedAt ? Math.min(600, Math.floor((Date.now() - state.startedAt) / 1000)) : 0;
    recordStudyActivity();
    setStudyConsistency(getStudyConsistency());
    setState((current) => ({
      ...current,
      submitted: true,
      bestScore: Math.max(current.bestScore ?? 0, score),
      attempts: [...current.attempts, { score, total: questions.length, completedAt: new Date().toISOString(), answers: current.answers, questionOrder: current.questionOrder, durationSeconds }],
    }));
  };

  const retakeQuiz = () => {
    const shuffled = [...questions].sort(() => Math.random() - 0.5).map((question) => question.id);
    setRemainingSeconds(600);
    setState((current) => ({ ...current, answers: {}, submitted: false, questionOrder: shuffled, startedAt: Date.now() }));
  };
  const answeredCount = questions.filter((question) => state.answers[question.id] !== undefined).length;
  useEffect(() => {
    if (mode === "assessment" && !state.submitted && !state.startedAt && questions.length) {
      setState((current) => current.startedAt ? current : { ...current, questionOrder: [...questions].sort(() => Math.random() - 0.5).map((question) => question.id), startedAt: Date.now() });
    }
  }, [mode, state.submitted, state.startedAt, questions]);
  const latestAttempt = assessmentState.attempts[assessmentState.attempts.length - 1];
  const topicInsights = useMemo(() => {
    const totals = new Map<string, { correct: number; answered: number }>();
    assessmentState.attempts.forEach((attempt) => {
      questions.forEach((question) => {
        const topic = question.topic || "General understanding";
        const current = totals.get(topic) || { correct: 0, answered: 0 };
        const answer = attempt.answers?.[question.id];
        if (answer !== undefined) {
          current.answered += 1;
          if (answer === question.answer) current.correct += 1;
        }
        totals.set(topic, current);
      });
    });
    return [...totals.entries()].map(([topic, result]) => ({
      topic,
      ...result,
      percentage: result.answered ? Math.round((result.correct / result.answered) * 100) : 0,
    })).filter((item) => item.answered > 0).sort((a, b) => a.percentage - b.percentage);
  }, [assessmentState.attempts, questions]);
  const weakTopics = topicInsights.filter((item) => item.percentage < 70);

  return (
    <section className={`learning-activities-panel is-collapsible ${mode === "assessment" ? "is-assessment" : "is-objectives"}`} aria-label={mode === "objectives" ? "Learning objectives" : "Self-assessment"}>
      <button type="button" className="learning-activities-toggle" aria-expanded={isOpen} onClick={() => setIsOpen((open) => !open)}>
        <span className="learning-activities-toggle-copy">
          <span>{mode === "objectives" ? "LEARNING OBJECTIVES · HEC SYLLABUS" : "CHAPTER SELF-ASSESSMENT · HEC SYLLABUS"}</span>
          <strong>{mode === "objectives" ? "Check Your Understanding" : "Self-Assessment"}</strong>
          <small>{mode === "objectives"
            ? `${objectivesCompleted} of ${objectives.length} objectives · ${topicCompletedCount}/${topics.length} topics`
            : `${questions.length} questions · ${assessmentState.attempts.length} attempts · Latest ${latestAttempt ? `${Math.round((latestAttempt.score / latestAttempt.total) * 100)}%` : "—"}`}</small>
        </span>
        <span className={`learning-activities-chevron${isOpen ? " is-open" : ""}`} aria-hidden="true"><ChevronDown size={18} strokeWidth={2.1} /></span>
      </button>

      {isOpen && <div className="learning-activities-collapsible-content">
        {mode === "objectives" && <section className="learning-consistency-card" aria-label="Study consistency">
          <div className="learning-consistency-heading"><span className="learning-consistency-icon"><Clock3 size={16} /></span><div><strong>Study Consistency</strong><small>{studyConsistency.studiedToday ? "You have studied today" : "Complete a learning activity to record today"}</small></div></div>
          <div className="learning-consistency-stats"><div><strong>{studyConsistency.streak}</strong><span>Day streak</span></div><div><strong>{studyConsistency.activeDays}</strong><span>Active days</span></div></div>
        </section>}

        {mode === "objectives" && <div className="learning-performance-summary" aria-label="Chapter performance summary">
          <div className="learning-performance-summary-heading"><BookOpenCheck size={15} /><strong>Chapter Performance</strong></div>
          <div className="learning-performance-stats">
            <div><span>Topics</span><strong>{topicCompletedCount}/{topics.length}</strong></div>
            <div><span>Objectives</span><strong>{objectivesCompleted}/{objectives.length}</strong></div>
            <div><span>Best quiz</span><strong>{assessmentState.bestScore === null || questions.length === 0 ? "—" : `${Math.round((assessmentState.bestScore / questions.length) * 100)}%`}</strong></div>
            <div><span>Attempts</span><strong>{assessmentState.attempts.length}</strong></div>
          </div>
        </div>}

        {mode === "objectives" ? <section className="learning-objectives-block">
          <div className="learning-activity-section-heading">
            <div className="learning-activity-section-icon"><Target size={17} /></div>
            <div><h3>Learning Objectives</h3><p>{objectivesCompleted} of {objectives.length} reviewed</p></div>
          </div>
          <div className="learning-objective-list">
            {objectives.map((objective, index) => {
              const checked = Boolean(state.objectives[`objective-${index + 1}`]);
              return <button type="button" key={objective} className={`learning-objective-item${checked ? " is-checked" : ""}`} onClick={() => toggleObjective(index)} aria-pressed={checked}>
                {checked ? <CheckCircle2 size={18} /> : <Circle size={18} />}<span>{objective}</span>
              </button>;
            })}
          </div>
        </section> : <section className="self-assessment-block">
          <div className="learning-activity-section-heading">
            <div className="learning-activity-section-icon"><ClipboardCheck size={17} /></div>
            <div><h3>Self-Assessment</h3><p>{questions.length} multiple-choice questions</p></div>
          </div>

          {questions.length === 0 ? <div className="learning-activities-empty">Assessment questions for this course are not configured yet. Your chapter learning objectives and topic progress can still be tracked above.</div> : orderedQuestions.map((question, questionIndex) => <fieldset className="learning-quiz-question" key={question.id}>
            <legend><span>Q{questionIndex + 1}</span>{question.prompt}</legend>
            <div className="learning-quiz-options">
              {question.options.map((option, optionIndex) => {
                const selected = state.answers[question.id] === optionIndex;
                const correct = state.submitted && question.answer === optionIndex;
                const incorrect = state.submitted && selected && question.answer !== optionIndex;
                return <label key={option} className={`learning-quiz-option${selected ? " is-selected" : ""}${correct ? " is-correct" : ""}${incorrect ? " is-incorrect" : ""}`}>
                  <input type="radio" name={`${question.id}-${subjectId}-${chapterNumber}`} checked={selected} disabled={state.submitted} onChange={() => chooseAnswer(question.id, optionIndex)} />
                  <span>{option}</span>{correct && <CheckCircle2 size={16} />}
                </label>;
              })}
            </div>
            {state.submitted && <p className="learning-quiz-explanation">{question.explanation}</p>}
          </fieldset>)}

          {questions.length > 0 && !state.submitted && <div className="learning-quiz-timer"><Clock3 size={14} /> Time remaining: <strong>{Math.floor(remainingSeconds / 60)}:{String(remainingSeconds % 60).padStart(2, "0")}</strong><small>10-minute limit</small></div>}
          {questions.length > 0 && (state.submitted ? <div className="learning-quiz-result" role="status">
            <div><span>Your score</span><strong>{score} / {questions.length} ({Math.round((score / questions.length) * 100)}%)</strong>{state.bestScore !== null && <small>Best score: {state.bestScore} / {questions.length}</small>}</div>
            <button type="button" className="learning-quiz-secondary-button" onClick={retakeQuiz}><RotateCcw size={15} /> Retake assessment</button>
          </div> : <div className="learning-quiz-submit-row">
            <span>{answeredCount} of {questions.length} answered</span>
            <button type="button" className="learning-quiz-submit-button" onClick={submitQuiz} disabled={answeredCount !== questions.length}>Submit answers</button>
          </div>)}

          {assessmentState.attempts.length > 0 && <section className="learning-topic-insights" aria-label="Topic performance insights">
            <div className="learning-topic-insights-heading"><Target size={16} /><div><h3>Topic Performance & Revision</h3><p>Based on your saved assessment answers</p></div></div>
            {weakTopics.length > 0 ? <>
              <div className="learning-topic-recommendation"><strong>Recommended revision</strong><span>Revise these topics and retake the assessment to check your improvement.</span></div>
              <div className="learning-topic-insights-list">{weakTopics.map((item) => <div className="learning-topic-insight" key={item.topic}>
                <div><strong>{item.topic}</strong><span>{item.correct}/{item.answered} correct · {item.percentage}%</span></div>
                <div className="learning-topic-progress"><span style={{ width: `${item.percentage}%` }} /></div>
              </div>)}</div>
            </> : <p className="learning-topic-strength">Your recorded answers are at or above 70% across all assessed topics. Keep practising to maintain your progress.</p>}
          </section>}

          <div className="learning-attempt-history">
            <button type="button" className="learning-attempt-history-toggle" aria-expanded={isHistoryOpen} onClick={() => setIsHistoryOpen((open) => !open)}>
              <span><History size={15} /> Assessment History <small>{state.attempts.length} attempts</small></span>
              <ChevronDown size={16} className={isHistoryOpen ? "is-open" : ""} />
            </button>
            {isHistoryOpen && <div className="learning-attempt-history-content">
              {state.attempts.length ? [...state.attempts].reverse().map((attempt, index) => {
                const attemptIndex = state.attempts.length - 1 - index;
                const attemptQuestions = (attempt.questionOrder?.length ? attempt.questionOrder : questions.map((question) => question.id)).map((id) => questions.find((question) => question.id === id)).filter(Boolean);
                return <div className="learning-attempt-review" key={`${attempt.completedAt}-${index}`}>
                  <button type="button" className="learning-attempt-row" onClick={() => setExpandedAttempt(expandedAttempt === attemptIndex ? null : attemptIndex)} aria-expanded={expandedAttempt === attemptIndex}>
                    <span className="learning-attempt-date"><Clock3 size={13} />{new Date(attempt.completedAt).toLocaleString()}</span>
                    <strong className="learning-attempt-score"><Trophy size={13} />{attempt.score}/{attempt.total} · {Math.round((attempt.score / attempt.total) * 100)}%</strong>
                  </button>
                  {expandedAttempt === attemptIndex && <div className="learning-attempt-answers">{attemptQuestions.map((question: any, qIndex: number) => {
                    const chosen = attempt.answers?.[question.id];
                    return <div key={question.id} className="learning-attempt-answer"><strong>Q{qIndex + 1}. {question.prompt}</strong><span className={chosen === question.answer ? "is-right" : "is-wrong"}>Your answer: {chosen === undefined ? "Not answered" : question.options[chosen]}</span><span className="is-right">Correct answer: {question.options[question.answer]}</span><small>{question.explanation}</small></div>;
                  })}</div>}
                </div>;
              }) : <p>No assessment attempts yet. Your results will appear here after submission.</p>}
            </div>}
          </div>
        </section>}
        <p className="learning-activities-disclaimer">{subjectId === "principles-of-microeconomics" ? "Course activities are aligned with the HEC BS Economics 2018 ECON 101 syllabus." : subjectId === "public-finance" ? "Learning objectives are manually authored and aligned with this chapter's study material." : "Learning objectives follow the course chapter outline and can be replaced with manually authored, content-based objectives."}</p>
      </div>}
    </section>
  );
}
