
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
      <style>{`
        .library-page {
          width: 100%;
          max-width: 1440px;
          margin: 0 auto;
          padding: 30px 24px 70px;
          color: var(--text-primary);
          box-sizing: border-box;
        }

        .library-page * {
          box-sizing: border-box;
        }

        .library-hero {
          position: relative;
          overflow: hidden;
          border-radius: 22px;
          padding: 38px 40px;
          margin-bottom: 30px;
          background: linear-gradient(120deg, #14283f 0%, #1d4860 58%, #276c70 100%);
          color: #fff;
          isolation: isolate;
        }

        .library-hero::before,
        .library-hero::after {
          content: "";
          position: absolute;
          border: 1px solid rgba(255,255,255,.13);
          border-radius: 50%;
          pointer-events: none;
          z-index: -1;
        }

        .library-hero::before {
          width: 380px;
          height: 380px;
          right: -90px;
          top: -210px;
        }

        .library-hero::after {
          width: 290px;
          height: 290px;
          right: 60px;
          bottom: -220px;
        }

        .library-hero-content {
          position: relative;
          z-index: 1;
          max-width: 680px;
        }

        .library-kicker {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #c6e5df;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          margin-bottom: 15px;
        }

        .library-hero h1 {
          margin: 0;
          font-size: clamp(30px, 4.5vw, 48px);
          line-height: 1.12;
          letter-spacing: -1.5px;
          font-weight: 800;
          color: #fff;
        }

        .library-hero p {
          max-width: 570px;
          color: #d5e4ec;
          line-height: 1.75;
          font-size: 15px;
          margin: 14px 0 0;
        }

        .library-hero-stats {
          display: flex;
          flex-wrap: wrap;
          gap: 25px;
          margin-top: 27px;
        }

        .library-hero-stat {
          display: flex;
          align-items: center;
          gap: 9px;
          color: #e6f1f4;
          font-size: 13px;
        }

        .library-hero-stat strong {
          color: #fff;
          font-size: 17px;
        }

        .library-search-wrap {
          position: relative;
          max-width: 760px;
          margin: -1px auto 30px;
        }

        .library-search {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
          padding: 5px 7px 5px 18px;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 14px;
          box-shadow: 0 8px 28px rgba(20,35,55,.07);
          transition: border-color .2s, box-shadow .2s;
        }

        .library-search:focus-within {
          border-color: var(--primary);
          box-shadow: 0 0 0 3px rgba(70,120,180,.12);
        }

        .library-search input {
          width: 100%;
          min-width: 0;
          border: none;
          outline: none;
          background: transparent;
          color: var(--text-primary);
          padding: 13px 0;
          font-size: 14px;
        }

        .library-search input::placeholder {
          color: var(--text-secondary);
          opacity: .8;
        }

        .library-search-clear {
          display: grid;
          place-items: center;
          flex-shrink: 0;
          width: 38px;
          height: 38px;
          border: none;
          border-radius: 10px;
          color: var(--text-secondary);
          background: var(--surface-secondary);
          cursor: pointer;
        }

        .library-section {
          margin-bottom: 34px;
        }

        .library-section-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 17px;
        }

        .library-section-heading h2 {
          font-size: 20px;
          letter-spacing: -.4px;
          font-weight: 780;
          margin: 0;
        }

        .library-section-heading p {
          margin: 5px 0 0;
          color: var(--text-secondary);
          font-size: 13px;
        }

        .library-category-grid {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 12px;
        }

        /* SUBJECT-WISE LIBRARY FILTER */

        .library-subject-grid {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 12px;
        }

        .library-subject-button {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        min-width: 0;
        min-height: 65px;
        padding: 13px 15px;
        text-align: left;
        color: var(--text-primary);
        background: linear-gradient(
            145deg,
            var(--surface),
            var(--surface-secondary)
        );
        border: 1px solid var(--border);
        border-radius: 14px;
        cursor: pointer;
        transition: transform .22s ease, border-color .22s ease,
            box-shadow .22s ease;
        }

        .library-subject-button:hover {
        transform: translateY(-3px);
        border-color: var(--primary);
        box-shadow: 0 8px 20px rgba(70,100,180,.12);
        }

        .library-subject-button.active {
        border-color: var(--primary);
        background: var(--surface-secondary);
        box-shadow: inset 0 0 0 1px var(--primary);
        }

        .library-subject-name {
        font-size: 12px;
        font-weight: 750;
        line-height: 1.4;
        }

        .library-subject-count {
        display: grid;
        place-items: center;
        min-width: 27px;
        height: 27px;
        padding: 0 7px;
        border-radius: 9px;
        color: var(--primary);
        background: rgba(99,102,241,.12);
        font-size: 11px;
        font-weight: 800;
        }

        .library-subject-button.active .library-subject-count {
        color: white;
        background: var(--primary);
        }

        @media (max-width: 760px) {
        .library-subject-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 9px;
        }

        .library-subject-button {
            min-height: 60px;
            padding: 10px;
        }

        .library-subject-name {
            font-size: 11px;
        }
        }

        /* MODERN CATEGORY BUTTONS */

        .library-category {
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          gap: 11px;
          min-width: 0;
          min-height: 76px;
          padding: 13px;
          text-align: left;
          color: var(--text-primary);

          background: linear-gradient(
            145deg,
            var(--surface),
            var(--surface-secondary)
          );

          border: 1px solid var(--border);
          border-radius: 15px;
          cursor: pointer;

          transition:
            transform .25s ease,
            border-color .25s ease,
            box-shadow .25s ease,
            background .25s ease;
        }

        .library-category::before {
          content: "";
          position: absolute;
          inset: 0;
          opacity: 0;
          pointer-events: none;
          background: linear-gradient(
            120deg,
            rgba(99,102,241,.13),
            transparent 75%
          );
          transition: opacity .25s ease;
        }

        .library-category:hover {
          transform: translateY(-4px);
          border-color: var(--primary);
          box-shadow: 0 9px 24px rgba(70,100,180,.13);
        }

        .library-category:hover::before {
          opacity: 1;
        }

        .library-category.active {
          border-color: var(--primary);
          background: linear-gradient(
            135deg,
            var(--surface-secondary),
            var(--surface)
          );
          box-shadow:
            inset 0 0 0 1px var(--primary),
            0 8px 22px rgba(70,100,180,.13);
        }

        .library-category-icon {
          position: relative;
          z-index: 1;
          display: grid;
          place-items: center;
          flex-shrink: 0;
          width: 41px;
          height: 41px;
          border-radius: 12px;
          color: var(--primary);
          background: rgba(99,102,241,.11);
          border: 1px solid rgba(99,102,241,.13);

          transition:
            transform .25s ease,
            background .25s ease;
        }

        .library-category:hover .library-category-icon {
          transform: scale(1.08) rotate(-4deg);
          background: rgba(99,102,241,.18);
        }

        .library-category.active .library-category-icon {
          color: white;
          background: var(--primary);
          border-color: var(--primary);
        }

        .library-category-label {
          position: relative;
          z-index: 1;
          font-size: 12px;
          font-weight: 750;
          line-height: 1.4;
        }

        /* MODERN PERSONAL READING CARDS */

        .library-personal-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 13px;
        }

        .library-personal-card {
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          gap: 15px;
          min-height: 91px;
          padding: 17px;
          text-align: left;
          color: var(--text-primary);

          background: linear-gradient(
            145deg,
            var(--surface),
            var(--surface-secondary)
          );

          border: 1px solid var(--border);
          border-radius: 17px;
          cursor: pointer;

          transition:
            transform .25s ease,
            border-color .25s ease,
            box-shadow .25s ease;
        }

        .library-personal-card::after {
          content: "";
          position: absolute;
          width: 115px;
          height: 115px;
          right: -48px;
          bottom: -68px;
          border-radius: 50%;
          background: rgba(99,102,241,.08);
          pointer-events: none;
          transition: transform .3s ease;
        }

        .library-personal-card:hover:not(:disabled) {
          transform: translateY(-4px);
          border-color: var(--primary);
          box-shadow: 0 10px 25px rgba(70,100,180,.13);
        }

        .library-personal-card:hover::after {
          transform: scale(1.5);
        }

        .library-personal-card:disabled {
          opacity: .5;
          cursor: not-allowed;
        }

        .library-personal-icon {
          position: relative;
          z-index: 1;
          display: grid;
          place-items: center;
          width: 49px;
          height: 49px;
          flex-shrink: 0;
          border-radius: 15px;
          color: var(--primary);
          background: rgba(99,102,241,.11);
          border: 1px solid rgba(99,102,241,.13);

          transition:
            transform .25s ease,
            background .25s ease;
        }

        .library-personal-card:hover:not(:disabled)
        .library-personal-icon {
          transform: scale(1.08);
          background: rgba(99,102,241,.19);
        }

        .library-personal-card strong {
          position: relative;
          z-index: 1;
          display: block;
          font-size: 14px;
          font-weight: 750;
          margin-bottom: 6px;
        }

        .library-personal-card small {
          position: relative;
          z-index: 1;
          display: block;
          font-size: 11px;
          color: var(--text-secondary);
        }

        .library-filter-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 18px;
        }

        .library-filter-row h2 {
          margin: 0;
          font-size: 21px;
          letter-spacing: -.5px;
        }

        .library-filter-row p {
          margin: 5px 0 0;
          color: var(--text-secondary);
          font-size: 12px;
        }

        .library-clear-button {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 9px 12px;
          color: var(--text-secondary);
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 9px;
          font-size: 12px;
          font-weight: 650;
          cursor: pointer;
        }

        .library-book-grid {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 25px 19px;
        }

        .library-book-card {
          min-width: 0;
          position: relative;
          border-radius: 14px;
          padding: 10px;
          background: var(--surface);
          border: 1px solid var(--border);
          transition: transform .22s ease, box-shadow .22s ease, border-color .22s;
        }

        .library-book-card:hover {
          transform: translateY(-5px);
          border-color: rgba(100,130,160,.5);
          box-shadow: 0 13px 30px rgba(20,35,55,.10);
        }

        .library-cover-area {
          position: relative;
          padding: 4px 8px 12px;
        }

        .library-cover {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          width: 100%;
          aspect-ratio: 3 / 4.15;
          border-radius: 5px 10px 10px 5px;
          box-shadow: 5px 7px 13px rgba(0,0,0,.19), 1px 1px 2px rgba(0,0,0,.12);
          color: white;
          transition: transform .25s ease, box-shadow .25s ease;
        }

        .library-book-card:hover .library-cover {
          transform: perspective(700px) rotateY(-5deg) translateY(-2px);
          box-shadow: 9px 12px 19px rgba(0,0,0,.22);
        }

        .cover-spine {
          position: absolute;
          z-index: 3;
          top: 0;
          bottom: 0;
          left: 0;
          width: 8px;
          background: linear-gradient(90deg, rgba(0,0,0,.3), rgba(255,255,255,.12), transparent);
          border-right: 1px solid rgba(255,255,255,.12);
        }

        .cover-inner {
          position: absolute;
          inset: 0;
          z-index: 2;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 13% 10% 10% 13%;
        }

        .cover-label {
          font-size: clamp(6px, .7vw, 9px);
          font-weight: 800;
          letter-spacing: 1.5px;
          line-height: 1.4;
        }

        .cover-main {
          position: relative;
          margin: auto 0;
          padding: 12px 0;
        }

        .cover-main h3 {
          white-space: pre-line;
          color: #fff;
          font-size: clamp(13px, 1.35vw, 21px);
          line-height: 1.18;
          letter-spacing: -.5px;
          font-weight: 850;
          margin: 11px 0;
          overflow-wrap: anywhere;
        }

        .cover-line {
          height: 2px;
          width: 35%;
          opacity: .85;
          border-radius: 2px;
        }

        .cover-line-short {
          width: 19%;
          height: 1px;
          opacity: .65;
        }

        .cover-bottom {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .cover-author {
          color: rgba(255,255,255,.9);
          font-size: clamp(7px, .75vw, 10px);
          font-weight: 650;
          line-height: 1.4;
        }

        .cover-brand {
          color: rgba(255,255,255,.55);
          font-size: 7px;
          letter-spacing: 1.8px;
          font-weight: 800;
        }

        .cover-decoration {
          position: absolute;
          z-index: 1;
          pointer-events: none;
          border: 1px solid rgba(255,255,255,.16);
        }

        .cover-decoration-one {
          width: 78%;
          aspect-ratio: 1;
          right: -39%;
          top: 13%;
          border-radius: 50%;
        }

        .cover-decoration-two {
          width: 62%;
          aspect-ratio: 1;
          right: -31%;
          top: 23%;
          border-radius: 50%;
          border-color: rgba(255,255,255,.10);
        }

        .library-cover-modern .cover-decoration-one {
          width: 95%;
          right: -48%;
          top: -10%;
          border-radius: 0;
          transform: rotate(38deg);
        }

        .library-cover-minimal .cover-decoration-one {
          width: 120%;
          height: 35%;
          right: -45%;
          top: 48%;
          border-radius: 50%;
          transform: rotate(-30deg);
        }

        .library-cover-academic .cover-decoration-one {
          width: 70%;
          aspect-ratio: 1;
          right: -30%;
          top: 15%;
          border-radius: 50%;
          border-width: 7px;
          opacity: .35;
        }

        .library-cover-classic .cover-inner {
          border: 1px solid rgba(255,255,255,.18);
          margin: 5%;
          padding: 10% 8% 8% 12%;
        }

        .library-book-bookmark {
          position: absolute;
          z-index: 5;
          top: 12px;
          right: 12px;
          display: grid;
          place-items: center;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,.35);
          background: rgba(15,25,38,.62);
          color: #fff;
          backdrop-filter: blur(8px);
          cursor: pointer;
          transition: transform .2s, background .2s;
        }

        .library-book-bookmark:hover {
          transform: scale(1.08);
          background: rgba(15,25,38,.9);
        }

        .library-book-info {
          padding: 2px 3px 5px;
        }

        .library-book-subject {
          display: inline-block;
          color: var(--primary);
          background: var(--surface-secondary);
          padding: 4px 7px;
          border-radius: 5px;
          font-size: 9px;
          font-weight: 750;
          letter-spacing: .2px;
          margin-bottom: 8px;
        }

        .library-book-info h3 {
          color: var(--text-primary);
          font-size: 13px;
          line-height: 1.45;
          font-weight: 750;
          margin: 0 0 5px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          min-height: 37px;
        }

        .library-book-author {
          color: var(--text-secondary);
          font-size: 11px;
          line-height: 1.4;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          margin: 0 0 12px;
        }

        .library-book-actions {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 6px;
        }

        .library-read-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          min-width: 0;
          flex: 1;
          padding: 9px 8px;
          border: 1px solid var(--primary);
          border-radius: 8px;
          background: var(--primary);
          color: white;
          font-size: 11px;
          font-weight: 750;
          cursor: pointer;
          transition: opacity .2s, transform .2s;
        }

        .library-read-button:hover {
          opacity: .9;
          transform: translateY(-1px);
        }

        .library-open-button {
          display: grid;
          place-items: center;
          width: 35px;
          height: 35px;
          flex-shrink: 0;
          color: var(--text-secondary);
          border: 1px solid var(--border);
          background: var(--surface);
          border-radius: 8px;
          cursor: pointer;
        }

        .library-open-button:hover {
          color: var(--primary);
          border-color: var(--primary);
        }

        .library-recent-list {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 13px;
        }

        .library-recent-card {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px;
          border: 1px solid var(--border);
          border-radius: 13px;
          background: var(--surface);
          text-align: left;
          color: var(--text-primary);
          cursor: pointer;
          transition: border-color .2s, transform .2s;
        }

        .library-recent-card:hover {
          border-color: var(--primary);
          transform: translateY(-2px);
        }

        .library-recent-card .library-cover {
          width: 46px;
          flex-shrink: 0;
          aspect-ratio: 3 / 4;
        }

        .library-recent-card .cover-inner {
          padding: 13% 8% 8% 13%;
        }

        .library-recent-card .cover-label,
        .library-recent-card .cover-author,
        .library-recent-card .cover-brand {
          font-size: 4px;
        }

        .library-recent-card .cover-main h3 {
          font-size: 7px;
          margin: 3px 0;
        }

        .library-recent-card .cover-line {
          height: 1px;
        }

        .library-recent-card strong {
          display: block;
          font-size: 12px;
          line-height: 1.4;
          margin-bottom: 5px;
        }

        .library-recent-card small {
          color: var(--text-secondary);
          font-size: 10px;
        }

        .library-empty {
          text-align: center;
          padding: 55px 20px;
          border: 1px dashed var(--border);
          border-radius: 16px;
          background: var(--surface);
        }

        .library-empty-icon {
          display: grid;
          place-items: center;
          width: 62px;
          height: 62px;
          margin: 0 auto 16px;
          border-radius: 18px;
          color: var(--primary);
          background: var(--surface-secondary);
        }

        .library-empty h3 {
          margin: 0 0 8px;
          font-size: 18px;
        }

        .library-empty p {
          max-width: 430px;
          margin: 0 auto;
          color: var(--text-secondary);
          font-size: 13px;
          line-height: 1.7;
        }

        .library-reader-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 22px;
        }

        .library-reader-actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 8px;
        }

        .library-reader-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          padding: 10px 13px;
          border: 1px solid var(--border);
          border-radius: 9px;
          background: var(--surface);
          color: var(--text-primary);
          text-decoration: none;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
        }

        .library-reader-button.primary {
          background: var(--primary);
          border-color: var(--primary);
          color: #fff;
        }

        .library-reader-heading {
          margin-bottom: 17px;
        }

        .library-reader-heading h1 {
          margin: 7px 0;
          font-size: 25px;
          letter-spacing: -.5px;
        }

        .library-reader-heading p {
          color: var(--text-secondary);
          margin: 0;
          font-size: 13px;
        }

        .library-reader-frame {
          overflow: hidden;
          border: 1px solid var(--border);
          border-radius: 14px;
          background: #e9edf3;
          box-shadow: 0 8px 30px rgba(20,35,55,.07);
        }

        .library-reader-frame iframe {
          display: block;
          width: 100%;
          height: min(78vh, 950px);
          min-height: 520px;
          border: 0;
          background: white;
        }

        .library-reader-note {
          color: var(--text-secondary);
          font-size: 12px;
          line-height: 1.6;
          margin-top: 12px;
        }

        /* KEYBOARD ACCESSIBILITY */

        .library-category:focus-visible,
        .library-personal-card:focus-visible {
          outline: 2px solid var(--primary);
          outline-offset: 3px;
        }

        @media (max-width: 1100px) {
          .library-book-grid {
            grid-template-columns: repeat(4, minmax(0, 1fr));
          }

          .library-category-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        @media (max-width: 760px) {
          .library-page {
            padding: 20px 15px 50px;
          }

          .library-hero {
            padding: 29px 23px;
            border-radius: 17px;
          }

          .library-book-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 17px 12px;
          }

          .library-category-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .library-recent-list {
            grid-template-columns: 1fr;
          }

          .library-book-card {
            padding: 7px;
          }

          .library-cover-area {
            padding: 3px 5px 9px;
          }

          .library-book-subject {
            font-size: 8px;
          }

          .library-book-info h3 {
            font-size: 11px;
            min-height: 32px;
          }

          .library-book-author {
            font-size: 10px;
          }

          .library-read-button {
            font-size: 10px;
            padding: 8px 5px;
          }
        }

        @media (max-width: 480px) {
          .library-page {
            padding-left: 12px;
            padding-right: 12px;
          }

          .library-hero {
            padding: 25px 19px;
          }

          .library-hero h1 {
            font-size: 31px;
          }

          .library-hero p {
            font-size: 13px;
          }

          .library-hero-stats {
            gap: 14px;
          }

          .library-hero-stat {
            font-size: 11px;
          }

          .library-hero-stat strong {
            font-size: 15px;
          }

          .library-book-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 17px 11px;
          }

          .library-cover {
            aspect-ratio: 3 / 4.1;
          }

          .cover-main h3 {
            font-size: clamp(15px, 5vw, 21px);
          }

          .cover-label {
            font-size: 7px;
          }

          .cover-author {
            font-size: 8px;
          }

          .library-category {
            min-height: 63px;
            padding: 9px;
            gap: 8px;
            border-radius: 13px;
          }

          .library-category-icon {
            width: 34px;
            height: 34px;
            border-radius: 10px;
          }

          .library-category-label {
            font-size: 10px;
          }

          .library-personal-grid {
            grid-template-columns: 1fr;
          }

          .library-personal-card {
            min-height: 78px;
            padding: 13px;
            border-radius: 14px;
          }

          .library-personal-icon {
            width: 43px;
            height: 43px;
          }

          .library-reader-actions {
            width: 100%;
          }

          .library-reader-button {
            flex: 1;
            padding: 9px 7px;
            font-size: 10px;
          }

          .library-reader-frame iframe {
            min-height: 450px;
            height: 70vh;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .library-category,
          .library-category-icon,
          .library-personal-card,
          .library-personal-icon {
            transition: none !important;
          }
        }
      `}</style>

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

          <section className="library-section">
            <div className="library-section-heading">
                <div>
                <h2>Browse by Subject</h2>
                <p>Explore books and learning materials by academic subject.</p>
                </div>
            </div>

            <div className="library-subject-grid">
                <button
                className={`library-subject-button ${
                    activeSubject === "All Subjects" ? "active" : ""
                }`}
                onClick={() => {
                    setActiveSubject("All Subjects");
                    setShowBookmarksOnly(false);
                }}
                >
                <span className="library-subject-name">All Subjects</span>
                <span className="library-subject-count">{resources.length}</span>
                </button>

                {subjects.map((subject) => {
                const count = resources.filter(
                    (resource) => resource.subject === subject,
                ).length;

                return (
                    <button
                    key={subject}
                    className={`library-subject-button ${
                        activeSubject === subject ? "active" : ""
                    }`}
                    onClick={() => {
                        setActiveSubject(subject);
                        setShowBookmarksOnly(false);
                    }}
                    >
                    <span className="library-subject-name">{subject}</span>
                    <span className="library-subject-count">{count}</span>
                    </button>
                );
                })}
            </div>
            </section>

          <section className="library-section">
            <div className="library-section-heading">
              <div>
                <h2>Browse Collections</h2>
                <p>Find resources by their type.</p>
              </div>
            </div>

            <div className="library-category-grid">
              {categories.map((category) => {
                const Icon = category.icon;
                const selected = activeCategory === category.name;

                return (
                  <button
                    key={category.name}
                    className={`library-category ${
                      selected ? "active" : ""
                    }`}
                    onClick={() => {
                        setActiveCategory(category.name);
                        setShowBookmarksOnly(false);
                    }}
                  >
                    <span className="library-category-icon">
                      <Icon size={19} />
                    </span>
                    <span className="library-category-label">
                      {category.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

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
