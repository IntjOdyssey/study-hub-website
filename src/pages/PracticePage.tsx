import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  ExternalLink,
  Newspaper,
  RefreshCw,
  Search,
  ShieldCheck,
} from "lucide-react";

type NewsCategory =
  | "Pakistan Economy"
  | "Global Economy"
  | "Inflation"
  | "Monetary Policy"
  | "Trade";

type NewsArticle = {
  id: string;
  title: string;
  summary?: string;
  link: string;
  source: string;
  publishedAt?: string;
  category: NewsCategory;
  type?: "automatic" | "manual";
};

type NewsFile = {
  fetchedAt?: string;
  articles?: NewsArticle[];
};

const categories = [
  "All",
  "Pakistan Economy",
  "Global Economy",
  "Inflation",
  "Monetary Policy",
  "Trade",
] as const;

const panelStyle: React.CSSProperties = {
  border: "1px solid var(--border)",
  borderRadius: 14,
  background: "var(--surface)",
};

function formatDate(value?: string) {
  if (!value) return "Date not provided";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Date not provided";
  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export default function PracticePage() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [activeCategory, setActiveCategory] =
    useState<(typeof categories)[number]>("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState("");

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

      const automaticArticles = (automaticData.articles ?? []).map((item) => ({
        ...item,
        type: "automatic" as const,
      }));
      const manualArticles = manualData.map((item) => ({
        ...item,
        type: "manual" as const,
      }));

      const combined = [...manualArticles, ...automaticArticles].sort(
        (a, b) =>
          new Date(b.publishedAt ?? 0).getTime() -
          new Date(a.publishedAt ?? 0).getTime()
      );

      setArticles(combined);
      setLastUpdated(automaticData.fetchedAt ?? "");
    } catch {
      setError(
        "Updates are temporarily unavailable. Please try again shortly."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadNews();
    // The scheduled GitHub workflow refreshes the data file; this interval
    // only re-reads the latest published file while the page remains open.
    const interval = window.setInterval(() => void loadNews(), 5 * 60 * 1000);
    return () => window.clearInterval(interval);
  }, []);

  const visibleArticles = useMemo(() => {
    const query = search.trim().toLowerCase();
    return articles.filter((article) => {
      const matchesCategory =
        activeCategory === "All" || article.category === activeCategory;
      const matchesSearch =
        !query ||
        `${article.title} ${article.summary ?? ""} ${article.source}`
          .toLowerCase()
          .includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [articles, activeCategory, search]);

  return (
    <section
      style={{
        width: "100%",
        maxWidth: 1200,
        margin: "0 auto",
        padding: "clamp(24px, 4vw, 42px) 20px 64px",
        color: "var(--text-primary)",
      }}
    >
      <header style={{ marginBottom: 26 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 9,
            color: "var(--primary)",
            marginBottom: 10,
          }}
        >
          <Newspaper size={22} />
          <span style={{ fontSize: 12, fontWeight: 800, letterSpacing: 0.7 }}>
            STUDY HUB • ECONOMICS DESK
          </span>
        </div>
        <h1
          style={{
            fontSize: "clamp(29px, 5vw, 42px)",
            lineHeight: 1.15,
            margin: "0 0 11px",
          }}
        >
          Economics Updates
        </h1>
        <p
          style={{
            maxWidth: 720,
            color: "var(--text-secondary)",
            lineHeight: 1.7,
            margin: 0,
          }}
        >
          Follow important developments in Pakistan and the global economy,
          including inflation, monetary policy, trade and economic research.
        </p>
      </header>

      <div
        style={{
          ...panelStyle,
          padding: "16px 18px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 14,
          marginBottom: 22,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
          <span
            style={{
              width: 40,
              height: 40,
              display: "grid",
              placeItems: "center",
              borderRadius: 11,
              background: "var(--surface-secondary)",
              color: "var(--primary)",
            }}
          >
            <ShieldCheck size={21} />
          </span>
          <div>
            <strong style={{ display: "block", fontSize: 14 }}>
              Publisher-sourced updates
            </strong>
            <span style={{ color: "var(--text-secondary)", fontSize: 12 }}>
              Headlines and summaries link to their original publishers.
            </span>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ color: "var(--text-secondary)", fontSize: 12 }}>
            {lastUpdated
              ? `Feed checked ${formatDate(lastUpdated)}`
              : "Feed update time unavailable"}
          </span>
          <button
            type="button"
            onClick={() => void loadNews()}
            disabled={loading}
            aria-label="Refresh economics updates"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 7,
              border: "1px solid var(--border)",
              borderRadius: 9,
              padding: "9px 12px",
              color: "var(--text-primary)",
              background: "var(--surface)",
              cursor: loading ? "wait" : "pointer",
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            <RefreshCw size={14} />
            Refresh
          </button>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          border: "1px solid var(--border)",
          borderRadius: 11,
          background: "var(--surface)",
          padding: "0 13px",
          marginBottom: 15,
        }}
      >
        <Search size={18} color="var(--text-secondary)" />
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search headlines, topics or publishers..."
          aria-label="Search economics updates"
          style={{
            width: "100%",
            minWidth: 0,
            border: 0,
            outline: 0,
            padding: "13px 0",
            color: "var(--text-primary)",
            background: "transparent",
            font: "inherit",
          }}
        />
      </div>

      <div
        role="group"
        aria-label="Filter news by category"
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 8,
          marginBottom: 22,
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
                border: `1px solid ${active ? "var(--primary)" : "var(--border)"}`,
                borderRadius: 999,
                padding: "8px 13px",
                color: active ? "var(--primary)" : "var(--text-secondary)",
                background: active
                  ? "var(--surface-secondary)"
                  : "var(--surface)",
                fontSize: 12,
                fontWeight: active ? 700 : 500,
                cursor: "pointer",
              }}
            >
              {category}
            </button>
          );
        })}
      </div>

      {loading && articles.length === 0 ? (
        <div style={{ ...panelStyle, padding: 28, textAlign: "center" }}>
          Loading economics updates...
        </div>
      ) : error && articles.length === 0 ? (
        <div style={{ ...panelStyle, padding: 24, textAlign: "center" }}>
          <p style={{ color: "var(--text-secondary)" }}>{error}</p>
          <button type="button" onClick={() => void loadNews()}>
            Try again
          </button>
        </div>
      ) : visibleArticles.length > 0 ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 310px), 1fr))",
            gap: 15,
          }}
        >
          {visibleArticles.map((article) => (
            <article
              key={article.id}
              style={{
                ...panelStyle,
                padding: "19px",
                display: "flex",
                flexDirection: "column",
                minWidth: 0,
                gap: 13,
              }}
            >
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
                    color: "var(--primary)",
                    fontSize: 11,
                    fontWeight: 800,
                  }}
                >
                  {article.category.toUpperCase()}
                </span>
                <span
                  style={{
                    fontSize: 10,
                    color: "var(--text-secondary)",
                    border: "1px solid var(--border)",
                    borderRadius: 999,
                    padding: "4px 7px",
                    whiteSpace: "nowrap",
                  }}
                >
                  {article.type === "manual" ? "Study Hub" : "Auto update"}
                </span>
              </div>

              <h2
                style={{
                  fontSize: 17,
                  lineHeight: 1.45,
                  margin: 0,
                  overflowWrap: "anywhere",
                }}
              >
                {article.title}
              </h2>

              {article.summary && (
                <p
                  style={{
                    color: "var(--text-secondary)",
                    fontSize: 13,
                    lineHeight: 1.7,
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
                  gap: 10,
                  color: "var(--text-secondary)",
                  fontSize: 11,
                  marginTop: "auto",
                  paddingTop: 10,
                  borderTop: "1px solid var(--border)",
                }}
              >
                <span>{article.source}</span>
                <span>•</span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                  <CalendarDays size={12} />
                  {formatDate(article.publishedAt)}
                </span>
              </div>

              <a
                href={article.link}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  color: "var(--primary)",
                  fontSize: 13,
                  fontWeight: 700,
                  textDecoration: "none",
                  width: "fit-content",
                }}
              >
                Read original update
                <ExternalLink size={14} />
                <ArrowUpRight size={13} />
              </a>
            </article>
          ))}
        </div>
      ) : (
        <div style={{ ...panelStyle, padding: 28, textAlign: "center" }}>
          <Newspaper
            size={28}
            color="var(--text-secondary)"
            style={{ marginBottom: 8 }}
          />
          <h2 style={{ fontSize: 17, margin: "0 0 7px" }}>
            No updates found
          </h2>
          <p style={{ color: "var(--text-secondary)", fontSize: 13 }}>
            Try another category or search term. New publisher updates will
            appear after the next scheduled feed check.
          </p>
        </div>
      )}

      <p
        style={{
          marginTop: 22,
          color: "var(--text-secondary)",
          fontSize: 11,
          lineHeight: 1.6,
        }}
      >
        News content belongs to its original publishers. Study Hub displays
        headlines and short feed descriptions for educational awareness and
        links readers to the original source.
      </p>
    </section>
  );
}
