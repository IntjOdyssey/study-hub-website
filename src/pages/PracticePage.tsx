
import { useState } from "react";
import {
  ClipboardCheck,
  BookOpenCheck,
  Brain,
  FileQuestion,
  Clock3,
  ArrowRight,
  CheckCircle2,
  Target,
} from "lucide-react";

type PracticeCategory = "All" | "MCQs" | "Quizzes" | "Mock Exams";

const practiceOptions = [
  {
    title: "Multiple Choice Questions",
    category: "MCQs" as const,
    description:
      "Test your understanding with subject-wise multiple choice questions.",
    detail: "Subject-wise practice",
    icon: FileQuestion,
  },
  {
    title: "Topic Quizzes",
    category: "Quizzes" as const,
    description:
      "Attempt short quizzes to revise important concepts and topics.",
    detail: "Topic-based revision",
    icon: Brain,
  },
  {
    title: "Mock Examinations",
    category: "Mock Exams" as const,
    description:
      "Prepare for examinations through structured mock tests.",
    detail: "Exam preparation",
    icon: ClipboardCheck,
  },
];

const categories: PracticeCategory[] = [
  "All",
  "MCQs",
  "Quizzes",
  "Mock Exams",
];

export default function PracticePage() {
  const [activeCategory, setActiveCategory] =
    useState<PracticeCategory>("All");

  const filteredOptions = practiceOptions.filter(
    (option) =>
      activeCategory === "All" ||
      option.category === activeCategory
  );

  return (
    <section
      style={{
        width: "100%",
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "32px 20px 64px",
        color: "var(--text-primary)",
      }}
    >
      {/* Page header */}
      <header style={{ marginBottom: "30px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            color: "var(--primary)",
            marginBottom: "10px",
          }}
        >
          <BookOpenCheck size={23} />
          <span style={{ fontSize: "13px", fontWeight: 700 }}>
            STUDY HUB PRACTICE
          </span>
        </div>

        <h1
          style={{
            fontSize: "clamp(28px, 5vw, 38px)",
            lineHeight: 1.2,
            margin: "0 0 10px",
          }}
        >
          Practice & Assessment
        </h1>

        <p
          style={{
            maxWidth: "680px",
            color: "var(--text-secondary)",
            lineHeight: 1.7,
            margin: 0,
          }}
        >
          Strengthen your knowledge, revise important topics and
          prepare for examinations through practice activities.
        </p>
      </header>

      {/* Introduction panel */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 210px), 1fr))",
          gap: "14px",
          marginBottom: "32px",
        }}
      >
        {[
          {
            icon: Target,
            title: "Build Confidence",
            description: "Identify areas that need more revision.",
          },
          {
            icon: Clock3,
            title: "Timed Practice",
            description: "Prepare for examination time limits.",
          },
          {
            icon: CheckCircle2,
            title: "Track Progress",
            description: "Review your performance as you practise.",
          },
        ].map(({ icon: Icon, title, description }) => (
          <div
            key={title}
            style={{
              padding: "19px",
              border: "1px solid var(--border)",
              borderRadius: "13px",
              background: "var(--surface)",
            }}
          >
            <Icon
              size={23}
              color="var(--primary)"
              style={{ marginBottom: "12px" }}
            />

            <h3 style={{ fontSize: "15px", margin: "0 0 6px" }}>
              {title}
            </h3>

            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "12px",
                lineHeight: 1.6,
                margin: 0,
              }}
            >
              {description}
            </p>
          </div>
        ))}
      </div>

      {/* Practice categories */}
      <div style={{ marginBottom: "20px" }}>
        <h2 style={{ fontSize: "21px", margin: "0 0 15px" }}>
          Choose Your Practice
        </h2>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "9px",
          }}
        >
          {categories.map((category) => {
            const active = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={active}
                style={{
                  padding: "9px 15px",
                  borderRadius: "9px",
                  border: `1px solid ${
                    active ? "var(--primary)" : "var(--border)"
                  }`,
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
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Practice cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 270px), 1fr))",
          gap: "17px",
        }}
      >
        {filteredOptions.map((option) => {
          const Icon = option.icon;

          return (
            <article
              key={option.title}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "15px",
                padding: "23px",
                border: "1px solid var(--border)",
                borderRadius: "14px",
                background: "var(--surface)",
              }}
            >
              <div
                style={{
                  width: "46px",
                  height: "46px",
                  display: "grid",
                  placeItems: "center",
                  borderRadius: "12px",
                  background: "var(--surface-secondary)",
                  color: "var(--primary)",
                }}
              >
                <Icon size={23} />
              </div>

              <div>
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: 700,
                    color: "var(--primary)",
                  }}
                >
                  {option.category.toUpperCase()}
                </span>

                <h3 style={{ fontSize: "18px", margin: "7px 0" }}>
                  {option.title}
                </h3>

                <p
                  style={{
                    color: "var(--text-secondary)",
                    fontSize: "13px",
                    lineHeight: 1.7,
                    margin: 0,
                  }}
                >
                  {option.description}
                </p>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "10px",
                  marginTop: "auto",
                  paddingTop: "12px",
                  borderTop: "1px solid var(--border)",
                }}
              >
                <span
                  style={{
                    fontSize: "12px",
                    color: "var(--text-secondary)",
                  }}
                >
                  {option.detail}
                </span>

                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "5px",
                    color: "var(--text-secondary)",
                    fontSize: "12px",
                  }}
                >
                  Coming soon
                  <ArrowRight size={14} />
                </span>
              </div>
            </article>
          );
        })}
      </div>

      {/* Coming soon notice */}
      <div
        style={{
          marginTop: "26px",
          padding: "20px",
          border: "1px solid var(--border)",
          borderRadius: "12px",
          background: "var(--surface-secondary)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "7px",
          }}
        >
          <Brain size={19} color="var(--primary)" />
          <strong style={{ fontSize: "14px" }}>
            Practice system is being prepared
          </strong>
        </div>

        <p
          style={{
            color: "var(--text-secondary)",
            fontSize: "13px",
            lineHeight: 1.7,
            margin: 0,
          }}
        >
          Question banks, instant feedback, quiz scoring and timed
          mock examinations will be introduced in a later stage.
        </p>
      </div>
    </section>
  );
}
