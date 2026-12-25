
import { getMonetaryChapterContent } from "./monetaryChapterContent";
import { economicsCourseDetails } from "./economicsCourseDetails";
import { economicsOptionalGroups } from "./economicsOptionalCourses";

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

  // Check optional courses.
  const optionalCourse = economicsOptionalGroups
    .flatMap((group) => group.courses)
    .find((course) => createCourseSlug(course.title) === subjectId);

  const course = regularCourse ?? optionalCourse;

  if (!course) {
    return null;
  }

  // Chapter must exist in course details.
  if (
    !regularCourse ||
    !regularCourse.chapters.some(
      (chapter) => chapter.number === chapterNumber
    )
  ) {
    return null;
  }

  const filePath =
    `./courseChapterContent/${subjectId}/chapter-${chapterNumber}.md`;

  return courseChapterFiles[filePath] ?? null;
}
