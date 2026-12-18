
import { Link, useParams } from "react-router-dom";
import {
  economicsSemesters
} from "../data/economicsCurriculum";
import {
  economicsCourseDetails
} from "../data/economicsCourseDetails";

function createSlug(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function ChapterPage() {
  const { subjectId, chapterNumber } = useParams();

  const course = economicsSemesters
    .flatMap((semester) => semester.courses)
    .find((item) => createSlug(item.title) === subjectId);

  const details = economicsCourseDetails.find(
    (item) => createSlug(item.title) === subjectId
  );

  const chapter = details?.chapters.find(
    (item) => item.number === Number(chapterNumber)
  );

  if (!course || !details || !chapter) {
    return (
      <section className="course-detail-page">
        <h1>Chapter Not Found</h1>
        <Link to={`/subjects/${subjectId}`}>
          Back to Course
        </Link>
      </section>
    );
  }

  const previousChapter = details.chapters.find(
    (item) => item.number === chapter.number - 1
  );

  const nextChapter = details.chapters.find(
    (item) => item.number === chapter.number + 1
  );

  return (
    <section className="course-detail-page chapter-detail-page">
      <Link
        to={`/subjects/${subjectId}`}
        className="course-back-link"
      >
        ← Back to {course.title}
      </Link>

      <div className="course-detail-header">
        <span>
          {details.code} • Chapter {chapter.number}
        </span>

        <h1>{chapter.title}</h1>

        <p>{course.title}</p>
      </div>

      <div className="course-content-section">
        <h2>Chapter {chapter.number}: {chapter.title}</h2>

        <h3>Chapter Content</h3>

        <div className="chapter-topic-list">
          {chapter.topics.map((topic, index) => (
            <article
              className="chapter-topic-item"
              key={index}
            >
              <span>{index + 1}</span>
              <p>{topic}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="course-content-section">
        <h2>Chapter Notes</h2>
        <p>
          Detailed study notes for this chapter will be added here.
        </p>
      </div>

      <div className="course-content-section">
        <h2>Chapter Resources</h2>
        <p>
          PDFs, lecture slides and reference materials
          will be added here.
        </p>
      </div>

      <div className="course-content-section" id="chapter-quiz">
        <h2>Chapter {chapter.number} Quiz</h2>
        <p>
          Quiz questions for this chapter will be added here.
        </p>
      </div>

      <div className="chapter-navigation">
        {previousChapter ? (
          <Link
            to={`/subjects/${subjectId}/chapters/${previousChapter.number}`}
            className="chapter-nav-link"
          >
            ← Previous Chapter
            <strong>{previousChapter.title}</strong>
          </Link>
        ) : (
          <span />
        )}

        {nextChapter && (
          <Link
            to={`/subjects/${subjectId}/chapters/${nextChapter.number}`}
            className="chapter-nav-link next"
          >
            Next Chapter →
            <strong>{nextChapter.title}</strong>
          </Link>
        )}
      </div>
    </section>
  );
}
