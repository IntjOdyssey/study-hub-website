
import { useMemo, useState } from "react";
import {
  BookOpen,
  Brain,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Search,
  BookText,
  Plus,
  Trash2,
} from "lucide-react";

type ToolTab = "flashcards" | "planner" | "dictionary";

type Task = {
  id: number;
  title: string;
  completed: boolean;
};

const dictionaryEntries = [
  {
    word: "Analysis",
    type: "Noun",
    meaning: "Detailed examination of something to understand its nature or structure.",
  },
  {
    word: "Economics",
    type: "Noun",
    meaning: "The study of how resources are produced, distributed and consumed.",
  },
  {
    word: "Hypothesis",
    type: "Noun",
    meaning: "A proposed explanation or assumption that can be tested.",
  },
  {
    word: "Inflation",
    type: "Noun",
    meaning: "A sustained increase in the general price level of goods and services.",
  },
  {
    word: "Methodology",
    type: "Noun",
    meaning: "A system of methods used in a particular field of study or research.",
  },
  {
    word: "Research",
    type: "Noun",
    meaning: "Systematic investigation to establish facts or reach new conclusions.",
  },
];

export default function StudyToolsPage() {
  const [activeTab, setActiveTab] = useState<ToolTab>("flashcards");

  // Flashcards
  const [cardIndex, setCardIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const flashcards = [
    {
      question: "What is Economics?",
      answer:
        "Economics is the social science concerned with the production, distribution and consumption of goods and services.",
    },
    {
      question: "What is Opportunity Cost?",
      answer:
        "Opportunity cost is the value of the next best alternative that is given up when a choice is made.",
    },
    {
      question: "What is Inflation?",
      answer:
        "Inflation is a sustained increase in the general price level of goods and services over time.",
    },
  ];

  // Study planner
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState("");

  const completedTasks = tasks.filter((task) => task.completed).length;

  const addTask = () => {
    const title = newTask.trim();

    if (!title) return;

    setTasks((current) => [
      ...current,
      {
        id: Date.now(),
        title,
        completed: false,
      },
    ]);

    setNewTask("");
  };

  const toggleTask = (id: number) => {
    setTasks((current) =>
      current.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const deleteTask = (id: number) => {
    setTasks((current) => current.filter((task) => task.id !== id));
  };

  // Dictionary
  const [dictionarySearch, setDictionarySearch] = useState("");

  const filteredWords = useMemo(() => {
    const query = dictionarySearch.trim().toLowerCase();

    if (!query) return dictionaryEntries;

    return dictionaryEntries.filter(
      (entry) =>
        entry.word.toLowerCase().includes(query) ||
        entry.meaning.toLowerCase().includes(query)
    );
  }, [dictionarySearch]);

  const tabs = [
    { id: "flashcards" as const, label: "Flashcards", icon: Brain },
    { id: "planner" as const, label: "Study Planner", icon: CalendarDays },
    { id: "dictionary" as const, label: "Dictionary", icon: BookText },
  ];

  const currentCard = flashcards[cardIndex];

  const changeCard = (direction: number) => {
    setCardIndex(
      (current) =>
        (current + direction + flashcards.length) % flashcards.length
    );
    setShowAnswer(false);
  };

  return (
    <main
      style={{
        width: "100%",
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "32px 20px 64px",
        color: "var(--text-primary)",
      }}
    >
      {/* Header */}
      <header style={{ marginBottom: "28px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "9px",
            color: "var(--primary)",
            marginBottom: "10px",
          }}
        >
          <BookOpen size={22} />
          <span style={{ fontSize: "13px", fontWeight: 700 }}>
            STUDY HUB TOOLS
          </span>
        </div>

        <h1
          style={{
            fontSize: "clamp(28px, 5vw, 38px)",
            lineHeight: 1.2,
            margin: "0 0 10px",
          }}
        >
          Study Tools
        </h1>

        <p
          style={{
            maxWidth: "680px",
            color: "var(--text-secondary)",
            lineHeight: 1.7,
            margin: 0,
          }}
        >
          Use simple tools to revise concepts, organize your study
          schedule and improve your academic vocabulary.
        </p>
      </header>

      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Study tools"
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "9px",
          paddingBottom: "18px",
          borderBottom: "1px solid var(--border)",
          marginBottom: "25px",
        }}
      >
        {tabs.map(({ id, label, icon: Icon }) => {
          const active = activeTab === id;

          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(id)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "10px 14px",
                border: `1px solid ${
                  active ? "var(--primary)" : "var(--border)"
                }`,
                borderRadius: "9px",
                background: active
                  ? "var(--surface-secondary)"
                  : "var(--surface)",
                color: active
                  ? "var(--primary)"
                  : "var(--text-secondary)",
                fontSize: "13px",
                fontWeight: active ? 700 : 500,
                cursor: "pointer",
              }}
            >
              <Icon size={17} />
              {label}
            </button>
          );
        })}
      </div>

      {/* Flashcards */}
      {activeTab === "flashcards" && (
        <section>
          <div style={{ marginBottom: "18px" }}>
            <h2 style={{ fontSize: "21px", margin: "0 0 7px" }}>
              Revision Flashcards
            </h2>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "13px",
                margin: 0,
              }}
            >
              Test your understanding by revealing each answer.
            </p>
          </div>

          <div
            style={{
              maxWidth: "720px",
              minHeight: "260px",
              margin: "0 auto",
              padding: "28px 22px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              border: "1px solid var(--border)",
              borderRadius: "16px",
              background: "var(--surface)",
            }}
          >
            <span
              style={{
                color: "var(--primary)",
                fontSize: "12px",
                fontWeight: 700,
                marginBottom: "22px",
              }}
            >
              {showAnswer ? "ANSWER" : "QUESTION"} · {cardIndex + 1} OF{" "}
              {flashcards.length}
            </span>

            <h3
              style={{
                fontSize: "clamp(19px, 3vw, 25px)",
                lineHeight: 1.5,
                margin: "0 0 22px",
              }}
            >
              {showAnswer ? currentCard.answer : currentCard.question}
            </h3>

            <button
              type="button"
              onClick={() => setShowAnswer((current) => !current)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "11px 17px",
                border: "1px solid var(--primary)",
                borderRadius: "9px",
                background: "var(--surface-secondary)",
                color: "var(--primary)",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              <RotateCcw size={16} />
              {showAnswer ? "Show Question" : "Reveal Answer"}
            </button>
          </div>

          <div
            style={{
              maxWidth: "720px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "12px",
              margin: "17px auto 0",
            }}
          >
            <button
              type="button"
              onClick={() => changeCard(-1)}
              style={secondaryButtonStyle}
            >
              <ChevronLeft size={17} />
              Previous
            </button>

            <span
              style={{
                color: "var(--text-secondary)",
                fontSize: "12px",
              }}
            >
              Card {cardIndex + 1} / {flashcards.length}
            </span>

            <button
              type="button"
              onClick={() => changeCard(1)}
              style={secondaryButtonStyle}
            >
              Next
              <ChevronRight size={17} />
            </button>
          </div>
        </section>
      )}

      {/* Study planner */}
      {activeTab === "planner" && (
        <section>
          <div style={{ marginBottom: "18px" }}>
            <h2 style={{ fontSize: "21px", margin: "0 0 7px" }}>
              Personal Study Planner
            </h2>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "13px",
                margin: 0,
              }}
            >
              Add study tasks and mark them complete as you progress.
            </p>
          </div>

          <div
            style={{
              maxWidth: "760px",
              padding: "22px",
              border: "1px solid var(--border)",
              borderRadius: "14px",
              background: "var(--surface)",
            }}
          >
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "9px",
                marginBottom: "20px",
              }}
            >
              <input
                type="text"
                value={newTask}
                onChange={(event) => setNewTask(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") addTask();
                }}
                placeholder="Enter a study task..."
                aria-label="New study task"
                style={{
                  flex: "1 1 220px",
                  minWidth: 0,
                  padding: "12px",
                  border: "1px solid var(--border)",
                  borderRadius: "9px",
                  background: "var(--surface)",
                  color: "var(--text-primary)",
                  fontSize: "14px",
                }}
              />

              <button
                type="button"
                onClick={addTask}
                disabled={!newTask.trim()}
                style={{
                  ...primaryButtonStyle,
                  opacity: newTask.trim() ? 1 : 0.55,
                }}
              >
                <Plus size={17} />
                Add Task
              </button>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: "12px",
                marginBottom: "10px",
                fontSize: "12px",
                color: "var(--text-secondary)",
              }}
            >
              <span>Study progress</span>
              <span>
                {completedTasks} / {tasks.length} completed
              </span>
            </div>

            <div
              style={{
                height: "7px",
                overflow: "hidden",
                borderRadius: "10px",
                background: "var(--surface-secondary)",
                marginBottom: "20px",
              }}
            >
              <div
                style={{
                  width:
                    tasks.length > 0
                      ? `${(completedTasks / tasks.length) * 100}%`
                      : "0%",
                  height: "100%",
                  borderRadius: "10px",
                  background: "var(--primary)",
                  transition: "width 0.2s ease",
                }}
              />
            </div>

            {tasks.length === 0 ? (
              <div
                style={{
                  padding: "35px 15px",
                  textAlign: "center",
                  color: "var(--text-secondary)",
                }}
              >
                <CalendarDays
                  size={30}
                  style={{ marginBottom: "10px", opacity: 0.7 }}
                />
                <p style={{ margin: 0, fontSize: "13px" }}>
                  No tasks yet. Add your first study task above.
                </p>
              </div>
            ) : (
              <div style={{ display: "grid", gap: "9px" }}>
                {tasks.map((task) => (
                  <div
                    key={task.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "11px",
                      padding: "12px",
                      border: "1px solid var(--border)",
                      borderRadius: "9px",
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleTask(task.id)}
                      aria-label={`Mark ${task.title} as ${
                        task.completed ? "incomplete" : "complete"
                      }`}
                    />

                    <span
                      style={{
                        flex: 1,
                        minWidth: 0,
                        fontSize: "13px",
                        color: "var(--text-primary)",
                        textDecoration: task.completed
                          ? "line-through"
                          : "none",
                        opacity: task.completed ? 0.6 : 1,
                      }}
                    >
                      {task.title}
                    </span>

                    <button
                      type="button"
                      onClick={() => deleteTask(task.id)}
                      aria-label={`Delete ${task.title}`}
                      style={{
                        border: "none",
                        background: "transparent",
                        color: "var(--text-secondary)",
                        cursor: "pointer",
                        padding: "5px",
                      }}
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Dictionary */}
      {activeTab === "dictionary" && (
        <section>
          <div style={{ marginBottom: "18px" }}>
            <h2 style={{ fontSize: "21px", margin: "0 0 7px" }}>
              Academic Dictionary
            </h2>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "13px",
                margin: 0,
              }}
            >
              Search the available academic terms and definitions.
            </p>
          </div>

          <div style={{ maxWidth: "760px" }}>
            <div style={{ position: "relative", marginBottom: "17px" }}>
              <Search
                size={18}
                style={{
                  position: "absolute",
                  left: "13px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "var(--text-secondary)",
                }}
              />

              <input
                type="search"
                value={dictionarySearch}
                onChange={(event) =>
                  setDictionarySearch(event.target.value)
                }
                placeholder="Search a word or definition..."
                aria-label="Search dictionary"
                style={{
                  width: "100%",
                  boxSizing: "border-box",
                  padding: "13px 13px 13px 42px",
                  border: "1px solid var(--border)",
                  borderRadius: "10px",
                  background: "var(--surface)",
                  color: "var(--text-primary)",
                  fontSize: "14px",
                }}
              />
            </div>

            {filteredWords.length > 0 ? (
              <div style={{ display: "grid", gap: "11px" }}>
                {filteredWords.map((entry) => (
                  <article
                    key={entry.word}
                    style={{
                      padding: "17px",
                      border: "1px solid var(--border)",
                      borderRadius: "11px",
                      background: "var(--surface)",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "baseline",
                        flexWrap: "wrap",
                        gap: "9px",
                        marginBottom: "7px",
                      }}
                    >
                      <h3 style={{ fontSize: "16px", margin: 0 }}>
                        {entry.word}
                      </h3>

                      <span
                        style={{
                          color: "var(--primary)",
                          fontSize: "11px",
                          fontWeight: 700,
                        }}
                      >
                        {entry.type}
                      </span>
                    </div>

                    <p
                      style={{
                        color: "var(--text-secondary)",
                        fontSize: "13px",
                        lineHeight: 1.7,
                        margin: 0,
                      }}
                    >
                      {entry.meaning}
                    </p>
                  </article>
                ))}
              </div>
            ) : (
              <div
                style={{
                  padding: "30px 15px",
                  textAlign: "center",
                  color: "var(--text-secondary)",
                  border: "1px solid var(--border)",
                  borderRadius: "11px",
                }}
              >
                No matching dictionary entries found.
              </div>
            )}

            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "12px",
                marginTop: "15px",
              }}
            >
              This is an initial academic vocabulary collection.
              More subject-specific terms can be added later.
            </p>
          </div>
        </section>
      )}
    </main>
  );
}

const primaryButtonStyle = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "7px",
  padding: "11px 15px",
  border: "1px solid var(--primary)",
  borderRadius: "9px",
  background: "var(--primary)",
  color: "#ffffff",
  fontSize: "13px",
  fontWeight: 700,
  cursor: "pointer",
};

const secondaryButtonStyle = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "5px",
  padding: "9px 12px",
  border: "1px solid var(--border)",
  borderRadius: "9px",
  background: "var(--surface)",
  color: "var(--text-primary)",
  fontSize: "12px",
  cursor: "pointer",
};
