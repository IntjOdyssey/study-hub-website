
import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { BookOpen, ChevronDown, GraduationCap, Search } from "lucide-react";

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

function SubjectsCatalogue() {
  const [search, setSearch] = useState("");
  const [activeSeason, setActiveSeason] = useState<"Fall" | "Spring">("Fall");
  const [optionalCoursesOpen, setOptionalCoursesOpen] = useState(false);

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

  const totalCourses = economicsSemesters.reduce(
    (total, semester) => total + semester.courses.length,
    0
  );

  return (
    <div className="home-page">
      <section className="hero-section subjects-catalogue-hero">
        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-dot" />
            STUDY HUB COURSE CATALOGUE
          </div>

          <h1>
            Explore your
            <br />
            <span>learning path.</span>
          </h1>

          <p className="hero-description">
            Browse the Economics curriculum semester by semester.
            Find course outlines, chapters and learning materials
            in one organized place.
          </p>

          <div className="hero-note">
            <GraduationCap size={17} />
            <span>{totalCourses} curriculum courses across 8 semesters</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-glow" />
          <div className="visual-card main-visual-card">
            <div className="visual-card-header">
              <span className="visual-label">YOUR ACADEMIC LIBRARY</span>
              <span className="visual-live-dot" />
            </div>
            <div className="visual-book-icon">
              <BookOpen size={35} />
            </div>
            <h2>Every course, organized.</h2>
            <p>
              Choose a semester, find your subject and continue
              directly to its learning resources.
            </p>
            <div className="visual-progress">
              <div>
                <span>Study smarter</span>
                <span>Stay on track</span>
              </div>
              <div className="visual-progress-track"><div /></div>
            </div>
          </div>
          <div className="floating-note floating-note-one">
            <span className="floating-icon green"><BookOpen size={16} /></span>
            <span><strong>Explore</strong><small>Semester by semester</small></span>
          </div>
          <div className="floating-note floating-note-two">
            <span className="floating-icon purple"><GraduationCap size={17} /></span>
            <span><strong>Learn</strong><small>One course at a time</small></span>
          </div>
        </div>
      </section>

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
                  {semester.courses.map((item, index) => (
                    <Link
                      key={`${semester.number}-${item.code ?? item.title}-${index}`}
                      to={`/subjects/${createSlug(item.title)}`}
                      className="economics-course-item"
                    >
                      <div>
                        <strong>{item.title}</strong>
                        {item.code && <small>{item.code}</small>}
                        <span className="economics-course-type">{item.type}</span>
                      </div>
                      {item.creditHours !== undefined && (
                        <span className="course-credit-hours">{item.creditHours} CH</span>
                      )}
                    </Link>
                  ))}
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

      <section className="section optional-courses-section" id="optional-courses">
        <button
          type="button"
          className="optional-section-toggle"
          onClick={() => setOptionalCoursesOpen((open) => !open)}
          aria-expanded={optionalCoursesOpen}
          aria-controls="optional-courses-content"
        >
          <div className="optional-toggle-content">
            <div className="optional-toggle-icon"><BookOpen size={22} /></div>
            <div className="section-heading">
              <span className="section-eyebrow">SPECIALIZATION</span>
              <h2>Optional Economics Courses</h2>
              <p>Explore additional courses grouped by specialization.</p>
            </div>
          </div>
          <div className="optional-toggle-action">
            <span>{optionalCoursesOpen ? "Hide courses" : "Explore courses"}</span>
            <ChevronDown
              className={optionalCoursesOpen ? "optional-chevron open" : "optional-chevron"}
              size={20}
            />
          </div>
        </button>

        {optionalCoursesOpen && (
          <div className="optional-groups-grid" id="optional-courses-content">
            {economicsOptionalGroups.map((group) => (
              <article className="optional-group-card" key={group.name}>
                <h3>{group.name}</h3>
                <div className="optional-course-list">
                  {group.courses.map((item) => (
                    <Link
                      className="optional-course-item"
                      key={item.title}
                      to={`/subjects/${createSlug(item.title)}`}
                    >
                      <div>
                        <strong>{item.title}</strong>
                        {item.code && <small>{item.code}</small>}
                      </div>
                      <span aria-hidden="true">↗</span>
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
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
