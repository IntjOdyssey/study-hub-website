import { useEffect, useMemo, useState } from "react";
import "../styles/study-tools-polish.css";
import {
  BookOpen,
  Calculator,
  ChartNoAxesCombined,
  GraduationCap,
  FileText,
  NotebookPen,
  Plus,
  Trash2,
  Search,
  Copy,
  RotateCcw,
  Clock3,
  Hash,
  AlignLeft,
  Save,
  X,
} from "lucide-react";

type ToolTab = "economics" | "research" | "gpa" | "text" | "notes";

type Course = {
  id: number;
  name: string;
  credits: string;
  obtainedMarks: string;
  totalMarks: string;
};

type Semester = {
  semester: number;
  courses: Course[];
};

type Note = {
  id: number;
  title: string;
  content: string;
  updatedAt: string;
};

const STORAGE = {
  courses: "study-hub-gpa-semesters-v2",
  notes: "study-hub-research-notes-v1",
};

function readStored<T,>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;

  try {
    const value = localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

const panelStyle: React.CSSProperties = {
  background: "var(--surface)",
  border: "1px solid var(--border)",
  borderRadius: 15,
  padding: 22,
  minWidth: 0,
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  minWidth: 0,
  boxSizing: "border-box",
  padding: "11px 12px",
  border: "1px solid var(--border)",
  borderRadius: 9,
  background: "var(--surface)",
  color: "var(--text-primary)",
  fontSize: 14,
  outlineColor: "var(--primary)",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  marginBottom: 7,
  color: "var(--text-secondary)",
  fontSize: 12,
  fontWeight: 650,
};

const primaryButton: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 8,
  padding: "11px 15px",
  border: "1px solid var(--primary)",
  borderRadius: 9,
  background: "var(--primary)",
  color: "#fff",
  fontSize: 13,
  fontWeight: 700,
  cursor: "pointer",
};

const secondaryButton: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 7,
  padding: "10px 13px",
  border: "1px solid var(--border)",
  borderRadius: 9,
  background: "var(--surface)",
  color: "var(--text-primary)",
  fontSize: 13,
  cursor: "pointer",
};

function Field({
  label,
  value,
  onChange,
  min = "0",
  step = "any",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  min?: string;
  step?: string;
}) {
  return (
    <label style={{ display: "block", minWidth: 0 }}>
      <span style={labelStyle}>{label}</span>
      <input
        type="number"
        value={value}
        min={min}
        step={step}
        onChange={(e) => onChange(e.target.value)}
        style={inputStyle}
      />
    </label>
  );
}

function SectionIntro({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div style={{ marginBottom: 19 }}>
      <h2 style={{ fontSize: 21, margin: "0 0 7px" }}>{title}</h2>
      <p
        style={{
          color: "var(--text-secondary)",
          fontSize: 13,
          lineHeight: 1.65,
          margin: 0,
        }}
      >
        {description}
      </p>
    </div>
  );
}

function ResultCard({
  label,
  value,
  detail,
}: {
  label: string;
  value: string;
  detail?: string;
}) {
  return (
    <div
      style={{
        padding: "16px 17px",
        border: "1px solid var(--border)",
        borderRadius: 11,
        background: "var(--surface-secondary)",
        minWidth: 0,
      }}
    >
      <div
        style={{
          color: "var(--text-secondary)",
          fontSize: 12,
          marginBottom: 7,
        }}
      >
        {label}
      </div>

      <div
        style={{
          color: "var(--primary)",
          fontSize: 23,
          fontWeight: 750,
          overflowWrap: "anywhere",
        }}
      >
        {value}
      </div>

      {detail && (
        <div
          style={{
            color: "var(--text-secondary)",
            fontSize: 11,
            marginTop: 5,
          }}
        >
          {detail}
        </div>
      )}
    </div>
  );
}

/* =========================================
   1. ECONOMICS CALCULATOR
========================================= */

