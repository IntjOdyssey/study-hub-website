export type TopicProgressRecord = Record<string, true>;

const TOPIC_PROGRESS_STORAGE_KEY = "study-hub-topic-progress-v1";
const TOPIC_PROGRESS_EVENT = "study-hub-topic-progress-updated";

function readTopicProgress(): TopicProgressRecord {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(TOPIC_PROGRESS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function createTopicProgressId(
  subjectId: string,
  chapterNumber: number,
  topicTitle: string
): string {
  const topicSlug = topicTitle.toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return `${subjectId}::${chapterNumber}::${topicSlug}`;
}

export function isTopicCompleted(
  subjectId: string,
  chapterNumber: number,
  topicTitle: string
): boolean {
  return readTopicProgress()[
    createTopicProgressId(subjectId, chapterNumber, topicTitle)
  ] === true;
}

export function setTopicCompleted(
  subjectId: string,
  chapterNumber: number,
  topicTitle: string,
  completed: boolean
): void {
  if (typeof window === "undefined") return;
  const progress = readTopicProgress();
  const id = createTopicProgressId(subjectId, chapterNumber, topicTitle);

  if (completed) progress[id] = true;
  else delete progress[id];

  window.localStorage.setItem(
    TOPIC_PROGRESS_STORAGE_KEY,
    JSON.stringify(progress)
  );
  window.dispatchEvent(new CustomEvent(TOPIC_PROGRESS_EVENT));
}

export function getChapterTopicProgress(
  subjectId: string,
  chapterNumber: number,
  topics: string[]
) {
  const progress = readTopicProgress();
  const completed = topics.filter(
    (topic) => progress[createTopicProgressId(subjectId, chapterNumber, topic)] === true
  ).length;

  return {
    completed,
    total: topics.length,
    percentage: topics.length ? Math.round((completed / topics.length) * 100) : 0,
  };
}

export function getCourseTopicProgress(
  subjectId: string,
  chapters: Array<{ number: number; topics: string[] }>
) {
  const totals = chapters.reduce(
    (result, chapter) => {
      const progress = getChapterTopicProgress(subjectId, chapter.number, chapter.topics);
      result.completed += progress.completed;
      result.total += progress.total;
      return result;
    },
    { completed: 0, total: 0 }
  );

  return {
    ...totals,
    percentage: totals.total ? Math.round((totals.completed / totals.total) * 100) : 0,
  };
}

export function subscribeToTopicProgress(callback: () => void): () => void {
  if (typeof window === "undefined") return () => undefined;
  const handleChange = () => callback();
  window.addEventListener(TOPIC_PROGRESS_EVENT, handleChange);
  window.addEventListener("storage", handleChange);
  return () => {
    window.removeEventListener(TOPIC_PROGRESS_EVENT, handleChange);
    window.removeEventListener("storage", handleChange);
  };
}
