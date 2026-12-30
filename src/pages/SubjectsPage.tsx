
import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Search, ChevronDown } from "lucide-react";

import { economicsSemesters } from "../data/economicsCurriculum";
import { economicsCourseDetails } from "../data/economicsCourseDetails";
import {
  monetaryEconomicsChapters,
} from "../data/monetaryEconomicsCurriculum";

import { getCourseContentStats } from "../data/courseContentProgress";
import { getChapterTopics } from "../data/chapterContentRegistry";

import "../styles/subjects/course-detail.css";
import "../styles/subjects/subjects-catalogue.css";

function createSlug(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function SubjectsCatalogue() {
  const [search, setSearch] = useState("");
  const [activeSeason, setActiveSeason] = useState<"Fall" | "Spring">("Fall");

  const filteredSemesters = useMemo(() => {
    const query = search.trim().toLowerCase();

    return economicsSemesters
      .filter((semester) => semester.season === activeSeason)
      .map((semester) => ({
        ...semester,
        courses: semester.courses.filter((item) =>
          `${item.code ?? ""} ${item.title} ${item.type}`
            .toLowerCase()
            .includes(query)
        ),
      }))
      .filter((semester) => semester.courses.length > 0);
  }, [search, activeSeason]);

  const visibleCourseCount = filteredSemesters.reduce(
    (total, semester) => total + semester.courses.length,
    0
  );


  return (
    <div className="home-page">

      <section className="subjects-section economics-section" id="subjects">
        <div className="home-section-heading">
          <div>
            <span className="section-overline">BACHELOR OF ECONOMICS</span>
            <h2>Browse courses</h2>
            <p>Select a semester or search by course title and code.</p>
          </div>
          <span className="subject-count">{visibleCourseCount} Courses</span>
        </div>

        <div className="semester-tabs">
          {(["Fall", "Spring"] as const).map((season) => (
            <button
              key={season}
              type="button"
              className={activeSeason === season ? "semester-tab active" : "semester-tab"}
              onClick={() => setActiveSeason(season)}
              aria-pressed={activeSeason === season}
            >
              {season} Semester
            </button>
          ))}
        </div>

        <div className="subject-search">
          <Search size={19} />
          <input
            type="search"
            placeholder="Search courses by name, code or type..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Search courses"
          />
          {search && (
            <button type="button" onClick={() => setSearch("")}>Clear</button>
          )}
        </div>

        {filteredSemesters.length ? (
          <div className="economics-semesters-grid">
            {filteredSemesters.map((semester) => (
              <article className="economics-semester-card" key={semester.number}>
                <div className="economics-semester-heading">
                  <div>
                    <span>{semester.season} Semester</span>
                    <h3>{semester.name}</h3>
                  </div>
                  <span className="semester-course-count">
                    {semester.courses.length} Courses
                  </span>
                </div>

                <div className="economics-course-list">
                  {semester.courses.map((item, index) => {
                    const content = getCourseContentStats(item.title);
                    const status = content.total === 0
                      ? "Outline Pending"
                      : content.available === content.total
                        ? "Content Complete"
                        : content.available > 0
                          ? "In Progress"
                          : "Coming Soon";
                    const statusClass = content.total === 0
                      ? "pending"
                      : content.available === content.total
                        ? "complete"
                        : content.available > 0
                          ? "progress"
                          : "empty";

                    return (
                    <Link
                      key={`${semester.number}-${item.code ?? item.title}-${index}`}
                      to={`/subjects/${createSlug(item.title)}`}
                      className="economics-course-item"
                    >
                      <div className="economics-course-main">
                        <div className="economics-course-labels">
                          <span className={`course-content-status ${statusClass}`}>{status}</span>
                          <span className="course-content-coverage">
                            {content.total > 0
                              ? `${content.available}/${content.total} chapters`
                              : "Content outline pending"}
                          </span>
                          <span className="economics-course-type">{item.type}</span>
                        </div>
                        <div className="economics-course-title-row">
                          <strong>{item.title}</strong>
                          <span className={`course-code-badge${item.code ? "" : " missing"}`}>
                            {item.code || "CODE N/A"}
                          </span>
                          {item.creditHours !== undefined && (
                            <span className="course-credit-hours-badge">{item.creditHours} CH</span>
                          )}
                        </div>
                        {content.total > 0 && (
                          <>
                            <div
                              className="course-content-progress"
                              role="progressbar"
                              aria-label={`${item.title} content availability`}
                              aria-valuemin={0}
                              aria-valuemax={100}
                              aria-valuenow={content.progress}
                            >
                              <span style={{ width: `${content.progress}%` }} />
                            </div>
                            <span className="course-content-detail">
                              {content.available} with content · {content.empty} empty
                            </span>
                          </>
                        )}
                      </div>
                    </Link>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="no-subjects">
            <Search size={27} />
            <h3>No courses found</h3>
            <p>Try a different course name or code.</p>
          </div>
        )}
      </section>


    </div>
  );
}

export default function SubjectsPage() {
  const { subjectId } = useParams();
  const [isCourseOverviewOpen, setIsCourseOverviewOpen] = useState(false);

  
  const semesterCourse = economicsSemesters
    .flatMap((semester) => semester.courses)
    .find((item) => createSlug(item.title) === subjectId);

  const course = semesterCourse
    ? {
        title: semesterCourse.title,
        code: semesterCourse.code,
        creditHours: semesterCourse.creditHours,
      }
    : undefined;

  const details = economicsCourseDetails.find(
    (item) =>
      createSlug(item.title) === subjectId ||
      (!!course?.code && item.code === course.code)
  );


  const isMonetaryEconomics = subjectId === "monetary-economics";

  // /subjects is the course catalogue; /subjects/:subjectId is a course detail.
  if (!subjectId) {
    return <SubjectsCatalogue />;
  }

  if (!course) {
    return (
      <section className="course-detail-page">
        <h1>Course Not Found</h1>
        <Link to="/">Back to Home</Link>
      </section>
    );
  }

  const sourceChapters = isMonetaryEconomics
    ? monetaryEconomicsChapters
    : details?.chapters ?? [];

  // Use Markdown H2 headings as the topic list across all courses.
  // Keep curriculum topics as fallback when a chapter has no Markdown H2 headings.
  const chapters = sourceChapters.map((chapter) => ({
    ...chapter,
    topics: getChapterTopics(
      subjectId ?? "",
      chapter.number,
      chapter.topics
    ),
  }));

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
        <section className="course-content-section course-overview-section">
          <button
            type="button"
            className="course-overview-toggle"
            aria-expanded={isCourseOverviewOpen}
            aria-controls="course-overview-content"
            onClick={() => setIsCourseOverviewOpen((open) => !open)}
          >
            <span className="course-overview-toggle-copy">
              <span className="course-overview-eyebrow">COURSE INFORMATION</span>
              <span className="course-overview-title">Course Overview</span>
              <span className="course-overview-subtitle">
                Description, objectives and learning outcomes
              </span>
            </span>
            <span
              className={`course-overview-chevron${isCourseOverviewOpen ? " is-open" : ""}`}
              aria-hidden="true"
            >
              <ChevronDown size={18} strokeWidth={2.2} />
            </span>
          </button>

          <div
            id="course-overview-content"
            className={`course-overview-content${isCourseOverviewOpen ? " is-open" : ""}`}
            hidden={!isCourseOverviewOpen}
          >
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
          </div>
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
