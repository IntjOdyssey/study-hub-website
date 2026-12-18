export interface MonetaryChapter {
  number: number;
  title: string;
  topics: string[];
}

export interface MonetaryStudyWeek {
  week: number;
  chapterNumber: number;
  chapterTitle: string;
  focus: string;
  topics: string[];
}

export interface ReferenceBook {
  authors: string;
  title: string;
  publisher: string;
  edition: string;
}

export const monetaryEconomicsChapters: MonetaryChapter[] = [
  {
    number: 1,
    title: "Introduction and Development of Monetary Mechanism",
    topics: [
      "Evolution of Money and Payment System",
      "Definition of Money, Function of Money and Measurement of Money",
      "Demand for Money and Supply of Money",
      "Classification of Money, M1, M2, M3, etc.",
      "Evolution of Monetary Thought, Quantity Theory of Money, Keynesian Tradition, Monetarism and Modern Quantity Theory, Rational Expectation Theory."
    ]
  },
  {
    number: 2,
    title: "Role of Money in the Economy",
    topics: [
      "Debate on neutrality and non-neutrality of Money",
      "Classical Dichotomy and Keynesian Integration of Nominal and Real Sectors.",
      "Role of Money in IS-LM Framework",
      "Money in Aggregate Demand and Aggregate Supply Analysis",
      "Keynesian vs Monetarist views of Equilibrium Output, Employment and Prices."
    ]
  },
  {
    number: 3,
    title: "Theory of Demand for Money",
    topics: [
      "Quantity Theory of Money.",
      "Transaction Theories of Demand for Money.",
      "Portfolio Theories of Demand for Money.",
      "Baumol–Tobin Model of Cash Management.",
      "Friedman’s Restatement of Quantity Theory of Money",
      "Empirical Evidence on Demand for Money."
    ]
  },
  {
    number: 4,
    title: "The Money Supply Process",
    topics: [
      "Monetary Base",
      "Keynesian Liquidity Preference Framework",
      "Friedman’s Modern Quantity Theory of Money",
      "Multiple Deposit Creation: Introducing Money Supply Process. Determinants of Money Supply: Exogenous and Endogenous.",
      "Understanding Movements in Monetary Base, Money Multiplier. Velocity of Money and its Variability.",
      "Explaining Depositor and Bank Behaviour: Complete Money Supply Model."
    ]
  },
  {
    number: 5,
    title: "The Conduct of Monetary Policy: Central Bank",
    topics: [
      "Structure and Functions of Central Bank.",
      "Independence of Central Bank and its Role in Economic Growth.",
      "Tools of Central Bank for Money Control.",
      "Conduct of Monetary Policy: Goals and Targets.",
      "Tools of Monetary Policy and their Comparative Analysis",
      "Impact Analysis of Monetary Policy Tools",
      "Financial Intermediaries",
      "Monetization of Public Debt",
      "Ineffectiveness of Stabilization Policies.",
      "Targeting interest rate and inflation."
    ]
  },
  {
    number: 6,
    title: "Money and Interest Rates",
    topics: [
      "Determinants of Interest Rates",
      "Kinds of Interest Rates",
      "Behavior of Interest Rates",
      "Understanding and Measurement of Interest Rates",
      "Real and Nominal Interest Rates",
      "Theories of Interest Rate Determination",
      "Risk and Term Structure of Interest Rates",
      "Distinction Between Interest Rates and Returns",
      "Maturity and Volatility of Bond Returns",
      "Portfolio Choice: Theory of Asset Demand."
    ]
  },
  {
    number: 7,
    title: "Money and Inflation",
    topics: [
      "Inflation, Kinds of Inflation and Causes of Inflation",
      "Demand-pull Inflation, Cost-push Inflation",
      "Stagflation and Hyperinflation.",
      "Inflation as a Monetary Phenomenon.",
      "Phillips Curve and Accelerating Inflation.",
      "Situation Analysis of Inflation in Pakistan: Historical Perspective",
      "Causes of Inflation in Pakistan",
      "Policies to Combat Inflation in Pakistan."
    ]
  },
  {
    number: 8,
    title: "Monetary Policy in International Framework",
    topics: [
      "Money Demand and Empirical Evidences",
      "Money in Growth Models",
      "Inflationary Spiral",
      "Monetary and Financial Sector Reforms",
      "Financial Sector Reforms in Pakistan",
      "Monetary Policy in Fixed and Flexible Exchange Rates",
      "Perfect Mobility of Capital and Money Control",
      "Impact of Reserves on Balance of Pakistan (BOP) and Exchange Rates",
      "Targeting Exchange Rate",
      "Managed Exchange Rate System and Monetary Policy",
      "Targeting Inflation, Exchange Rate and Balance of Payment."
    ]
  }
];

