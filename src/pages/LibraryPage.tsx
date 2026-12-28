
import { useMemo, useState } from "react";
import { libraryResources, type LibraryResource } from "../data/libraryResources";
import {
  BookOpen,
  Bookmark,
  BookmarkCheck,
  Search,
  LibraryBig,
  Download,
  Clock,
  ChevronLeft,
  ExternalLink,
  BookMarked,
  GraduationCap,
  FileText,
  X,
  ArrowUpRight,
  SlidersHorizontal,
  Sparkles,
  BookCopy,
  Layers,
} from "lucide-react";
import "../styles/library.css";

type ResourceCategory =
  | "Books & E-books"
  | "Lecture Notes"
  | "Research & Reports"
  | "Study Guides";

type CategoryName = "All Resources" | ResourceCategory;

type SubjectName = "All Subjects" | string;

type Resource = Omit<LibraryResource, "category" | "cover"> & {
  category: ResourceCategory;
  cover: Omit<LibraryResource["cover"], "style"> & {
    style: "classic" | "modern" | "minimal" | "academic";
  };
};

const categories: {
  name: CategoryName;
  icon: typeof LibraryBig;
}[] = [
  { name: "All Resources", icon: LibraryBig },
  { name: "Books & E-books", icon: BookOpen },
  { name: "Lecture Notes", icon: FileText },
  { name: "Research & Reports", icon: GraduationCap },
  { name: "Study Guides", icon: BookMarked },
];

const resources = libraryResources as Resource[];

const BOOKMARKS_KEY = "study-hub-library-bookmarks";
const HISTORY_KEY = "study-hub-library-history";

function readStorage<T>(key: string, fallback: T): T {
  try {
    const saved = localStorage.getItem(key);
    return saved ? (JSON.parse(saved) as T) : fallback;
  } catch {
    return fallback;
  }
}

function getPdfPreviewUrl(resource: Resource) {
  return `https://drive.google.com/file/d/${resource.driveFileId}/preview`;
}

function getPdfDownloadUrl(resource: Resource) {
  return `https://drive.google.com/uc?export=download&id=${resource.driveFileId}`;
}

function getPdfOpenUrl(resource: Resource) {
  return `https://drive.google.com/file/d/${resource.driveFileId}/view`;
}

function CoverArtwork({
  resource,
  compact = false,
}: {
  resource: Resource;
  compact?: boolean;
}) {
  const { cover } = resource;

  return (
    <div
      className={`library-cover library-cover-${cover.style} ${
        compact ? "library-cover-compact" : ""
      }`}
      style={{ background: cover.background }}
      aria-label={`Designed cover for ${resource.title}`}
    >
      <div className="cover-decoration cover-decoration-one" />
      <div className="cover-decoration cover-decoration-two" />

      <div className="cover-inner">
        <span className="cover-label" style={{ color: cover.accent }}>
          {cover.label}
        </span>

        <div className="cover-main">
          <div className="cover-line" style={{ background: cover.accent }} />
          <h3>{cover.shortTitle}</h3>
          <div
            className="cover-line cover-line-short"
            style={{ background: cover.accent }}
          />
        </div>

        <div className="cover-bottom">
          <span className="cover-author">{resource.author}</span>
          <span className="cover-brand">STUDY HUB</span>
        </div>
      </div>

      <div className="cover-spine" />
    </div>
  );
}

