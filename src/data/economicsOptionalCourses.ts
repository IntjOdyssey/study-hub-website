
export interface OptionalCourse {
  code?: string;
  title: string;
}

export interface OptionalCourseGroup {
  name: string;
  courses: OptionalCourse[];
}

export const economicsOptionalGroups: OptionalCourseGroup[] = [
  {
    name: "Microeconomics",
    courses: [
      { code: "ECON 402", title: "Game Theory" },
      { code: "ECON 403", title: "Industrial Organization" },
      { code: "ECON 404", title: "Behavioral Economics" },
      { title: "Experimental Economics" }
    ]
  },
  {
    name: "Macroeconomics and Public Sector Economics",
    courses: [
      { code: "ECON 411", title: "Monetary Policy" },
      { code: "ECON 412", title: "Fiscal Policy" },
      { code: "ECON 413", title: "Cost-Benefit Analysis" },
      {
        code: "ECON 414",
        title: "Economics of Regulations and Competitive Economy"
      }
    ]
  },
  {
    name: "Labour and Population",
    courses: [
      { code: "ECON 482", title: "Labour Economics" },
      { code: "ECON 483", title: "Population Economics" },
      { title: "Human Resource Development" }
    ]
  },
  {
    name: "Islamic Economics",
    courses: [
      { code: "ECON 492", title: "Islamic Banking: Theory and Practice" },
      { code: "ECON 493", title: "Islamic Finance" },
      { code: "ECON 494", title: "Divine Economics" }
    ]
  },
  {
    name: "International Economics and Finance",
    courses: [
      { code: "ECON 451", title: "Trade and Development" },
      { code: "ECON 452", title: "International Finance" }
    ]
  },
  {
    name: "Resource Economics",
    courses: [
      { code: "ECON 484", title: "Natural Resource Economics" },
      { code: "ECON 485", title: "Environmental Economics" },
      { code: "ECON 486", title: "Energy Economics" },
      { code: "ECON 487", title: "Economics of Climate Change" }
    ]
  },
  {
    name: "Development Studies and Political Economy",
    courses: [
      { code: "ECON 463", title: "Development Policy" },
      { code: "ECON 464", title: "Poverty and Income Distribution" },
      { code: "ECON 465", title: "Political Economy" },
      { code: "ECON 466", title: "History of Economic Thought" },
      { code: "ECON 467", title: "World Economic History" },
      { code: "ECON 468", title: "Economics of Happiness and Wellbeing" }
    ]
  },
  {
    name: "Other Optional Courses",
    courses: [
      { code: "ECON 471", title: "Economics of Education" },
      { code: "ECON 472", title: "Urban Economics" },
      { code: "ECON 473", title: "Transport Economics" },
      { code: "ECON 474", title: "Health Economics" },
      { code: "ECON 475", title: "Institutional Economics" },
      { title: "Real Analysis" },
      { code: "ECON 476", title: "Real Estate Economics" },
      {
        code: "ECON 477",
        title: "Economics of Terrorism, War and Conflict"
      }
    ]
  },
  {
    name: "Additional Courses in HEC Course Coding",
    courses: [
      { code: "ECON 495", title: "Comparative Economic System" },
      { code: "ECON 496", title: "Economy, Ethics and Universal Values" }
    ]
  }
];
