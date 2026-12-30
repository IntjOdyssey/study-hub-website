import { economicsCourseDetails } from "./economicsCourseDetails";
import { monetaryEconomicsChapters } from "./monetaryEconomicsCurriculum";
import type { ChapterLearningActivity } from "./principlesMicroLearningActivities";
import { coreEconomicsAssessmentQuestions } from "./coreEconomicsAssessmentQuestions";

/**
 * Reusable learning-objective foundation for the BS Economics core sequence.
 * Course assessments use a starter MCQ bank aligned to the available chapter outline.
 */
const CORE_ECONOMICS_CODES = new Set([
  "ECON 101", "ECON 111", "ECON 121", "ECON 141",
  "ECON 201", "ECON 211", "ECON 221", "ECON 231", "ECON 241",
  "ECON 301", "ECON 311", "ECON 312", "ECON 321",
]);

function slugify(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function buildObjectives(topics: string[]): string[] {
  if (!topics.length) return [];
  const groups = [
    topics.slice(0, Math.ceil(topics.length / 3)),
    topics.slice(Math.ceil(topics.length / 3), Math.ceil((topics.length * 2) / 3)),
    topics.slice(Math.ceil((topics.length * 2) / 3)),
  ].filter((group) => group.length > 0);

  const verbs = ["Explain the key concepts and foundations", "Interpret the relationships and distinctions", "Apply the relevant methods and reasoning to"];
  return groups.map((group, index) => `${verbs[index]}: ${group.join("; ")}.`);
}

export function getCoreEconomicsLearningActivity(
  subjectId: string,
  chapterNumber: number,
): ChapterLearningActivity | undefined {
  if (subjectId === "principles-of-microeconomics") return undefined;

  if (subjectId === "monetary-economics") {
    const chapter = monetaryEconomicsChapters.find((item) => item.number === chapterNumber);
    if (!chapter) return undefined;
    return { objectives: buildObjectives(chapter.topics), questions: coreEconomicsAssessmentQuestions["ECON 312"]?.[chapterNumber] ?? [] };
  }

  const course = economicsCourseDetails.find((item) => slugify(item.title) === subjectId);
  if (!course || !CORE_ECONOMICS_CODES.has(course.code)) return undefined;
  const chapter = course.chapters.find((item) => item.number === chapterNumber);
  if (!chapter) return undefined;

  return { objectives: buildObjectives(chapter.topics), questions: coreEconomicsAssessmentQuestions[course.code]?.[chapterNumber] ?? [] };
}

export function isCoreEconomicsLearningCourse(subjectId: string): boolean {
  if (subjectId === "monetary-economics") return true;
  const course = economicsCourseDetails.find((item) => slugify(item.title) === subjectId);
  return Boolean(course && CORE_ECONOMICS_CODES.has(course.code));
}