export const monetaryEconomicsStudyPlan: MonetaryStudyWeek[] = [
  {
    week: 1, chapterNumber: 1, chapterTitle: monetaryEconomicsChapters[0].title,
    focus: "Evolution and foundations of money",
    topics: [
      "Evolution of Money and Payment System",
      "Definition of Money, Function of Money and Measurement of Money"
    ]
  },
  {
    week: 2, chapterNumber: 1, chapterTitle: monetaryEconomicsChapters[0].title,
    focus: "Money aggregates and monetary thought",
    topics: [
      "Demand for Money and Supply of Money",
      "Classification of Money, M1, M2, M3, etc.",
      "Evolution of Monetary Thought, Quantity Theory of Money, Keynesian Tradition, Monetarism and Modern Quantity Theory, Rational Expectation Theory."
    ]
  },
  {
    week: 3, chapterNumber: 2, chapterTitle: monetaryEconomicsChapters[1].title,
    focus: "Money, neutrality and macroeconomic schools",
    topics: [
      "Debate on neutrality and non-neutrality of Money",
      "Classical Dichotomy and Keynesian Integration of Nominal and Real Sectors."
    ]
  },
  {
    week: 4, chapterNumber: 2, chapterTitle: monetaryEconomicsChapters[1].title,
    focus: "Money in macroeconomic frameworks",
    topics: [
      "Role of Money in IS-LM Framework",
      "Money in Aggregate Demand and Aggregate Supply Analysis",
      "Keynesian vs Monetarist views of Equilibrium Output, Employment and Prices."
    ]
  },
  {
    week: 5, chapterNumber: 3, chapterTitle: monetaryEconomicsChapters[2].title,
    focus: "Quantity and transaction approaches",
    topics: [
      "Quantity Theory of Money.",
      "Transaction Theories of Demand for Money.",
      "Baumol–Tobin Model of Cash Management."
    ]
  },
  {
    week: 6, chapterNumber: 3, chapterTitle: monetaryEconomicsChapters[2].title,
    focus: "Portfolio approach and empirical evidence",
    topics: [
      "Portfolio Theories of Demand for Money.",
      "Friedman’s Restatement of Quantity Theory of Money",
      "Empirical Evidence on Demand for Money."
    ]
  },
  {
    week: 7, chapterNumber: 4, chapterTitle: monetaryEconomicsChapters[3].title,
    focus: "Monetary base and theoretical frameworks",
    topics: [
      "Monetary Base",
      "Keynesian Liquidity Preference Framework",
      "Friedman’s Modern Quantity Theory of Money"
    ]
  },
  {
    week: 8, chapterNumber: 4, chapterTitle: monetaryEconomicsChapters[3].title,
    focus: "Money creation and the complete supply model",
    topics: [
      "Multiple Deposit Creation: Introducing Money Supply Process. Determinants of Money Supply: Exogenous and Endogenous.",
      "Understanding Movements in Monetary Base, Money Multiplier. Velocity of Money and its Variability.",
      "Explaining Depositor and Bank Behaviour: Complete Money Supply Model."
    ]
  },
  {
    week: 9, chapterNumber: 5, chapterTitle: monetaryEconomicsChapters[4].title,
    focus: "Central bank and monetary policy framework",
    topics: [
      "Structure and Functions of Central Bank.",
      "Independence of Central Bank and its Role in Economic Growth.",
      "Tools of Central Bank for Money Control.",
      "Conduct of Monetary Policy: Goals and Targets."
    ]
  },
  {
    week: 10, chapterNumber: 5, chapterTitle: monetaryEconomicsChapters[4].title,
    focus: "Policy instruments and stabilization",
    topics: [
      "Tools of Monetary Policy and their Comparative Analysis",
      "Impact Analysis of Monetary Policy Tools",
      "Financial Intermediaries",
      "Monetization of Public Debt",
      "Ineffectiveness of Stabilization Policies.",
      "Targeting interest rate and inflation."
    ]
  },
  {
    week: 11, chapterNumber: 6, chapterTitle: monetaryEconomicsChapters[5].title,
    focus: "Interest-rate concepts and measurement",
    topics: [
      "Determinants of Interest Rates",
      "Kinds of Interest Rates",
      "Behavior of Interest Rates",
      "Understanding and Measurement of Interest Rates",
      "Real and Nominal Interest Rates"
    ]
  },
  {
    week: 12, chapterNumber: 6, chapterTitle: monetaryEconomicsChapters[5].title,
    focus: "Interest-rate theories and asset demand",
    topics: [
      "Theories of Interest Rate Determination",
      "Risk and Term Structure of Interest Rates",
      "Distinction Between Interest Rates and Returns",
      "Maturity and Volatility of Bond Returns",
      "Portfolio Choice: Theory of Asset Demand."
    ]
  },
  {
    week: 13, chapterNumber: 7, chapterTitle: monetaryEconomicsChapters[6].title,
    focus: "Inflation concepts, causes and theories",
    topics: [
      "Inflation, Kinds of Inflation and Causes of Inflation",
      "Demand-pull Inflation, Cost-push Inflation",
      "Stagflation and Hyperinflation.",
      "Inflation as a Monetary Phenomenon.",
      "Phillips Curve and Accelerating Inflation."
    ]
  },
  {
    week: 14, chapterNumber: 7, chapterTitle: monetaryEconomicsChapters[6].title,
    focus: "Inflation in Pakistan",
    topics: [
      "Situation Analysis of Inflation in Pakistan: Historical Perspective",
      "Causes of Inflation in Pakistan",
      "Policies to Combat Inflation in Pakistan."
    ]
  },
  {
    week: 15, chapterNumber: 8, chapterTitle: monetaryEconomicsChapters[7].title,
    focus: "Monetary growth and financial-sector reforms",
    topics: [
      "Money Demand and Empirical Evidences",
      "Money in Growth Models",
      "Inflationary Spiral",
      "Monetary and Financial Sector Reforms",
      "Financial Sector Reforms in Pakistan"
    ]
  },
  {
    week: 16, chapterNumber: 8, chapterTitle: monetaryEconomicsChapters[7].title,
    focus: "International monetary policy framework",
    topics: [
      "Monetary Policy in Fixed and Flexible Exchange Rates",
      "Perfect Mobility of Capital and Money Control",
      "Impact of Reserves on Balance of Pakistan (BOP) and Exchange Rates",
      "Targeting Exchange Rate",
      "Managed Exchange Rate System and Monetary Policy",
      "Targeting Inflation, Exchange Rate and Balance of Payment."
    ]
  }
];

