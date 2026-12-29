
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { economicsSemesters } from "../data/economicsCurriculum";
import { economicsCourseDetails } from "../data/economicsCourseDetails";
import { getCourseChapterContent } from "../data/chapterContentRegistry";

import {
  monetaryEconomicsChapters,
  monetaryEconomicsStudyPlan,
} from "../data/monetaryEconomicsCurriculum";

import {
  getChapterTopicProgress,
  getCourseTopicProgress,
  subscribeToTopicProgress,
} from "../data/topicProgress";

function createCourseSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function CourseCurriculumPage() {
  const { subjectId } = useParams();
  const [, setProgressRevision] = useState(0);

  useEffect(
    () => subscribeToTopicProgress(() => setProgressRevision((revision) => revision + 1)),
    []
  );

  const allCourses = economicsSemesters.flatMap(
    (semester) => semester.courses
  );

  const course = allCourses.find(
    (item) => createCourseSlug(item.title) === subjectId
  );

  const details = economicsCourseDetails.find(
    (item) => createCourseSlug(item.title) === subjectId
  );

  const isMonetaryEconomics = subjectId === "monetary-economics";

  const chapters = isMonetaryEconomics
    ? monetaryEconomicsChapters
    : details?.chapters ?? [];

  const courseProgress = getCourseTopicProgress(subjectId ?? "", chapters);

  if (!course) {
    return (
      <main className="premium-curriculum-page">
        <h1>Course Not Found</h1>
        <Link to="/subjects">Back to Courses</Link>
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
        ← Back to {course.title}
      </Link>

      {/* CURRICULUM HERO */}

      <header className="premium-curriculum-hero">

        <div className="premium-curriculum-hero-content">

          <span className="premium-curriculum-eyebrow">
            ACADEMIC COURSE CURRICULUM
          </span>

          <h1>{course.title}</h1>

          <p>
            {details?.description ??
              `Explore the academic curriculum and available learning material for ${course.title}.`}
          </p>

          <div className="premium-curriculum-meta">

            <span>
              <strong>{course.code ?? "COURSE"}</strong>
              Course Code
            </span>

            <span>
              <strong>{course.creditHours ?? "—"}</strong>
              Credit Hours
            </span>

            <span>
              <strong>{chapters.length.toString().padStart(2, "0")}</strong>
              Chapters
            </span>

          </div>

        </div>

        <div className="premium-curriculum-hero-decoration">
          <span>{chapters.length.toString().padStart(2, "0")}</span>
          <small>CHAPTERS</small>
        </div>

      </header>

      {/* COURSE CHAPTERS */}

      <section className="premium-weekly-section">

        <div className="premium-weekly-heading">

          <div>
            <span>COURSE LEARNING CONTENT</span>
            <h2>Course Chapters</h2>
            <p>
              Select an available chapter to open its study material.
            </p>
          </div>

          <div className="premium-weekly-count">
            {chapters.length} Chapters
          </div>

        </div>

        {courseProgress.total > 0 && (
          <div className="course-learning-progress">
            <div className="course-learning-progress-meta">
              <div>
                <strong>Overall Course Progress</strong>
                <span>{courseProgress.completed} of {courseProgress.total} topics completed</span>
              </div>
              <strong>{courseProgress.percentage}%</strong>
            </div>
            <div
              className="course-learning-progress-track"
              role="progressbar"
              aria-label="Overall course topic completion"
              aria-valuemin={0}
              aria-valuemax={courseProgress.total}
              aria-valuenow={courseProgress.completed}
            >
              <span style={{ width: `${courseProgress.percentage}%` }} />
            </div>
          </div>
        )}

        {chapters.length > 0 ? (

          <div className="premium-chapters-grid">

            {chapters.map((chapter) => (

              <Link
                key={chapter.number}
                to={
                  isMonetaryEconomics
                    ? `/subjects/${subjectId}/curriculum/chapters/${chapter.number}`
                    : `/subjects/${subjectId}/chapters/${chapter.number}`
                }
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
                    {chapter.topics.length} syllabus topics
                  </p>

                  {(() => {
                    const progress = getChapterTopicProgress(
                      subjectId ?? "",
                      chapter.number,
                      chapter.topics
                    );
                    return (
                      <div className="course-chapter-progress">
                        <div>
                          <span>{progress.completed}/{progress.total} topics</span>
                          <strong>{progress.percentage}%</strong>
                        </div>
                        <span className="course-chapter-progress-track">
                          <span style={{ width: `${progress.percentage}%` }} />
                        </span>
                      </div>
                    );
                  })()}

                  <span
                    className={`premium-chapter-material-status ${
                      getCourseChapterContent(subjectId ?? "", chapter.number)
                        ? "is-available"
                        : "is-outline"
                    }`}
                  >
                    <span aria-hidden="true" />
                    {getCourseChapterContent(subjectId ?? "", chapter.number)
                      ? "Study material available"
                      : "Syllabus outline available"}
                  </span>

                </div>

                <div className="premium-chapter-footer">
                  <span>Explore Chapter</span>
                  <span>→</span>
                </div>

              </Link>

            ))}

          </div>

        ) : (

          <div className="course-content-section">

            <h3>Chapter Content Coming Soon</h3>

            <p>
              The verified chapter outline and study material for
              this course have not been added yet.
            </p>

          </div>

        )}

      </section>

      {/* MONETARY ECONOMICS WEEKLY PLAN */}

      {isMonetaryEconomics && (

        <section className="premium-weekly-section">

          <div className="premium-weekly-heading">

            <div>
              <span>WEEKLY LEARNING PLAN</span>
              <h2>16-Week Course Schedule</h2>
              <p>
                Explore the existing weekly distribution of
                Monetary Economics topics.
              </p>
            </div>

            <div className="premium-weekly-count">
              16 Weeks
            </div>

          </div>

          <div className="premium-weekly-grid">

            {monetaryEconomicsStudyPlan.map((week) => (

              <article
                key={week.week}
                className="premium-week-card"
              >

                <div className="premium-week-card-header">

                  <div className="premium-week-number">
                    {String(week.week).padStart(2, "0")}
                  </div>

                  <div className="premium-week-heading-text">

                    <span>WEEK {week.week}</span>

                    <h3>{week.focus}</h3>

                  </div>

                </div>

                <Link
                  to={`/subjects/${subjectId}/curriculum/chapters/${week.chapterNumber}`}
                  className="premium-week-chapter"
                >

                  <span>CHAPTER {week.chapterNumber}</span>

                  <strong>{week.chapterTitle}</strong>

                  <span className="premium-week-chapter-arrow">
                    ↗
                  </span>

                </Link>

                <div className="premium-week-topics">

                  <div className="premium-week-topics-heading">
                    <span>WEEKLY TOPICS</span>
                    <span>{week.topics.length} Topics</span>
                  </div>

                  <ul className="premium-week-topic-list">

                    {week.topics.map((topic, index) => (
                      <li key={index}>
                        <span className="premium-week-topic-dot" />
                        {topic}
                      </li>
                    ))}

                  </ul>

                </div>

              </article>

            ))}

          </div>

        </section>

      )}

      {/* COURSE INFORMATION */}

      {details && (

        <section className="course-content-section">

          <h2>Course Information</h2>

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

        </section>

      )}

      {/* BACK TO COURSE */}

      <footer className="premium-curriculum-footer">

        <div className="premium-curriculum-footer-icon">
          ✓
        </div>

        <div>
          <h3>{course.title}</h3>
          <p>
            Return to the course overview to explore its
            available academic resources.
          </p>
        </div>

        <Link to={`/subjects/${subjectId}`}>
          Back to Course →
        </Link>

      </footer>

    </main>
  );
}
