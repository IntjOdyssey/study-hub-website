
export interface MonetaryChapter {
  number: number;
  title: string;
  weeks: number[];
  topics: string[];
  reference: string;
}

export interface MonetaryWeek {
  week: number;
  topics: string[];
}

export const monetaryEconomicsOutcomes = [
  "Acquire the basic knowledge of money, money markets and financial markets.",
  "Understand the transmission mechanism of monetary policy.",
  "Develop and evaluate monetary policy models.",
  "Evaluate monetary policies.",
  "Demonstrate the choices and objectives of monetary policy."
];

export const monetaryEconomicsChapters: MonetaryChapter[] = [
  {
    number: 1,
    title: "Introduction and Development of Monetary Mechanism",
    weeks: [1],
    reference: "Mishkin, Chapters 1 and 3",
    topics: [
      "Why Study Money, Banking, and Financial Markets?",
      "Definition of Money",
      "Functions of Money",
      "Measurement of Money: M1, M2, M3, etc.",
      "Evolution of Money and Payment System"
    ]
  },
  {
    number: 2,
    title: "Money & Interest Rates",
    weeks: [1, 2, 3],
    reference: "Mishkin, Chapters 4 and 5",
    topics: [
      "Determinants of Interest Rates",
      "Kinds of Interest Rates",
      "Understanding and Measuring Interest Rates",
      "Distinction Between Interest Rates and Returns",
      "Maturity and Volatility of Bond Returns",
      "The Behavior of Interest Rates",
      "Portfolio Choice: Theory of Asset Demand",
      "Supply and Demand in Bond Market",
      "Keynesian Liquidity Preference Framework"
    ]
  },
  {
    number: 3,
    title: "The Conduct of Monetary Policy: Central Bank",
    weeks: [3, 4],
    reference: "Mishkin, Chapter 14",
    topics: [
      "Structure and Functions of Central Bank",
      "Independence of Central Bank and Its Role in Economic Growth",
      "Tools of Central Bank for Money Control",
      "Monetary Base",
      "The Conduct of Monetary Policy: Goals and Targets"
    ]
  },
  {
    number: 4,
    title: "The Money Supply Process",
    weeks: [4, 5, 6],
    reference: "Mishkin, Chapter 15",
    topics: [
      "Monetary Base",
      "Friedman's Modern Quantity Theory of Money",
      "Multiple Deposit Creation",
      "Determinants of the Money Supply: Exogenous and Endogenous",
      "Movements in the Monetary Base",
      "Money Multiplier",
      "Velocity of Money and Its Variability",
      "Explaining Depositor and Bank Behavior",
      "The Complete Money Supply Model",
      "Regressive Expectation Model"
    ]
  },
  {
    number: 5,
    title: "Tools of Monetary Policy",
    weeks: [6, 7, 8],
    reference: "Mishkin, Chapter 16",
    topics: [
      "Three Major Tools of Monetary Policy",
      "Required Reserve Ratio",
      "Discount Window Loans",
      "Open Market Operation",
      "Advantages and Disadvantages of Each Policy Tool",
      "Impact Analysis of Each Policy Tool",
      "Central Bank as a Lender of Last Resort",
      "Financial Intermediaries",
      "Monetization of Public Debt",
      "Ineffectiveness of Stabilization Policies",
      "Targeting Interest Rate and Inflation"
    ]
  },
  {
    number: 6,
    title: "Money and Inflation",
    weeks: [8, 9, 10],
    reference: "Not specified in supplied curriculum",
    topics: [
      "What Is Inflation and Its Causes?",
      "Demand-Pull Inflation",
      "Cost-Push Inflation",
      "Stagflation and Hyperinflation",
      "Inflation as a Monetary Phenomenon",
      "The Phillips Curve and Accelerating Inflation",
      "Inflation in Pakistan: Sources and Managing Policies",
      "Policies to Combat Inflation in Pakistan",
      "Money Demand and Empirical Evidence",
      "Money in Growth Models",
      "Inflationary Spiral",
      "Current Issues in Monetary and Financial Sector Reforms"
    ]
  },
  {
    number: 7,
    title: "Monetary Policy in International Framework",
    weeks: [10, 11, 12],
    reference: "Mishkin, Chapter 18",
    topics: [
      "Conduct of Monetary Policy in Fixed and Flexible Exchange Rates",
      "Perfect Mobility of Capital and Money Control",
      "Effectiveness of Policy",
      "Impact of Reserves on Balance of Payments and Exchange Rates",
      "Targeting Exchange Rate",
      "Managed Exchange Rate System and Monetary Policy",
      "Targeting Inflation",
      "Exchange Rate and Balance of Payment"
    ]
  },
  {
    number: 8,
    title: "Theory of Demand for Money",
    weeks: [12, 13, 14],
    reference: "Mishkin, Chapter 20",
    topics: [
      "Quantity Theory of Money",
      "Transaction Theories of Demand for Money",
      "Portfolio Theories of Demand for Money",
      "Baumol-Tobin Model of Cash Management",
      "Friedman's Restatement of Quantity Theory of Money",
      "Empirical Evidence on the Demand for Money"
    ]
  },
  {
    number: 9,
    title: "Role of Money in the Economy",
    weeks: [14, 15, 16],
    reference: "Mishkin, Chapters 21, 22 and 23",
    topics: [
      "Debate on Neutrality and Non-Neutrality of Money",
      "Classical Dichotomy",
      "Keynesian Integration of Nominal and Real Sectors",
      "Role of Money in the IS-LM Framework",
      "Money in Aggregate Demand and Aggregate Supply Analysis",
      "Keynesian vs. Monetarist Views of Equilibrium Output, Employment and Prices"
    ]
  }
];

