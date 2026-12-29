import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  ExternalLink,
  Globe2,
  Newspaper,
  RefreshCw,
  Search,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import "../styles/economics-updates-polish.css";

type NewsCategory =
  | "Pakistan Economy"
  | "Business & Corporate"
  | "Financial Markets"
  | "Banking & Finance"
  | "Taxation & Fiscal Policy"
  | "Trade & Exports"
  | "Energy & Commodities"
  | "Agriculture & Food"
  | "Technology & Startups"
  | "Inflation & Prices"
  | "Monetary Policy"
  | "Global Economy";

type NewsRegion = "Pakistan" | "Global";

type NewsArticle = {
  id: string;
  title: string;
  summary?: string;
  link: string;
  source: string;
  publishedAt?: string;
  category: NewsCategory;
  region?: NewsRegion;
  type?: "automatic" | "manual";
};

type NewsFile = {
  fetchedAt?: string;
  latestArticleAt?: string;
  feedStatus?: {
    configured?: number;
    successful?: number;
    failed?: string[];
  };
  articles?: NewsArticle[];
};

const categories = [
  "All",
  "Pakistan Economy",
  "Business & Corporate",
  "Financial Markets",
  "Banking & Finance",
  "Taxation & Fiscal Policy",
  "Trade & Exports",
  "Energy & Commodities",
  "Agriculture & Food",
  "Technology & Startups",
  "Inflation & Prices",
  "Monetary Policy",
  "Global Economy",
] as const;

const regions = ["All", "Pakistan", "Global"] as const;

const legacyCategoryMap: Record<string, NewsCategory> = {
  Inflation: "Inflation & Prices",
  Trade: "Trade & Exports",
};

const palette: Record<string, { tint: string; line: string; icon: string }> = {
  "Pakistan Economy": { tint: "rgba(34, 197, 94, .12)", line: "rgba(34, 197, 94, .28)", icon: "#4ade80" },
  "Business & Corporate": { tint: "rgba(14, 165, 233, .12)", line: "rgba(14, 165, 233, .28)", icon: "#38bdf8" },
  "Financial Markets": { tint: "rgba(245, 158, 11, .13)", line: "rgba(245, 158, 11, .3)", icon: "#fbbf24" },
  "Banking & Finance": { tint: "rgba(168, 85, 247, .13)", line: "rgba(168, 85, 247, .3)", icon: "#c084fc" },
  "Taxation & Fiscal Policy": { tint: "rgba(244, 63, 94, .12)", line: "rgba(244, 63, 94, .28)", icon: "#fb7185" },
  "Trade & Exports": { tint: "rgba(20, 184, 166, .13)", line: "rgba(20, 184, 166, .3)", icon: "#2dd4bf" },
  "Energy & Commodities": { tint: "rgba(249, 115, 22, .13)", line: "rgba(249, 115, 22, .3)", icon: "#fb923c" },
  "Agriculture & Food": { tint: "rgba(132, 204, 22, .13)", line: "rgba(132, 204, 22, .3)", icon: "#a3e635" },
  "Technology & Startups": { tint: "rgba(99, 102, 241, .13)", line: "rgba(99, 102, 241, .3)", icon: "#818cf8" },
  "Inflation & Prices": { tint: "rgba(245, 158, 11, .13)", line: "rgba(245, 158, 11, .3)", icon: "#fbbf24" },
  "Monetary Policy": { tint: "rgba(168, 85, 247, .13)", line: "rgba(168, 85, 247, .3)", icon: "#c084fc" },
  "Global Economy": { tint: "rgba(59, 130, 246, .13)", line: "rgba(59, 130, 246, .3)", icon: "#60a5fa" },
};

function normalizeCategory(value: string): NewsCategory {
  if (value in legacyCategoryMap) return legacyCategoryMap[value];
  return categories.includes(value as NewsCategory) ? value as NewsCategory : "Global Economy";
}

