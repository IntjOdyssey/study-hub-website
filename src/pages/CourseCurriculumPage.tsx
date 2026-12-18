
import { Link, useParams } from "react-router-dom";

import {
  monetaryEconomicsStudyPlan,
} from "../data/monetaryEconomicsCurriculum";

export default function CourseCurriculumPage() {
  const { subjectId } = useParams();

  if (subjectId !== "monetary-economics") {
    return (
      <main className="premium-curriculum-page">
        <h1>Curriculum Not Found</h1>
        <Link to="/">Back to Home</Link>
      </main>
    );
  }

  return (
    <main className="premium-curriculum-page">

      {/* BACK NAVIGATION */}

      <Link
        to={`/subjects/${subjectId}`}
        className="premium-curriculum-back"
      >
        ← Back to Monetary Economics
      </Link>

      {/* CURRICULUM HERO */}

      <header className="premium-curriculum-hero">

        <div className="premium-curriculum-hero-content">

          <span className="premium-curriculum-eyebrow">
            ACADEMIC STUDY PLAN
          </span>

          <h1>16-Week Course Curriculum</h1>

          <p>
            Complete weekly distribution of topics for
            Monetary Economics.
          </p>

          <div className="premium-curriculum-meta">

            <span>
              <strong>08</strong>
              Chapters
            </span>

            <span>
              <strong>16</strong>
              Study Weeks
            </span>

            <span>
              <strong>01</strong>
              Semester Plan
            </span>

          </div>

        </div>

        <div className="premium-curriculum-hero-decoration">
          <span>16</span>
          <small>WEEKS</small>
        </div>

      </header>

      {/* WEEKLY OUTLINE HEADING */}

      <section className="premium-weekly-section">

        <div className="premium-weekly-heading">

          <div>
            <span>WEEKLY LEARNING PLAN</span>
            <h2>Course Schedule</h2>
            <p>
              Explore the topics covered in each week.
              Expand any week to see its complete topic list.
            </p>
          </div>

          <div className="premium-weekly-count">
            16 Weeks
          </div>

        </div>

        {/* WEEKLY TIMELINE */}

        <div className="premium-weekly-grid">

          {monetaryEconomicsStudyPlan.map((week) => (

            <article
              key={week.week}
              className="premium-week-card"
            >

              {/* WEEK HEADER */}

              <div className="premium-week-card-header">

                <div className="premium-week-number">
                  {String(week.week).padStart(2, "0")}
                </div>

                <div className="premium-week-heading-text">

                  <span>
                    WEEK {week.week}
                  </span>

                  <h3>{week.focus}</h3>

                </div>

              </div>

              {/* CHAPTER INFORMATION */}

              <Link
                to={`/subjects/${subjectId}/curriculum/chapters/${week.chapterNumber}`}
                className="premium-week-chapter"
              >

                <span>
                  CHAPTER {week.chapterNumber}
                </span>

                <strong>{week.chapterTitle}</strong>

                <span className="premium-week-chapter-arrow">
                  ↗
                </span>

              </Link>

              {/* TOPIC SUMMARY */}

              <div className="premium-week-topics">

                <div className="premium-week-topics-heading">
                  <span>WEEKLY TOPICS</span>

                  <span>
                    {week.topics.length} Topics
                  </span>
                </div>

                <ul className="premium-week-topic-list">

                  {week.topics.slice(0, 2).map((topic, index) => (
                    <li key={index}>
                      <span className="premium-week-topic-dot" />
                      {topic}
                    </li>
                  ))}

                </ul>

                {/* EXPAND REMAINING TOPICS */}

                {week.topics.length > 2 && (
                  <details className="premium-week-details">

                    <summary>
                      <span className="premium-expand-label">
                        <span className="premium-expand-show">
                          View all {week.topics.length} topics
                        </span>

                        <span className="premium-expand-hide">
                          Hide extra topics
                        </span>
                      </span>

                      <span className="premium-week-details-arrow">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="m6 9 6 6 6-6"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </summary>

                    <ul className="premium-week-topic-list premium-week-extra-topics">

                      {week.topics.slice(2).map((topic, index) => (
                        <li key={index}>
                          <span className="premium-week-topic-dot" />
                          {topic}
                        </li>
                      ))}

                    </ul>

                  </details>
                )}

              </div>

            </article>

          ))}

        </div>

      </section>

      {/* END NOTE */}

      <footer className="premium-curriculum-footer">

        <div className="premium-curriculum-footer-icon">
          ✓
        </div>

        <div>
          <h3>Complete Course Outline</h3>
          <p>
            All 16 weeks of the Monetary Economics course
            are distributed across 8 chapters.
          </p>
        </div>

      </footer>

    </main>
  );
}