function EconomicsCalculator() {
  const [mode, setMode] = useState("inflation");

  const [values, setValues] = useState<Record<string, string>>({
    previous: "100",
    current: "115",
    oldGdp: "250",
    newGdp: "275",
    nominal: "500",
    deflator: "125",
    unemployed: "5",
    laborForce: "100",
    oldQuantity: "100",
    newQuantity: "80",
    oldPrice: "10",
    newPrice: "12",
  });

  const update = (key: string, value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
  };

  const n = (key: string) => Number(values[key]);

  const valid = (...keys: string[]) =>
    keys.every(
      (key) =>
        values[key].trim() !== "" &&
        Number.isFinite(n(key))
    );

  let result: number | null = null;
  let formula = "";
  let error = "";

  if (mode === "inflation") {
    formula =
      "((Current CPI − Previous CPI) ÷ Previous CPI) × 100";

    if (valid("previous", "current") && n("previous") > 0) {
      result =
        ((n("current") - n("previous")) / n("previous")) * 100;
    } else {
      error = "Previous CPI must be greater than zero.";
    }
  } else if (mode === "gdp") {
    formula =
      "((New GDP − Old GDP) ÷ Old GDP) × 100";

    if (valid("oldGdp", "newGdp") && n("oldGdp") > 0) {
      result =
        ((n("newGdp") - n("oldGdp")) / n("oldGdp")) * 100;
    } else {
      error = "Old GDP must be greater than zero.";
    }
  } else if (mode === "realgdp") {
    formula = "Nominal GDP ÷ (GDP Deflator ÷ 100)";

    if (valid("nominal", "deflator") && n("deflator") > 0) {
      result = n("nominal") / (n("deflator") / 100);
    } else {
      error = "GDP deflator must be greater than zero.";
    }
  } else if (mode === "unemployment") {
    formula = "(Unemployed ÷ Labour Force) × 100";

    if (
      valid("unemployed", "laborForce") &&
      n("laborForce") > 0 &&
      n("unemployed") >= 0 &&
      n("unemployed") <= n("laborForce")
    ) {
      result = (n("unemployed") / n("laborForce")) * 100;
    } else {
      error = "Enter a valid labour force and unemployed value.";
    }
  } else {
    formula =
      "Midpoint % change in quantity ÷ Midpoint % change in price";

    if (
      valid(
        "oldQuantity",
        "newQuantity",
        "oldPrice",
        "newPrice"
      ) &&
      n("oldQuantity") + n("newQuantity") !== 0 &&
      n("oldPrice") + n("newPrice") !== 0 &&
      n("oldPrice") !== n("newPrice")
    ) {
      const qChange =
        (n("newQuantity") - n("oldQuantity")) /
        ((n("newQuantity") + n("oldQuantity")) / 2);

      const pChange =
        (n("newPrice") - n("oldPrice")) /
        ((n("newPrice") + n("oldPrice")) / 2);

      result = qChange / pChange;
    } else {
      error = "Enter valid quantity and price values.";
    }
  }

  const configs: Record<
    string,
    { title: string; fields: [string, string][] }
  > = {
    inflation: {
      title: "Inflation Rate",
      fields: [
        ["previous", "Previous CPI"],
        ["current", "Current CPI"],
      ],
    },
    gdp: {
      title: "GDP Growth Rate",
      fields: [
        ["oldGdp", "Previous GDP"],
        ["newGdp", "Current GDP"],
      ],
    },
    realgdp: {
      title: "Real GDP",
      fields: [
        ["nominal", "Nominal GDP"],
        ["deflator", "GDP Deflator"],
      ],
    },
    unemployment: {
      title: "Unemployment Rate",
      fields: [
        ["unemployed", "Number unemployed"],
        ["laborForce", "Labour force"],
      ],
    },
    elasticity: {
      title: "Price Elasticity of Demand",
      fields: [
        ["oldQuantity", "Original quantity"],
        ["newQuantity", "New quantity"],
        ["oldPrice", "Original price"],
        ["newPrice", "New price"],
      ],
    },
  };

  const config = configs[mode];

  return (
    <section>
      <SectionIntro
        title="Economics Calculator"
        description="Calculate common macroeconomic indicators and demand elasticity using standard economic formulas."
      />

      <div style={panelStyle}>
        <label style={{ display: "block", maxWidth: 420, marginBottom: 20 }}>
          <span style={labelStyle}>Select calculation</span>

          <select
            value={mode}
            onChange={(e) => setMode(e.target.value)}
            style={inputStyle}
          >
            <option value="inflation">Inflation Rate</option>
            <option value="gdp">GDP Growth Rate</option>
            <option value="realgdp">Real GDP</option>
            <option value="unemployment">Unemployment Rate</option>
            <option value="elasticity">Price Elasticity of Demand</option>
          </select>
        </label>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 210px), 1fr))",
            gap: 14,
          }}
        >
          {config.fields.map(([key, label]) => (
            <Field
              key={key}
              label={label}
              value={values[key]}
              onChange={(v) => update(key, v)}
            />
          ))}
        </div>

        <div
          style={{
            marginTop: 22,
            padding: 15,
            borderRadius: 10,
            background: "var(--surface-secondary)",
          }}
        >
          <div
            style={{
              fontSize: 11,
              color: "var(--text-secondary)",
              fontWeight: 700,
              marginBottom: 6,
            }}
          >
            FORMULA
          </div>
          <div style={{ fontSize: 13, lineHeight: 1.6 }}>
            {formula}
          </div>
        </div>

        <div style={{ marginTop: 16 }}>
          {result !== null && Number.isFinite(result) ? (
            <ResultCard
              label={config.title}
              value={`${result.toLocaleString(undefined, {
                maximumFractionDigits: 4,
              })}${
                mode === "realgdp" || mode === "elasticity" ? "" : "%"
              }`}
              detail={
                mode === "elasticity"
                  ? `Absolute value: ${Math.abs(result).toFixed(4)}`
                  : "Calculated result"
              }
            />
          ) : (
            <p style={{ color: "#d97706", fontSize: 13 }}>
              {error}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

/* =========================================
   2. RESEARCH CALCULATOR
========================================= */

function ResearchCalculator() {
  const [raw, setRaw] = useState("12, 15, 18, 20, 25, 30");
  const [sample, setSample] = useState(true);

  const numbers = useMemo(
    () =>
      raw
        .split(/[\s,;]+/)
        .map((item) => item.trim())
        .filter(Boolean)
        .map(Number)
        .filter(Number.isFinite),
    [raw]
  );

  const sorted = [...numbers].sort((a, b) => a - b);
  const count = numbers.length;
  const sum = numbers.reduce((total, value) => total + value, 0);
  const mean = count ? sum / count : 0;

  const median = count
    ? count % 2
      ? sorted[Math.floor(count / 2)]
      : (sorted[count / 2 - 1] + sorted[count / 2]) / 2
    : 0;

  const variance =
    count > (sample ? 1 : 0)
      ? numbers.reduce(
          (total, value) => total + (value - mean) ** 2,
          0
        ) / (count - (sample ? 1 : 0))
      : 0;

  const sd = Math.sqrt(variance);

  const invalidTokens = raw
    .split(/[\s,;]+/)
    .map((item) => item.trim())
    .filter(Boolean)
    .filter((item) => !Number.isFinite(Number(item)));

  return (
    <section>
      <SectionIntro
        title="Research Calculator"
        description="Enter a numeric dataset to calculate descriptive statistics. Separate values with commas, spaces, semicolons or new lines."
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
          gap: 16,
        }}
      >
        <div style={panelStyle}>
          <label>
            <span style={labelStyle}>Dataset</span>

            <textarea
              value={raw}
              onChange={(e) => setRaw(e.target.value)}
              rows={7}
              placeholder="e.g. 12, 15, 18, 20"
              style={{
                ...inputStyle,
                resize: "vertical",
                lineHeight: 1.6,
              }}
            />
          </label>

          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: 9,
              marginTop: 15,
              fontSize: 13,
              color: "var(--text-secondary)",
            }}
          >
            <input
              type="checkbox"
              checked={sample}
              onChange={(e) => setSample(e.target.checked)}
            />
            Use sample standard deviation (n − 1)
          </label>

          {invalidTokens.length > 0 && (
            <p style={{ color: "#d97706", fontSize: 12 }}>
              Ignored non-numeric entries: {invalidTokens.join(", ")}
            </p>
          )}

          <button
            type="button"
            onClick={() => setRaw("")}
            style={{ ...secondaryButton, marginTop: 15 }}
          >
            <RotateCcw size={15} /> Clear dataset
          </button>
        </div>

        <div
          style={{
            ...panelStyle,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              color: "var(--text-secondary)",
              fontSize: 12,
              marginBottom: 8,
            }}
          >
            Dataset preview
          </div>

          <div
            style={{
              fontSize: 28,
              fontWeight: 750,
              color: "var(--primary)",
            }}
          >
            {count}{" "}
            <span
              style={{
                fontSize: 13,
                fontWeight: 500,
                color: "var(--text-secondary)",
              }}
            >
              valid values
            </span>
          </div>

          <p
            style={{
              fontSize: 12,
              color: "var(--text-secondary)",
              lineHeight: 1.6,
            }}
          >
            Non-numeric entries are excluded from calculations.
          </p>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(100%, 150px), 1fr))",
          gap: 12,
          marginTop: 16,
        }}
      >
        <ResultCard label="Mean" value={count ? mean.toFixed(3) : "—"} />
        <ResultCard label="Median" value={count ? median.toFixed(3) : "—"} />
        <ResultCard
          label="Standard Deviation"
          value={count > (sample ? 1 : 0) ? sd.toFixed(3) : "—"}
          detail={sample ? "Sample" : "Population"}
        />
        <ResultCard
          label="Variance"
          value={count > (sample ? 1 : 0) ? variance.toFixed(3) : "—"}
        />
        <ResultCard label="Sum" value={count ? sum.toLocaleString() : "—"} />
        <ResultCard label="Minimum" value={count ? String(sorted[0]) : "—"} />
        <ResultCard label="Maximum" value={count ? String(sorted[count - 1]) : "—"} />
        <ResultCard
          label="Range"
          value={count ? String(sorted[count - 1] - sorted[0]) : "—"}
        />
      </div>

      <p
        style={{
          color: "var(--text-secondary)",
          fontSize: 11,
          lineHeight: 1.6,
          marginTop: 13,
        }}
      >
        Standard deviation and variance use the selected sample or population
        denominator.
      </p>
    </section>
  );
}