export default function LibraryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] =
    useState<CategoryName>("All Resources");
  const [activeSubject, setActiveSubject] =
    useState<SubjectName>("All Subjects");
  const [bookmarks, setBookmarks] = useState<string[]>(() =>
    readStorage<string[]>(BOOKMARKS_KEY, []),
  );
  const [history, setHistory] = useState<string[]>(() =>
    readStorage<string[]>(HISTORY_KEY, []),
  );
  const [showBookmarksOnly, setShowBookmarksOnly] = useState(false);
  const [activeResource, setActiveResource] = useState<Resource | null>(null);

  const subjects = useMemo(
    () =>
        [...new Set(resources.map((resource) => resource.subject))].sort(
        (a, b) => a.localeCompare(b),
        ),
    [],
    );

  const filteredResources = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return resources.filter((resource) => {
        const matchesCategory =
        activeCategory === "All Resources" ||
        resource.category === activeCategory;

        const matchesSubject =
        activeSubject === "All Subjects" ||
        resource.subject === activeSubject;

        const searchableText = [
        resource.title,
        resource.author,
        resource.subject,
        resource.description,
        ...resource.keywords,
        ]
        .join(" ")
        .toLowerCase();

        const matchesSearch = !query || searchableText.includes(query);

        const matchesBookmark =
        !showBookmarksOnly || bookmarks.includes(resource.id);

        return (
        matchesCategory &&
        matchesSubject &&
        matchesSearch &&
        matchesBookmark
        );
    });
    }, [
    searchQuery,
    activeCategory,
    activeSubject,
    bookmarks,
    showBookmarksOnly,
    ]);

  const recentResources = useMemo(
    () =>
      history
        .map((id) => resources.find((resource) => resource.id === id))
        .filter((resource): resource is Resource => Boolean(resource)),
    [history],
  );

  function toggleBookmark(resourceId: string) {
    const updated = bookmarks.includes(resourceId)
      ? bookmarks.filter((id) => id !== resourceId)
      : [...bookmarks, resourceId];

    setBookmarks(updated);
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(updated));
  }

  function openResource(resource: Resource) {
    const updatedHistory = [
      resource.id,
      ...history.filter((id) => id !== resource.id),
    ].slice(0, 10);

    setHistory(updatedHistory);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
    setActiveResource(resource);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeReader() {
    setActiveResource(null);
  }

  function clearFilters() {
    setSearchQuery("");
    setActiveCategory("All Resources");
    setActiveSubject("All Subjects");
    setShowBookmarksOnly(false);
  }

  const hasFilters =
    searchQuery.trim() !== "" ||
    activeCategory !== "All Resources" ||
    activeSubject !== "All Subjects" ||
    showBookmarksOnly;

  return (
    <main className="library-page">

      {activeResource ? (
        <section className="library-reader">
          <div className="library-reader-top">
            <button
              onClick={closeReader}
              className="library-reader-button"
            >
              <ChevronLeft size={17} />
              Back to Library
            </button>

            <div className="library-reader-actions">
              <button
                onClick={() => toggleBookmark(activeResource.id)}
                className="library-reader-button"
              >
                {bookmarks.includes(activeResource.id) ? (
                  <BookmarkCheck size={16} />
                ) : (
                  <Bookmark size={16} />
                )}
                {bookmarks.includes(activeResource.id)
                  ? "Bookmarked"
                  : "Bookmark"}
              </button>

              <a
                href={getPdfDownloadUrl(activeResource)}
                download={activeResource.filename}
                className="library-reader-button primary"
              >
                <Download size={16} />
                Download
              </a>

              <a
                href={getPdfOpenUrl(activeResource)}
                target="_blank"
                rel="noreferrer"
                className="library-reader-button"
              >
                <ExternalLink size={15} />
                Open separately
              </a>
            </div>
          </div>

          <div className="library-reader-heading">
            <div className="library-kicker">
              <BookOpen size={14} />
              STUDY HUB RESOURCE READER
            </div>
            <h1>{activeResource.title}</h1>
            <p>
              {activeResource.author} · {activeResource.subject}
            </p>
          </div>

          <div className="library-reader-frame">
            <iframe
              key={activeResource.id}
              src={getPdfPreviewUrl(activeResource)}
              title={activeResource.title}
            />
          </div>

          <p className="library-reader-note">
            Agar resource browser mein display na ho, to Open separately ya Download use karein.
          </p>
        </section>
      ) : (
        <>
          <header className="library-hero">
            <div className="library-hero-content">
              <div className="library-kicker">
                <Sparkles size={14} />
                STUDY HUB DIGITAL LIBRARY
              </div>

              <h1>Discover Your Next Read.</h1>

              <p>
                A growing collection of academic books, study notes and
                learning resources. Explore knowledge, one page at a time.
              </p>

              <div className="library-hero-stats">
                <div className="library-hero-stat">
                  <BookOpen size={19} />
                  <span>
                    <strong>{resources.length}</strong> Resources
                  </span>
                </div>
                <div className="library-hero-stat">
                  <Bookmark size={18} />
                  <span>
                    <strong>{bookmarks.length}</strong> Bookmarks
                  </span>
                </div>
                <div className="library-hero-stat">
                  <Layers size={18} />
                  <span>
                    <strong>{categories.length - 1}</strong> Collections
                  </span>
                </div>
              </div>
            </div>
          </header>

          <div className="library-search-wrap">
            <div className="library-search">
              <Search size={21} color="var(--text-secondary)" />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search books, authors, subjects..."
                aria-label="Search library resources"
              />
              {searchQuery && (
                <button
                  className="library-search-clear"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                >
                  <X size={17} />
                </button>
              )}
              <SlidersHorizontal
                size={19}
                color="var(--text-secondary)"
              />
            </div>
          </div>

          <div className="library-browse-controls">
          <section className="library-section">
            <div className="library-section-heading">
                <div>
                <h2>Browse by Subject</h2>
                <p>Explore books and learning materials by academic subject.</p>
                </div>
            </div>

            <div className="library-subject-select-wrap">
              <select
                className="library-subject-select"
                value={activeSubject}
                onChange={(event) => {
                  setActiveSubject(event.target.value);
                  setShowBookmarksOnly(false);
                }}
                aria-label="Select a subject"
              >
                <option value="All Subjects">
                  All Subjects ({resources.length})
                </option>

                {subjects.map((subject) => {
                  const count = resources.filter(
                    (resource) => resource.subject === subject,
                  ).length;

                  return (
                    <option key={subject} value={subject}>
                      {subject} ({count})
                    </option>
                  );
                })}
              </select>
            </div>
            </section>

          <section className="library-section">
            <div className="library-section-heading">
              <div>
                <h2>Browse Collections</h2>
                <p>Find resources by their type.</p>
              </div>
            </div>

            <div className="library-category-select-wrap">
              <select
                className="library-category-select"
                value={activeCategory}
                onChange={(event) => {
                  const selectedCategory = categories.find(
                    (category) => category.name === event.target.value
                  );

                  if (selectedCategory) {
                    setActiveCategory(selectedCategory.name);
                    setShowBookmarksOnly(false);
                  }
                }}
                aria-label="Select a collection"
              >
                {categories.map((category) => (
                  <option key={category.name} value={category.name}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
          </section>
          </div>

          <section className="library-section">
            <div className="library-section-heading">
              <div>
                <h2>Your Reading Space</h2>
                <p>Quick access to your personal collection.</p>
              </div>
            </div>

            <div className="library-personal-grid">
              <button
                className="library-personal-card"
                onClick={() => {
                  setShowBookmarksOnly((current) => !current);
                  setActiveCategory("All Resources");
                  setActiveSubject("All Subjects");
                }}
              >
                <span className="library-personal-icon">
                  <Bookmark size={21} />
                </span>
                <span>
                  <strong>My Bookmarks</strong>
                  <small>{bookmarks.length} saved resources</small>
                </span>
              </button>

              <button
                className="library-personal-card"
                onClick={() => {
                  setShowBookmarksOnly(false);
                  setActiveCategory("All Resources");
                  setActiveSubject("All Subjects");
                  setSearchQuery("");
                  if (recentResources[0]) {
                    openResource(recentResources[0]);
                  }
                }}
                disabled={recentResources.length === 0}
              >
                <span className="library-personal-icon">
                  <Clock size={21} />
                </span>
                <span>
                  <strong>Continue Reading</strong>
                  <small>
                    {recentResources.length
                      ? "Reopen your last resource"
                      : "No reading history yet"}
                  </small>
                </span>
              </button>

              <div className="library-personal-card">
                <span className="library-personal-icon">
                  <BookCopy size={21} />
                </span>
                <span>
                  <strong>Recently Opened</strong>
                  <small>{recentResources.length} recent resources</small>
                </span>
              </div>
            </div>
          </section>

          {recentResources.length > 0 && !showBookmarksOnly && (
            <section className="library-section">
              <div className="library-section-heading">
                <div>
                  <h2>Recently Opened</h2>
                  <p>Pick up where you left off.</p>
                </div>
              </div>

              <div className="library-recent-list">
                {recentResources.slice(0, 3).map((resource) => (
                  <button
                    key={resource.id}
                    className="library-recent-card"
                    onClick={() => openResource(resource)}
                  >
                    <CoverArtwork resource={resource} compact />
                    <span>
                      <strong>{resource.title}</strong>
                      <small>{resource.author}</small>
                    </span>
                    <ArrowUpRight size={16} />
                  </button>
                ))}
              </div>
            </section>
          )}

          <section className="library-section">
            <div className="library-filter-row">
              <div>
                <h2>
                  {showBookmarksOnly
                    ? "My Bookmarks"
                    : activeSubject !== "All Subjects"
                        ? activeSubject
                        : activeCategory === "All Resources"
                        ? "Explore All Resources"
                        : activeCategory}
                </h2>
                <p>
                  Showing {filteredResources.length} of {resources.length}{" "}
                  resources
                </p>
              </div>

              {hasFilters && (
                <button
                  className="library-clear-button"
                  onClick={clearFilters}
                >
                  <X size={15} />
                  Clear filters
                </button>
              )}
            </div>

            {filteredResources.length > 0 ? (
              <div className="library-book-grid">
                {filteredResources.map((resource) => (
                  <article
                    key={resource.id}
                    className="library-book-card"
                  >
                    <div className="library-cover-area">
                      <CoverArtwork resource={resource} />

                      <button
                        className="library-book-bookmark"
                        onClick={() => toggleBookmark(resource.id)}
                        aria-label={
                          bookmarks.includes(resource.id)
                            ? "Remove bookmark"
                            : "Add bookmark"
                        }
                        title={
                          bookmarks.includes(resource.id)
                            ? "Remove bookmark"
                            : "Add bookmark"
                        }
                      >
                        {bookmarks.includes(resource.id) ? (
                          <BookmarkCheck size={17} />
                        ) : (
                          <Bookmark size={17} />
                        )}
                      </button>
                    </div>

                    <div className="library-book-info">
                      <span className="library-book-subject">
                        {resource.subject}
                      </span>

                      <h3 title={resource.title}>{resource.title}</h3>

                      <p
                        className="library-book-author"
                        title={resource.author}
                      >
                        {resource.author}
                      </p>

                      <div className="library-book-actions">
                        <button
                          className="library-read-button"
                          onClick={() => openResource(resource)}
                        >
                          <BookOpen size={14} />
                          Read PDF
                        </button>

                        <a
                          className="library-open-button"
                          href={getPdfOpenUrl(resource)}
                          target="_blank"
                          rel="noreferrer"
                          title="Open PDF separately"
                          aria-label={`Open ${resource.title} separately`}
                        >
                          <ArrowUpRight size={17} />
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="library-empty">
                <div className="library-empty-icon">
                  {showBookmarksOnly ? (
                    <Bookmark size={27} />
                  ) : (
                    <Search size={27} />
                  )}
                </div>

                <h3>
                  {showBookmarksOnly
                    ? "No Bookmarks Yet"
                    : searchQuery
                      ? "No Matching Resources"
                      : "Your Library Is Ready"}
                </h3>

                <p>
                  {showBookmarksOnly
                    ? "Books you bookmark will appear in this collection."
                    : searchQuery
                      ? "Try another title, author, subject or keyword."
                      : "Your books and study resources will appear here once added."}
                </p>

                {hasFilters && (
                  <button
                    className="library-reader-button primary"
                    style={{ marginTop: 18 }}
                    onClick={clearFilters}
                  >
                    Show All Resources
                  </button>
                )}
              </div>
            )}
          </section>
        </>
      )}
    </main>
  );
}
