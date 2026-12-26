
import { useEffect, useMemo, useState, type FormEvent } from "react";

interface Subject {
  id: string;
  code: string;
  title: string;
  description: string;
  semester: number;
  season: "Fall" | "Spring";
  type: "Economics" | "Compulsory" | "Diversification" | "Optional";
  creditHours: number;
  prerequisite: string;
  createdAt: string;
  updatedAt: string;
}

const STORAGE_KEY = "study-hub-admin-subjects";

const emptyForm = {
  code: "",
  title: "",
  description: "",
  semester: "1",
  season: "Fall" as "Fall" | "Spring",
  type: "Economics" as Subject["type"],
  creditHours: "3",
  prerequisite: "",
};

const courseTypes: Subject["type"][] = [
  "Economics",
  "Compulsory",
  "Diversification",
  "Optional",
];

function normalizeSubject(subject: Partial<Subject>): Subject {
  const now = new Date().toISOString();

  return {
    id: subject.id || crypto.randomUUID(),
    code: subject.code || "",
    title: subject.title || "",
    description: subject.description || "",
    semester: Number(subject.semester) || 1,
    season: subject.season === "Spring" ? "Spring" : "Fall",
    type: courseTypes.includes(subject.type as Subject["type"])
      ? (subject.type as Subject["type"])
      : "Economics",
    creditHours: Number(subject.creditHours) || 3,
    prerequisite: subject.prerequisite || "",
    createdAt: subject.createdAt || now,
    updatedAt: subject.updatedAt || now,
  };
}

