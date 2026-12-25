
import { Link, useParams } from "react-router-dom";

import { economicsSemesters } from "../data/economicsCurriculum";
import { economicsCourseDetails } from "../data/economicsCourseDetails";
import { economicsOptionalGroups } from "../data/economicsOptionalCourses";
import {
  monetaryEconomicsChapters,
} from "../data/monetaryEconomicsCurriculum";

function createSlug(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function SubjectsPage() {
  const { subjectId } = useParams();

  
  const semesterCourse = economicsSemesters
    .flatMap((semester) => semester.courses)
    .find((item) => createSlug(item.title) === subjectId);

  const optionalCourse = economicsOptionalGroups
    .flatMap((group) => group.courses)
    .find((item) => createSlug(item.title) === subjectId);

  const course = semesterCourse
    ? {
        title: semesterCourse.title,
        code: semesterCourse.code,
        creditHours: semesterCourse.creditHours,
      }
    : optionalCourse
    ? {
        title: optionalCourse.title,
        code: optionalCourse.code,
        creditHours: undefined,
      }
    : undefined;

  const details = economicsCourseDetails.find(
    (item) =>
      createSlug(item.title) === subjectId ||
      (!!course?.code && item.code === course.code)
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

  const chapters = isMonetaryEconomics
    ? monetaryEconomicsChapters
    : details?.chapters ?? [];

  const chapterCount = chapters.length;

  const courseCode = course.code || details?.code || "Economics";

  const courseDescription = isMonetaryEconomics
    ? "Explore monetary theory, the money supply process, central banking, interest rates, inflation and international monetary policy."
    : details?.description ||
      "Explore the course curriculum, chapters and academic resources.";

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
            {course.title.toUpperCase()} COURSE
          </div>

          <h1>{course.title}</h1>

          <p className="premium-course-description">
            {courseDescription}
          </p>

          <div className="premium-course-meta">

            <span>
              <strong>Credit Hours</strong>
              {course.creditHours || details?.creditHours || "—"}
            </span>

            <span>
              <strong>Prerequisite</strong>
              {details?.prerequisite || "Nil"}
            </span>

            <span>
              <strong>Course Chapters</strong>
              {String(chapterCount).padStart(2, "0")}
            </span>

            <span>
              <strong>Study Weeks</strong>
              16
            </span>

          </div>

        </div>

        <div className="premium-hero-decoration" aria-hidden="true">
          <div className="premium-decoration-circle">
            <span>{courseCode.split(" ")[0]}</span>
            <strong>{courseCode.split(" ").slice(1).join(" ") || "COURSE"}</strong>
          </div>
        </div>

      </header>



      {/* COURSE INFORMATION */}

      {details && (
        <section className="course-content-section">

          <h2>Course Overview</h2>

          <p>{details.description}</p>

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
      )}

      {/* COURSE CHAPTERS */}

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
            {String(chapterCount).padStart(2, "0")} Chapters
          </div>

        </div>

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

        ) : (

          <div className="chapter-reading-empty">
            <h2>Chapter Outline Coming Soon</h2>
            <p>
              Chapters and their topics for this course
              will be added here.
            </p>
          </div>

        )}

      </section>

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