export const monetaryEconomicsReferenceBooks: ReferenceBook[] = [
  {
    authors: "Mishkin, Frederic S.",
    title: "The Economics of Money, Banking and Financial Markets",
    publisher: "Pearson",
    edition: "11th edition"
  },
  {
    authors: "Cecchetti, Stephen and Kermit Schoenholtz",
    title: "Money, Banking and Financial Markets",
    publisher: "McGraw-Hill",
    edition: "4th edition"
  },
  {
    authors: "McCallum, Bennett T.",
    title: "Monetary Economics, Theory and Policy",
    publisher: "McMillan",
    edition: "Latest Edition"
  },
  {
    authors: "Laidler, David E. W.",
    title: "The Demand for Money: Theories, Evidence and Problems",
    publisher: "Pearson",
    edition: "4th edition"
  },
  {
    authors: "Miller, R. L. and Van Hoose, D.",
    title: "Money, Banking and Financial Markets",
    publisher: "Thomson South-Western",
    edition: "Latest edition"
  },
  {
    authors: "Patinkin, D.",
    title: "Money, Interest, and Prices: An Integration of Monetary and Value Theory",
    publisher: "The MIT Press",
    edition: "Latest edition"
  },
  {
    authors: "Handa, J.",
    title: "Monetary Economics",
    publisher: "Routledge",
    edition: "Latest edition"
  }
];

export function getMonetaryChapter(chapterNumber: number): MonetaryChapter | undefined {
  return monetaryEconomicsChapters.find((chapter) => chapter.number === chapterNumber);
}