/* =========================================
   GPA / CGPA CALCULATOR
   8 SEMESTERS | FIXED 4.00 SCALE
========================================= */

function GpaCalculator() {
  const createSemesters = (): Semester[] =>
    Array.from({ length: 8 }, (_, index) => ({
      semester: index + 1,
      courses: [],
    }));

  const [semesters, setSemesters] = useState<Semester[]>(() => {
    const saved = readStored<Semester[]>(
      STORAGE.courses,
      createSemesters()
    );

    return Array.from({ length: 8 }, (_, index) => {
      const existing = saved.find(
        (item) => item.semester === index + 1
      );

      return existing || {
        semester: index + 1,
        courses: [],
      };
    });
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE.courses,
        JSON.stringify(semesters)
      );
    } catch {
      // Local storage unavailable
    }
  }, [semesters]);

  // Percentage to Grade Point
  const calculateGP = (
    obtained: number,
    total: number
  ): number => {
    if (
      !Number.isFinite(obtained) ||
      !Number.isFinite(total) ||
      total <= 0 ||
      obtained < 0 ||
      obtained > total
    ) {
      return 0;
    }

    const percentage = (obtained / total) * 100;

    if (percentage < 50) return 0;

    return Math.min(
      4,
      1 + (percentage - 50) * 0.1
    );
  };

  // Validate subject marks and calculate GP
  const getCourseGP = (course: Course): number | null => {
    if (
      course.obtainedMarks.trim() === "" ||
      course.totalMarks.trim() === ""
    ) {
      return null;
    }

    const obtained = Number(course.obtainedMarks);
    const total = Number(course.totalMarks);

    if (
      !Number.isFinite(obtained) ||
      !Number.isFinite(total) ||
      total <= 0 ||
      obtained < 0 ||
      obtained > total
    ) {
      return null;
    }

    return calculateGP(obtained, total);
  };

  // Validate marks independently of credit hours
  const isValidMarkCourse = (course: Course): boolean => {
    if (
      course.obtainedMarks.trim() === "" ||
      course.totalMarks.trim() === ""
    ) {
      return false;
    }

    const obtained = Number(course.obtainedMarks);
    const total = Number(course.totalMarks);

    return (
      Number.isFinite(obtained) &&
      Number.isFinite(total) &&
      total > 0 &&
      obtained >= 0 &&
      obtained <= total
    );
  };

  // Update subject
  const updateCourse = (
    semesterNumber: number,
    courseId: number,
    key: keyof Omit<Course, "id">,
    value: string
  ) => {
    setSemesters((current) =>
      current.map((semester) =>
        semester.semester === semesterNumber
          ? {
              ...semester,
              courses: semester.courses.map((course) =>
                course.id === courseId
                  ? { ...course, [key]: value }
                  : course
              ),
            }
          : semester
      )
    );
  };

  // Add subject
  const addCourse = (semesterNumber: number) => {
    setSemesters((current) =>
      current.map((semester) =>
        semester.semester === semesterNumber
          ? {
              ...semester,
              courses: [
                ...semester.courses,
                {
                  id: Date.now() + Math.random(),
                  name: "",
                  credits: "3",
                  obtainedMarks: "",
                  totalMarks: "60",
                },
              ],
            }
          : semester
      )
    );
  };

  // Delete subject
  const deleteCourse = (
    semesterNumber: number,
    courseId: number
  ) => {
    setSemesters((current) =>
      current.map((semester) =>
        semester.semester === semesterNumber
          ? {
              ...semester,
              courses: semester.courses.filter(
                (course) => course.id !== courseId
              ),
            }
          : semester
      )
    );
  };

  // Calculate semester GPA
  const getSemesterStats = (courses: Course[]) => {
    const validCourses = courses.filter((course) => {
      const credits = Number(course.credits);
      const gp = getCourseGP(course);

      return (
        Number.isFinite(credits) &&
        credits > 0 &&
        gp !== null
      );
    });

    const totalCredits = validCourses.reduce(
      (sum, course) => sum + Number(course.credits),
      0
    );

    const qualityPoints = validCourses.reduce(
      (sum, course) =>
        sum +
        Number(course.credits) * (getCourseGP(course) ?? 0),
      0
    );

    return {
      totalCredits,
      qualityPoints,
      gpa:
        totalCredits > 0
          ? qualityPoints / totalCredits
          : null,
    };
  };

  // Cumulative calculations
  let cumulativeCredits = 0;
  let cumulativeQualityPoints = 0;
  let cumulativeObtainedMarks = 0;
  let cumulativeTotalMarks = 0;

  return (
    <section>
      <SectionIntro
        title="GPA / CGPA Calculator"
        description="Calculate your GPA and cumulative CGPA across all 8 semesters using obtained marks, total marks and credit hours."
      />

      {/* GRADING POLICY */}
      <div
        style={{
          ...panelStyle,
          marginBottom: 18,
        }}
      >
        <h3 style={{ fontSize: 15, margin: "0 0 12px" }}>
          Fixed Grading Policy
        </h3>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(110px, 1fr))",
            gap: 9,
          }}
        >
          {[
            ["Below 50%", "0.00"],
            ["50%", "1.00"],
            ["60%", "2.00"],
            ["70%", "3.00"],
            ["80% and above", "4.00"],
          ].map(([percentage, gp]) => (
            <div
              key={gp}
              style={{
                background: "var(--surface-secondary)",
                border: "1px solid var(--border)",
                borderRadius: 9,
                padding: 12,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  color: "var(--text-secondary)",
                  fontSize: 11,
                  marginBottom: 5,
                }}
              >
                {percentage}
              </div>

              <div
                style={{
                  color: "var(--primary)",
                  fontSize: 19,
                  fontWeight: 750,
                }}
              >
                {gp}
              </div>
            </div>
          ))}
        </div>

        <p
          style={{
            fontSize: 11,
            color: "var(--text-secondary)",
            margin: "12px 0 0",
          }}
        >
          Every 1% increase above 50% adds 0.10 grade points.
          Maximum GP: 4.00.
        </p>
      </div>

      {/* ALL 8 SEMESTERS */}
      {semesters.map((semester) => {
        const stats = getSemesterStats(semester.courses);

        // Semester marks
        const validMarkCourses = semester.courses.filter(
          isValidMarkCourse
        );

        const semesterObtainedMarks = validMarkCourses.reduce(
          (sum, course) => sum + Number(course.obtainedMarks),
          0
        );

        const semesterTotalMarks = validMarkCourses.reduce(
          (sum, course) => sum + Number(course.totalMarks),
          0
        );

        // Cumulative marks
        cumulativeObtainedMarks += semesterObtainedMarks;
        cumulativeTotalMarks += semesterTotalMarks;

        const cumulativePercentage =
          cumulativeTotalMarks > 0
            ? (cumulativeObtainedMarks / cumulativeTotalMarks) * 100
            : null;

        // Cumulative CGPA
        cumulativeCredits += stats.totalCredits;
        cumulativeQualityPoints += stats.qualityPoints;

        const cgpa =
          cumulativeCredits > 0
            ? cumulativeQualityPoints / cumulativeCredits
            : null;

        return (
          <div
            key={semester.semester}
            style={{
              ...panelStyle,
              marginBottom: 18,
            }}
          >
            {/* SEMESTER HEADER */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 12,
                marginBottom: 20,
              }}
            >
              <div>
                <h3
                  style={{
                    fontSize: 18,
                    margin: "0 0 5px",
                  }}
                >
                  Semester {semester.semester}
                </h3>

                <span
                  style={{
                    fontSize: 11,
                    color: "var(--text-secondary)",
                  }}
                >
                  {semester.courses.length} subjects added
                </span>
              </div>

              <button
                type="button"
                onClick={() => addCourse(semester.semester)}
                style={primaryButton}
              >
                <Plus size={16} />
                Add Subject
              </button>
            </div>

            {/* SUBJECT LIST */}
            {semester.courses.length > 0 && (
              <div style={{ display: "grid", gap: 12 }}>
                {semester.courses.map((course, index) => {
                  const gp = getCourseGP(course);

                  const obtained = Number(course.obtainedMarks);
                  const total = Number(course.totalMarks);

                  const validMarks = isValidMarkCourse(course);

                  const percentage = validMarks
                    ? (obtained / total) * 100
                    : null;

                  const hasInvalidMarks =
                    course.obtainedMarks.trim() !== "" &&
                    course.totalMarks.trim() !== "" &&
                    Number.isFinite(obtained) &&
                    Number.isFinite(total) &&
                    (total <= 0 || obtained < 0 || obtained > total);

                  return (
                    <div
                      key={course.id}
                      style={{
                        padding: 15,
                        border: "1px solid var(--border)",
                        borderRadius: 12,
                        background: "var(--surface-secondary)",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: 10,
                          marginBottom: 13,
                        }}
                      >
                        <span
                          style={{
                            fontSize: 12,
                            fontWeight: 700,
                            color: "var(--text-secondary)",
                            letterSpacing: 0.5,
                          }}
                        >
                          SUBJECT {index + 1}
                        </span>

                        <button
                          type="button"
                          aria-label="Delete subject"
                          onClick={() =>
                            deleteCourse(
                              semester.semester,
                              course.id
                            )
                          }
                          style={{
                            ...secondaryButton,
                            padding: 7,
                            color: "#dc6b6b",
                          }}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                      {/* INPUT FIELDS */}
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns:
                            "repeat(auto-fit, minmax(min(100%, 150px), 1fr))",
                          gap: 12,
                        }}
                      >
                        <label>
                          <span style={labelStyle}>
                            Subject Name
                          </span>

                          <input
                            value={course.name}
                            onChange={(e) =>
                              updateCourse(
                                semester.semester,
                                course.id,
                                "name",
                                e.target.value
                              )
                            }
                            placeholder="Subject name"
                            style={inputStyle}
                          />
                        </label>

                        <label>
                          <span style={labelStyle}>
                            Credit Hours
                          </span>

                          <input
                            type="number"
                            min="0.5"
                            step="0.5"
                            value={course.credits}
                            onChange={(e) =>
                              updateCourse(
                                semester.semester,
                                course.id,
                                "credits",
                                e.target.value
                              )
                            }
                            style={inputStyle}
                          />
                        </label>

                        <label>
                          <span style={labelStyle}>
                            Obtained Marks
                          </span>

                          <input
                            type="number"
                            min="0"
                            value={course.obtainedMarks}
                            onChange={(e) =>
                              updateCourse(
                                semester.semester,
                                course.id,
                                "obtainedMarks",
                                e.target.value
                              )
                            }
                            placeholder="e.g. 45"
                            style={inputStyle}
                          />
                        </label>

                        <label>
                          <span style={labelStyle}>
                            Total Marks
                          </span>

                          <input
                            type="number"
                            min="1"
                            value={course.totalMarks}
                            onChange={(e) =>
                              updateCourse(
                                semester.semester,
                                course.id,
                                "totalMarks",
                                e.target.value
                              )
                            }
                            placeholder="e.g. 60"
                            style={inputStyle}
                          />
                        </label>
                      </div>

                      
                      {/* SUBJECT RESULT - COMPACT SINGLE LINE */}
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          flexWrap: "nowrap",
                          gap: 8,
                          marginTop: 11,
                          paddingTop: 10,
                          borderTop: "1px solid var(--border)",
                          fontSize: 11,
                          overflowX: "auto",
                          whiteSpace: "nowrap",
                        }}
                      >
                        <span>
                          <span style={{ color: "var(--text-secondary)" }}>
                            Percentage:{" "}
                          </span>
                          <strong>
                            {percentage === null
                              ? "—"
                              : `${percentage.toFixed(2)}%`}
                          </strong>
                        </span>

                        <span>
                          <span style={{ color: "var(--text-secondary)" }}>
                            Marks:{" "}
                          </span>
                          <strong>
                            {validMarks ? `${obtained}/${total}` : "—"}
                          </strong>
                        </span>

                        <span>
                          <span style={{ color: "var(--text-secondary)" }}>
                            Grade Point:{" "}
                          </span>
                          <strong style={{ color: "var(--primary)" }}>
                            {gp === null ? "—" : gp.toFixed(2)}
                          </strong>
                        </span>
                      </div>


                      {hasInvalidMarks && (
                        <p
                          style={{
                            color: "#d97706",
                            fontSize: 11,
                            margin: "9px 0 0",
                          }}
                        >
                          Enter valid marks. Obtained marks must be between
                          zero and total marks, and total marks must be greater
                          than zero.
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {semester.courses.length === 0 && (
              <div
                style={{
                  padding: 23,
                  textAlign: "center",
                  border: "1px dashed var(--border)",
                  borderRadius: 10,
                  color: "var(--text-secondary)",
                  fontSize: 13,
                }}
              >
                No subjects added to this semester.
              </div>
            )}

            {/* RESULTS DASHBOARD */}
            <div className="gpa-results-grid">
              <ResultCard
                label={`Semester ${semester.semester} GPA`}
                value={
                  stats.gpa === null
                    ? "—"
                    : stats.gpa.toFixed(2)
                }
                detail="Out of 4.00"
              />

              <ResultCard
                label={`Cumulative CGPA after Semester ${semester.semester}`}
                value={
                  cgpa === null
                    ? "—"
                    : cgpa.toFixed(2)
                }
                detail="Out of 4.00"
              />

              <ResultCard
                label="Semester Credit Hours"
                value={stats.totalCredits.toFixed(1).replace(/\.0$/, "")}
              />

              <ResultCard
                label="Semester Obtained Marks"
                value={String(semesterObtainedMarks)}
                detail="This semester"
              />

              <ResultCard
                label="Semester Total Marks"
                value={String(semesterTotalMarks)}
                detail="This semester"
              />

              <ResultCard
                label="Cumulative Obtained Marks"
                value={String(cumulativeObtainedMarks)}
                detail={`Through Semester ${semester.semester}`}
              />

              <ResultCard
                label="Cumulative Total Marks"
                value={String(cumulativeTotalMarks)}
                detail={`Through Semester ${semester.semester}`}
              />

              <ResultCard
                label="Cumulative Percentage"
                value={
                  cumulativePercentage === null
                    ? "—"
                    : `${cumulativePercentage.toFixed(2)}%`
                }
                detail="Overall marks percentage"
              />
            </div>
          </div>
        );
      })}

      {/* CALCULATION INFORMATION */}
      <p
        style={{
          color: "var(--text-secondary)",
          fontSize: 11,
          lineHeight: 1.8,
          marginTop: 12,
        }}
      >
        GPA = Σ (Grade Point × Credit Hours) ÷ Total Credit Hours.
        CGPA includes all valid courses from Semester 1 up to the
        current semester. Cumulative marks are calculated by adding
        obtained and total marks across semesters. Your entries are
        automatically saved in this browser.
      </p>
    </section>
  );
}



/* =========================================
   4. TEXT ANALYZER
========================================= */

function TextAnalyzer() {
  const [text, setText] = useState("");

  const trimmed = text.trim();
  const words = trimmed
    ? trimmed.split(/\s+/).filter(Boolean)
    : [];

  const sentences = trimmed
    ? (
        trimmed.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || []
      ).filter((s) => s.trim()).length
    : 0;

  const paragraphs = trimmed
    ? trimmed.split(/\n\s*\n/).filter((p) => p.trim()).length
    : 0;

  const stats = [
    ["Words", words.length, Hash],
    ["Characters", text.length, AlignLeft],
    ["Characters (no spaces)", text.replace(/\s/g, "").length, FileText],
    ["Sentences", sentences, FileText],
    ["Paragraphs", paragraphs, AlignLeft],
    ["Reading time", `${Math.max(1, Math.ceil(words.length / 200))} min`, Clock3],
  ] as const;

  const copyText = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard access may be unavailable.
    }
  };

  return (
    <section>
      <SectionIntro
        title="Text Analyzer"
        description="Analyze word count, characters, sentences, paragraphs and estimated reading time for academic writing."
      />

      <div style={panelStyle}>
        <label>
          <span style={labelStyle}>Paste or type your text</span>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={11}
            placeholder="Start typing or paste your research text here..."
            style={{
              ...inputStyle,
              resize: "vertical",
              lineHeight: 1.7,
            }}
          />
        </label>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 9,
            marginTop: 13,
          }}
        >
          <button
            type="button"
            onClick={() => setText("")}
            style={secondaryButton}
          >
            <RotateCcw size={15} /> Clear text
          </button>

          <button
            type="button"
            onClick={copyText}
            disabled={!text}
            style={{
              ...secondaryButton,
              opacity: text ? 1 : 0.5,
            }}
          >
            <Copy size={15} /> Copy text
          </button>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(100%, 155px), 1fr))",
          gap: 12,
          marginTop: 15,
        }}
      >
        {stats.map(([label, value, Icon]) => (
          <div key={label} style={panelStyle}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                color: "var(--text-secondary)",
                fontSize: 12,
                marginBottom: 12,
              }}
            >
              <Icon size={16} /> {label}
            </div>

            <div
              style={{
                color: "var(--primary)",
                fontSize: 25,
                fontWeight: 750,
              }}
            >
              {value}
            </div>
          </div>
        ))}
      </div>

      <p
        style={{
          color: "var(--text-secondary)",
          fontSize: 11,
          lineHeight: 1.6,
          marginTop: 12,
        }}
      >
        Reading time is estimated at 200 words per minute.
      </p>
    </section>
  );
}

