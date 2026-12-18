
import { Link, useParams } from "react-router-dom";
import { economicsSemesters } from "../data/economicsCurriculum";
import { economicsCourseDetails } from "../data/economicsCourseDetails";
import { monetaryEconomicsChapters } from "../data/monetaryEconomicsCurriculum";

function createSlug(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function SubjectsPage() {
  const { subjectId } = useParams();

  const course = economicsSemesters
    .flatMap((semester) => semester.courses)
    .find((item) => createSlug(item.title) === subjectId);

  const details = economicsCourseDetails.find(
    (item) => createSlug(item.title) === subjectId
  );

  const isMonetaryEconomics = subjectId === "monetary-economics";

  if (!course) {
    return (
      <section className="course-detail-page">
        <h1>Course Not Found</h1>
        <Link to="/">Back to Home</Link>
      </section>
    );
  }

  return (
    <main className="premium-course-page">

      {/* BACK NAVIGATION */}

      <Link to="/" className="premium-course-back">
        <span>←</span>
        Back to Courses
      </Link>

      {/* COURSE HERO */}

      <header className="premium-course-hero">

        <div className="premium-hero-content">

          <div className="premium-course-eyebrow">
            <span className="premium-eyebrow-dot" />
            ECONOMICS COURSE
          </div>

          <h1>{course.title}</h1>

          <p className="premium-course-description">
            {isMonetaryEconomics
              ? "Explore monetary theory, the money supply process, central banking, interest rates, inflation and international monetary policy."
              : details?.description ||
                "Explore the course curriculum, chapters and academic resources."}
          </p>

          <div className="premium-course-meta">
            <span>
              <strong>Course Code</strong>
              {course.code || "Economics"}
            </span>

            {course.creditHours && (
              <span>
                <strong>Credit Hours</strong>
                {course.creditHours}
              </span>
            )}

            <span>
              <strong>Subject</strong>
              Economics
            </span>
          </div>

        </div>

        <div className="premium-hero-decoration" aria-hidden="true">
          <div className="premium-decoration-circle">
            <span>ECON</span>
            <strong>312</strong>
            <small>MONETARY</small>
          </div>
        </div>

      </header>

      {/* MONETARY ECONOMICS PAGE */}

      {isMonetaryEconomics && (
        <>

          {/* COURSE OVERVIEW STATS */}

          <section className="premium-course-stats">

            <article className="premium-stat-card">
              <div className="premium-stat-icon blue">01</div>
              <div>
                <strong>08</strong>
                <span>Course Chapters</span>
              </div>
            </article>

            <article className="premium-stat-card">
              <div className="premium-stat-icon purple">16</div>
              <div>
                <strong>16</strong>
                <span>Study Weeks</span>
              </div>
            </article>

            <article className="premium-stat-card">
              <div className="premium-stat-icon green">✓</div>
              <div>
                <strong>100%</strong>
                <span>Course Coverage</span>
              </div>
            </article>

          </section>

          {/* CURRICULUM CARD */}

          <section className="premium-curriculum-section">

            <div className="premium-section-heading">
              <div>
                <span className="premium-section-label">COURSE PLAN</span>
                <h2>Course Curriculum</h2>
                <p>
                  Explore the complete 16-week course schedule and
                  weekly distribution of topics.
                </p>
              </div>

              <div className="premium-section-icon">
                <span>▦</span>
              </div>
            </div>

            <Link
              to={`/subjects/${subjectId}/curriculum`}
              className="premium-curriculum-card"
            >

              <div className="premium-curriculum-icon">
                <span>16</span>
                <small>WEEKS</small>
              </div>

              <div className="premium-curriculum-info">
                <span className="premium-card-label">
                  COMPLETE STUDY PLAN
                </span>

                <h3>View Complete Curriculum</h3>

                <p>
                  Access all 16 weeks of topics and the complete
                  academic course outline.
                </p>
              </div>

              <div className="premium-card-arrow">
                →
              </div>

            </Link>

          </section>

          {/* CHAPTERS SECTION */}

          <section className="premium-chapters-section" id="chapters">

            <div className="premium-section-heading">

              <div>
                <span className="premium-section-label">
                  LEARNING MATERIAL
                </span>

                <h2>Course Chapters</h2>

                <p>
                  Select a chapter to explore its topics and study material.
                </p>
              </div>

              <div className="premium-chapter-count">
                08 Chapters
              </div>

            </div>

            <div className="premium-chapters-grid">

              {monetaryEconomicsChapters.map((chapter) => (

                <Link
                  key={chapter.number}
                  to={`/subjects/${subjectId}/curriculum/chapters/${chapter.number}`}
                  className="premium-chapter-card"
                >

                  <div className="premium-chapter-top">

                    <span className="premium-chapter-number">
                      {String(chapter.number).padStart(2, "0")}
                    </span>

                    <span className="premium-chapter-arrow">
                      ↗
                    </span>

                  </div>

                  <div className="premium-chapter-content">

                    <span className="premium-chapter-label">
                      CHAPTER {chapter.number}
                    </span>

                    <h3>{chapter.title}</h3>

                    <p>
                      {chapter.topics.length} topics covered
                    </p>

                  </div>

                  <div className="premium-chapter-footer">
                    <span>Explore Chapter</span>
                    <span>→</span>
                  </div>

                </Link>

              ))}

            </div>

          </section>

        </>
      )}

      {/* OTHER ECONOMICS COURSES */}

      {!isMonetaryEconomics && details && (
        <>

          <section className="course-content-section">
            <h2>Course Curriculum</h2>

            <p>{details.description}</p>

            <div className="course-info-grid">

              <div>
                <strong>Course Code</strong>
                <span>{details.code}</span>
              </div>

              <div>
                <strong>Credit Hours</strong>
                <span>{details.creditHours}</span>
              </div>

              <div>
                <strong>Contact Hours</strong>
                <span>{details.contactHours}</span>
              </div>

              <div>
                <strong>Prerequisite</strong>
                <span>{details.prerequisite}</span>
              </div>

            </div>

            <h3>Course Objectives</h3>

            <ul>
              {details.objectives.map((objective, index) => (
                <li key={index}>{objective}</li>
              ))}
            </ul>

            <h3>Course Learning Outcomes</h3>

            <ul>
              {details.learningOutcomes.map((outcome, index) => (
                <li key={index}>{outcome}</li>
              ))}
            </ul>

          </section>

          <section className="course-content-section" id="chapters">

            <h2>Chapters</h2>

            <div className="course-chapters-list">

              {details.chapters.map((chapter) => (
                <Link
                  key={chapter.number}
                  to={`/subjects/${subjectId}/chapters/${chapter.number}`}
                  className="course-chapter-card"
                >

                  <div className="course-chapter-card-info">
                    <span>CHAPTER {chapter.number}</span>
                    <h3>{chapter.title}</h3>
                    <p>{chapter.topics.length} Topics</p>
                  </div>

                  <span className="chapter-open-icon">→</span>

                </Link>
              ))}

            </div>

          </section>

        </>
      )}

      {!isMonetaryEconomics && !details && (
        <div className="course-content-section">
          <h2>Course Curriculum</h2>
          <p>
            The HEC curriculum and chapter details for this course
            will be added soon.
          </p>
        </div>
      )}

      {/* PAST PAPERS */}

      <section className="premium-resource-section" id="past-papers">
        <div className="premium-resource-icon">▤</div>

        <div>
          <h3>Past Papers</h3>
          <p>
            Previous examination papers and practice material
            will be available here.
          </p>
        </div>

        <span>Coming Soon</span>
      </section>

      {/* REFERENCE MATERIALS */}

      <section className="premium-resource-section" id="references">
        <div className="premium-resource-icon">▣</div>

        <div>
          <h3>Reference Materials</h3>
          <p>
            Recommended books, research material and additional
            academic resources.
          </p>
        </div>

        <span>Coming Soon</span>
      </section>

    </main>
  );
}