export const monetaryEconomicsWeeklyOutline: MonetaryWeek[] = [
  {
    week: 1,
    topics: [
      "Why Study Money, Banking, and Financial Markets?",
      "Definition and Functions of Money",
      "Measurement of Money: M1, M2, M3, etc.",
      "Evolution of Money and Payment System",
      "Determinants and Kinds of Interest Rates"
    ]
  },
  {
    week: 2,
    topics: [
      "Understanding and Measuring Interest Rates",
      "Interest Rates and Returns",
      "Maturity and Volatility of Bond Returns",
      "Behavior of Interest Rates",
      "Portfolio Choice and Asset Demand",
      "Supply and Demand in Bond Market"
    ]
  },
  {
    week: 3,
    topics: [
      "Keynesian Liquidity Preference Framework",
      "Class Discussion",
      "Structure and Functions of Central Bank",
      "Central Bank Independence and Economic Growth"
    ]
  },
  {
    week: 4,
    topics: [
      "Tools of Central Bank for Money Control",
      "Monetary Base",
      "Goals and Targets of Monetary Policy",
      "Friedman's Modern Quantity Theory of Money",
      "Multiple Deposit Creation"
    ]
  },
  {
    week: 5,
    topics: [
      "Determinants of Money Supply: Exogenous and Endogenous",
      "Movements in Monetary Base",
      "Money Multiplier",
      "Velocity of Money and Its Variability"
    ]
  },
  {
    week: 6,
    topics: [
      "Depositor and Bank Behavior",
      "Complete Money Supply Model",
      "Regressive Expectation Model",
      "Revision and Class Discussion"
    ]
  },
  {
    week: 7,
    topics: [
      "Three Major Tools of Monetary Policy",
      "Required Reserve Ratio",
      "Discount Window Loans",
      "Open Market Operation",
      "Advantages and Disadvantages of Policy Tools"
    ]
  },
  {
    week: 8,
    topics: [
      "Impact Analysis of Monetary Policy Tools",
      "Central Bank as Lender of Last Resort",
      "Financial Intermediaries",
      "Monetization of Public Debt",
      "Stabilization Policies",
      "Interest Rate and Inflation Targeting",
      "Introduction to Inflation"
    ]
  },
  {
    week: 9,
    topics: [
      "Causes of Inflation",
      "Demand-Pull and Cost-Push Inflation",
      "Stagflation and Hyperinflation",
      "Inflation as a Monetary Phenomenon",
      "Phillips Curve and Accelerating Inflation",
      "Inflation in Pakistan"
    ]
  },
  {
    week: 10,
    topics: [
      "Sources of Inflation in Pakistan",
      "Policies to Combat Inflation in Pakistan",
      "Money Demand and Empirical Evidence",
      "Money in Growth Models",
      "Inflationary Spiral",
      "Current Monetary and Financial Sector Reforms",
      "Revision and Discussion"
    ]
  },
  {
    week: 11,
    topics: [
      "Monetary Policy in Fixed and Flexible Exchange Rates",
      "Perfect Mobility of Capital and Money Control",
      "Effectiveness of Policy",
      "Impact of Reserves on Balance of Payments and Exchange Rates"
    ]
  },
  {
    week: 12,
    topics: [
      "Targeting Exchange Rate",
      "Managed Exchange Rate System and Monetary Policy",
      "Targeting Inflation",
      "Exchange Rate and Balance of Payment",
      "Quantity Theory of Money"
    ]
  },
  {
    week: 13,
    topics: [
      "Transaction Theories of Demand for Money",
      "Portfolio Theories of Demand for Money",
      "Baumol-Tobin Model of Cash Management",
      "Friedman's Restatement of Quantity Theory of Money"
    ]
  },
  {
    week: 14,
    topics: [
      "Empirical Evidence on the Demand for Money",
      "Neutrality and Non-Neutrality of Money",
      "Role of Money in the Economy"
    ]
  },
  {
    week: 15,
    topics: [
      "Classical Dichotomy",
      "Keynesian Integration of Nominal and Real Sectors",
      "Role of Money in the IS-LM Framework",
      "Money in Aggregate Demand and Aggregate Supply Analysis",
      "Keynesian vs. Monetarist Views"
    ]
  },
  {
    week: 16,
    topics: [
      "Revision",
      "Presentations"
    ]
  }
];