/* =========================================
   5. RESEARCH NOTES
========================================= */

function ResearchNotes() {
  const [notes, setNotes] = useState<Note[]>(() =>
    readStored<Note[]>(STORAGE.notes, [])
  );

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE.notes, JSON.stringify(notes));
    } catch {
      // Local storage may be unavailable.
    }
  }, [notes]);

  const filtered = useMemo(
    () =>
      notes.filter((note) =>
        `${note.title} ${note.content}`
          .toLowerCase()
          .includes(search.toLowerCase())
      ),
    [notes, search]
  );

  const saveNote = () => {
    if (!title.trim() && !content.trim()) return;

    const now = new Date().toISOString();

    if (editingId !== null) {
      setNotes((current) =>
        current.map((note) =>
          note.id === editingId
            ? {
                ...note,
                title: title.trim() || "Untitled note",
                content,
                updatedAt: now,
              }
            : note
        )
      );
    } else {
      setNotes((current) => [
        {
          id: Date.now(),
          title: title.trim() || "Untitled note",
          content,
          updatedAt: now,
        },
        ...current,
      ]);
    }

    setTitle("");
    setContent("");
    setEditingId(null);
  };

  const editNote = (note: Note) => {
    setEditingId(note.id);
    setTitle(note.title);
    setContent(note.content);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setTitle("");
    setContent("");
  };

  return (
    <section>
      <SectionIntro
        title="Research Notes"
        description="Create, edit, search and save research notes in this browser. Notes remain on this device through local storage."
      />

      <div style={{ ...panelStyle, marginBottom: 16 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 10,
            marginBottom: 15,
          }}
        >
          <h3 style={{ fontSize: 16, margin: 0 }}>
            {editingId !== null ? "Edit note" : "Create a note"}
          </h3>

          {editingId !== null && (
            <button
              type="button"
              onClick={cancelEdit}
              style={secondaryButton}
            >
              <X size={14} /> Cancel edit
            </button>
          )}
        </div>

        <label style={{ display: "block", marginBottom: 13 }}>
          <span style={labelStyle}>Note title</span>

          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Literature review — key findings"
            style={inputStyle}
          />
        </label>

        <label style={{ display: "block" }}>
          <span style={labelStyle}>Note content</span>

          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={6}
            placeholder="Write your research ideas, references, observations or key points..."
            style={{
              ...inputStyle,
              resize: "vertical",
              lineHeight: 1.65,
            }}
          />
        </label>

        <button
          type="button"
          onClick={saveNote}
          disabled={!title.trim() && !content.trim()}
          style={{
            ...primaryButton,
            marginTop: 14,
            opacity: title.trim() || content.trim() ? 1 : 0.5,
          }}
        >
          <Save size={15} />
          {editingId !== null ? "Update note" : "Save note"}
        </button>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 9,
          marginBottom: 13,
        }}
      >
        <Search size={17} color="var(--text-secondary)" />

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search your notes..."
          style={inputStyle}
        />
      </div>

      {filtered.length ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
            gap: 13,
          }}
        >
          {filtered.map((note) => (
            <article
              key={note.id}
              style={{
                ...panelStyle,
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "start",
                  gap: 10,
                }}
              >
                <h3
                  style={{
                    fontSize: 15,
                    lineHeight: 1.45,
                    margin: "0 0 8px",
                    overflowWrap: "anywhere",
                  }}
                >
                  {note.title}
                </h3>

                <button
                  type="button"
                  aria-label="Delete note"
                  onClick={() => {
                    setNotes((current) =>
                      current.filter((item) => item.id !== note.id)
                    );

                    if (editingId === note.id) cancelEdit();
                  }}
                  style={{
                    ...secondaryButton,
                    padding: 7,
                    color: "#dc6b6b",
                  }}
                >
                  <Trash2 size={14} />
                </button>
              </div>

              <p
                style={{
                  color: "var(--text-secondary)",
                  fontSize: 13,
                  lineHeight: 1.65,
                  whiteSpace: "pre-wrap",
                  overflowWrap: "anywhere",
                  flex: 1,
                  margin: "0 0 15px",
                }}
              >
                {note.content || "No content"}
              </p>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 8,
                  borderTop: "1px solid var(--border)",
                  paddingTop: 12,
                }}
              >
                <span
                  style={{
                    color: "var(--text-secondary)",
                    fontSize: 10,
                  }}
                >
                  {new Date(note.updatedAt).toLocaleString()}
                </span>

                <button
                  type="button"
                  onClick={() => editNote(note)}
                  style={secondaryButton}
                >
                  Edit note
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div
          style={{
            ...panelStyle,
            textAlign: "center",
            color: "var(--text-secondary)",
            fontSize: 13,
            padding: 32,
          }}
        >
          {notes.length
            ? "No notes match your search."
            : "No research notes yet. Create your first note above."}
        </div>
      )}
    </section>
  );
}

