import { economicsCourseDetails } from "./economicsCourseDetails";
import { monetaryEconomicsChapters } from "./monetaryEconomicsCurriculum";

// Vite imports chapter Markdown as raw text so availability is measured from
// the actual published chapter files, not from student activity or completion.
const courseMarkdownFiles = import.meta.glob(
  "./courseChapterContent/**/*.md",
  { query: "?raw", import: "default", eager: true }
) as Record<string, string>;

const monetaryMarkdownFiles = import.meta.glob(
  "./monetaryEconomicsChapters/chapter-*.md",
  { query: "?raw", import: "default", eager: true }
) as Record<string, string>;

export function createCourseSlug(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function hasSubstantiveMarkdown(content?: string): boolean {
  if (!content) return false;
  const text = content
    .replace(/^---[\s\S]*?---/m, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    // A heading alone is not chapter content.
    .replace(/^\s{0,3}#{1,6}\s+.*$/gm, "")
    .replace(/^\s*([-*_]){3,}\s*$/gm, "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return text.length >= 40;
}

export type CourseContentStats = {
  total: number;
  available: number;
  empty: number;
  progress: number;
};

export function getCourseContentStats(title: string): CourseContentStats {
  const slug = createCourseSlug(title);
  const isMonetary = slug === "monetary-economics";
  const outline = isMonetary
    ? monetaryEconomicsChapters
    : economicsCourseDetails.find((item) => createCourseSlug(item.title) === slug)?.chapters ?? [];
  const files = isMonetary ? monetaryMarkdownFiles : courseMarkdownFiles;
  const prefix = isMonetary
    ? "./monetaryEconomicsChapters/"
    : `./courseChapterContent/${slug}/`;

  const fileEntries = Object.entries(files).filter(([path]) => path.startsWith(prefix));
  const fileNumbers = fileEntries
    .map(([path]) => Number(path.match(/chapter-(\d+)\.md$/)?.[1]))
    .filter((number) => Number.isInteger(number) && number > 0);
  const chapterNumbers = outline.length
    ? outline.map((chapter) => chapter.number)
    : [...new Set(fileNumbers)].sort((a, b) => a - b);

  const available = chapterNumbers.filter((number) =>
    hasSubstantiveMarkdown(files[`${prefix}chapter-${number}.md`])
  ).length;
  const total = chapterNumbers.length;
  const empty = Math.max(0, total - available);
  return { total, available, empty, progress: total ? Math.round((available / total) * 100) : 0 };
}
