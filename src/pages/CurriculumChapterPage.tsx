
import { useEffect, useLayoutEffect, useState } from "react";
import { Link, useParams, useLocation, useNavigationType } from "react-router-dom";

import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import remarkDirective from "remark-directive";
import rehypeKatex from "rehype-katex";
import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";
import "katex/dist/katex.min.css";

import InteractiveChart from "../components/charts/InteractiveChart";
import MermaidDiagram from "../components/academic/MermaidDiagram";
import MathGraphRenderer from "../components/academic/MathGraphRenderer";
import LearningActivityPanel from "../components/LearningActivityPanel";

import SimulationRenderer from "../components/simulations/SimulationRenderer";
import PdfViewer from "../components/simulations/PdfViewer";
import { DiagramRenderer, FlowchartRenderer } from "../components/InteractiveDiagram";

import {
  getMonetaryChapter,
  monetaryEconomicsChapters,
} from "../data/monetaryEconomicsCurriculum";

import {
  getCourseChapterContent,
  getChapterTopics,
} from "../data/chapterContentRegistry";

import {
  economicsSemesters,
} from "../data/economicsCurriculum";

import {
  economicsCourseDetails,
} from "../data/economicsCourseDetails";

import {
  getChapterTopicProgress,
  isTopicCompleted,
  setTopicCompleted,
} from "../data/topicProgress";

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

/* Extract plain text from Markdown-rendered children */
function extractChartConfig(children: any): string {
  if (typeof children === "string" || typeof children === "number") {
    return String(children);
  }

  if (Array.isArray(children)) {
    return children.map(extractChartConfig).join("");
  }

  if (children && typeof children === "object" && "props" in children) {
    return extractChartConfig(children.props.children);
  }

  return "";
}

/* Chart data types */
interface ChartSeries {
  name: string;
  data: number[];
}

interface ChartConfig {
  type: "line" | "bar" | "pie";
  title?: string;
  xAxis?: string;
  yAxis?: string;
  labels: string[];
  series: ChartSeries[];
}

/* Validate chart configuration */
function validateChartConfig(value: any): value is ChartConfig {
  const validTypes = ["line", "bar", "pie"];

  if (!value || typeof value !== "object") {
    return false;
  }

  if (!validTypes.includes(value.type)) {
    return false;
  }

  if (
    !Array.isArray(value.labels) ||
    value.labels.length === 0 ||
    !value.labels.every((label: any) => typeof label === "string")
  ) {
    return false;
  }

  if (!Array.isArray(value.series) || value.series.length === 0) {
    return false;
  }

  if (value.type === "pie" && value.series.length !== 1) {
    return false;
  }

  return value.series.every((series: any) => {
    return (
      typeof series.name === "string" &&
      Array.isArray(series.data) &&
      series.data.length === value.labels.length &&
      series.data.every(
        (number: any) =>
          typeof number === "number" && Number.isFinite(number)
      )
    );
  });
}