export default function SubjectManager() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);

      if (stored) {
        const parsed = JSON.parse(stored);

        if (Array.isArray(parsed)) {
          setSubjects(parsed.map(normalizeSubject));
        }
      }
    } catch {
      setError("Saved subjects could not be loaded.");
    }
  }, []);

  const saveSubjects = (updatedSubjects: Subject[]) => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedSubjects)
      );

      setSubjects(updatedSubjects);
      return true;
    } catch {
      setError("Subjects could not be saved in browser storage.");
      return false;
    }
  };

  const filteredSubjects = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return subjects;

    return subjects.filter((subject) =>
      [
        subject.code,
        subject.title,
        subject.description,
        subject.season,
        subject.type,
        subject.prerequisite,
        `semester ${subject.semester}`,
      ].some((value) => value.toLowerCase().includes(query))
    );
  }, [subjects, search]);

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
    setError("");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const code = form.code.trim().toUpperCase();
    const title = form.title.trim();
    const description = form.description.trim();
    const prerequisite = form.prerequisite.trim();
    const semester = Number(form.semester);
    const creditHours = Number(form.creditHours);

    if (!code || !title) {
      setError("Course code and course title are required.");
      return;
    }

    if (!Number.isInteger(semester) || semester < 1 || semester > 8) {
      setError("Please select a valid semester.");
      return;
    }

    if (!Number.isFinite(creditHours) || creditHours <= 0 || creditHours > 10) {
      setError("Credit hours must be greater than 0 and no more than 10.");
      return;
    }

    const duplicate = subjects.some(
      (subject) =>
        subject.code.toLowerCase() === code.toLowerCase() &&
        subject.id !== editingId
    );

    if (duplicate) {
      setError("A course with this code already exists.");
      return;
    }

    const now = new Date().toISOString();

    if (editingId) {
      const updatedSubjects = subjects.map((subject) =>
        subject.id === editingId
          ? {
              ...subject,
              code,
              title,
              description,
              semester,
              season: form.season,
              type: form.type,
              creditHours,
              prerequisite,
              updatedAt: now,
            }
          : subject
      );

      if (saveSubjects(updatedSubjects)) resetForm();
      return;
    }

    const newSubject: Subject = {
      id: crypto.randomUUID(),
      code,
      title,
      description,
      semester,
      season: form.season,
      type: form.type,
      creditHours,
      prerequisite,
      createdAt: now,
      updatedAt: now,
    };

    if (saveSubjects([...subjects, newSubject])) resetForm();
  };

  const handleEdit = (subject: Subject) => {
    setForm({
      code: subject.code,
      title: subject.title,
      description: subject.description,
      semester: String(subject.semester),
      season: subject.season,
      type: subject.type,
      creditHours: String(subject.creditHours),
      prerequisite: subject.prerequisite,
    });

    setEditingId(subject.id);
    setShowForm(true);
    setError("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (subject: Subject) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${subject.title}"?`
    );

    if (!confirmed) return;

    const updatedSubjects = subjects.filter(
      (item) => item.id !== subject.id
    );

    saveSubjects(updatedSubjects);

    if (editingId === subject.id) resetForm();
  };

  return (
    <div className="subject-manager">
      <div className="subject-manager-header">
        <div>
          <span className="admin-eyebrow">ACADEMIC MANAGEMENT</span>
          <h1>Subjects & Courses</h1>
          <p>Create and organize courses across all academic semesters.</p>
        </div>

        <button
          type="button"
          className="editor-primary-button"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          + Add Course
        </button>
      </div>

      <div className="subject-manager-stats">
        <div className="subject-stat-card">
          <span>Total Courses</span>
          <strong>{subjects.length}</strong>
        </div>

        <div className="subject-stat-card">
          <span>Search Results</span>
          <strong>{filteredSubjects.length}</strong>
        </div>
      </div>

      {showForm && (
        <section className="subject-form-panel">
          <div className="subject-form-heading">
            <div>
              <h2>{editingId ? "Edit Course" : "Create New Course"}</h2>
              <p>Enter the complete academic course information.</p>
            </div>

            <button
              type="button"
              className="subject-close-button"
              onClick={resetForm}
              aria-label="Close course form"
            >
              ×
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="subject-form-grid">
              <div className="editor-field">
                <label htmlFor="subject-code">Course Code *</label>
                <input
                  id="subject-code"
                  value={form.code}
                  onChange={(event) =>
                    setForm({ ...form, code: event.target.value })
                  }
                  placeholder="e.g. ECO-101"
                  required
                />
              </div>

              <div className="editor-field">
                <label htmlFor="subject-title">Course Title *</label>
                <input
                  id="subject-title"
                  value={form.title}
                  onChange={(event) =>
                    setForm({ ...form, title: event.target.value })
                  }
                  placeholder="e.g. Introduction to Economics"
                  required
                />
              </div>

              <div className="editor-field">
                <label htmlFor="subject-semester">Semester *</label>
                <select
                  id="subject-semester"
                  value={form.semester}
                  onChange={(event) =>
                    setForm({ ...form, semester: event.target.value })
                  }
                  required
                >
                  {Array.from({ length: 8 }, (_, index) => index + 1).map(
                    (semester) => (
                      <option key={semester} value={semester}>
                        Semester {semester}
                      </option>
                    )
                  )}
                </select>
              </div>

              <div className="editor-field">
                <label htmlFor="subject-season">Season *</label>
                <select
                  id="subject-season"
                  value={form.season}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      season: event.target.value as "Fall" | "Spring",
                    })
                  }
                >
                  <option value="Fall">Fall</option>
                  <option value="Spring">Spring</option>
                </select>
              </div>

              <div className="editor-field">
                <label htmlFor="subject-type">Course Category *</label>
                <select
                  id="subject-type"
                  value={form.type}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      type: event.target.value as Subject["type"],
                    })
                  }
                >
                  {courseTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="editor-field">
                <label htmlFor="subject-credit-hours">Credit Hours *</label>
                <input
                  id="subject-credit-hours"
                  type="number"
                  min="0.5"
                  max="10"
                  step="0.5"
                  value={form.creditHours}
                  onChange={(event) =>
                    setForm({ ...form, creditHours: event.target.value })
                  }
                  required
                />
              </div>

              <div className="editor-field">
                <label htmlFor="subject-prerequisite">Prerequisite</label>
                <input
                  id="subject-prerequisite"
                  value={form.prerequisite}
                  onChange={(event) =>
                    setForm({ ...form, prerequisite: event.target.value })
                  }
                  placeholder="e.g. ECO-101"
                />
              </div>

              <div className="editor-field subject-description-field">
                <label htmlFor="subject-description">Course Description</label>
                <textarea
                  id="subject-description"
                  value={form.description}
                  onChange={(event) =>
                    setForm({ ...form, description: event.target.value })
                  }
                  placeholder="Write a description of this course..."
                  rows={4}
                />
              </div>
            </div>

            {error && (
              <p className="subject-form-error" role="alert">{error}</p>
            )}

            <div className="subject-form-actions">
              <button
                type="button"
                className="editor-secondary-button"
                onClick={resetForm}
              >
                Cancel
              </button>

              <button type="submit" className="editor-primary-button">
                {editingId ? "Update Course" : "Create Course"}
              </button>
            </div>
          </form>
        </section>
      )}

      {!showForm && error && (
        <p className="subject-form-error" role="alert">{error}</p>
      )}

      <section className="subject-list-section">
        <div className="subject-list-heading">
          <div>
            <h2>All Courses</h2>
            <p>Courses organized by semester and academic season.</p>
          </div>

          <div className="subject-search">
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search courses..."
              aria-label="Search courses"
            />
          </div>
        </div>

        {filteredSubjects.length > 0 ? (
          <div className="subject-list">
            {filteredSubjects.map((subject) => (
              <article className="subject-item" key={subject.id}>
                <div className="subject-item-main">
                  <span className="subject-code">{subject.code}</span>
                  <h3>{subject.title}</h3>

                  <p>
                    Semester {subject.semester} · {subject.season} ·{" "}
                    {subject.type} · {subject.creditHours} Credit Hours
                  </p>

                  {subject.prerequisite && (
                    <p>Prerequisite: {subject.prerequisite}</p>
                  )}

                  <p>
                    {subject.description || "No description provided."}
                  </p>

                  <span className="subject-updated">
                    Updated: {new Date(subject.updatedAt).toLocaleDateString()}
                  </span>
                </div>

                <div className="subject-item-actions">
                  <button
                    type="button"
                    className="subject-edit-button"
                    onClick={() => handleEdit(subject)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    className="subject-delete-button"
                    onClick={() => handleDelete(subject)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="subject-empty-state">
            <h3>
              {search.trim()
                ? "No matching courses found"
                : "No courses created yet"}
            </h3>

            <p>
              {search.trim()
                ? "Try another search term."
                : "Create your first course to organize your curriculum."}
            </p>

            {!search.trim() && (
              <button
                type="button"
                className="editor-primary-button"
                onClick={() => setShowForm(true)}
              >
                + Create First Course
              </button>
            )}
          </div>
        )}
      </section>

      <p className="subject-storage-note">
        Changes are currently saved in this browser only.
      </p>
    </div>
  );
}
