
export interface CourseChapter {
  number: number;
  title: string;
  topics: string[];
}

export interface CourseDetails {
  code: string;
  title: string;
  creditHours: number;
  contactHours: number;
  prerequisite: string;
  description: string;
  objectives: string[];
  learningOutcomes: string[];
  chapters: CourseChapter[];
}

export const economicsCourseDetails: CourseDetails[] = [
  {
    code: "ECON 101",
    title: "Principles of Microeconomics",
    creditHours: 3,
    contactHours: 48,
    prerequisite: "Nil",

    description:
      "An introductory undergraduate course covering microeconomic concepts, supply and demand analysis, theories of the firm and individual behavior, competition and monopoly, with graphical analysis and simple numerical calculations.",

    objectives: [
      "Develop an understanding of introductory microeconomic theory and its relevance to the real world.",
      "Sharpen problem-solving tactics required to solve basic microeconomic problems.",
      "Understand the broader implications and applications of microeconomic principles.",
      "Develop teamwork skills for solving economic problems."
    ],

    learningOutcomes: [
      "Understand consumer and firm behavior.",
      "Apply graphical analysis to different economic situations.",
      "Calculate and interpret elasticities.",
      "Define and derive short-run and long-run production costs.",
      "Explain various market structures."
    ],

    chapters: [
      {
        number: 1,
        title: "Introduction",
        topics: [
          "The Economic Problem",
          "Economic Decision Makers",
          "The Circular Flow Model",
          "Distinction Between Microeconomics and Macroeconomics",
          "The Market System"
        ]
      },
      {
        number: 2,
        title: "Demand and Supply",
        topics: [
          "Demand, Demand Function and Demand Curve",
          "Engel Curve",
          "Changes in Demand",
          "Law of Demand",
          "Factors Affecting Demand",
          "Consumer Surplus",
          "Supply Function and Supply Curve",
          "Changes in Supply",
          "Factors Affecting Supply",
          "Law of Supply",
          "Producer Surplus",
          "Market Equilibrium",
          "Price Controls, Taxes and Subsidies"
        ]
      },
      {
        number: 3,
        title: "Elasticity of Demand and Supply",
        topics: [
          "Price Elasticity of Demand and Supply",
          "Point Elasticity",
          "Arc Elasticity",
          "Income Elasticity",
          "Cross Elasticity"
        ]
      },
      {
        number: 4,
        title: "Consumer Behavior",
        topics: [
          "Cardinal Utility Analysis",
          "Marginal Utility",
          "Law of Diminishing Marginal Utility",
          "Law of Equi-Marginal Utility",
          "Consumer Equilibrium",
          "Ordinal Approach",
          "Indifference Curves and Their Features",
          "Budget Line",
          "Comparison Between Cardinal and Ordinal Approaches"
        ]
      },
      {
        number: 5,
        title: "Theory of Production and Theory of Cost",
        topics: [
          "Cost of Production",
          "Short Period and Long Period Analysis",
          "Economies of Scale",
          "Elasticity of Cost",
          "Graphical Representation of Long Run Cost",
          "Factors of Production",
          "Production Function",
          "Short Period Production Relations",
          "Total, Average and Marginal Product",
          "Elasticity of Production",
          "Laws of Returns to Scale",
          "Duality Between Production and Cost of Production"
        ]
      },
      {
        number: 6,
        title: "Market Structure",
        topics: [
          "Perfect Competition",
          "Monopoly",
          "Monopolistic Competition",
          "Oligopoly",
          "Short-Run Firm Equilibrium under Perfect Competition",
          "Profit Maximization in Short Run and Long Run",
          "Supply Curve of a Perfectly Competitive Firm",
          "Short-Run and Long-Run Equilibrium under Monopoly"
        ]
      }
    ]
  }
];
