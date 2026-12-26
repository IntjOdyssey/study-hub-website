
import { useState } from "react";

import "../styles/admin.css";

import { economicsSemesters } from "../data/economicsCurriculum";
import { economicsCourseDetails } from "../data/economicsCourseDetails";

import ContentEditor from "./ContentEditor";

type AdminSection =
  | "dashboard"
  | "workspace"
  | "drafts"
  | "media"
  | "settings";

interface ManagedChapter {
  id: string;
  number: number;
  title: string;
  topics: string[];
}

interface ManagedCourse {
  title: string;
  chapters: ManagedChapter[];
  completedChapterIds: string[];
}

type CurriculumOverrides = Record<string, ManagedCourse>;

const STORAGE_KEY = "study-hub-curriculum-overrides-v1";

const navigation: {
  id: AdminSection;
  label: string;
  icon: string;
}[] = [
  { id: "dashboard", label: "Dashboard", icon: "⌂" },
  { id: "workspace", label: "Workspace", icon: "▤" },
  { id: "drafts", label: "Drafts", icon: "▧" },
  { id: "media", label: "Media Library", icon: "▣" },
  { id: "settings", label: "Settings", icon: "⚙" },
];

function SectionPlaceholder({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="admin-placeholder">
      <h2>{title}</h2>
      <p>{description}</p>

      <div className="admin-notice">
        This section is being prepared. Its functionality will be
        connected in the next development steps.
      </div>
    </div>
  );
}

function getCourseKey(course: {
  code?: string;
  title: string;
}) {
  return course.code || course.title;
}

function createCourseData(
  courseKey: string
): ManagedCourse {
  const originalCourse = economicsCourseDetails.find(
    (course) => course.code === courseKey
  );

  return {
    title: originalCourse?.title ?? courseKey,
    chapters: (originalCourse?.chapters ?? []).map(
      (chapter, index) => ({
        id: `original-${index}`,
        number: chapter.number,
        title: chapter.title,
        topics: [...chapter.topics],
      })
    ),
    completedChapterIds: [],
  };
}

function loadOverrides(): CurriculumOverrides {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) {
      return {};
    }

    const parsed = JSON.parse(saved);

    if (!parsed || typeof parsed !== "object") {
      return {};
    }

    return parsed as CurriculumOverrides;
  } catch {
    return {};
  }
}

function SectionHeading({
  step,
  title,
}: {
  step: string;
  title: string;
}) {
  return (
    <h3>
      {step}. {title}
    </h3>
  );
}

