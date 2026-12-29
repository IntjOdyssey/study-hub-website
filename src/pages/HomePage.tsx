import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight, BookOpen, GraduationCap, Laptop, Search,
  Sparkles, Target, Newspaper, X, Calculator, BarChart3,
  RefreshCw, BookMarked,
} from "lucide-react";
import { Link } from "react-router-dom";
import { economicsSemesters } from "../data/economicsCurriculum";
import { getCourseContentStats } from "../data/courseContentProgress";
import { libraryResources } from "../data/libraryResources";
import "../styles/home.css";
import "../styles/home/hero.css";
import "../styles/home/curriculum.css";
import "../styles/home/resources.css";
import "../styles/home/cta.css";
import "../styles/home/responsive.css";
import "../styles/home/live-dashboard.css";
import "../styles/home/home-visual-polish.css";
import "../styles/subjects/subjects-catalogue.css";

type NewsArticle = {
  id: string; title: string; summary?: string; link: string;
  source: string; publishedAt?: string; category: string;
};
type NewsFile = { articles?: NewsArticle[]; fetchedAt?: string; latestArticleAt?: string };

function formatNewsDate(value?: string) {
  if (!value) return "Date unavailable";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Date unavailable";
  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

const seasons = ["Fall", "Spring"] as const;

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [activeSeason, setActiveSeason] = useState<"Fall" | "Spring">("Fall");
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [newsLoading, setNewsLoading] = useState(true);
  const [newsUnavailable, setNewsUnavailable] = useState(false);
  const [obtained, setObtained] = useState("85");
  const [total, setTotal] = useState("100");

  useEffect(() => {
    let active = true;
    const base = import.meta.env.BASE_URL;

    const loadHomeNews = async () => {
      try {
        const [automaticResponse, manualResponse] = await Promise.all([
          fetch(`${base}data/economics-news.json`, { cache: "no-store" }),
          fetch(`${base}data/manual-updates.json`, { cache: "no-store" }),
        ]);
        if (!automaticResponse.ok || !manualResponse.ok) {
          throw new Error("News unavailable");
        }

        const automatic = await automaticResponse.json() as NewsFile;
        const manual = await manualResponse.json() as NewsArticle[];
        const items = [
          ...manual,
          ...(automatic.articles ?? []),
        ]
          .filter((item) => item?.title && item?.link)
          .sort((a, b) =>
            new Date(b.publishedAt ?? 0).getTime() -
            new Date(a.publishedAt ?? 0).getTime()
          );

        if (active) {
          setNews(items);
          setNewsUnavailable(false);
        }
      } catch {
        if (active) setNewsUnavailable(true);
      } finally {
        if (active) setNewsLoading(false);
      }
    };

    void loadHomeNews();
    // Keep the homepage preview in sync with the published news JSON.
    const interval = window.setInterval(() => void loadHomeNews(), 5 * 60 * 1000);

    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, []);

  const filteredSemesters = useMemo(() => {
    const query = search.trim().toLowerCase();
    return economicsSemesters
      .filter((semester) => semester.season === activeSeason)
      .map((semester) => ({
        ...semester,
        courses: semester.courses.filter((course) =>
          `${course.code ?? ""} ${course.title} ${course.type}`.toLowerCase().includes(query)
        ),
      }))
      .filter((semester) => semester.courses.length > 0);
  }, [search, activeSeason]);
  const visibleCourseCount = filteredSemesters.reduce((totalCount, semester) => totalCount + semester.courses.length, 0);
  const libraryPreview = libraryResources.filter((resource) => resource.category === "Books & E-books").slice(0, 4);
  const marks = Number(obtained);
  const maximum = Number(total);
  const validMarks = obtained.trim() !== "" && total.trim() !== "" && Number.isFinite(marks) && Number.isFinite(maximum) && maximum > 0 && marks >= 0 && marks <= maximum;
  const percentage = validMarks ? (marks / maximum) * 100 : null;
  const previewGpa = percentage === null ? null : percentage < 50 ? 0 : Math.min(4, 1 + (percentage - 50) * 0.1);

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

                      <div className="home-course-main">
                        {(() => {
                          const content = getCourseContentStats(course.title);
                          return (
                            <>
                              <div className="economics-course-labels">
                                <span className={`course-content-status ${content.total === 0 ? "pending" : content.available === content.total ? "complete" : content.available > 0 ? "progress" : "empty"}`}>
                                  {content.total === 0 ? "Outline Pending" : content.available === content.total ? "Content Complete" : content.available > 0 ? "In Progress" : "Coming Soon"}
                                </span>
                                <span className="course-content-coverage">
                                  {content.total > 0 ? `${content.available}/${content.total} chapters` : "Content outline pending"}
                                </span>
                                <span className="economics-course-type">{course.type}</span>
                              </div>
                              <div className="economics-course-title-row">
                                <strong>{course.title}</strong>
                                <span className={`course-code-badge${course.code ? "" : " missing"}`}>
                                  {course.code || "CODE N/A"}
                                </span>
                                {course.creditHours !== undefined && (
                                  <span className="course-credit-hours-badge">{course.creditHours} CH</span>
                                )}
                              </div>
                              {content.total > 0 && (
                                <>
                                  <div className="course-content-progress" role="progressbar" aria-label={`${course.title} content availability`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={content.progress}>
                                    <span style={{ width: `${content.progress}%` }} />
                                  </div>
                                  <span className="course-content-detail">{content.available} with content · {content.empty} empty</span>
                                </>
                              )}
                            </>
                          );
                        })()}
                      </div>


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

      {/* LIVE STUDY HUB PREVIEWS */}
      <section className="home-live-dashboard">
        <div className="home-section-heading live-dashboard-heading">
          <div>
            <span className="section-overline">EXPLORE STUDY HUB</span>
            <h2>Live previews from your learning space</h2>
            <p>Open a tool or continue exploring using content already available across Study Hub.</p>
          </div>
        </div>

        <div className="live-preview-grid">
          <article className="live-preview-card econometrics-preview">
            <div className="live-preview-topline"><span className="live-preview-icon"><BarChart3 size={20} /></span><span className="live-preview-kicker">ECONOMETRICS LAB</span></div>
            <h3>Explore economic data</h3>
            <p>Work with the Lab's sample dataset and move from descriptive statistics to regression and diagnostics.</p>
            <div className="econ-mini-chart" aria-label="Sample GDP growth values from 2019 to 2024">
              {[56, 8, 93, 100, 47, 50].map((height, index) => <span key={index} style={{ height: `${Math.max(8, height)}%` }}><i>{2019 + index}</i></span>)}
            </div>
            <div className="preview-tags"><span>Descriptive</span><span>OLS Regression</span><span>Time Series</span></div>
            <Link to="/econometrics-lab" className="live-preview-link">Open Econometrics Lab <ArrowRight size={16} /></Link>
          </article>

          <article className="live-preview-card gpa-preview">
            <div className="live-preview-topline"><span className="live-preview-icon"><Calculator size={20} /></span><span className="live-preview-kicker">GPA CALCULATOR</span></div>
            <h3>Try a quick grade estimate</h3>
            <p>Same 4.00-scale marks conversion used by the Study Tools GPA calculator.</p>
            <div className="gpa-preview-fields">
              <label>Obtained marks<input type="number" min="0" value={obtained} onChange={(event) => setObtained(event.target.value)} /></label>
              <label>Total marks<input type="number" min="1" value={total} onChange={(event) => setTotal(event.target.value)} /></label>
            </div>
            <div className="gpa-preview-result"><span>{percentage === null ? "Enter valid marks" : `${percentage.toFixed(1)}%`}</span><strong>{previewGpa === null ? "—" : `${previewGpa.toFixed(2)} / 4.00`}</strong></div>
            <small className="preview-note">Estimate only; full calculator supports courses, credit hours and 8 semesters.</small>
            <Link to="/study-tools" className="live-preview-link">Open GPA Calculator <ArrowRight size={16} /></Link>
          </article>

          <article className="live-preview-card updates-preview">
            <div className="live-preview-topline"><span className="live-preview-icon"><Newspaper size={20} /></span><span className="live-preview-kicker">ECONOMICS UPDATES</span></div>
            <h3>Latest economics updates</h3>
            {newsLoading ? <p className="preview-state"><RefreshCw size={15} /> Loading published updates…</p> : news.length ? <div className="preview-news-list">{news.slice(0, 3).map((item, index) => <a href={item.link} target="_blank" rel="noreferrer" key={item.id || `${item.title}-${index}`}><span>{item.category || "Economics"}</span><strong>{item.title}</strong><small>{item.source || "Source not specified"} · {formatNewsDate(item.publishedAt)}</small></a>)}</div> : <p className="preview-state">{newsUnavailable ? "Updates are currently unavailable. Visit the updates page to retry." : "No published updates are available right now."}</p>}
            <Link to="/practice" className="live-preview-link">View Economics Updates <ArrowRight size={16} /></Link>
          </article>

          <article className="live-preview-card library-preview">
            <div className="live-preview-topline"><span className="live-preview-icon"><BookMarked size={20} /></span><span className="live-preview-kicker">ACADEMIC LIBRARY</span></div>
            <h3>Browse library resources</h3>
            <p>Preview items from the existing Study Hub catalogue.</p>
            <div className="preview-library-books">
              {libraryPreview.map((resource) => (
                <Link
                  to="/library"
                  className="preview-library-book"
                  key={resource.id}
                  aria-label={`Explore ${resource.title} in Academic Library`}
                >
                  <div
                    className={`preview-book-cover preview-book-cover-${resource.cover.style}`}
                    style={{ background: resource.cover.background }}
                    aria-label={`Designed cover for ${resource.title}`}
                  >
                    <div className="preview-book-decoration preview-book-decoration-one" />
                    <div className="preview-book-decoration preview-book-decoration-two" />
                    <div className="preview-book-inner">
                      <span className="preview-book-label" style={{ color: resource.cover.accent }}>
                        {resource.cover.label}
                      </span>
                      <div className="preview-book-main">
                        <span className="preview-book-line" style={{ background: resource.cover.accent }} />
                        <strong>{resource.cover.shortTitle}</strong>
                        <span className="preview-book-line preview-book-line-short" style={{ background: resource.cover.accent }} />
                      </div>
                      <div className="preview-book-bottom">
                        <span>{resource.author}</span>
                        <small>STUDY HUB</small>
                      </div>
                    </div>
                    <span className="preview-book-spine" />
                  </div>
                  <strong className="preview-library-book-title">{resource.title}</strong>
                  <small className="preview-library-book-subject">{resource.subject}</small>
                </Link>
              ))}
            </div>
            <Link to="/library" className="live-preview-link">Explore Academic Library <ArrowRight size={16} /></Link>
          </article>

          <article className="live-preview-card tools-preview">
            <div className="live-preview-topline"><span className="live-preview-icon"><Laptop size={20} /></span><span className="live-preview-kicker">STUDY TOOLS</span></div>
            <h3>Utilities for academic work</h3>
            <p>Use the tools already included in Study Hub to support calculations, research and writing.</p>
            <div className="preview-tool-pills"><span>GPA / CGPA</span><span>Research notes</span><span>Text tools</span><span>Economics tools</span></div>
            <Link to="/study-tools" className="live-preview-link">Explore Study Tools <ArrowRight size={16} /></Link>
          </article>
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
