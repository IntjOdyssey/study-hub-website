import { useMemo, useState } from "react";

import {
  ArrowRight,
  BookOpen,
  FileText,
  GraduationCap,
  Laptop,
  Library,
  Search,
  Sparkles,
  Target,
  BookMarked,
  X,
} from "lucide-react";

import { Link } from "react-router-dom";

import { economicsSemesters } from "../data/economicsCurriculum";

import "../styles/home.css";
import "../styles/home/hero.css";
import "../styles/home/quick-access.css";
import "../styles/home/curriculum.css";
import "../styles/home/resources.css";
import "../styles/home/cta.css";
import "../styles/home/responsive.css";

const seasons = ["Fall", "Spring"] as const;

const resources = [
  {
    title: "Study Notes",
    description: "Organized notes and learning material for your Economics courses.",
    icon: <FileText size={22} />,
    tag: "NOTES",
    color: "#6578ed",
    link: "/library",
    action: "Explore notes",
  },
  {
    title: "PDF Materials",
    description: "Browse books, textbooks, lecture notes and academic resources.",
    icon: <Library size={22} />,
    tag: "DOCUMENTS",
    color: "#16a36a",
    link: "/library",
    action: "Open library",
  },
  {
    title: "Study Tools",
    description: "Useful tools to support your learning and study sessions.",
    icon: <Laptop size={22} />,
    tag: "STUDY TOOLS",
    color: "#d99a24",
    link: "/study-tools",
    action: "Explore tools",
  },
];

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [activeSeason, setActiveSeason] =
    useState<"Fall" | "Spring">("Fall");

  const allCourseCount = useMemo(
    () =>
      economicsSemesters.reduce(
        (total, semester) => total + semester.courses.length,
        0
      ),
    []
  );

  const semesterCount = economicsSemesters.length;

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
            <Sparkles size={14} />
            ECONOMICS STUDY HUB
          </div>

          <h1>
            Learn smarter.
            <br />
            <span>Grow faster.</span>
          </h1>

          <p className="hero-description">
            Your personal Economics learning space.
            Explore courses, access academic resources
            and develop the knowledge to move forward.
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

            <Link
              to="/library"
              className="hero-secondary-button"
            >
              Explore library
            </Link>

          </div>

          <div className="hero-note">
            <GraduationCap size={18} />
            <span>Learn at your own pace, anytime.</span>
          </div>

          <div className="home-hero-stats">

            <div className="home-hero-stat">
              <strong>{allCourseCount}+</strong>
              <span>Courses</span>
            </div>

            <div className="home-hero-stat-divider" />

            <div className="home-hero-stat">
              <strong>{semesterCount}</strong>
              <span>Semesters</span>
            </div>

            <div className="home-hero-stat-divider" />

            <div className="home-hero-stat">
              <strong>Free</strong>
              <span>Learning access</span>
            </div>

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
              understand important concepts
              and build your knowledge.
            </p>

            <div className="visual-progress">

              <div>
                <span>Learning journey</span>
                <span>Keep growing</span>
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
              <strong>Keep learning</strong>
              <small>One chapter at a time</small>
            </span>

          </div>

          <div className="floating-note floating-note-two">

            <span className="floating-icon purple">
              <Target size={17} />
            </span>

            <span>
              <strong>Stay focused</strong>
              <small>Move towards your goals</small>
            </span>

          </div>

        </div>

      </section>

      {/* QUICK ACCESS */}

      <section className="home-quick-access">

        <div className="home-section-heading">
          <div>
            <span className="section-overline">
              YOUR LEARNING SPACE
            </span>

            <h2>Everything you need to study</h2>

            <p>
              Jump directly into your learning activities.
            </p>
          </div>
        </div>

        <div className="home-quick-grid">

          <Link to="/subjects" className="home-quick-card">
            <span className="home-quick-icon blue">
              <GraduationCap size={22} />
            </span>

            <span>
              <strong>Subjects</strong>
              <small>Explore your curriculum</small>
            </span>

            <ArrowRight size={17} />
          </Link>

          <Link to="/library" className="home-quick-card">
            <span className="home-quick-icon green">
              <Library size={22} />
            </span>

            <span>
              <strong>Library</strong>
              <small>Books and study materials</small>
            </span>

            <ArrowRight size={17} />
          </Link>

          <Link to="/practice" className="home-quick-card">
            <span className="home-quick-icon purple">
              <BookMarked size={22} />
            </span>

            <span>
              <strong>Practice</strong>
              <small>Test your understanding</small>
            </span>

            <ArrowRight size={17} />
          </Link>

          <Link to="/study-tools" className="home-quick-card">
            <span className="home-quick-icon amber">
              <Laptop size={22} />
            </span>

            <span>
              <strong>Study Tools</strong>
              <small>Useful learning utilities</small>
            </span>

            <ArrowRight size={17} />
          </Link>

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
              YOUR ECONOMICS CURRICULUM
            </span>

            <h2>Explore Economics Courses</h2>

            <p>
              Select your semester and discover your courses.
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
            placeholder="Search course name, code or type..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Search Economics courses"
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear course search"
            >
              <X size={17} />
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
              Try another search term or select another semester.
            </p>

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
              >
                Clear search
              </button>
            )}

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

            <h2>Explore study resources</h2>

            <p>
              Access useful materials and tools for your Economics learning.
            </p>
          </div>

          <Link to="/library" className="home-section-link">
            View library
            <ArrowRight size={17} />
          </Link>

        </div>

        <div className="resources-grid">

          {resources.map((resource) => (

            <Link
              to={resource.link}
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

              <span className="resource-card-action">
                {resource.action}
                <ArrowRight size={16} />
              </span>

            </Link>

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

        <Link to="/subjects" className="home-cta-button">
          Start exploring
          <ArrowRight size={18} />
        </Link>

      </section>

    </div>
  );
}