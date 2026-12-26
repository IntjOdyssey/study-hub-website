
import { useMemo, useState } from "react";
import {
  BookOpen,
  Bookmark,
  FileText,
  Search,
  BookMarked,
  GraduationCap,
  LibraryBig,
  Download,
  FolderOpen,
} from "lucide-react";

type ResourceCategory =
  | "All Resources"
  | "Books & E-books"
  | "Lecture Notes"
  | "Reports & Study Guides";

type Resource = {
  id: string;
  title: string;
  description: string;
  category: Exclude<ResourceCategory, "All Resources">;
  format: string;
  url: string;
};

const categories: {
  label: ResourceCategory;
  icon: typeof BookOpen;
}[] = [
  { label: "All Resources", icon: LibraryBig },
  { label: "Books & E-books", icon: BookOpen },
  { label: "Lecture Notes", icon: FileText },
  { label: "Reports & Study Guides", icon: GraduationCap },
];

// Add verified, legally distributable resources here.
const resources: Resource[] = [];

const bookmarkStorageKey = "study-hub-library-bookmarks";

function getSavedBookmarks(): string[] {
  try {
    const saved = localStorage.getItem(bookmarkStorageKey);
    const parsed: unknown = saved ? JSON.parse(saved) : [];

    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string")
      : [];
  } catch {
    return [];
  }
}

