
const chapterFiles = import.meta.glob(
  "./monetaryEconomicsChapters/chapter-*.md",
  {
    query: "?raw",
    import: "default",
    eager: true
  }
) as Record<string, string>;

export function getMonetaryChapterContent(
  chapterNumber: number
): string | null {
  const filePath =
    `./monetaryEconomicsChapters/chapter-${chapterNumber}.md`;

  return chapterFiles[filePath] ?? null;
}