/* Reusable dynamic chart component */
function ChartRenderer({ children }: { children: any }) {
  const rawConfig = extractChartConfig(children)
    .replace(/^\s*```(?:json)?\s*/i, "")
    .replace(/\s*```\s*$/, "")
    .trim();

  let config: ChartConfig;

  try {
    const parsed = JSON.parse(rawConfig);

    if (!validateChartConfig(parsed)) {
      return (
        <div className="chapter-callout chapter-callout--warning">
          <div className="chapter-callout-heading">
            <span>CHART ERROR</span>
          </div>
          <div className="chapter-callout-body">
            Invalid chart configuration. Check chart type, labels and
            numerical data. Every series must have one value for each label.
          </div>
        </div>
      );
    }

    config = parsed;
  } catch {
    return (
      <div className="chapter-callout chapter-callout--warning">
        <div className="chapter-callout-heading">
          <span>CHART ERROR</span>
        </div>
        <div className="chapter-callout-body">
          Invalid JSON. Please check the chart data format.
        </div>
      </div>
    );
  }

  const data = config.type === "pie"
    ? [
        {
          type: "pie",
          labels: config.labels,
          values: config.series[0].data,
          name: config.series[0].name,
          hovertemplate: "%{label}: %{value}<extra></extra>",
        },
      ]
    : config.series.map((series) => ({
        type: config.type,
        name: series.name,
        x: config.labels,
        y: series.data,
        ...(config.type === "line"
          ? { mode: "lines+markers" }
          : {}),
        hovertemplate: "%{x}: %{y}<extra></extra>",
      }));

    const isMobile =
    typeof window !== "undefined" &&
    window.matchMedia("(max-width: 700px)").matches;

  const chartHeight = isMobile ? 340 : 450;

    /* Wrap chart title on mobile */
  const originalTitle = config.title || "Chart";

  const wrapChartTitle = (title: string, maxLength = 28) => {
    const words = title.split(/\s+/);
    const lines: string[] = [];
    let currentLine = "";

    words.forEach((word) => {
      const candidate = currentLine
        ? `${currentLine} ${word}`
        : word;

      if (candidate.length > maxLength && currentLine) {
        lines.push(currentLine);
        currentLine = word;
      } else {
        currentLine = candidate;
      }
    });

    if (currentLine) lines.push(currentLine);

    return lines.join("<br>");
  };

  const chartTitle = isMobile
    ? wrapChartTitle(originalTitle)
    : originalTitle;

  const layout: any = {
    title: {
      text: chartTitle,
      x: 0.5,
      xanchor: "center",
      y: 0.96,
      font: {
        size: isMobile ? 13 : 18,
      },
    },

    autosize: true,
    height: chartHeight,

    margin: isMobile
      ? { l: 48, r: 12, t: 90, b: 105 }
      : { l: 70, r: 25, t: 75, b: 90 },

    paper_bgcolor: "rgba(0,0,0,0)",
    plot_bgcolor: "rgba(0,0,0,0)",

    font: {
      color: "var(--text-primary)",
      size: isMobile ? 10 : 12,
    },

    showlegend: true,

    legend: {
      orientation: "h",
      y: isMobile ? -0.32 : -0.25,
      x: 0.5,
      xanchor: "center",
      font: {
        size: isMobile ? 9 : 11,
      },
    },
  };

  if (config.type !== "pie") {
    layout.xaxis = {
      title: {
        text: config.xAxis || "",
        font: { size: isMobile ? 10 : 12 },
      },

      type: "category",
      categoryorder: "array",
      categoryarray: config.labels,
      tickmode: "auto",
      nticks: Math.min(config.labels.length, isMobile ? 9 : 14),
      automargin: true,

      tickangle: isMobile
        ? (config.labels.length > 4 ? -35 : 0)
        : (config.labels.length > 18 ? -45 : 0),

      showgrid: true,
      gridcolor: "rgba(148, 163, 184, 0.15)",
      gridwidth: 1,
      zeroline: false,
      showline: true,
      linecolor: "rgba(148, 163, 184, 0.25)",
    };

    layout.yaxis = {
      title: {
        text: config.yAxis || "",
        font: { size: isMobile ? 10 : 12 },
      },

      automargin: true,
      rangemode: "tozero",

      showgrid: true,
      gridcolor: "rgba(148, 163, 184, 0.15)",
      gridwidth: 1,

      zeroline: true,
      zerolinecolor: "rgba(148, 163, 184, 0.25)",
      zerolinewidth: 1,
      showline: false,
    };
  }

  return (
    <section className="chapter-chart">
      <InteractiveChart
        chartTitle={config.title || "chapter-chart"}
        data={data}
        layout={layout}
        config={{
          responsive: true,
          displaylogo: false,
          scrollZoom: true,
        }}
        style={{
          width: "100%",
          height: `${chartHeight}px`,
        }}
        useResizeHandler
      />
    </section>
  );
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

  /* Interactive mathematical function graphs */
  if (directive === "mathgraph") {
    const rawConfig = extractChartConfig(children).trim();
    try {
      const config = JSON.parse(rawConfig);
      const valid =
        config &&
        typeof config === "object" &&
        typeof config.expression === "string" &&
        config.expression.trim().length > 0 &&
        (config.xMin === undefined || typeof config.xMin === "number") &&
        (config.xMax === undefined || typeof config.xMax === "number") &&
        (config.samples === undefined || typeof config.samples === "number");

      if (!valid) throw new Error("Invalid graph configuration");
      return <MathGraphRenderer config={config} />;
    } catch {
      return (
        <div className="chapter-callout chapter-callout--warning">
          <div className="chapter-callout-heading"><span>GRAPH ERROR</span></div>
          <div className="chapter-callout-body">
            Invalid mathematical graph configuration. Provide a JSON object with an expression and optional graph settings.
          </div>
        </div>
      );
    }
  }

  /* Reusable charts */
  if (directive === "chart") {
    return <ChartRenderer>{children}</ChartRenderer>;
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

  /* Mind map — rendered by the shared diagram renderer registry */
  if (directive === "mindmap") {
    return (
      <DiagramRenderer type="mindmap" title={title} subtitle={subtitle}>
        {children}
      </DiagramRenderer>
    );
  }

  /* Mind map branch */
  if (directive === "branch") {
    return (
      <article className="chapter-mindmap-branch">
        {title && <h4 className="chapter-mindmap-branch-title">{title}</h4>}
        <div className="chapter-mindmap-branch-content">{children}</div>
      </article>
    );
  }

  /* Mind map leaf item */
  if (directive === "leaf") {
    return <div className="chapter-mindmap-leaf">{title || children}</div>;
  }

  /* Flowchart — delegated to the Interactive Diagram renderer registry */
  if (directive === "flowchart") {
    const flowLayout = ["vertical", "horizontal", "zigzag", "radial"].includes(layout)
      ? layout
      : "vertical";

    return (
      <FlowchartRenderer
        layout={flowLayout}
        title={title}
        subtitle={subtitle}
      >
        {children}
      </FlowchartRenderer>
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
          <header className="chapter-timeline-header">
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
        <div className="chapter-timeline-marker">
          <span>{year ?? "—"}</span>
        </div>

        <details className="chapter-timeline-card">
          <summary className="chapter-timeline-toggle">
            <div className="chapter-timeline-toggle-text">
              {period && (
                <span className="chapter-timeline-period">
                  {period}
                </span>
              )}

              {title && (
                <h4 className="chapter-timeline-card-title">
                  {title}
                </h4>
              )}
            </div>

            <span
              className="chapter-timeline-toggle-icon"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </span>
          </summary>

          <div className="chapter-timeline-card-content">
            {children}
          </div>
        </details>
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

function createCourseSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function getCourseReaderData(subjectId: string, chapterNumber: number) {
  if (subjectId === "monetary-economics") {
    const chapter = getMonetaryChapter(chapterNumber);

    return {
      courseCode: "ECON 312",
      courseTitle: "Monetary Economics",
      chapters: monetaryEconomicsChapters,
      chapter,
      content: getCourseChapterContent(subjectId, chapterNumber),
      routeType: "curriculum" as const,
    };
  }

  const course = economicsSemesters
    .flatMap((semester) => semester.courses)
    .find(
      (item) => createCourseSlug(item.title) === subjectId
    );

  const details = economicsCourseDetails.find(
    (item) => createCourseSlug(item.title) === subjectId
  );

  const chapter = details?.chapters.find(
    (item) => item.number === chapterNumber
  );

  return {
    courseCode: details?.code ?? course?.code ?? "",
    courseTitle: course?.title ?? details?.title ?? "",
    chapters: details?.chapters ?? [],
    chapter,
    content: getCourseChapterContent(subjectId, chapterNumber),
    routeType: "standard" as const,
  };
}

/* Extract one topic section from a Markdown chapter.
   A section starts at an exact H2/H3 title match and ends at the next
   heading of the same or higher level. */
function extractTopicSection(content: string, topicTitle: string): string | null {
  const lines = content.split("\n");
  let insideFence = false;
  let fenceChar = "";
  let start = -1;
  let startLevel = 0;

  const normalize = (value: string) =>
    cleanHeadingText(value)
      .toLowerCase()
      .replace(/[\s\-–—:]+/g, " ")
      .trim();

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    const fence = line.match(/^\s*(`{3,}|~{3,})/);
    if (fence) {
      if (!insideFence) {
        insideFence = true;
        fenceChar = fence[1][0];
      } else if (fence[1][0] === fenceChar) {
        insideFence = false;
        fenceChar = "";
      }
      continue;
    }
    if (insideFence) continue;

    const heading = line.match(/^(#{2,3})\s+(.+?)\s*#*\s*$/);
    if (!heading) continue;

    if (start === -1 && normalize(heading[2]) === normalize(topicTitle)) {
      start = index;
      startLevel = heading[1].length;
      continue;
    }

    if (start !== -1 && heading[1].length <= startLevel) {
      return lines.slice(start, index).join("\n").trim();
    }
  }

  return start === -1 ? null : lines.slice(start).join("\n").trim();
}

/* Main chapter reading page */
export default function CurriculumChapterPage() {
  const { subjectId, chapterNumber, topicSlug } = useParams();
  const location = useLocation();
  const navigationType = useNavigationType();

  const currentNumber = Number(chapterNumber);

  const readerData = getCourseReaderData(
    subjectId ?? "",
    currentNumber
  );

  const sourceChapter = readerData.chapter;
  const chapterContent = readerData.content;
  const chapter = sourceChapter
    ? {
        ...sourceChapter,
        topics: getChapterTopics(subjectId ?? "", currentNumber, sourceChapter.topics),
      }
    : undefined;
  const selectedTopic = chapter?.topics.find(
    (topic) => createCourseSlug(topic) === topicSlug
  ) ?? null;
  const displayedContent = topicSlug && selectedTopic && chapterContent
    ? extractTopicSection(chapterContent, selectedTopic)
    : topicSlug
      ? null
      : chapterContent;

  const chapterProgress = chapter
    ? getChapterTopicProgress(subjectId ?? "", currentNumber, chapter.topics)
    : { completed: 0, total: 0, percentage: 0 };
  const topicCompleted = selectedTopic
    ? isTopicCompleted(subjectId ?? "", currentNumber, selectedTopic)
    : false;
  const [, setProgressRevision] = useState(0);

  const toggleTopicCompletion = () => {
    if (!selectedTopic) return;
    setTopicCompleted(
      subjectId ?? "",
      currentNumber,
      selectedTopic,
      !topicCompleted
    );
    setProgressRevision((revision) => revision + 1);
  };

  /* Table of Contents is derived from the actual rendered Markdown DOM. */
  const [headings, setHeadings] = useState<
    Array<{ level: 2 | 3; text: string; id: string }>
  >([]);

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

  /* Mobile reading controls */
  const [showMobileFontControls, setShowMobileFontControls] = useState(false);
  const [showMobileToc, setShowMobileToc] = useState(false);

  /* Auto-hide mobile toolbar */
  const [showMobileToolbar, setShowMobileToolbar] = useState(true);

  useEffect(() => {
    if (!window.matchMedia("(max-width: 700px)").matches) return;

    let hideTimer: ReturnType<typeof setTimeout>;

    const revealToolbar = () => {
      setShowMobileToolbar(true);

      clearTimeout(hideTimer);

      // Keep toolbar visible while a popup is open
      if (showMobileFontControls || showMobileToc) return;

      hideTimer = setTimeout(() => {
        setShowMobileToolbar(false);
      }, 3500);
    };

    document.addEventListener("touchstart", revealToolbar, {
      passive: true,
    });

    document.addEventListener("pointerdown", revealToolbar);

    window.addEventListener("scroll", revealToolbar, {
      passive: true,
    });

    revealToolbar();

    return () => {
      clearTimeout(hideTimer);
      document.removeEventListener("touchstart", revealToolbar);
      document.removeEventListener("pointerdown", revealToolbar);
      window.removeEventListener("scroll", revealToolbar);
    };
  }, [showMobileFontControls, showMobileToc]);

  /* Reset reading controls when chapter changes */
  useEffect(() => {
    setFontSize(17);
    setReadingWidth("comfortable");
    setFocusMode(false);
    setShowMobileFontControls(false);
    setShowMobileToc(false);
    setReadingProgress(0);
  }, [subjectId, currentNumber]);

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

  /* Reset scroll position for in-app forward navigation, while preserving POP history navigation. */
  useLayoutEffect(() => {
    if (navigationType !== "POP") {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }
  }, [location.pathname, navigationType]);

  /* Build the TOC from the exact heading elements rendered by ReactMarkdown. */
  useLayoutEffect(() => {
    const readingContent = document.querySelector<HTMLElement>(
      ".chapter-reading-content"
    );

    if (!readingContent) {
      setHeadings([]);
      setActiveHeading("");
      return;
    }

    const renderedHeadings = Array.from(
      readingContent.querySelectorAll<HTMLElement>("h2[id], h3[id]")
    );

    const nextHeadings = renderedHeadings
      .filter((element) => element.id)
      .map((element) => ({
        level: element.tagName.toLowerCase() === "h2" ? 2 as const : 3 as const,
        text: cleanHeadingText(element.textContent ?? ""),
        id: element.id,
      }));

    setHeadings((current) => {
      const unchanged =
        current.length === nextHeadings.length &&
        current.every(
          (heading, index) =>
            heading.id === nextHeadings[index].id &&
            heading.text === nextHeadings[index].text &&
            heading.level === nextHeadings[index].level
        );
      return unchanged ? current : nextHeadings;
    });

    setActiveHeading(nextHeadings[0]?.id ?? "");
  }, [displayedContent, topicSlug]);

  /* Track active TOC heading from document position (single source of truth). */
  useEffect(() => {
    if (!headings.length) {
      setActiveHeading("");
      return;
    }

    const readingContent = document.querySelector<HTMLElement>(
      ".chapter-reading-content"
    );

    if (!readingContent) return;

    // Resolve headings inside the reading article itself. Avoid document.getElementById,
    // which can return a different element when an ID is duplicated elsewhere in the page.
    const headingElements = Array.from(
      readingContent.querySelectorAll<HTMLElement>("h2[id], h3[id]")
    ).map((element) => ({ id: element.id, element }));

    if (!headingElements.length) return;

    let frame = 0;

    // Track headings using document coordinates rather than viewport rectangles.
    // This keeps the active TOC calculation stable while the page is scrolling.
    const getDocumentTop = (element: HTMLElement) => {
      let top = 0;
      let current: HTMLElement | null = element;

      while (current) {
        top += current.offsetTop;
        current = current.offsetParent as HTMLElement | null;
      }

      return top;
    };

    const headingPositions = headingElements.map((item) => ({
      ...item,
      documentTop: getDocumentTop(item.element),
    }));

    const syncFromPosition = () => {
      const activationOffset = Math.min(
        Math.max(40, Math.round(window.innerHeight * 0.2)),
        140
      );
      const activationPosition = window.scrollY + activationOffset;

      let currentHeading = headingPositions[0];
      for (const item of headingPositions) {
        if (item.documentTop <= activationPosition) {
          currentHeading = item;
        } else {
          break;
        }
      }

      setActiveHeading((current) =>
        current === currentHeading.id ? current : currentHeading.id
      );
    };

    const scheduleSync = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        syncFromPosition();
      });
    };

    // Run after the DOM is committed, then keep the state in sync with page scroll.
    syncFromPosition();
    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", scheduleSync);

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(scheduleSync)
        : null;
    resizeObserver?.observe(readingContent);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", scheduleSync);
      resizeObserver?.disconnect();
    };
  }, [headings, displayedContent, focusMode]);

  /* Font size controls */
  const decreaseFontSize = () => {
    setFontSize((current) => Math.max(8, current - 1));
  };

  const increaseFontSize = () => {
    setFontSize((current) => Math.min(24, current + 1));
  };

  /* Validate chapter */
  if (!subjectId || !chapter) {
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
  const previous = readerData.chapters.find(
    (item) => item.number === currentNumber - 1
  );

  /* Next chapter */
  const next = readerData.chapters.find(
    (item) => item.number === currentNumber + 1
  );

  const isCurriculumRoute =
    location.pathname.includes("/curriculum/chapters/");

  const chapterBasePath = isCurriculumRoute
    ? `/subjects/${subjectId}/curriculum/chapters`
    : `/subjects/${subjectId}/chapters`;

  /* Stable heading IDs shared by the rendered Markdown and the table of contents. */
  const headingIds = new Map<string, number>();

  return (
    <section
      className={`chapter-reading-page ${
        focusMode ? "chapter-focus-mode" : ""
      }`}
    >
      {/* Reading Progress Bar — only meaningful when study material exists */}
      {chapterContent && <div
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
      </div>}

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
          {readerData.courseCode} / {readerData.courseTitle.toUpperCase()} / CHAPTER {chapter.number}
        </span>

        <h1>{chapter.title}</h1>

        <p>
          {chapter.topics.length} syllabus topics
          <span> · </span>
          Chapter {chapter.number} of {readerData.chapters.length}
        </p>
      </header>

      {/* Phase 1: Learning objectives and self-assessment */}
      {!topicSlug && (
        <LearningActivityPanel
          subjectId={subjectId ?? ""}
          chapterNumber={currentNumber}
          topics={chapter.topics}
          mode="objectives"
        />
      )}

      {/* Reading controls toolbar */}
      <div
        className={`chapter-reading-toolbar ${
          showMobileToolbar ? "mobile-visible" : "mobile-hidden"
        }`}
        role="toolbar"
        aria-label="Reading controls"
      >
        {/* Mobile text-size icon */}
        <button
          type="button"
          className="chapter-mobile-control chapter-mobile-font-toggle"
          onClick={() => setShowMobileFontControls((current) => !current)}
          aria-label="Text size settings"
          aria-expanded={showMobileFontControls}
          title="Text size"
        >
          <span aria-hidden="true">A↕</span>
        </button>

        {/* Mobile table-of-contents icon */}
        <button
          type="button"
          className="chapter-mobile-control chapter-mobile-toc-toggle"
          onClick={() => setShowMobileToc((current) => !current)}
          aria-label="Show page headings"
          aria-expanded={showMobileToc}
          title="On this page"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 6h2M9 6h11M4 12h2M9 12h11M4 18h2M9 18h11" />
          </svg>
        </button>

        
        {/* Font size */}
        <div
          className={`chapter-toolbar-group chapter-font-controls ${
            showMobileFontControls ? "mobile-open" : ""
          }`}
          onClick={(event) => event.stopPropagation()}
        >
          <span className="chapter-toolbar-label">
            TEXT SIZE
          </span>

          <button
            type="button"
            className="chapter-control-button"
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              decreaseFontSize();
            }}
            disabled={fontSize <= 8}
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
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              increaseFontSize();
            }}
            disabled={fontSize >= 24}
            aria-label="Increase text size"
            title="Increase text size"
          >
            A+
          </button>
        </div>

        <span className="chapter-toolbar-divider" />

        {/* Reading width */}
        <div
          className="chapter-toolbar-group chapter-width-group"
          onClick={(event) => event.stopPropagation()}
        >
          <span className="chapter-toolbar-label">
            WIDTH
          </span>

          <div className="chapter-width-controls">
            <button
              type="button"
              className={readingWidth === "narrow" ? "selected" : ""}
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                setReadingWidth("narrow");
              }}
              aria-pressed={readingWidth === "narrow"}
            >
              Narrow
            </button>

            <button
              type="button"
              className={readingWidth === "comfortable" ? "selected" : ""}
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                setReadingWidth("comfortable");
              }}
              aria-pressed={readingWidth === "comfortable"}
            >
              Normal
            </button>

            <button
              type="button"
              className={readingWidth === "wide" ? "selected" : ""}
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                setReadingWidth("wide");
              }}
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
        className={`chapter-reading-layout chapter-width-${readingWidth} ${
          focusMode ? "chapter-focus-mode" : ""
        }`}
      >
        {/* Left sidebar: Table of Contents */}
        {!focusMode && (
          <aside className={`chapter-reading-sidebar ${showMobileToc ? "mobile-toc-open" : ""}`}>
            <h3>ON THIS PAGE</h3>

            {headings.length > 0 ? (
              <nav className="chapter-toc" aria-label="Chapter contents">
                
                {headings.map((heading, index) => (
                  <button
                    key={`${heading.id}-${index}`}
                    type="button"
                    className={[
                      "chapter-toc-link",
                      heading.level === 3 ? "nested" : "",
                      activeHeading === heading.id ? "active" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    aria-current={
                      activeHeading === heading.id ? "location" : undefined
                    }
                    onClick={() => {
                      const target = document.getElementById(heading.id);
                      if (!target) return;

                      setActiveHeading(heading.id);
                      setShowMobileToc(false);
                      target.scrollIntoView({
                        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                          ? "auto"
                          : "smooth",
                        block: "start",
                      });
                    }}


                  >
                    {heading.text}
                  </button>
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
            {topicSlug && (
              <div className="chapter-topic-actions">
                <Link
                  to={`${chapterBasePath}/${currentNumber}`}
                  className="chapter-topic-back-link"
                >
                  ← Back to Chapter Topics
                </Link>
                {selectedTopic && displayedContent && (
                  <button
                    type="button"
                    className={`topic-completion-button${topicCompleted ? " is-completed" : ""}`}
                    onClick={toggleTopicCompletion}
                    aria-pressed={topicCompleted}
                  >
                    <span aria-hidden="true">{topicCompleted ? "✓" : "○"}</span>
                    {topicCompleted ? "Completed" : "Mark as Completed"}
                  </button>
                )}
              </div>
            )}
            {topicSlug && displayedContent?.trim() ? (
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

                  pre: ({ children }) => {
                    const childProps = (children as any)?.props;
                    if (String(childProps?.className ?? "").includes("language-mermaid")) {
                      return <>{children}</>;
                    }
                    return <pre>{children}</pre>;
                  },

                  code: ({ className, children, ...props }) => {
                    const language = /language-(\w+)/.exec(className || "")?.[1];
                    if (language === "mermaid") {
                      return <MermaidDiagram chart={String(children).replace(/\n$/, "")} />;
                    }
                    return (
                      <code className={className} {...props}>
                        {children}
                      </code>
                    );
                  },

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
                {displayedContent}
              </ReactMarkdown>
            ) : topicSlug ? (
              <div className="chapter-reading-empty">
                <div className="chapter-empty-icon" aria-hidden="true">⌁</div>
                <span className="chapter-empty-eyebrow">TOPIC READING</span>
                <h2>{selectedTopic ?? "Topic not found"}</h2>
                <p className="chapter-empty-description">
                  {selectedTopic
                    ? "A matching section for this topic has not been added to the chapter Markdown file yet."
                    : "This topic is not listed in the chapter syllabus."}
                </p>
              </div>
            ) : !chapterContent?.trim() ? (
              <div className="chapter-reading-empty">
                <div className="chapter-empty-icon" aria-hidden="true">⌁</div>
                <span className="chapter-empty-eyebrow">CHAPTER LEARNING ROADMAP</span>
                <h2>Study material is being prepared</h2>
                <p className="chapter-empty-description">
                  The syllabus outline below is available for planning.
                  Detailed notes and learning activities have not been added yet.
                </p>
              </div>
            ) : null}

            {!topicSlug && (
              <section className="chapter-roadmap" aria-labelledby="chapter-roadmap-title">
                <div className="chapter-roadmap-heading">
                  <div>
                    <span>SYLLABUS OUTLINE</span>
                    <h3 id="chapter-roadmap-title">Topics in this chapter</h3>
                  </div>
                  <span className="chapter-roadmap-count">
                    {chapter.topics.length} {chapter.topics.length === 1 ? "topic" : "topics"}
                  </span>
                </div>

                <div className="chapter-topic-progress-summary">
                  <div className="chapter-topic-progress-meta">
                    <strong>Chapter Progress</strong>
                    <span>{chapterProgress.completed} of {chapterProgress.total} completed · {chapterProgress.percentage}%</span>
                  </div>
                  <div
                    className="chapter-topic-progress-track"
                    role="progressbar"
                    aria-label="Chapter topic completion"
                    aria-valuemin={0}
                    aria-valuemax={chapterProgress.total}
                    aria-valuenow={chapterProgress.completed}
                  >
                    <span style={{ width: `${chapterProgress.percentage}%` }} />
                  </div>
                </div>

                {chapter.topics.length > 0 ? (
                  <ol className="chapter-roadmap-list">
                    {chapter.topics.map((topic, index) => (
                      <li key={`${index}-${topic}`}>
                        <Link
                          to={`${chapterBasePath}/${currentNumber}/topics/${createCourseSlug(topic)}`}
                          className="chapter-roadmap-topic-link"
                        >
                          <span className="chapter-roadmap-number">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span>{topic}</span>
                          {isTopicCompleted(subjectId ?? "", currentNumber, topic) && (
                            <span className="chapter-roadmap-completed" aria-label="Completed">✓</span>
                          )}
                          <span className="chapter-roadmap-topic-arrow" aria-hidden="true">↗</span>
                        </Link>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p className="chapter-roadmap-empty">
                    No syllabus topics have been listed for this chapter yet.
                  </p>
                )}
              </section>
            )}

            {!topicSlug && !displayedContent?.trim() && (
              <div className="chapter-content-status-note">
                <span className="chapter-content-status-dot" />
                <span>This is a syllabus outline, not completed study material.</span>
              </div>
            )}
          </article>

          {/* Self-assessment is intentionally placed at the end of the chapter */}
          {!topicSlug && (
            <LearningActivityPanel
              subjectId={subjectId ?? ""}
              chapterNumber={currentNumber}
              topics={chapter.topics}
              mode="assessment"
            />
          )}

          {/* Topic navigation: advance through topics, then move to the next chapter. */}
          <nav className="chapter-navigation" aria-label="Chapter and topic navigation">
            {topicSlug && selectedTopic && chapter ? (
              <>
                {chapter.topics.indexOf(selectedTopic) > 0 ? (
                  <Link
                    to={`${chapterBasePath}/${currentNumber}/topics/${createCourseSlug(chapter.topics[chapter.topics.indexOf(selectedTopic) - 1])}`}
                    className="chapter-nav-link"
                  >
                    ← Previous Topic
                    <strong>{chapter.topics[chapter.topics.indexOf(selectedTopic) - 1]}</strong>
                  </Link>
                ) : previous ? (
                  <Link to={`${chapterBasePath}/${previous.number}`} className="chapter-nav-link">
                    ← Previous Chapter
                    <strong>{previous.title}</strong>
                  </Link>
                ) : <span />}

                {chapter.topics.indexOf(selectedTopic) < chapter.topics.length - 1 ? (
                  <Link
                    to={`${chapterBasePath}/${currentNumber}/topics/${createCourseSlug(chapter.topics[chapter.topics.indexOf(selectedTopic) + 1])}`}
                    className="chapter-nav-link next"
                  >
                    Next Topic →
                    <strong>{chapter.topics[chapter.topics.indexOf(selectedTopic) + 1]}</strong>
                  </Link>
                ) : next ? (
                  <Link to={`${chapterBasePath}/${next.number}`} className="chapter-nav-link next">
                    Next Chapter →
                    <strong>{next.title}</strong>
                  </Link>
                ) : <span />}
              </>
            ) : (
              <>
                {previous ? (
                  <Link to={`${chapterBasePath}/${previous.number}`} className="chapter-nav-link">
                    ← Previous Chapter
                    <strong>{previous.title}</strong>
                  </Link>
                ) : <span />}
                {next && (
                  <Link to={`${chapterBasePath}/${next.number}`} className="chapter-nav-link next">
                    Next Chapter →
                    <strong>{next.title}</strong>
                  </Link>
                )}
              </>
            )}
          </nav>
        </main>
      </div>
    </section>
  );
}