export default function LibraryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] =
    useState<ResourceCategory>("All Resources");
  const [bookmarks, setBookmarks] = useState<string[]>(getSavedBookmarks);
  const [showBookmarksOnly, setShowBookmarksOnly] = useState(false);

  const filteredResources = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return resources.filter((resource) => {
      const matchesCategory =
        activeCategory === "All Resources" ||
        resource.category === activeCategory;

      const matchesSearch =
        !query ||
        resource.title.toLowerCase().includes(query) ||
        resource.description.toLowerCase().includes(query);

      const matchesBookmarks =
        !showBookmarksOnly || bookmarks.includes(resource.id);

      return matchesCategory && matchesSearch && matchesBookmarks;
    });
  }, [searchQuery, activeCategory, bookmarks, showBookmarksOnly]);

  function toggleBookmark(resourceId: string) {
    setBookmarks((current) => {
      const updated = current.includes(resourceId)
        ? current.filter((id) => id !== resourceId)
        : [...current, resourceId];

      try {
        localStorage.setItem(
          bookmarkStorageKey,
          JSON.stringify(updated)
        );
      } catch {
        // Bookmarks remain available in the current session.
      }

      return updated;
    });
  }

  const pageStyle = {
    width: "100%",
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "32px 20px 64px",
    color: "var(--text-primary)",
  } as const;

  const cardStyle = {
    padding: "22px",
    border: "1px solid var(--border)",
    borderRadius: "14px",
    background: "var(--surface)",
  } as const;

  return (
    <section style={pageStyle}>
      {/* Page heading */}
      <header style={{ marginBottom: "28px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            color: "var(--primary)",
            marginBottom: "10px",
          }}
        >
          <LibraryBig size={23} />
          <span style={{ fontSize: "13px", fontWeight: 700 }}>
            STUDY HUB LIBRARY
          </span>
        </div>

        <h1
          style={{
            fontSize: "clamp(28px, 5vw, 38px)",
            lineHeight: 1.2,
            margin: "0 0 10px",
          }}
        >
          Learning Resources
        </h1>

        <p
          style={{
            maxWidth: "680px",
            color: "var(--text-secondary)",
            lineHeight: 1.7,
            margin: 0,
          }}
        >
          Explore free books, e-books, lecture notes, reports and
          study guides in one place.
        </p>

        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "7px",
            marginTop: "16px",
            padding: "7px 12px",
            borderRadius: "30px",
            background: "var(--surface-secondary)",
            color: "var(--text-secondary)",
            fontSize: "12px",
            fontWeight: 600,
          }}
        >
          <Download size={14} />
          Free access · No login required
        </div>
      </header>

      {/* Search */}
      <div
        style={{
          ...cardStyle,
          padding: "12px 16px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
          marginBottom: "22px",
        }}
      >
        <Search size={20} color="var(--text-secondary)" />

        <input
          type="search"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder="Search books, notes and study materials..."
          aria-label="Search library resources"
          style={{
            width: "100%",
            minWidth: 0,
            border: "none",
            outline: "none",
            background: "transparent",
            color: "var(--text-primary)",
            fontSize: "14px",
          }}
        />
      </div>

      {/* Categories and bookmarks */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "9px",
          marginBottom: "26px",
        }}
      >
        {categories.map(({ label, icon: Icon }) => {
          const active = activeCategory === label;

          return (
            <button
              key={label}
              type="button"
              onClick={() => setActiveCategory(label)}
              aria-pressed={active}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "10px 13px",
                borderRadius: "9px",
                border: `1px solid ${
                  active ? "var(--primary)" : "var(--border)"
                }`,
                background: active
                  ? "var(--surface-secondary)"
                  : "var(--surface)",
                color: active
                  ? "var(--primary)"
                  : "var(--text-secondary)",
                fontSize: "13px",
                fontWeight: active ? 700 : 500,
                cursor: "pointer",
              }}
            >
              <Icon size={16} />
              {label}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setShowBookmarksOnly((value) => !value)}
          aria-pressed={showBookmarksOnly}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "10px 13px",
            borderRadius: "9px",
            border: "1px solid var(--border)",
            background: showBookmarksOnly
              ? "var(--surface-secondary)"
              : "var(--surface)",
            color: showBookmarksOnly
              ? "var(--primary)"
              : "var(--text-secondary)",
            fontSize: "13px",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          <Bookmark size={16} />
          Bookmarks ({bookmarks.length})
        </button>
      </div>

      {/* Resource results */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "12px",
          marginBottom: "16px",
        }}
      >
        <h2 style={{ fontSize: "19px", margin: 0 }}>
          {showBookmarksOnly ? "Saved Resources" : activeCategory}
        </h2>

        <span
          style={{
            color: "var(--text-secondary)",
            fontSize: "12px",
          }}
        >
          {filteredResources.length} resources
        </span>
      </div>

      {filteredResources.length > 0 ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
            gap: "16px",
          }}
        >
          {filteredResources.map((resource) => {
            const isBookmarked = bookmarks.includes(resource.id);

            return (
              <article
                key={resource.id}
                style={{
                  ...cardStyle,
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <BookMarked
                    size={24}
                    color="var(--primary)"
                  />

                  <button
                    type="button"
                    onClick={() => toggleBookmark(resource.id)}
                    aria-label={
                      isBookmarked
                        ? "Remove bookmark"
                        : "Save bookmark"
                    }
                    title={
                      isBookmarked
                        ? "Remove bookmark"
                        : "Save bookmark"
                    }
                    style={{
                      border: "none",
                      background: "transparent",
                      color: isBookmarked
                        ? "var(--primary)"
                        : "var(--text-secondary)",
                      cursor: "pointer",
                      padding: "5px",
                    }}
                  >
                    <Bookmark
                      size={19}
                      fill={isBookmarked ? "currentColor" : "none"}
                    />
                  </button>
                </div>

                <div>
                  <h3 style={{ fontSize: "17px", margin: "0 0 8px" }}>
                    {resource.title}
                  </h3>

                  <p
                    style={{
                      color: "var(--text-secondary)",
                      fontSize: "13px",
                      lineHeight: 1.6,
                      margin: 0,
                    }}
                  >
                    {resource.description}
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "10px",
                    marginTop: "auto",
                    paddingTop: "10px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "11px",
                      color: "var(--text-secondary)",
                    }}
                  >
                    {resource.category} · {resource.format}
                  </span>

                  <a
                    href={resource.url}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      color: "var(--primary)",
                      fontSize: "13px",
                      fontWeight: 700,
                      textDecoration: "none",
                    }}
                  >
                    Open resource
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div
          style={{
            ...cardStyle,
            textAlign: "center",
            padding: "48px 20px",
          }}
        >
          <FolderOpen
            size={42}
            color="var(--text-secondary)"
            style={{ marginBottom: "14px" }}
          />

          <h3 style={{ fontSize: "18px", margin: "0 0 8px" }}>
            {showBookmarksOnly
              ? "No bookmarked resources yet"
              : searchQuery
                ? "No matching resources found"
                : "Library resources are coming soon"}
          </h3>

          <p
            style={{
              maxWidth: "460px",
              margin: "0 auto",
              color: "var(--text-secondary)",
              fontSize: "13px",
              lineHeight: 1.7,
            }}
          >
            {showBookmarksOnly
              ? "Save resources with the bookmark icon and they will appear here."
              : searchQuery
                ? "Try another search term or select a different category."
                : "Free books, lecture notes, reports and study guides will be added here."}
          </p>

          {(searchQuery || showBookmarksOnly) && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setShowBookmarksOnly(false);
                setActiveCategory("All Resources");
              }}
              style={{
                marginTop: "18px",
                padding: "9px 15px",
                border: "1px solid var(--border)",
                borderRadius: "8px",
                background: "var(--surface-secondary)",
                color: "var(--primary)",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Clear filters
            </button>
          )}
        </div>
      )}
    </section>
  );
}