/* =========================================
   MAIN STUDY TOOLS PAGE
========================================= */

export default function StudyToolsPage() {
  const [activeTab, setActiveTab] =
    useState<ToolTab>("economics");

  const tabs = [
    {
      id: "economics" as const,
      label: "Economics Calculator",
      icon: Calculator,
    },
    {
      id: "research" as const,
      label: "Research Calculator",
      icon: ChartNoAxesCombined,
    },
    {
      id: "gpa" as const,
      label: "GPA / CGPA",
      icon: GraduationCap,
    },
    {
      id: "text" as const,
      label: "Text Analyzer",
      icon: FileText,
    },
    {
      id: "notes" as const,
      label: "Research Notes",
      icon: NotebookPen,
    },
  ];

  return (
    <main
      className="study-tools-page"
      style={{
        width: "100%",
        maxWidth: 1200,
        boxSizing: "border-box",
        margin: "0 auto",
        padding: "clamp(22px, 4vw, 38px) clamp(14px, 3vw, 22px) 64px",
        color: "var(--text-primary)",
      }}
    >
      <header style={{ marginBottom: 25 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 9,
            color: "var(--primary)",
            marginBottom: 10,
          }}
        >
          <BookOpen size={21} />

          <span
            style={{
              fontSize: 12,
              fontWeight: 750,
              letterSpacing: 1,
            }}
          >
            STUDY HUB TOOLS
          </span>
        </div>

        <h1
          style={{
            fontSize: "clamp(28px, 5vw, 38px)",
            lineHeight: 1.2,
            margin: "0 0 10px",
            letterSpacing: "-0.8px",
          }}
        >
          Study Tools
        </h1>

        <p
          style={{
            maxWidth: 700,
            color: "var(--text-secondary)",
            lineHeight: 1.7,
            margin: 0,
            fontSize: 14,
          }}
        >
          Practical calculators and writing utilities for economics,
          academic research and study work.
        </p>
      </header>

      <nav
        aria-label="Study tools"
        style={{
          display: "flex",
          gap: 8,
          overflowX: "auto",
          padding: "2px 1px 14px",
          marginBottom: 23,
          borderBottom: "1px solid var(--border)",
          scrollbarWidth: "thin",
        }}
      >
        {tabs.map(({ id, label, icon: Icon }) => {
          const active = activeTab === id;

          return (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              aria-current={active ? "page" : undefined}
              style={{
                display: "inline-flex",
                flex: "0 0 auto",
                alignItems: "center",
                gap: 8,
                padding: "10px 13px",
                border: `1px solid ${
                  active ? "var(--primary)" : "var(--border)"
                }`,
                borderRadius: 9,
                background: active
                  ? "var(--surface-secondary)"
                  : "var(--surface)",
                color: active
                  ? "var(--primary)"
                  : "var(--text-secondary)",
                fontSize: 12,
                fontWeight: active ? 750 : 550,
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              <Icon size={16} />
              {label}
            </button>
          );
        })}
      </nav>

      <div aria-live="polite" style={{ minWidth: 0 }}>
        {activeTab === "economics" && <EconomicsCalculator />}
        {activeTab === "research" && <ResearchCalculator />}
        {activeTab === "gpa" && <GpaCalculator />}
        {activeTab === "text" && <TextAnalyzer />}
        {activeTab === "notes" && <ResearchNotes />}
      </div>
    </main>
  );
}