
import { useMemo, useState } from "react";

import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  FileText,
  GraduationCap,
  Laptop,
  Library,
  Search,
} from "lucide-react";

import { Link } from "react-router-dom";

import { economicsSemesters } from "../data/economicsCurriculum";
import { economicsOptionalGroups } from "../data/economicsOptionalCourses";

import "../styles/home.css";

const seasons = ["Fall", "Spring"] as const;

const resources = [
  {
    title: "Study Notes",
    description: "Organized notes for your Economics courses.",
    icon: <FileText size={21} />,
    tag: "NOTES",
    color: "#6578ed",
  },
  {
    title: "PDF Materials",
    description: "Downloadable Economics learning materials.",
    icon: <Library size={21} />,
    tag: "DOCUMENTS",
    color: "#16a36a",
  },
  {
    title: "Reference Links",
    description: "Useful Economics learning websites.",
    icon: <Laptop size={21} />,
    tag: "WEB RESOURCES",
    color: "#d99a24",
  },
];

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [optionalCoursesOpen, setOptionalCoursesOpen] = useState(false);
  const [activeSeason, setActiveSeason] =
    useState<"Fall" | "Spring">("Fall");

  const filteredSemesters = useMemo(() => {
    const query = search.trim().toLowerCase();

    return economicsSemesters
      .filter((semester) => semester.season === activeSeason)
      .map((semester) => ({
        ...semester,
        courses: semester.courses.filter((course) =>
          `${course.code ?? ""} ${course.title} ${course.type}`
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

      {/* HERO SECTION */}

      <section className="hero-section">

        <div className="hero-content">

          <div className="hero-eyebrow">
            <span className="hero-eyebrow-dot" />
            ECONOMICS STUDY HUB
          </div>

          <h1>
            Learn smarter.
            <br />
            <span>Grow faster.</span>
          </h1>

          <p className="hero-description">
            Your personal Economics learning space.
            Explore courses, access study materials
            and build your knowledge.
            Your learning journey starts here.
          </p>

          <div className="hero-buttons">

            <button
              type="button"
              className="hero-primary-button"
              onClick={() =>
                document.getElementById("subjects")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
            >
              Explore courses
              <ArrowRight size={18} />
            </button>

            <button
              type="button"
              className="hero-secondary-button"
              onClick={() =>
                document.getElementById("resources")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
            >
              Study resources
            </button>

          </div>

          <div className="hero-note">
            <GraduationCap size={17} />
            <span>Learn at your own pace, anytime.</span>
          </div>

        </div>

        <div className="hero-visual">

          <div className="visual-glow" />

          <div className="visual-card main-visual-card">

            <div className="visual-card-header">
              <span className="visual-label">
                YOUR STUDY SPACE
              </span>

              <span className="visual-live-dot" />
            </div>

            <div className="visual-book-icon">
              <BookOpen size={35} />
            </div>

            <h2>Knowledge starts here.</h2>

            <p>
              Explore Economics courses,
              study important concepts
              and build your knowledge.
            </p>

            <div className="visual-progress">

              <div>
                <span>Learning journey</span>
                <span>Keep going</span>
              </div>

              <div className="visual-progress-track">
                <div />
              </div>

            </div>

          </div>

          <div className="floating-note floating-note-one">

            <span className="floating-icon green">
              <BookOpen size={16} />
            </span>

            <span>
              <strong>Learn</strong>
              <small>One chapter at a time</small>
            </span>

          </div>

          <div className="floating-note floating-note-two">

            <span className="floating-icon purple">
              <GraduationCap size={17} />
            </span>

            <span>
              <strong>Stay focused</strong>
              <small>Reach your goals</small>
            </span>

          </div>

        </div>

      </section>


      {/* SUBJECT SECTION */}

      <section
        className="subjects-section economics-section"
        id="subjects"
      >

        <div className="home-section-heading">

          <div>
            <span className="section-overline">
              ECONOMICS STUDY HUB
            </span>

            <h2>Explore Economics Courses</h2>

            <p>
              Select your semester and explore your courses.
            </p>
          </div>

          <span className="subject-count">
            {visibleCourseCount} Courses
          </span>

        </div>


        {/* SEMESTER TABS */}

        <div className="semester-tabs">

          {seasons.map((season) => (
            <button
              key={season}
              type="button"
              className={
                activeSeason === season
                  ? "semester-tab active"
                  : "semester-tab"
              }
              onClick={() => setActiveSeason(season)}
            >
              {season} Semester
            </button>
          ))}

        </div>


        {/* COURSE SEARCH */}

        <div className="subject-search">

          <Search size={19} />

          <input
            type="search"
            placeholder="Search Economics courses..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Search Economics courses"
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
            >
              Clear
            </button>
          )}

        </div>


        {/* SEMESTER COURSES */}

        {filteredSemesters.length > 0 ? (

          <div className="economics-semesters-grid">

            {filteredSemesters.map((semester) => (

              <div
                className="economics-semester-card"
                key={semester.number}
              >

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

                  {semester.courses.map((course, index) => (

                    <Link
                      to={`/subjects/${course.title
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")
                        .replace(/(^-|-$)/g, "")}`}
                      className="economics-course-item"
                      key={`${semester.number}-${course.code ?? course.title}-${index}`}
                    >

                      <div>

                        <strong>{course.title}</strong>

                        {course.code && (
                          <small>{course.code}</small>
                        )}

                        <span className="economics-course-type">
                          {course.type}
                        </span>

                      </div>

                      {course.creditHours !== undefined && (
                        <span className="course-credit-hours">
                          {course.creditHours} CH
                        </span>
                      )}

                    </Link>

                  ))}

                </div>

              </div>

            ))}

          </div>

        ) : (

          <div className="no-subjects">
            <Search size={27} />

            <h3>No courses found</h3>

            <p>
              Try another search term.
            </p>
          </div>

        )}

      </section>

      {/* OPTIONAL ECONOMICS COURSES SECTION */}

      <section
        className="section optional-courses-section"
        id="optional-courses"
      >
        <button
          type="button"
          className="optional-section-toggle"
          onClick={() => setOptionalCoursesOpen((prev) => !prev)}
          aria-expanded={optionalCoursesOpen}
          aria-controls="optional-courses-content"
        >
          <div className="optional-toggle-content">
            <div className="optional-toggle-icon">
              <BookOpen size={22} />
            </div>

            <div className="section-heading">
              <span className="section-eyebrow">
                EXPLORE MORE
              </span>

              <h2>Optional Economics Courses</h2>

              <p>
                Explore optional courses grouped by their areas of specialization.
              </p>
            </div>
          </div>

          <div className="optional-toggle-action">
            <span>
              {optionalCoursesOpen ? "Hide courses" : "Explore courses"}
            </span>

            <ChevronDown
              className={
                optionalCoursesOpen
                  ? "optional-chevron open"
                  : "optional-chevron"
              }
              size={20}
            />
          </div>
        </button>

        {optionalCoursesOpen && (
          <div
            className="optional-groups-grid"
            id="optional-courses-content"
          >
            {economicsOptionalGroups.map((group) => (
              <div
                className="optional-group-card"
                key={group.name}
              >
                <h3>{group.name}</h3>

                <div className="optional-course-list">
                  {group.courses.map((course) => (
                    <Link
                      to={`/subjects/${course.title
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")
                        .replace(/(^-|-$)/g, "")}`}
                      className="optional-course-tile"
                      key={course.title}
                    >
                      <div>
                        <strong>{course.title}</strong>

                        {course.code && (
                          <small>{course.code}</small>
                        )}
                      </div>
                    </Link>

                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>




      {/* RESOURCES SECTION */}

      <section
        className="resources-section"
        id="resources"
      >

        <div className="home-section-heading">

          <div>
            <span className="section-overline">
              LEARN BEYOND THE CLASSROOM
            </span>

            <h2>Study resources</h2>

            <p>
              Useful materials to support your Economics learning.
            </p>
          </div>

        </div>

        <div className="resources-grid">

          {resources.map((resource) => (

            <div
              className="resource-card"
              key={resource.title}
            >

              <div
                className="resource-icon"
                style={{
                  color: resource.color,
                  backgroundColor: `${resource.color}18`,
                }}
              >
                {resource.icon}
              </div>

              <span className="resource-tag">
                {resource.tag}
              </span>

              <h3>{resource.title}</h3>

              <p>{resource.description}</p>

            </div>

          ))}

        </div>

      </section>


      {/* BOTTOM CTA */}

      <section className="home-cta">

        <div>
          <span>YOUR JOURNEY, YOUR PACE</span>

          <h2>Make every study session count.</h2>

          <p>
            Stay curious. Keep learning. Keep growing.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            document.getElementById("subjects")?.scrollIntoView({
              behavior: "smooth",
            })
          }
        >
          Start exploring
          <ArrowRight size={18} />
        </button>

      </section>

    </div>
  );
}
