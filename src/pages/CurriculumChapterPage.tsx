import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";

import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import remarkDirective from "remark-directive";
import rehypeKatex from "rehype-katex";
import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";
import "katex/dist/katex.min.css";

import SimulationRenderer from "../components/simulations/SimulationRenderer";
import PdfViewer from "../components/simulations/PdfViewer";

import {
  getMonetaryChapter,
  monetaryEconomicsChapters,
} from "../data/monetaryEconomicsCurriculum";

import { getMonetaryChapterContent } from "../data/monetaryChapterContent";

/* Clean Markdown heading text */
function cleanHeadingText(text: string): string {
  return text
    .replace(/[`*_~]/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .trim();
}

/* Create URL-friendly heading IDs */
function createHeadingSlug(text: string): string {
  return cleanHeadingText(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/* Extract text from React children */
function getHeadingText(value: any): string {
  if (typeof value === "string" || typeof value === "number") {
    return String(value);
  }

  if (Array.isArray(value)) {
    return value.map(getHeadingText).join("");
  }

  if (value && typeof value === "object" && "props" in value) {
    return getHeadingText(value.props.children);
  }

  return "";
}

/* Extract H2 and H3 headings for Table of Contents */
function extractChapterHeadings(content: string) {
  const usedIds = new Map<string, number>();

  return content
    .split("\n")
    .filter((line) => /^#{2,3}\s+/.test(line))
    .map((line) => {
      const level = line.startsWith("###") ? 3 : 2;

      const text = cleanHeadingText(
        line.replace(/^#{2,3}\s+/, "").trim()
      );

      const baseId = createHeadingSlug(text);
      const count = usedIds.get(baseId) ?? 0;

      usedIds.set(baseId, count + 1);

      return {
        level,
        text,
        id: count === 0 ? baseId : `${baseId}-${count + 1}`,
      };
    });
}

/* Convert Markdown directives into renderable HTML divs */
function remarkCallouts() {
  return (tree: any) => {
    function transform(node: any) {
      if (
        node.type === "containerDirective" ||
        node.type === "leafDirective"
      ) {
        const attributes = node.attributes ?? {};

        node.data = node.data ?? {};
        node.data.hName = "div";
        node.data.hProperties = {
          className: [`directive-${node.name}`],
          ...attributes,
        };
      }

      if (Array.isArray(node.children)) {
        node.children.forEach(transform);
      }
    }

    transform(tree);
  };
}

/* Render custom Markdown components */
function DirectiveRenderer({
  className = "",
  children,
  id,
  title,
  subtitle,
  src,
  side,
  year,
  period,
  layout,
  ...props
}: any) {
  const classes = String(className).split(" ");

  const directiveClass = classes.find((name) =>
    name.startsWith("directive-")
  );

  const directive = directiveClass?.replace("directive-", "");

  if (!directive) {
    return (
      <div className={className} {...props}>
        {children}
      </div>
    );
  }

  if (directive === "simulation") {
    return <SimulationRenderer id={id ?? ""} />;
  }

  if (directive === "pdf") {
    return (
      <PdfViewer
        src={src ?? ""}
        title={title ?? "Chapter PDF"}
      />
    );
  }

  /* Callout boxes */
  if (
    directive === "note" ||
    directive === "important" ||
    directive === "warning" ||
    directive === "definition" ||
    directive === "question" ||
    directive === "discussion" ||
    directive === "mcq"
  ) {
    const labels: Record<string, string> = {
      note: "NOTE",
      important: "IMPORTANT",
      warning: "WARNING",
      definition: "DEFINITION",
      question: "THINK ABOUT IT",
      discussion: "DISCUSSION",
      mcq: "KNOWLEDGE CHECK",
    };

    return (
      <section
        className={`chapter-callout chapter-callout--${directive}`}
      >
        <div className="chapter-callout-heading">
          <span>{labels[directive]}</span>
          {title && <strong>{title}</strong>}
        </div>

        <div className="chapter-callout-body">
          {children}
        </div>
      </section>
    );
  }

  /* Comparison section */
  if (directive === "comparison") {
    return (
      <section className="chapter-comparison">
        {(title || subtitle) && (
          <header className="chapter-component-header">
            {title && <h3>{title}</h3>}
            {subtitle && <p>{subtitle}</p>}
          </header>
        )}

        <div className="chapter-comparison-grid">
          {children}
        </div>
      </section>
    );
  }

  /* Individual comparison cards */
  if (directive === "compare") {
    const comparisonSide =
      side === "flexible" ? "flexible" : "fixed";

    return (
      <article
        className={`chapter-comparison-card chapter-comparison-card--${comparisonSide}`}
      >
        <div className="chapter-comparison-card-header">
          <span className="chapter-comparison-card-indicator" />
          <h4>{title ?? "Comparison"}</h4>
        </div>

        <div className="chapter-comparison-card-content">
          {children}
        </div>
      </article>
    );
  }

  /* Flowchart */
  if (directive === "flowchart") {
    const flowLayout = ["vertical", "horizontal", "zigzag"].includes(
      layout
    )
      ? layout
      : "vertical";

    return (
      <section
        className={`chapter-flowchart chapter-flowchart--${flowLayout}`}
      >
        {(title || subtitle) && (
          <header className="chapter-component-header">
            {title && <h3>{title}</h3>}
            {subtitle && <p>{subtitle}</p>}
          </header>
        )}

        <div className="chapter-flowchart-steps">
          {children}
        </div>
      </section>
    );
  }

  /* Individual flowchart steps */
  if (directive === "step") {
    return (
      <article className="chapter-flowchart-step">
        <h4 className="chapter-flowchart-step-title">
          {title ?? "Step"}
        </h4>

        <div className="chapter-flowchart-step-content">
          {children}
        </div>
      </article>
    );
  }

  /* Timeline */
  if (directive === "timeline") {
    return (
      <section className="chapter-timeline">
        {(title || subtitle) && (
          <header className="chapter-component-header">
            {title && <h3>{title}</h3>}
            {subtitle && <p>{subtitle}</p>}
          </header>
        )}

        <div className="chapter-timeline-list">
          {children}
        </div>
      </section>
    );
  }

  /* Timeline milestones */
  if (directive === "milestone") {
    return (
      <article className="chapter-timeline-milestone">
        <div className="chapter-timeline-marker" />

        <div className="chapter-timeline-card">
          <span>{period ?? year ?? "Historical milestone"}</span>

          {title && <h4>{title}</h4>}

          {children}
        </div>
      </article>
    );
  }

  /* Pros and cons section */
  if (directive === "proscons") {
    return (
      <section className="chapter-proscons">
        {(title || subtitle) && (
          <header className="chapter-component-header">
            {title && <h3>{title}</h3>}
            {subtitle && <p>{subtitle}</p>}
          </header>
        )}

        <div className="chapter-proscons-grid">
          {children}
        </div>
      </section>
    );
  }

  /* Advantages and disadvantages cards */
  if (directive === "pros" || directive === "cons") {
    return (
      <article
        className={
          directive === "pros"
            ? "chapter-pros-card"
            : "chapter-cons-card"
        }
      >
        <h4>
          {directive === "pros" ? "Advantages" : "Disadvantages"}
        </h4>

        <div>{children}</div>
      </article>
    );
  }

  return (
    <div className={className} {...props}>
      {children}
    </div>
  );
}

/* Main chapter reading page */
export default function CurriculumChapterPage() {
  const { subjectId, chapterNumber } = useParams();

  const currentNumber = Number(chapterNumber);

  const chapter = getMonetaryChapter(currentNumber);

  const chapterContent = getMonetaryChapterContent(currentNumber);

  /* Table of Contents headings */
  const headings = useMemo(
    () =>
      chapterContent
        ? extractChapterHeadings(chapterContent)
        : [],
    [chapterContent]
  );

  /* Reading progress */
  const [readingProgress, setReadingProgress] = useState(0);

  /* Active TOC heading */
  const [activeHeading, setActiveHeading] = useState(
    headings[0]?.id ?? ""
  );

  /* Font size control */
  const [fontSize, setFontSize] = useState(17);

  /* Reading width control */
  const [readingWidth, setReadingWidth] = useState<
    "narrow" | "comfortable" | "wide"
  >("comfortable");

  /* Focus reading mode */
  const [focusMode, setFocusMode] = useState(false);

  /* Reset reading controls when chapter changes */
  useEffect(() => {
    setFontSize(17);
    setReadingWidth("comfortable");
    setFocusMode(false);
    setReadingProgress(0);
    setActiveHeading(headings[0]?.id ?? "");
  }, [currentNumber, headings]);

  /* Reading progress bar */
  useEffect(() => {
    const updateReadingProgress = () => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      if (scrollableHeight <= 0) {
        setReadingProgress(100);
        return;
      }

      const progress = Math.min(
        100,
        Math.max(
          0,
          (window.scrollY / scrollableHeight) * 100
        )
      );

      setReadingProgress(progress);
    };

    updateReadingProgress();

    window.addEventListener("scroll", updateReadingProgress, {
      passive: true,
    });

    window.addEventListener("resize", updateReadingProgress);

    return () => {
      window.removeEventListener("scroll", updateReadingProgress);
      window.removeEventListener("resize", updateReadingProgress);
    };
  }, [chapterContent, focusMode]);

  /* Active Table of Contents */
  useEffect(() => {
    if (!headings.length) {
      setActiveHeading("");
      return;
    }

    setActiveHeading(headings[0].id);

    const headingElements = headings
      .map((heading) => document.getElementById(heading.id))
      .filter((element): element is HTMLElement => element !== null);

    if (!headingElements.length) {
      return;
    }

    if (!("IntersectionObserver" in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleHeadings = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visibleHeadings.length > 0) {
          setActiveHeading(visibleHeadings[0].target.id);
        }
      },
      {
        root: null,
        rootMargin: "-12% 0px -75% 0px",
        threshold: 0,
      }
    );

    headingElements.forEach((element) => {
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
    };
  }, [headings]);

  /* Font size controls */
  const decreaseFontSize = () => {
    setFontSize((current) => Math.max(14, current - 1));
  };

  const increaseFontSize = () => {
    setFontSize((current) => Math.min(24, current + 1));
  };

  /* Validate chapter */
  if (subjectId !== "monetary-economics" || !chapter) {
    return (
      <section className="course-detail-page">
        <h1>Chapter Not Found</h1>

        <Link to={`/subjects/${subjectId}/curriculum`}>
          Back to Curriculum
        </Link>
      </section>
    );
  }

  /* Previous chapter */
  const previous = monetaryEconomicsChapters.find(
    (item) => item.number === currentNumber - 1
  );

  /* Next chapter */
  const next = monetaryEconomicsChapters.find(
    (item) => item.number === currentNumber + 1
  );

  /* Unique heading IDs */
  const headingIds = new Map<string, number>();

  return (
    <section
      className={`chapter-reading-page ${
        focusMode ? "chapter-focus-mode" : ""
      }`}
    >
      {/* Reading Progress Bar */}
      <div
        className="chapter-reading-progress"
        role="progressbar"
        aria-label="Chapter reading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(readingProgress)}
      >
        <div
          className="chapter-reading-progress-fill"
          style={{ width: `${readingProgress}%` }}
        />
      </div>

      {/* Back navigation */}
      <Link
        to={`/subjects/${subjectId}#chapters`}
        className="chapter-reading-back"
      >
        ← Back to Chapters
      </Link>

      {/* Chapter header */}
      <header className="chapter-reading-header">
        <span>
          ECON 312 / MONETARY ECONOMICS / CHAPTER {chapter.number}
        </span>

        <h1>{chapter.title}</h1>

        <p>
          {chapter.topics.length} syllabus topics
          <span> · </span>
          Chapter {chapter.number} of {monetaryEconomicsChapters.length}
        </p>
      </header>

      {/* Reading controls toolbar */}
      <div
        className="chapter-reading-toolbar"
        role="toolbar"
        aria-label="Reading controls"
      >
        {/* Font size */}
        <div className="chapter-toolbar-group">
          <span className="chapter-toolbar-label">
            TEXT SIZE
          </span>

          <button
            type="button"
            className="chapter-control-button"
            onClick={decreaseFontSize}
            disabled={fontSize <= 14}
            aria-label="Decrease text size"
            title="Decrease text size"
          >
            A−
          </button>

          <span className="chapter-font-size-value">
            {fontSize}px
          </span>

          <button
            type="button"
            className="chapter-control-button"
            onClick={increaseFontSize}
            disabled={fontSize >= 24}
            aria-label="Increase text size"
            title="Increase text size"
          >
            A+
          </button>
        </div>

        <span className="chapter-toolbar-divider" />

        {/* Reading width */}
        <div className="chapter-toolbar-group">
          <span className="chapter-toolbar-label">
            WIDTH
          </span>

          <div className="chapter-width-controls">
            <button
              type="button"
              className={
                readingWidth === "narrow" ? "selected" : ""
              }
              onClick={() => setReadingWidth("narrow")}
              aria-pressed={readingWidth === "narrow"}
            >
              Narrow
            </button>

            <button
              type="button"
              className={
                readingWidth === "comfortable" ? "selected" : ""
              }
              onClick={() => setReadingWidth("comfortable")}
              aria-pressed={readingWidth === "comfortable"}
            >
              Normal
            </button>

            <button
              type="button"
              className={
                readingWidth === "wide" ? "selected" : ""
              }
              onClick={() => setReadingWidth("wide")}
              aria-pressed={readingWidth === "wide"}
            >
              Wide
            </button>
          </div>
        </div>

        <span className="chapter-toolbar-divider" />

        {/* Focus mode */}
        <button
          type="button"
          className={`chapter-focus-button ${
            focusMode ? "active" : ""
          }`}
          onClick={() => setFocusMode((current) => !current)}
          aria-pressed={focusMode}
        >
          {focusMode ? "Exit Focus" : "Focus Mode"}
        </button>
      </div>

      {/* Reading layout */}
      <div
        className={`chapter-reading-layout chapter-width-${readingWidth}`}
      >
        {/* Left sidebar: Table of Contents */}
        {!focusMode && (
          <aside className="chapter-reading-sidebar">
            <h3>ON THIS PAGE</h3>

            {headings.length > 0 ? (
              <nav className="chapter-toc" aria-label="Chapter contents">
                {headings.map((heading, index) => (
                  <a
                    key={`${heading.id}-${index}`}
                    href={`#${heading.id}`}
                    className={[
                      "chapter-toc-link",
                      heading.level === 3 ? "nested" : "",
                      activeHeading === heading.id ? "active" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    aria-current={
                      activeHeading === heading.id
                        ? "location"
                        : undefined
                    }
                  >
                    {heading.text}
                  </a>
                ))}
              </nav>
            ) : (
              <p className="chapter-sidebar-note">
                The table of contents will appear when chapter headings
                are added.
              </p>
            )}
          </aside>
        )}

        {/* Main reading content */}
        <main className="chapter-reading-main">
          <article
            className="chapter-reading-content"
            style={{
              fontSize: `${fontSize}px`,
            }}
          >
            {chapterContent ? (
              <ReactMarkdown
                remarkPlugins={[
                  remarkGfm,
                  remarkMath,
                  remarkDirective,
                  remarkCallouts,
                ]}
                rehypePlugins={[
                  rehypeRaw,
                  rehypeKatex,
                ]}
                components={{
                  h2: ({ children }) => {
                    const text = cleanHeadingText(
                      getHeadingText(children)
                    );

                    const baseId = createHeadingSlug(text);

                    const count = headingIds.get(baseId) ?? 0;

                    headingIds.set(baseId, count + 1);

                    const id =
                      count === 0
                        ? baseId
                        : `${baseId}-${count + 1}`;

                    return <h2 id={id}>{children}</h2>;
                  },

                  h3: ({ children }) => {
                    const text = cleanHeadingText(
                      getHeadingText(children)
                    );

                    const baseId = createHeadingSlug(text);

                    const count = headingIds.get(baseId) ?? 0;

                    headingIds.set(baseId, count + 1);

                    const id =
                      count === 0
                        ? baseId
                        : `${baseId}-${count + 1}`;

                    return <h3 id={id}>{children}</h3>;
                  },

                  div: DirectiveRenderer,

                  img: ({ src, alt }) => (
                    <figure className="chapter-image">
                      <img
                        src={src || ""}
                        alt={alt || ""}
                        loading="lazy"
                        decoding="async"
                        fetchPriority="low"
                      />

                      {alt && (
                        <figcaption>{alt}</figcaption>
                      )}
                    </figure>
                  ),
                }}
              >
                {chapterContent}
              </ReactMarkdown>
            ) : (
              <div className="chapter-reading-empty">
                <h2>Study Material Coming Soon</h2>

                <p>
                  Detailed notes, explanations, examples and learning
                  activities for this chapter have not been added yet.
                </p>
              </div>
            )}
          </article>

          {/* Previous / Next chapter navigation */}
          <nav className="chapter-navigation" aria-label="Chapter navigation">
            {previous ? (
              <Link
                to={`/subjects/${subjectId}/curriculum/chapters/${previous.number}`}
                className="chapter-nav-link"
              >
                ← Previous Chapter
                <strong>{previous.title}</strong>
              </Link>
            ) : (
              <span />
            )}

            {next && (
              <Link
                to={`/subjects/${subjectId}/curriculum/chapters/${next.number}`}
                className="chapter-nav-link next"
              >
                Next Chapter →
                <strong>{next.title}</strong>
              </Link>
            )}
          </nav>
        </main>
      </div>
    </section>
  );
}