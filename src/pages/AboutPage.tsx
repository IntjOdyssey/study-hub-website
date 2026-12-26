
import {
  BookOpen,
  GraduationCap,
  Library,
  Target,
  Users,
  Lightbulb,
  Globe,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "Structured Learning",
    description:
      "Explore compulsory subjects, organized courses and chapter-wise study material.",
  },
  {
    icon: Library,
    title: "Learning Resources",
    description:
      "Access books, e-books, lecture notes, reports and study guides in one place.",
  },
  {
    icon: GraduationCap,
    title: "Practice & Revision",
    description:
      "Strengthen your understanding through practice questions and revision activities.",
  },
  {
    icon: Lightbulb,
    title: "Study Tools",
    description:
      "Use flashcards, a study planner and an academic dictionary to support your learning.",
  },
];

const principles = [
  {
    icon: Globe,
    title: "Accessible Learning",
    description:
      "Learning resources should be easy to find and accessible to students.",
  },
  {
    icon: ShieldCheck,
    title: "Open Access",
    description:
      "The platform aims to provide free access to its available educational resources without requiring an account.",
  },
  {
    icon: Target,
    title: "Academic Focus",
    description:
      "Content and features are organized to support focused study and academic development.",
  },
];

export default function AboutPage() {
  return (
    <main
      style={{
        width: "100%",
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "34px 20px 65px",
        color: "var(--text-primary)",
      }}
    >
      {/* Page heading */}
      <header style={{ marginBottom: "35px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "9px",
            color: "var(--primary)",
            marginBottom: "11px",
          }}
        >
          <GraduationCap size={23} />
          <span style={{ fontSize: "13px", fontWeight: 700 }}>
            ABOUT STUDY HUB
          </span>
        </div>

        <h1
          style={{
            fontSize: "clamp(30px, 5vw, 42px)",
            lineHeight: 1.2,
            margin: "0 0 13px",
          }}
        >
          Learning Made More Accessible
        </h1>

        <p
          style={{
            maxWidth: "740px",
            color: "var(--text-secondary)",
            fontSize: "15px",
            lineHeight: 1.8,
            margin: 0,
          }}
        >
          Study Hub is an educational platform designed to bring
          academic subjects, learning resources and study tools
          together in one organized place.
        </p>
      </header>

      {/* Introduction */}
      <section
        style={{
          padding: "27px",
          border: "1px solid var(--border)",
          borderRadius: "15px",
          background: "var(--surface)",
          marginBottom: "38px",
        }}
      >
        <h2 style={{ fontSize: "22px", margin: "0 0 13px" }}>
          What Is Study Hub?
        </h2>

        <p
          style={{
            color: "var(--text-secondary)",
            fontSize: "14px",
            lineHeight: 1.9,
            margin: 0,
          }}
        >
          Study Hub aims to make academic learning more organized
          and convenient. Students can explore compulsory courses,
          study chapter-wise content, discover educational
          resources and use practical tools to support their
          learning routine.
        </p>

        <p
          style={{
            color: "var(--text-secondary)",
            fontSize: "14px",
            lineHeight: 1.9,
            margin: "13px 0 0",
          }}
        >
          The platform is being developed as a free and
          accessible learning environment, with an emphasis on
          useful academic content and a straightforward user
          experience.
        </p>
      </section>

      {/* Mission */}
      <section style={{ marginBottom: "42px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "11px",
            marginBottom: "17px",
          }}
        >
          <div
            style={{
              width: "42px",
              height: "42px",
              display: "grid",
              placeItems: "center",
              borderRadius: "11px",
              background: "var(--surface-secondary)",
              color: "var(--primary)",
            }}
          >
            <Target size={21} />
          </div>

          <h2 style={{ fontSize: "22px", margin: 0 }}>
            Our Mission
          </h2>
        </div>

        <p
          style={{
            maxWidth: "780px",
            color: "var(--text-secondary)",
            fontSize: "14px",
            lineHeight: 1.9,
            margin: 0,
          }}
        >
          Our mission is to support students by making educational
          content easier to access, understand and organize.
          Study Hub aims to provide a useful digital space for
          independent learning, academic revision and continuous
          improvement.
        </p>
      </section>

      {/* Features */}
      <section style={{ marginBottom: "42px" }}>
        <h2 style={{ fontSize: "22px", margin: "0 0 18px" }}>
          What You Can Find Here
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 235px), 1fr))",
            gap: "15px",
          }}
        >
          {features.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              style={{
                padding: "21px",
                border: "1px solid var(--border)",
                borderRadius: "13px",
                background: "var(--surface)",
              }}
            >
              <div
                style={{
                  width: "43px",
                  height: "43px",
                  display: "grid",
                  placeItems: "center",
                  borderRadius: "11px",
                  background: "var(--surface-secondary)",
                  color: "var(--primary)",
                  marginBottom: "14px",
                }}
              >
                <Icon size={21} />
              </div>

              <h3 style={{ fontSize: "16px", margin: "0 0 8px" }}>
                {title}
              </h3>

              <p
                style={{
                  color: "var(--text-secondary)",
                  fontSize: "13px",
                  lineHeight: 1.7,
                  margin: 0,
                }}
              >
                {description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Principles */}
      <section style={{ marginBottom: "42px" }}>
        <h2 style={{ fontSize: "22px", margin: "0 0 18px" }}>
          Our Principles
        </h2>

        <div style={{ display: "grid", gap: "12px" }}>
          {principles.map(
            ({ icon: Icon, title, description }) => (
              <div
                key={title}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "15px",
                  padding: "17px",
                  border: "1px solid var(--border)",
                  borderRadius: "12px",
                  background: "var(--surface)",
                }}
              >
                <Icon
                  size={21}
                  color="var(--primary)"
                  style={{ flexShrink: 0, marginTop: "2px" }}
                />

                <div>
                  <h3
                    style={{
                      fontSize: "15px",
                      margin: "0 0 5px",
                    }}
                  >
                    {title}
                  </h3>

                  <p
                    style={{
                      color: "var(--text-secondary)",
                      fontSize: "13px",
                      lineHeight: 1.7,
                      margin: 0,
                    }}
                  >
                    {description}
                  </p>
                </div>
              </div>
            )
          )}
        </div>
      </section>

      {/* Closing */}
      <section
        style={{
          padding: "27px",
          textAlign: "center",
          border: "1px solid var(--border)",
          borderRadius: "15px",
          background: "var(--surface-secondary)",
        }}
      >
        <Users
          size={27}
          color="var(--primary)"
          style={{ marginBottom: "10px" }}
        />

        <h2 style={{ fontSize: "21px", margin: "0 0 9px" }}>
          A Space for Learning
        </h2>

        <p
          style={{
            maxWidth: "620px",
            margin: "0 auto",
            color: "var(--text-secondary)",
            fontSize: "13px",
            lineHeight: 1.8,
          }}
        >
          Explore Study Hub, discover useful academic material
          and make your learning journey more organized.
        </p>
      </section>
    </main>
  );
}
