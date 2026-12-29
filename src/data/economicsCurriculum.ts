
export interface EconomicsCourse {
  code?: string;
  title: string;
  creditHours?: number;
  type: "Economics" | "Compulsory" | "Diversification" | "Optional";
}

export interface EconomicsSemester {
  number: number;
  name: string;
  season: "Fall" | "Spring";
  courses: EconomicsCourse[];
}

export const economicsSemesters: EconomicsSemester[] = [
  {
    number: 1,
    name: "Semester 1",
    season: "Fall",
    courses: [
      { code: "ENG 101", title: "English I", creditHours: 3, type: "Compulsory" },
      { code: "ECON 101", title: "Principles of Microeconomics", creditHours: 3, type: "Economics" },
      { code: "N/A", title: "Islamic Studies / Ethics", creditHours: 2, type: "Compulsory" },
      { code: "ECON 141", title: "Basic Mathematics", creditHours: 3, type: "Compulsory" },
      { code: "N/A", title: "Introduction to Law", creditHours: 3, type: "Diversification" },
      { code: "N/A", title: "Introduction to Geography", creditHours: 3, type: "Diversification" }
    ]
  },
  {
    number: 2,
    name: "Semester 2",
    season: "Spring",
    courses: [
      { code: "ENG 102", title: "English II", creditHours: 3, type: "Compulsory" },
      { code: "PAK 101", title: "Pakistan Studies", creditHours: 2, type: "Compulsory" },
      { code: "ECON 111", title: "Principles of Macroeconomics", creditHours: 3, type: "Economics" },
      { code: "ECON 121", title: "Statistics I", creditHours: 3, type: "Economics" },
      { code: "N/A", title: "Diversification III", creditHours: 3, type: "Diversification" },
      { code: "N/A", title: "Diversification IV", creditHours: 3, type: "Diversification" }
    ]
  },
  {
    number: 3,
    name: "Semester 3",
    season: "Fall",
    courses: [
      { code: "ENG 103", title: "English III", creditHours: 3, type: "Compulsory" },
      { code: "ECON 201", title: "Intermediate Microeconomics", creditHours: 3, type: "Economics" },
      { code: "COMP 101", title: "Introduction to Computer", creditHours: 3, type: "Compulsory" },
      { code: "MATH 201", title: "Intermediate Mathematics", creditHours: 3, type: "Compulsory" },
      { code: "N/A", title: "Principles of Psychology", creditHours: 3, type: "Diversification" },
      { code: "N/A", title: "Introduction to Commerce", creditHours: 3, type: "Diversification" }
    ]
  },
  {
    number: 4,
    name: "Semester 4",
    season: "Spring",
    courses: [
      { code: "ENG 104", title: "English IV", creditHours: 3, type: "Compulsory" },
      { code: "ECON 211", title: "Intermediate Macroeconomics", creditHours: 3, type: "Economics" },
      { code: "ECON 221", title: "Statistics II", creditHours: 3, type: "Economics" },
      { code: "ECON 231", title: "Issues in World Economy", creditHours: 3, type: "Economics" },
      { code: "N/A", title: "Diversification VII", creditHours: 3, type: "Diversification" },
      { code: "N/A", title: "Diversification VIII", creditHours: 3, type: "Diversification" }
    ]
  },
  {
    number: 5,
    name: "Semester 5",
    season: "Fall",
    courses: [
      { code: "ECON 301", title: "Microeconomic Analysis", creditHours: 3, type: "Economics" },
      { code: "ECON 312", title: "Monetary Economics", creditHours: 3, type: "Economics" },
      { code: "ECON 313", title: "Public Finance", creditHours: 3, type: "Economics" },
      { code: "ECON 341", title: "Mathematical Economics", creditHours: 3, type: "Economics" },
      { code: "ECON 321", title: "Econometrics", creditHours: 3, type: "Economics" }
    ]
  },
  {
    number: 6,
    name: "Semester 6",
    season: "Spring",
    courses: [
      { code: "ECON 311", title: "Macroeconomic Analysis", creditHours: 3, type: "Economics" },
      { code: "ECON 351", title: "International Economics", creditHours: 3, type: "Economics" },
      { code: "ECON 361", title: "Development Economics", creditHours: 3, type: "Economics" },
      { code: "ECON 371", title: "Financial Economics", creditHours: 3, type: "Economics" },
      { code: "ECON 381", title: "Research Methodology", creditHours: 3, type: "Economics" }
    ]
  },
  {
    number: 7,
    name: "Semester 7",
    season: "Fall",
    courses: [
      { code: "ECON 421", title: "Time Series and Panel Data Econometrics", creditHours: 3, type: "Economics" },
      { code: "ECON 441", title: "Dynamic Optimization", creditHours: 3, type: "Economics" },
      { code: "ECON 491", title: "Islamic Economics", creditHours: 3, type: "Economics" },
      { code: "N/A", title: "Comparative Economic System", creditHours: 3, type: "Optional" },
      { code: "N/A", title: "History of Economic Thought", creditHours: 3, type: "Optional" }
    ]
  },
  {
    number: 8,
    name: "Semester 8",
    season: "Spring",
    courses: [
      { code: "ECON 401", title: "General Equilibrium & Welfare Economics", creditHours: 3, type: "Economics" },
      { code: "ECON 461", title: "Economic Growth", creditHours: 3, type: "Economics" },
      { code: "ECON 462", title: "Issues in Pakistan Economy", creditHours: 3, type: "Economics" },
      { code: "N/A", title: "Optional III", creditHours: 3, type: "Optional" },
      { code: "N/A", title: "Optional IV", creditHours: 3, type: "Optional" }
    ]
  }
];