export default function AdminDashboard() {
  const firstSemester = economicsSemesters[0];
  const firstCourse = firstSemester?.courses[0];

  const [activeSection, setActiveSection] =
    useState<AdminSection>("dashboard");

  const [selectedSemesterNumber, setSelectedSemesterNumber] =
    useState<number>(firstSemester?.number ?? 1);

  const [selectedCourseKey, setSelectedCourseKey] =
    useState<string>(
      firstCourse ? getCourseKey(firstCourse) : ""
    );

  const [selectedChapterId, setSelectedChapterId] =
    useState<string | null>(null);

  const [overrides, setOverrides] =
    useState<CurriculumOverrides>(loadOverrides);

  const currentSection = navigation.find(
    (item) => item.id === activeSection
  );

  const selectedSemester = economicsSemesters.find(
    (semester) => semester.number === selectedSemesterNumber
  );

  const selectedCourse =
    selectedSemester?.courses.find(
      (course) => getCourseKey(course) === selectedCourseKey
    ) ?? selectedSemester?.courses[0];

  const actualCourseKey = selectedCourse
    ? getCourseKey(selectedCourse)
    : selectedCourseKey;

  const selectedCourseDetails = economicsCourseDetails.find(
    (course) =>
      (selectedCourse?.code &&
        course.code === selectedCourse.code) ||
      course.title === selectedCourse?.title
  );

  const managedCourse = selectedCourse
    ? overrides[actualCourseKey] ??
      createCourseData(actualCourseKey)
    : null;

  const selectedChapter =
    managedCourse?.chapters.find(
      (chapter) => chapter.id === selectedChapterId
    ) ?? null;

  const totalCourses = economicsSemesters.reduce(
    (total, semester) => total + semester.courses.length,
    0
  );

  const totalChapters = economicsCourseDetails.reduce(
    (total, course) => total + course.chapters.length,
    0
  );

  const totalTopics = economicsCourseDetails.reduce(
    (total, course) =>
      total +
      course.chapters.reduce(
        (chapterTotal, chapter) =>
          chapterTotal + chapter.topics.length,
        0
      ),
    0
  );

  const totalCompletedChapters = Object.values(overrides).reduce(
    (total, course) =>
      total + course.completedChapterIds.length,
    0
  );

  const selectedChapterDraftKey = selectedChapter
    ? `${actualCourseKey}-${selectedChapter.id}`
    : "";

  function saveCourseData(
    courseKey: string,
    updatedCourse: ManagedCourse
  ) {
    setOverrides((previous) => {
      const updated = {
        ...previous,
        [courseKey]: updatedCourse,
      };

      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(updated)
        );
      } catch (error) {
        console.error(
          "Unable to save curriculum changes:",
          error
        );

        window.alert(
          "Changes could not be saved. Browser storage may be full."
        );

        return previous;
      }

      return updated;
    });
  }

  function getManagedCourse(
    courseKey: string
  ): ManagedCourse {
    return (
      overrides[courseKey] ?? createCourseData(courseKey)
    );
  }

  function updateManagedCourse(
    updater: (course: ManagedCourse) => ManagedCourse
  ) {
    if (!actualCourseKey || !managedCourse) {
      return;
    }

    saveCourseData(
      actualCourseKey,
      updater(managedCourse)
    );
  }

  function handleSemesterChange(semesterNumber: number) {
    const semester = economicsSemesters.find(
      (item) => item.number === semesterNumber
    );

    const firstCourseInSemester = semester?.courses[0];

    setSelectedSemesterNumber(semesterNumber);
    setSelectedCourseKey(
      firstCourseInSemester
        ? getCourseKey(firstCourseInSemester)
        : ""
    );
    setSelectedChapterId(null);
  }

  function handleCourseChange(courseKey: string) {
    setSelectedCourseKey(courseKey);
    setSelectedChapterId(null);
  }

  function renameCourse() {
    if (!selectedCourse || !managedCourse) {
      return;
    }

    const newTitle = window.prompt(
      "Enter the new course title:",
      managedCourse.title
    );

    if (newTitle === null) {
      return;
    }

    const cleanedTitle = newTitle.trim();

    if (!cleanedTitle) {
      window.alert("Course title cannot be empty.");
      return;
    }

    updateManagedCourse((course) => ({
      ...course,
      title: cleanedTitle,
    }));
  }

  function addChapter() {
    if (!managedCourse) {
      return;
    }

    const title = window.prompt("Enter the new chapter title:");

    if (title === null || !title.trim()) {
      return;
    }

    const nextNumber =
      managedCourse.chapters.reduce(
        (maximum, chapter) =>
          Math.max(maximum, chapter.number),
        0
      ) + 1;

    const numberInput = window.prompt(
      "Enter chapter number:",
      String(nextNumber)
    );

    if (numberInput === null) {
      return;
    }

    const number = Number(numberInput);

    if (!Number.isFinite(number) || number <= 0) {
      window.alert("Please enter a valid positive chapter number.");
      return;
    }

    const newChapter: ManagedChapter = {
      id: `added-${Date.now()}`,
      number,
      title: title.trim(),
      topics: [],
    };

    updateManagedCourse((course) => ({
      ...course,
      chapters: [...course.chapters, newChapter],
    }));

    setSelectedChapterId(newChapter.id);
  }

  function renameChapter(chapter: ManagedChapter) {
    const title = window.prompt(
      "Edit chapter title:",
      chapter.title
    );

    if (title === null || !title.trim()) {
      return;
    }

    updateManagedCourse((course) => ({
      ...course,
      chapters: course.chapters.map((item) =>
        item.id === chapter.id
          ? { ...item, title: title.trim() }
          : item
      ),
    }));
  }

  function changeChapterNumber(chapter: ManagedChapter) {
    const input = window.prompt(
      "Edit chapter number:",
      String(chapter.number)
    );

    if (input === null) {
      return;
    }

    const number = Number(input);

    if (!Number.isFinite(number) || number <= 0) {
      window.alert("Please enter a valid positive chapter number.");
      return;
    }

    updateManagedCourse((course) => ({
      ...course,
      chapters: course.chapters.map((item) =>
        item.id === chapter.id
          ? { ...item, number }
          : item
      ),
    }));
  }

  function deleteChapter(chapter: ManagedChapter) {
    const confirmed = window.confirm(
      `Delete Chapter ${chapter.number}: ${chapter.title}?`
    );

    if (!confirmed) {
      return;
    }

    updateManagedCourse((course) => ({
      ...course,
      chapters: course.chapters.filter(
        (item) => item.id !== chapter.id
      ),
      completedChapterIds:
        course.completedChapterIds.filter(
          (id) => id !== chapter.id
        ),
    }));

    if (selectedChapterId === chapter.id) {
      setSelectedChapterId(null);
    }
  }

  function moveChapter(
    chapterId: string,
    direction: -1 | 1
  ) {
    updateManagedCourse((course) => {
      const chapters = [...course.chapters];

      const index = chapters.findIndex(
        (chapter) => chapter.id === chapterId
      );

      const targetIndex = index + direction;

      if (
        index < 0 ||
        targetIndex < 0 ||
        targetIndex >= chapters.length
      ) {
        return course;
      }

      [chapters[index], chapters[targetIndex]] = [
        chapters[targetIndex],
        chapters[index],
      ];

      return {
        ...course,
        chapters,
      };
    });
  }

  function addTopic(chapterId: string) {
    const topic = window.prompt("Enter the new topic:");

    if (topic === null || !topic.trim()) {
      return;
    }

    updateManagedCourse((course) => ({
      ...course,
      chapters: course.chapters.map((chapter) =>
        chapter.id === chapterId
          ? {
              ...chapter,
              topics: [...chapter.topics, topic.trim()],
            }
          : chapter
      ),
    }));
  }

  function editTopic(
    chapterId: string,
    topicIndex: number
  ) {
    if (!managedCourse) {
      return;
    }

    const chapter = managedCourse.chapters.find(
      (item) => item.id === chapterId
    );

    const currentTopic = chapter?.topics[topicIndex];

    if (currentTopic === undefined) {
      return;
    }

    const topic = window.prompt(
      "Edit topic:",
      currentTopic
    );

    if (topic === null || !topic.trim()) {
      return;
    }

    updateManagedCourse((course) => ({
      ...course,
      chapters: course.chapters.map((item) =>
        item.id === chapterId
          ? {
              ...item,
              topics: item.topics.map((value, index) =>
                index === topicIndex ? topic.trim() : value
              ),
            }
          : item
      ),
    }));
  }

  function deleteTopic(
    chapterId: string,
    topicIndex: number
  ) {
    if (
      !window.confirm("Are you sure you want to delete this topic?")
    ) {
      return;
    }

    updateManagedCourse((course) => ({
      ...course,
      chapters: course.chapters.map((chapter) =>
        chapter.id === chapterId
          ? {
              ...chapter,
              topics: chapter.topics.filter(
                (_, index) => index !== topicIndex
              ),
            }
          : chapter
      ),
    }));
  }

  function moveTopic(
    chapterId: string,
    topicIndex: number,
    direction: -1 | 1
  ) {
    updateManagedCourse((course) => ({
      ...course,
      chapters: course.chapters.map((chapter) => {
        if (chapter.id !== chapterId) {
          return chapter;
        }

        const topics = [...chapter.topics];
        const targetIndex = topicIndex + direction;

        if (
          targetIndex < 0 ||
          targetIndex >= topics.length
        ) {
          return chapter;
        }

        [topics[topicIndex], topics[targetIndex]] = [
          topics[targetIndex],
          topics[topicIndex],
        ];

        return {
          ...chapter,
          topics,
        };
      }),
    }));
  }

  function toggleChapterCompletion(chapterId: string) {
    updateManagedCourse((course) => {
      const isCompleted =
        course.completedChapterIds.includes(chapterId);

      return {
        ...course,
        completedChapterIds: isCompleted
          ? course.completedChapterIds.filter(
              (id) => id !== chapterId
            )
          : [...course.completedChapterIds, chapterId],
      };
    });
  }

  function renderDashboard() {
    return (
      <>
        <div className="admin-welcome">
          <div>
            <p className="admin-eyebrow">STUDY HUB CMS</p>
            <h2>Academic Dashboard</h2>
            <p>
              Overview of your academic structure and content
              management workspace.
            </p>
          </div>

          <span className="admin-status">
            Setup in progress
          </span>
        </div>

        <div className="admin-stats-grid">
          <div className="admin-stat-card">
            <span>Semesters</span>
            <strong>{economicsSemesters.length}</strong>
            <small>Academic structure</small>
          </div>

          <div className="admin-stat-card">
            <span>Total Courses</span>
            <strong>{totalCourses}</strong>
            <small>Across all semesters</small>
          </div>

          <div className="admin-stat-card">
            <span>Total Chapters</span>
            <strong>{totalChapters}</strong>
            <small>Original curriculum chapters</small>
          </div>

          <div className="admin-stat-card">
            <span>Total Topics</span>
            <strong>{totalTopics}</strong>
            <small>Original curriculum topics</small>
          </div>
        </div>

        <div className="admin-panel">
          <h3>Academic Overview</h3>

          <div className="admin-checklist">
            <div>
              <span className="admin-check">✓</span>
              <span>Academic curriculum connected</span>
            </div>

            <div>
              <span className="admin-check">✓</span>
              <span>Course and chapter structure available</span>
            </div>

            <div>
              <span className="admin-check">✓</span>
              <span>
                {totalCompletedChapters} chapters manually marked complete
              </span>
            </div>

            <div>
              <span className="admin-pending">4</span>
              <span>Draft recovery and media management</span>
            </div>

            <div>
              <span className="admin-pending">5</span>
              <span>GitHub connection and backup</span>
            </div>
          </div>
        </div>

        <div className="admin-panel">
          <h3>Workspace</h3>
          <p>
            Select a semester, course and chapter to work on
            academic content.
          </p>

          <button
            type="button"
            className="admin-nav-item"
            onClick={() => setActiveSection("workspace")}
          >
            Open Chapter Workspace →
          </button>
        </div>

        <div className="admin-panel">
          <h3>Security Notice</h3>
          <p>
            GitHub credentials and repository write access are
            not connected yet. Publishing will remain unavailable
            until the local GitHub connection is configured.
          </p>
        </div>
      </>
    );
  }

  function renderWorkspace() {
    return (
      <>
        <div className="admin-welcome">
          <div>
            <p className="admin-eyebrow">CONTENT MANAGEMENT</p>
            <h2>Chapter Workspace</h2>
            <p>
              Manage courses, chapters, topics and academic content.
            </p>
          </div>
        </div>

        <div className="admin-panel">
          <SectionHeading step="1" title="Select Semester" />

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px",
              marginTop: "16px",
            }}
          >
            {economicsSemesters.map((semester) => (
              <button
                key={semester.number}
                type="button"
                onClick={() =>
                  handleSemesterChange(semester.number)
                }
                style={{
                  padding: "10px 14px",
                  borderRadius: "8px",
                  border:
                    selectedSemesterNumber === semester.number
                      ? "2px solid var(--admin-primary)"
                      : "1px solid var(--admin-border)",
                  background:
                    selectedSemesterNumber === semester.number
                      ? "var(--admin-surface)"
                      : "transparent",
                  color: "var(--admin-text)",
                  cursor: "pointer",
                  fontWeight:
                    selectedSemesterNumber === semester.number
                      ? 700
                      : 500,
                }}
              >
                Semester {semester.number}
              </button>
            ))}
          </div>

          {selectedSemester && (
            <p
              style={{
                color: "var(--admin-muted)",
                fontSize: "13px",
                marginTop: "14px",
              }}
            >
              {selectedSemester.name} — {selectedSemester.season}
            </p>
          )}
        </div>

        <div className="admin-panel">
          <SectionHeading step="2" title="Select Course" />

          {selectedSemester?.courses.map((course) => {
            const courseKey = getCourseKey(course);
            const isSelected = courseKey === actualCourseKey;
            const courseData = getManagedCourse(courseKey);

            return (
              <button
                key={courseKey}
                type="button"
                onClick={() => handleCourseChange(courseKey)}
                style={{
                  width: "100%",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "10px",
                  padding: "14px",
                  marginTop: "10px",
                  textAlign: "left",
                  borderRadius: "8px",
                  border: isSelected
                    ? "2px solid var(--admin-primary)"
                    : "1px solid var(--admin-border)",
                  background: "var(--admin-surface)",
                  color: "var(--admin-text)",
                  cursor: "pointer",
                }}
              >
                <span>
                  <strong>{courseData.title}</strong>
                  <span
                    style={{
                      display: "block",
                      marginTop: "4px",
                      fontSize: "12px",
                      color: "var(--admin-muted)",
                    }}
                  >
                    {course.code || "No course code"}
                  </span>
                </span>

                <span
                  style={{
                    fontSize: "12px",
                    color: "var(--admin-muted)",
                  }}
                >
                  {course.type} · {course.creditHours ?? "—"} CH
                </span>
              </button>
            );
          })}

          {selectedCourse && managedCourse && (
            <div style={{ marginTop: "16px" }}>
              <p style={{ fontSize: "13px", marginBottom: "8px" }}>
                Selected course: <strong>{managedCourse.title}</strong>
              </p>

              <button
                type="button"
                className="admin-nav-item"
                onClick={renameCourse}
              >
                Rename Selected Course
              </button>
            </div>
          )}
        </div>

        <div className="admin-panel">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "12px",
            }}
          >
            <SectionHeading step="3" title="Manage Chapters" />

            <button
              type="button"
              className="admin-nav-item"
              onClick={addChapter}
              disabled={!managedCourse}
            >
              + Add Chapter
            </button>
          </div>

          {managedCourse?.chapters.length ? (
            managedCourse.chapters.map((chapter, index) => {
              const isSelected =
                selectedChapterId === chapter.id;

              const isCompleted =
                managedCourse.completedChapterIds.includes(
                  chapter.id
                );

              return (
                <div
                  key={chapter.id}
                  style={{
                    marginTop: "12px",
                    padding: "14px",
                    borderRadius: "8px",
                    border: isSelected
                      ? "2px solid var(--admin-primary)"
                      : "1px solid var(--admin-border)",
                    background: "var(--admin-surface)",
                  }}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedChapterId(chapter.id)
                    }
                    style={{
                      width: "100%",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "12px",
                      textAlign: "left",
                      border: 0,
                      background: "transparent",
                      color: "var(--admin-text)",
                      cursor: "pointer",
                      padding: 0,
                    }}
                  >
                    <span>
                      <strong>
                        Chapter {chapter.number}: {chapter.title}
                      </strong>

                      <span
                        style={{
                          display: "block",
                          marginTop: "5px",
                          fontSize: "12px",
                          color: "var(--admin-muted)",
                        }}
                      >
                        {chapter.topics.length} topics
                      </span>
                    </span>

                    <span>
                      {isCompleted ? "✓ Complete" : "→"}
                    </span>
                  </button>

                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "7px",
                      marginTop: "12px",
                    }}
                  >
                    <button
                      type="button"
                      className="admin-nav-item"
                      onClick={() => renameChapter(chapter)}
                    >
                      Rename
                    </button>

                    <button
                      type="button"
                      className="admin-nav-item"
                      onClick={() =>
                        changeChapterNumber(chapter)
                      }
                    >
                      Edit Number
                    </button>

                    <button
                      type="button"
                      className="admin-nav-item"
                      disabled={index === 0}
                      onClick={() =>
                        moveChapter(chapter.id, -1)
                      }
                    >
                      ↑
                    </button>

                    <button
                      type="button"
                      className="admin-nav-item"
                      disabled={
                        index === managedCourse.chapters.length - 1
                      }
                      onClick={() =>
                        moveChapter(chapter.id, 1)
                      }
                    >
                      ↓
                    </button>

                    <button
                      type="button"
                      className="admin-nav-item"
                      onClick={() => deleteChapter(chapter)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="admin-notice">
              No chapters are available. Use Add Chapter to create one.
            </div>
          )}
        </div>

        {selectedChapter && managedCourse && (
          <div className="admin-panel">
            <div
              style={{
                marginBottom: "20px",
                paddingBottom: "16px",
                borderBottom: "1px solid var(--admin-border)",
              }}
            >
              <p className="admin-eyebrow">CHAPTER MANAGEMENT</p>

              <h3>
                Chapter {selectedChapter.number}:{" "}
                {selectedChapter.title}
              </h3>

              <p
                style={{
                  color: "var(--admin-muted)",
                  fontSize: "13px",
                  marginTop: "8px",
                }}
              >
                {selectedCourse?.code || ""} — {managedCourse.title}
              </p>

              <div style={{ marginTop: "16px" }}>
                <strong>Topics</strong>

                {selectedChapter.topics.length > 0 ? (
                  <ul
                    style={{
                      paddingLeft: "20px",
                      lineHeight: 1.7,
                    }}
                  >
                    {selectedChapter.topics.map((topic, index) => (
                      <li
                        key={`${selectedChapter.id}-${index}`}
                        style={{
                          fontSize: "13px",
                          marginBottom: "8px",
                        }}
                      >
                        <span>{topic}</span>

                        <div
                          style={{
                            display: "inline-flex",
                            flexWrap: "wrap",
                            gap: "5px",
                            marginLeft: "8px",
                          }}
                        >
                          <button
                            type="button"
                            className="admin-nav-item"
                            onClick={() =>
                              editTopic(selectedChapter.id, index)
                            }
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            className="admin-nav-item"
                            disabled={index === 0}
                            onClick={() =>
                              moveTopic(
                                selectedChapter.id,
                                index,
                                -1
                              )
                            }
                          >
                            ↑
                          </button>

                          <button
                            type="button"
                            className="admin-nav-item"
                            disabled={
                              index ===
                              selectedChapter.topics.length - 1
                            }
                            onClick={() =>
                              moveTopic(
                                selectedChapter.id,
                                index,
                                1
                              )
                            }
                          >
                            ↓
                          </button>

                          <button
                            type="button"
                            className="admin-nav-item"
                            onClick={() =>
                              deleteTopic(selectedChapter.id, index)
                            }
                          >
                            Delete
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p
                    style={{
                      color: "var(--admin-muted)",
                      fontSize: "13px",
                    }}
                  >
                    No topics added yet.
                  </p>
                )}

                <button
                  type="button"
                  className="admin-nav-item"
                  onClick={() => addTopic(selectedChapter.id)}
                >
                  + Add Topic
                </button>
              </div>

              <div
                className="admin-notice"
                style={{ marginTop: "16px" }}
              >
                Completion status is manual. Mark this chapter
                complete only when you decide it is finished.
              </div>

              <button
                type="button"
                className="admin-nav-item"
                style={{ marginTop: "12px" }}
                onClick={() =>
                  toggleChapterCompletion(selectedChapter.id)
                }
              >
                {managedCourse.completedChapterIds.includes(
                  selectedChapter.id
                )
                  ? "Mark as Incomplete"
                  : "Mark as Complete"}
              </button>
            </div>

            <ContentEditor
              key={selectedChapterDraftKey}
              chapterTitle={selectedChapter.title}
              chapterNumber={selectedChapter.number}
              draftKey={selectedChapterDraftKey}
            />
          </div>
        )}

        {!selectedChapter && (
          <div className="admin-panel">
            <p style={{ color: "var(--admin-muted)" }}>
              Select a chapter above to open its integrated editor.
            </p>
          </div>
        )}

        <div className="admin-panel">
          <p
            style={{
              color: "var(--admin-muted)",
              fontSize: "12px",
            }}
          >
            Curriculum changes are saved in this browser's local
            storage. They do not modify the original TypeScript
            curriculum files or publish changes to the live website.
          </p>
        </div>
      </>
    );
  }

  function renderSection() {
    switch (activeSection) {
      case "dashboard":
        return renderDashboard();

      case "workspace":
        return renderWorkspace();

      case "drafts":
        return (
          <SectionPlaceholder
            title="Drafts & Archives"
            description="View saved content, recover drafts and manage archived material."
          />
        );

      case "media":
        return (
          <SectionPlaceholder
            title="Media Library"
            description="Manage books, images, diagrams and PDF documents."
          />
        );

      case "settings":
        return (
          <SectionPlaceholder
            title="Settings"
            description="Configure GitHub connection, editor preferences and backup settings."
          />
        );

      default:
        return null;
    }
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <div className="admin-brand-icon">S</div>

          <div>
            <strong>Study Hub</strong>
            <span>Administration</span>
          </div>
        </div>

        <div className="admin-nav-label">MAIN MENU</div>

        <nav className="admin-navigation">
          {navigation.map((item) => (
            <button
              key={item.id}
              type="button"
              className={
                activeSection === item.id
                  ? "admin-nav-item active"
                  : "admin-nav-item"
              }
              onClick={() => setActiveSection(item.id)}
              aria-current={
                activeSection === item.id ? "page" : undefined
              }
            >
              <span className="admin-nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="admin-sidebar-footer">
          <span className="admin-connection-dot" />
          CMS setup in progress
        </div>
      </aside>

      <section className="admin-main">
        <header className="admin-topbar">
          <div>
            <span>Study Hub / Admin /</span>
            <strong>{currentSection?.label}</strong>
          </div>

          <div className="admin-user">
            <div className="admin-avatar">A</div>

            <div>
              <strong>Administrator</strong>
              <span>Authentication pending</span>
            </div>
          </div>
        </header>

        <main className="admin-content">
          {renderSection()}
        </main>
      </section>
    </div>
  );
}
