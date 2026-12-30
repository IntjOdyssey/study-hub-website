
import { getMonetaryChapterContent } from "./monetaryChapterContent";
import { economicsCourseDetails } from "./economicsCourseDetails";

const courseChapterFiles = import.meta.glob(
  "./courseChapterContent/**/*.md",
  {
    query: "?raw",
    import: "default",
    eager: true,
  }
) as Record<string, string>;

function createCourseSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function getCourseChapterContent(
  subjectId: string,
  chapterNumber: number
): string | null {
  if (
    !subjectId ||
    !Number.isInteger(chapterNumber) ||
    chapterNumber < 1
  ) {
    return null;
  }

  // Preserve the existing Monetary Economics system.
  if (subjectId === "monetary-economics") {
    return getMonetaryChapterContent(chapterNumber);
  }

  // Check regular semester courses.
  const regularCourse = economicsCourseDetails.find(
    (course) => createCourseSlug(course.title) === subjectId
  );

  if (!regularCourse) {
    return null;
  }

  // Chapter must exist in course details.
  if (
    !regularCourse.chapters.some(
      (chapter) => chapter.number === chapterNumber
    )
  ) {
    return null;
  }

  const expectedPath =
    `courseChapterContent/${subjectId}/chapter-${chapterNumber}.md`.toLowerCase();

  // Vite glob keys can differ in their leading "./" or slash style.
  // Resolve by normalized suffix instead of relying on one exact key.
  const matchingEntry = Object.entries(courseChapterFiles).find(([path]) =>
    path.split("\\").join("/").replace(/^\.\//, "").toLowerCase() === expectedPath
  );

  return matchingEntry?.[1] ?? null;
}
/** Return the chapter's Markdown H2 headings as its canonical topic list.
 * H1 is the chapter title; H3+ remain subheadings within an H2 topic.
 * If no H2 headings exist, retain the curriculum topics as a fallback.
 */
export function getChapterTopics(
  subjectId: string,
  chapterNumber: number,
  fallbackTopics: string[] = []
): string[] {
  const content = getCourseChapterContent(subjectId, chapterNumber);
  if (!content?.trim()) return fallbackTopics;

  const topics: string[] = [];
  const seen = new Set<string>();
  let insideFence = false;
  let fenceChar = "";

  for (const line of content.split("\n")) {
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

    const match = line.match(/^##\s+(.+?)\s*#*\s*$/);
    if (!match) continue;

    const title = match[1]
      .replace(/[`*_~]/g, "")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .trim();
    const key = title.toLocaleLowerCase();
    if (title && !seen.has(key)) {
      seen.add(key);
      topics.push(title);
    }
  }

  return topics.length ? topics : fallbackTopics;
}