function inferRegion(article: Partial<NewsArticle>): NewsRegion {
  if (article.region === "Pakistan" || article.region === "Global") return article.region;
  if (article.category === "Pakistan Economy") return "Pakistan";
  const source = (article.source ?? "").toLowerCase();
  return /dawn|business recorder|express tribune|state bank|pakistan|pbs|fbr|finance ministry/.test(source)
    ? "Pakistan"
    : "Global";
}

const surface: React.CSSProperties = {
  border: "1px solid var(--border)",
  borderRadius: 18,
  background: "var(--surface)",
};

function formatDate(value?: string) {
  if (!value) return "Date unavailable";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Date unavailable";
  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

function getCategoryStyle(category: string) {
  return palette[category] ?? palette["Global Economy"];
}

export default function EconomicsUpdatesPage() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [activeCategory, setActiveCategory] =
    useState<(typeof categories)[number]>("All");
  const [activeRegion, setActiveRegion] =
    useState<(typeof regions)[number]>("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState("");
  const [latestArticleAt, setLatestArticleAt] = useState("");

  async function loadNews() {
    setLoading(true);
    setError("");
    try {
      const base = import.meta.env.BASE_URL;
      const [automaticResponse, manualResponse] = await Promise.all([
        fetch(`${base}data/economics-news.json`, { cache: "no-store" }),
        fetch(`${base}data/manual-updates.json`, { cache: "no-store" }),
      ]);

      if (!automaticResponse.ok || !manualResponse.ok) {
        throw new Error("News files could not be loaded.");
      }

      const automaticData = (await automaticResponse.json()) as NewsFile;
      const manualData = (await manualResponse.json()) as NewsArticle[];

      const combined = [
        ...manualData.map((item) => ({
          ...item,
          category: normalizeCategory(String(item.category ?? "Global Economy")),
          region: inferRegion(item),
          type: "manual" as const,
        })),
        ...(automaticData.articles ?? []).map((item) => ({
          ...item,
          category: normalizeCategory(String(item.category ?? "Global Economy")),
          region: inferRegion(item),
          type: "automatic" as const,
        })),
      ].sort(
        (a, b) =>
          new Date(b.publishedAt ?? 0).getTime() -
          new Date(a.publishedAt ?? 0).getTime()
      );

      setArticles(combined);
      setLastUpdated(automaticData.fetchedAt ?? "");
      const newestArticle = combined.find((item) => item.publishedAt)?.publishedAt ?? "";
      setLatestArticleAt(automaticData.latestArticleAt ?? newestArticle);
    } catch {
      setError("News updates could not be loaded. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadNews();
    const interval = window.setInterval(() => void loadNews(), 5 * 60 * 1000);
    return () => window.clearInterval(interval);
  }, []);

  const visibleArticles = useMemo(() => {
    const query = search.trim().toLowerCase();
    return articles.filter((article) => {
      const categoryMatch =
        activeCategory === "All" || article.category === activeCategory;
      const regionMatch =
        activeRegion === "All" || inferRegion(article) === activeRegion;
      const queryMatch =
        !query ||
        `${article.title} ${article.summary ?? ""} ${article.source}`
          .toLowerCase()
          .includes(query);
      return categoryMatch && regionMatch && queryMatch;
    });
  }, [articles, activeCategory, activeRegion, search]);

  const featuredArticle = visibleArticles[0];
  const remainingArticles = visibleArticles.slice(1);

  const buttonBase: React.CSSProperties = {
    border: "1px solid var(--border)",
    borderRadius: 999,
    background: "var(--surface)",
    color: "var(--text-secondary)",
    padding: "9px 14px",
    fontSize: 12,
    fontWeight: 650,
    cursor: "pointer",
    whiteSpace: "nowrap",
    transition: "all .2s ease",
  };

  return (
    <main
      className="economics-updates-page"
      style={{
        width: "100%",
        maxWidth: 1240,
        margin: "0 auto",
        padding: "clamp(22px, 4vw, 48px) clamp(15px, 2.5vw, 28px) 70px",
        color: "var(--text-primary)",
      }}
    >
      {/* Editorial hero */}
      <section
        style={{
          position: "relative",
          overflow: "hidden",
          borderRadius: 26,
          border: "1px solid rgba(99, 102, 241, .25)",
          background:
            "radial-gradient(circle at 85% 12%, rgba(79, 70, 229, .32), transparent 34%), radial-gradient(circle at 5% 100%, rgba(14, 165, 233, .16), transparent 35%), linear-gradient(125deg, #101a31 0%, #111b34 52%, #17254a 100%)",
          color: "#f8fafc",
          padding: "clamp(25px, 5vw, 48px)",
          marginBottom: 24,
          boxShadow: "0 18px 50px rgba(2, 6, 23, .2)",
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            right: "-42px",
            top: "-78px",
            width: 280,
            height: 280,
            borderRadius: "50%",
            border: "1px solid rgba(165, 180, 252, .14)",
            boxShadow:
              "0 0 0 34px rgba(165,180,252,.035), 0 0 0 70px rgba(165,180,252,.025)",
          }}
        />
        <div style={{ position: "relative", zIndex: 1, maxWidth: 760 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              border: "1px solid rgba(165, 180, 252, .25)",
              background: "rgba(99, 102, 241, .13)",
              color: "#c7d2fe",
              borderRadius: 999,
              padding: "7px 12px",
              fontSize: 10,
              fontWeight: 800,
              letterSpacing: 1.2,
              textTransform: "uppercase",
              marginBottom: 18,
            }}
          >
            <Sparkles size={13} />
            Study Hub · Economics Desk
          </div>

          <h1
            style={{
              fontSize: "clamp(32px, 5.2vw, 54px)",
              lineHeight: 1.06,
              letterSpacing: "-1.7px",
              margin: "0 0 15px",
              fontWeight: 800,
            }}
          >
            Economics, <span style={{ color: "#a5b4fc" }}>in focus.</span>
          </h1>
          <p
            style={{
              maxWidth: 650,
              color: "#cbd5e1",
              fontSize: "clamp(14px, 1.5vw, 16px)",
              lineHeight: 1.75,
              margin: "0 0 25px",
            }}
          >
            Essential developments shaping Pakistan and the global economy.
            Follow policy decisions, market movements and the data behind the
            headlines.
          </p>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 10,
            }}
          >
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                borderRadius: 10,
                padding: "10px 13px",
                background: "rgba(15, 23, 42, .52)",
                border: "1px solid rgba(148, 163, 184, .2)",
                color: "#e2e8f0",
                fontSize: 12,
              }}
            >
              <Globe2 size={15} color="#a5b4fc" />
              Pakistan & Global coverage
            </span>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                borderRadius: 10,
                padding: "10px 13px",
                background: "rgba(15, 23, 42, .52)",
                border: "1px solid rgba(148, 163, 184, .2)",
                color: "#e2e8f0",
                fontSize: 12,
              }}
            >
              <TrendingUp size={15} color="#86efac" />
              Policy, prices & trade
            </span>
          </div>
        </div>
      </section>

      {/* Feed status and refresh */}
      <section
        style={{
          ...surface,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 14,
          padding: "15px 18px",
          marginBottom: 25,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span
            style={{
              width: 42,
              height: 42,
              display: "grid",
              placeItems: "center",
              borderRadius: 13,
              background: "rgba(99, 102, 241, .13)",
              color: "#818cf8",
            }}
          >
            <Newspaper size={20} />
          </span>
          <div>
            <strong style={{ display: "block", fontSize: 13 }}>
              Your economics briefing
            </strong>
            <span
              style={{
                display: "block",
                color: "var(--text-secondary)",
                fontSize: 11,
                marginTop: 4,
              }}
            >
              {latestArticleAt
                ? `Latest article · ${formatDate(latestArticleAt)}`
                : lastUpdated
                  ? `Feed checked · ${formatDate(lastUpdated)}`
                  : "Publisher headlines and editorial updates"}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => void loadNews()}
          disabled={loading}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            border: "1px solid rgba(99, 102, 241, .35)",
            borderRadius: 11,
            padding: "10px 14px",
            background: "rgba(99, 102, 241, .1)",
            color: "var(--text-primary)",
            fontSize: 12,
            fontWeight: 700,
            cursor: loading ? "wait" : "pointer",
          }}
        >
          <RefreshCw size={14} />
          {loading ? "Updating" : "Refresh feed"}
        </button>
      </section>

      {/* Filters */}
      <section style={{ marginBottom: 25 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "end",
            flexWrap: "wrap",
            gap: 12,
            marginBottom: 13,
          }}
        >
          <div>
            <div
              style={{
                color: "#818cf8",
                fontSize: 10,
                fontWeight: 800,
                letterSpacing: 1.2,
                textTransform: "uppercase",
                marginBottom: 5,
              }}
            >
              Explore the latest
            </div>
            <h2
              style={{
                margin: 0,
                fontSize: "clamp(19px, 2.5vw, 24px)",
                letterSpacing: "-.4px",
              }}
            >
              Latest briefings
            </h2>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 9,
              border: "1px solid var(--border)",
              borderRadius: 11,
              background: "var(--surface)",
              padding: "0 12px",
              minWidth: "min(100%, 265px)",
            }}
          >
            <Search size={16} color="var(--text-secondary)" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search economic news..."
              aria-label="Search economics updates"
              style={{
                width: "100%",
                minWidth: 0,
                border: 0,
                outline: 0,
                padding: "11px 0",
                color: "var(--text-primary)",
                background: "transparent",
                font: "inherit",
                fontSize: 12,
              }}
            />
          </div>
        </div>

        <div style={{ marginBottom: 12 }}>
          <div
            style={{
              color: "var(--text-secondary)",
              fontSize: 10,
              fontWeight: 800,
              letterSpacing: 1,
              textTransform: "uppercase",
              marginBottom: 8,
            }}
          >
            Region
          </div>
          <div
            role="group"
            aria-label="Filter news by region"
            style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 5 }}
          >
            {regions.map((region) => {
              const active = activeRegion === region;
              return (
                <button
                  key={region}
                  type="button"
                  onClick={() => setActiveRegion(region)}
                  aria-pressed={active}
                  style={{
                    ...buttonBase,
                    color: active ? "var(--filter-active-text)" : "var(--text-secondary)",
                    borderColor: active ? "rgba(99, 102, 241, .55)" : "var(--border)",
                    background: active ? "rgba(99, 102, 241, .14)" : "var(--surface)",
                  }}
                >
                  {region === "All" ? "All Regions" : region === "Pakistan" ? "Pakistan" : "International"}
                </button>
              );
            })}
          </div>
        </div>

        <div
          role="group"
          aria-label="Filter news by topic"
          style={{
            display: "flex",
            gap: 8,
            overflowX: "auto",
            paddingBottom: 5,
            scrollbarWidth: "thin",
          }}
        >
          {categories.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={active}
                style={{
                  ...buttonBase,
                  color: active ? "var(--filter-active-text)" : "var(--text-secondary)",
                  borderColor: active
                    ? "rgba(99, 102, 241, .55)"
                    : "var(--border)",
                  background: active
                    ? "rgba(99, 102, 241, .14)"
                    : "var(--surface)",
                  boxShadow: active
                    ? "inset 0 0 0 1px rgba(99, 102, 241, .08)"
                    : "none",
                }}
              >
                {category}
              </button>
            );
          })}
        </div>
        <div
          style={{
            color: "var(--text-secondary)",
            fontSize: 11,
            marginTop: 10,
          }}
          aria-live="polite"
        >
          Showing {visibleArticles.length} {visibleArticles.length === 1 ? "article" : "articles"}
          {activeRegion !== "All" ? ` · ${activeRegion === "Pakistan" ? "Pakistan" : "International"}` : ""}
          {activeCategory !== "All" ? ` · ${activeCategory}` : ""}
        </div>
      </section>

      {/* News cards */}
      {loading && articles.length === 0 ? (
        <div style={{ ...surface, padding: 35, textAlign: "center" }}>
          Loading your economics briefing...
        </div>
      ) : error && articles.length === 0 ? (
        <div style={{ ...surface, padding: 30, textAlign: "center" }}>
          <p style={{ color: "var(--text-secondary)" }}>{error}</p>
          <button type="button" onClick={() => void loadNews()}>
            Try again
          </button>
        </div>
      ) : visibleArticles.length ? (
        <>
          {featuredArticle && (
            <article
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(0, 1.35fr) minmax(220px, .65fr)",
                gap: 0,
                overflow: "hidden",
                borderRadius: 20,
                border: "1px solid rgba(99, 102, 241, .28)",
                background:
                  "linear-gradient(120deg, var(--surface) 0%, rgba(79, 70, 229, .075) 100%)",
                marginBottom: 17,
                boxShadow: "0 12px 35px rgba(2, 6, 23, .08)",
              }}
            >
              <div style={{ padding: "clamp(20px, 3vw, 30px)" }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 9,
                    marginBottom: 17,
                  }}
                >
                  <span
                    style={{
                      color: "#a5b4fc",
                      background: "rgba(99, 102, 241, .14)",
                      border: "1px solid rgba(99, 102, 241, .25)",
                      borderRadius: 7,
                      padding: "5px 8px",
                      fontSize: 9,
                      fontWeight: 850,
                      letterSpacing: .8,
                      textTransform: "uppercase",
                    }}
                  >
                    Editor's pick
                  </span>
                  <span
                    style={{
                      color: getCategoryStyle(featuredArticle.category).icon,
                      fontSize: 10,
                      fontWeight: 800,
                      letterSpacing: .5,
                      textTransform: "uppercase",
                    }}
                  >
                    {featuredArticle.category}
                  </span>
                </div>
                <h3
                  style={{
                    fontSize: "clamp(20px, 3vw, 29px)",
                    lineHeight: 1.3,
                    letterSpacing: "-.7px",
                    margin: "0 0 13px",
                    maxWidth: 720,
                  }}
                >
                  {featuredArticle.title}
                </h3>
                {featuredArticle.summary && (
                  <p
                    style={{
                      color: "var(--text-secondary)",
                      fontSize: 13,
                      lineHeight: 1.8,
                      margin: "0 0 20px",
                      maxWidth: 720,
                    }}
                  >
                    {featuredArticle.summary}
                  </p>
                )}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 13,
                    color: "var(--text-secondary)",
                    fontSize: 11,
                    marginBottom: 20,
                  }}
                >
                  <span style={{ fontWeight: 750, color: "var(--text-primary)" }}>
                    {featuredArticle.source}
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                    <CalendarDays size={13} />
                    {formatDate(featuredArticle.publishedAt)}
                  </span>
                </div>
                <a
                  href={featuredArticle.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    borderRadius: 10,
                    padding: "11px 15px",
                    color: "#fff",
                    background: "linear-gradient(110deg, #4f46e5, #6366f1)",
                    textDecoration: "none",
                    fontSize: 12,
                    fontWeight: 750,
                    boxShadow: "0 7px 18px rgba(79, 70, 229, .24)",
                  }}
                >
                  Read full story <ArrowUpRight size={15} />
                </a>
              </div>
              <div
                aria-hidden="true"
                style={{
                  minHeight: 210,
                  display: "grid",
                  placeItems: "center",
                  position: "relative",
                  overflow: "hidden",
                  background:
                    "radial-gradient(circle at 50% 42%, rgba(129, 140, 248, .28), transparent 43%), linear-gradient(145deg, rgba(30, 41, 90, .2), rgba(79, 70, 229, .15))",
                  borderLeft: "1px solid rgba(99, 102, 241, .13)",
                }}
              >
                <div
                  style={{
                    width: 126,
                    height: 126,
                    borderRadius: 32,
                    display: "grid",
                    placeItems: "center",
                    transform: "rotate(-8deg)",
                    border: "1px solid rgba(165, 180, 252, .3)",
                    background: "rgba(99, 102, 241, .14)",
                    boxShadow: "0 20px 60px rgba(2, 6, 23, .18)",
                  }}
                >
                  <TrendingUp size={58} color="#a5b4fc" strokeWidth={1.25} />
                </div>
                <span
                  style={{
                    position: "absolute",
                    bottom: 18,
                    color: "var(--text-secondary)",
                    fontSize: 9,
                    fontWeight: 800,
                    letterSpacing: 2,
                  }}
                >
                  ECONOMIC INTELLIGENCE
                </span>
              </div>
            </article>
          )}

          {remainingArticles.length > 0 && (
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(min(100%, 285px), 1fr))",
                gap: 15,
              }}
            >
              {remainingArticles.map((article) => {
                const tone = getCategoryStyle(article.category);
                return (
                  <article
                    key={article.id}
                    style={{
                      ...surface,
                      position: "relative",
                      overflow: "hidden",
                      padding: "20px",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      minHeight: 250,
                      gap: 13,
                      transition:
                        "transform .22s ease, border-color .22s ease, box-shadow .22s ease",
                    }}
                  >
                    <div
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        height: 3,
                        background: `linear-gradient(90deg, ${tone.icon}, transparent 85%)`,
                      }}
                    />
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 10,
                      }}
                    >
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          border: `1px solid ${tone.line}`,
                          borderRadius: 7,
                          padding: "5px 8px",
                          background: tone.tint,
                          color: tone.icon,
                          fontSize: 9,
                          fontWeight: 850,
                          letterSpacing: .55,
                          textTransform: "uppercase",
                        }}
                      >
                        {article.category}
                      </span>
                      <span
                        style={{
                          color: "var(--text-secondary)",
                          fontSize: 9,
                          whiteSpace: "nowrap",
                        }}
                      >
                        {article.type === "manual" ? "STUDY HUB" : "LIVE FEED"}
                      </span>
                    </div>

                    <h3
                      style={{
                        fontSize: 16,
                        lineHeight: 1.5,
                        letterSpacing: "-.2px",
                        margin: "2px 0 0",
                        overflowWrap: "anywhere",
                      }}
                    >
                      {article.title}
                    </h3>
                    {article.summary && (
                      <p
                        style={{
                          color: "var(--text-secondary)",
                          fontSize: 12,
                          lineHeight: 1.75,
                          margin: 0,
                        }}
                      >
                        {article.summary}
                      </p>
                    )}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: 9,
                        color: "var(--text-secondary)",
                        fontSize: 10,
                        marginTop: "auto",
                        paddingTop: 12,
                        borderTop: "1px solid var(--border)",
                      }}
                    >
                      <strong style={{ color: "var(--text-primary)" }}>
                        {article.source}
                      </strong>
                      <span>·</span>
                      <span>{formatDate(article.publishedAt)}</span>
                    </div>
                    <a
                      href={article.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 7,
                        width: "fit-content",
                        color: "var(--primary)",
                        textDecoration: "none",
                        fontSize: 11,
                        fontWeight: 800,
                      }}
                    >
                      Read full story <ExternalLink size={13} />
                    </a>
                  </article>
                );
              })}
            </div>
          )}
        </>
      ) : (
        <div style={{ ...surface, padding: 38, textAlign: "center" }}>
          <Newspaper
            size={30}
            color="var(--text-secondary)"
            style={{ marginBottom: 10 }}
          />
          <h3 style={{ margin: "0 0 7px", fontSize: 17 }}>
            No stories match your search
          </h3>
          <p style={{ color: "var(--text-secondary)", fontSize: 12 }}>
            Try a different keyword or choose another topic.
          </p>
        </div>
      )}

      <div
        style={{
          marginTop: 23,
          padding: "13px 15px",
          borderLeft: "3px solid rgba(99, 102, 241, .55)",
          background: "var(--surface-secondary)",
          borderRadius: "0 10px 10px 0",
          color: "var(--text-secondary)",
          fontSize: 10,
          lineHeight: 1.7,
        }}
      >
        Study Hub provides headlines and brief summaries for educational
        awareness. All reporting remains the property of its original
        publishers; follow the source link for the complete article.
      </div>
    </main>
  );
}
