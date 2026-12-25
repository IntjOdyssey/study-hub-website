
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
  { code: "ECON 101",
    title: "Principles of Microeconomics",
    creditHours: 3,
    contactHours: 48,
    prerequisite: "Nil",

    description:
      "Principles of Microeconomics is an introductory undergraduate course that teaches the fundamentals of microeconomics. This course introduces microeconomic concepts, supply and demand analysis, theories of the firm and individual behavior, competition and monopoly. Students will also be introduced to the use of microeconomic applications to address problems in current economic policy throughout the semester. The course will rely heavily on graphical analysis and simple numerical calculations.",

    objectives: [
      "Develop an understanding of introductory microeconomic theory and its relevance to the real world.",
      "Sharpen the problem-solving tactics required to solve basic microeconomic problems.",
      "Understand the broader implications of microeconomic principles and their applications.",
      "Train students to work with others as part of a team to solve problems."
    ],

    learningOutcomes: [
      "Understand consumer and firm behavior.",
      "Apply graphical analysis to a variety of economic situations.",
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
          "Demand",
          "Demand Function",
          "Demand Curve",
          "Engel Curve",
          "Changes in Demand",
          "Law of Demand",
          "Shift in Demand",
          "Factors Affecting Demand",
          "Consumer Surplus",
          "Supply",
          "Supply Function",
          "Supply Curve",
          "Changes in Supply",
          "Factors Affecting Supply",
          "Law of Supply",
          "Producer Surplus",
          "Equilibrium of Demand and Supply",
          "Market Equilibrium",
          "Price Controls",
          "Taxes and Subsidies"
        ]
      },
      {
        number: 3,
        title: "Elasticity of Demand and Supply",
        topics: [
          "Price Elasticity of Demand and Supply",
          "Point Elasticity of Demand and Supply",
          "Arc Elasticity of Demand and Supply",
          "Income Elasticity of Demand and Supply",
          "Cross Elasticity of Demand and Supply"
        ]
      },
      {
        number: 4,
        title: "Consumer Behavior",
        topics: [
          "Utility Analysis (Cardinal Approach)",
          "Marginal Utility",
          "Law of Diminishing Marginal Utility",
          "Law of Equi-Marginal Utility",
          "Consumer Equilibrium",
          "Ordinal Approach of Consumer Behavior",
          "Indifference Curves",
          "Features of Indifference Curves",
          "Budget Line",
          "Consumer Equilibrium under Ordinal Approach",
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
          "Production",
          "Factors of Production",
          "Production Function",
          "Short Period Production Relations",
          "Total Product",
          "Average Product",
          "Marginal Product",
          "Elasticity of Production",
          "Laws of Returns to Scale",
          "Duality Between Production and Cost of Production"
        ]
      },
      {
        number: 6,
        title: "Market Structure",
        topics: [
          "Basics of Perfect Competition",
          "Monopoly",
          "Monopolistic Competition",
          "Oligopoly",
          "Short-Run Firm Equilibrium under Perfect Competition",
          "Profit Maximization in the Short Run under Perfect Competition",
          "Profit Maximization in the Long Run under Perfect Competition",
          "Supply Curve of a Perfectly Competitive Firm in the Short Run",
          "Supply Curve of a Perfectly Competitive Firm in the Long Run",
          "Short-Run Equilibrium under Monopoly",
          "Long-Run Equilibrium under Monopoly"
        ]
      }
    ]
  },

  { code: "ECON 111",
    title: "Principles of Macroeconomics",
    creditHours: 3,
    contactHours: 48,
    prerequisite: "Nil",

    description:
      "The course is specially designed for beginners with no formal background or little association with economics. It is an introduction to macroeconomic indicators and issues such as national income, unemployment and inflation. The course establishes students' understanding of the behavior and performance of the economy as a whole.",

    objectives: [
      "Familiarize students with the generally accepted principles of macroeconomics.",
      "Understand the computation of National Income Accounts.",
      "Interpret and evaluate media reports on the macro-economy."
    ],

    learningOutcomes: [
      "Acquire basic knowledge of terminologies used in macroeconomics and the key elements involved in business decisions.",
      "Understand the meaning and components of National Income Accounts, especially GDP and GNP.",
      "Apply three different approaches to measure National Income and understand the problems associated with calculating, interpreting and comparing National Income statistics.",
      "Understand the tools, advantages and drawbacks of fiscal policy and monetary policy and how these policies operate."
    ],

    chapters: [
      {
        number: 1,
        title: "Introduction",
        topics: [
          "What Is Macroeconomics and How Economists Think?",
          "The Economy in Aggregate",
          "Complexities of the World of Business",
          "Scope of Macroeconomics",
          "Brief Account of Classical Economics",
          "Development of Macroeconomics after World War II",
          "Concept of Business Cycles",
          "Boom and Depression",
          "Three Concerns of Macroeconomics: Inflation, GDP Growth and Unemployment",
          "Macroeconomic Variables and Their Mutual Relationship",
          "Macro-Models as Abstractions from the Real Economy"
        ]
      },
      {
        number: 2,
        title: "National Income Accounting",
        topics: [
          "Definition and Concept of National Income",
          "Measures of National Income",
          "Gross Domestic Product (GDP)",
          "Gross National Product (GNP)",
          "GDP at Factor Cost and at Market Prices",
          "GDP Deflator",
          "Computation of National Income",
          "Product Approach",
          "Income Approach",
          "Expenditure Approach",
          "Circular Flow of Income",
          "Nominal versus Real Income",
          "Per Capita Income and the Standard of Living",
          "Measuring the Cost of Living",
          "Consumer Price Index (CPI)",
          "CPI versus GDP Deflator",
          "Measuring the Unemployment Rate"
        ]
      },
      {
        number: 3,
        title: "Components of Aggregate Demand",
        topics: [
          "Concept of Open and Closed Economy Models",
          "Concept of Aggregate Markets",
          "Product Market",
          "Money Market",
          "Labor Market",
          "Capital Market",
          "Components of Aggregate Demand",
          "Consumption",
          "Investment",
          "Government Spending",
          "Income and Expenditure Identities",
          "Money and Monetary Policy",
          "Fiscal Policy"
        ]
      }
    ]
  },

{ code: "ECON 141",
  title: "Basic Mathematics",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "Nil",
  description:
    "This is the first of a compulsory two-course sequence, taught in Semester I. It introduces basic mathematical tools needed in Economics, with emphasis on fundamental mathematical methods and their applications in economic analysis.",
  objectives: [
    "Prepare students not majoring in mathematics with the essential tools of functions of one real variable and single-variable optimization.",
    "Transmit the basic mathematics required for the study of undergraduate economic theory.",
    "Understand the mathematical methods needed to pursue economic analyses."
  ],
  learningOutcomes: [
    "Acquire basic knowledge of mathematical methods and perform arithmetic operations on algebraic and fractional algebraic expressions.",
    "Understand mathematical information, concepts, and thoughts in verbal, numeric, graphical, and symbolic forms while solving problems.",
    "Solve systems of linear equations in up to three unknowns and explain how to solve systems with more than three unknowns.",
    "Evaluate graphs, elementary types of functions, and geometric properties of functions.",
    "Demonstrate basic computational methods involving functions of one real variable, single-variable optimization, and integration of functions."
  ],
  chapters: [
    {
      number: 1,
      title: "Preliminaries",
      topics: [
        "Logic and Proof Techniques",
        "Sets and Set Operations",
        "Relations",
        "Functions and Their Properties",
        "Number Systems"
      ]
    },
    {
      number: 2,
      title: "Functions of One Real Variable",
      topics: [
        "Graphs",
        "Elementary Types of Functions: Quadratic, Polynomial, Power, Exponential, and Logarithmic Functions",
        "Sequences and Series: Convergence, Algebraic Properties, and Applications",
        "Continuous Functions: Characterizations, Properties with Respect to Various Operations, and Applications",
        "Differentiable Functions: Characterizations, Properties with Respect to Various Operations, and Applications",
        "Second and Higher Order Derivatives: Properties and Applications"
      ]
    },
    {
      number: 3,
      title: "Single-Variable Optimization",
      topics: [
        "Geometric Properties of Functions",
        "Convex Functions and Their Characterizations",
        "Applications of Convex Functions",
        "Local and Global Optima",
        "Geometric Characterizations of Optima",
        "Characterizations Using Calculus and Applications"
      ]
    },
    {
      number: 4,
      title: "Integration of Functions",
      topics: [
        "Areas Under Curves",
        "Indefinite Integrals",
        "The Definite Integral"
      ]
    },
    {
      number: 5,
      title: "Difference Equations",
      topics: [
        "First Order Difference Equations"
      ]
    }
  ]
},


{ code: "ECON 121",
  title: "Statistics",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "Nil",
  description:
    "This course deals with statistical concepts, including data presentation, graphs, measures of central tendency and dispersion, correlation, and index numbers. It equips students with techniques to collect, present, analyze, and communicate statistical data.",
  objectives: [
    "Understand techniques of data collection and data presentation.",
    "Analyze data by using statistical techniques.",
    "Communicate the results of statistical work and write reports of statistical analysis, including non-technical abstracts for decision makers to support better decisions."
  ],
  learningOutcomes: [
    "Understand and calculate basic statistical concepts, including tabular and graphic representation of data, measures of central tendency, dispersion and asymmetry, and correlation.",
    "Apply statistical knowledge to solve simple tasks using computer software such as MS Excel and SPSS.",
    "Interpret the meaning of calculated statistical results based on acquired knowledge."
  ],
  chapters: [
    {
      number: 1,
      title: "Statistics and Statistical Thinking",
      topics: [
        "The Science of Statistics and Its Importance",
        "Fundamental Elements of Statistics",
        "The Role of Statistics in Critical Thinking and Ethics"
      ]
    },
    {
      number: 2,
      title: "Organizing Data",
      topics: [
        "Types of Variables",
        "Measurement Scales: Nominal, Ordinal, Interval, and Ratio",
        "Data Collection Methods",
        "Presentation of Data Through Classification and Tabulation",
        "Diagrams and Graphs"
      ]
    },
    {
      number: 3,
      title: "Descriptive Measures",
      topics: [
        "Measures of Location: Mean, Median, and Mode",
        "Geometric Mean",
        "Quartiles, Deciles, and Percentiles",
        "Measures of Dispersion: Range, Mean Absolute Deviation, and Standard Deviation",
        "Coefficient of Variation",
        "Boxplots"
      ]
    },
    {
      number: 4,
      title: "Index Numbers",
      topics: [
        "Defining an Index Number",
        "Un-weighted Aggregates Index",
        "Weighted Aggregates Index",
        "Average of Relative Methods",
        "Quantity and Value Indices"
      ]
    },
    {
      number: 5,
      title: "Time Series Analysis",
      topics: [
        "Introduction to Time Series Analysis",
        "Components of Time Series",
        "Deseasonalization of Data"
      ]
    },
    {
      number: 6,
      title: "Probability",
      topics: [
        "Probability",
        "Rules of Probability",
        "Bayes Theorem"
      ]
    },
    {
      number: 7,
      title: "Random Variable and Discrete Distributions",
      topics: [
        "Discrete Random Variables",
        "Mean and Standard Deviation of a Discrete Random Variable",
        "The Binomial, Poisson, and Other Discrete Distributions"
      ]
    },
    {
      number: 8,
      title: "The Normal Distribution",
      topics: [
        "Central Limit Theorem",
        "Introducing Normally Distributed Variables",
        "Areas Under the Standard Normal Curve",
        "Working with Normally Distributed Variables",
        "Assessing Normality",
        "Normal Probability Plots"
      ]
    }
  ]
},


{ code: "ECON 201",
  title: "Intermediate Microeconomics",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "ECON 101: Principles of Microeconomics",
  description:
    "Intermediate Microeconomics is the second Microeconomics course in the BS Economics program. It extends students' knowledge of microeconomic concepts, principles, and theories, focusing on prices, markets, optimization, equilibrium, and comparative statics. The course develops a logical and analytical framework for understanding economic phenomena through consumer theory, demand, producer theory, market structures, and related applications. Basic algebra, calculus, and graphical techniques are used to analyze these concepts.",
  objectives: [
    "Extend knowledge of basic microeconomic principles as a foundation for future studies in economics.",
    "Develop the economic way of thinking to address resource allocation issues faced by consumers and producers.",
    "Understand how economic models explain real-world phenomena, including changes in prices and wages, firm profits, and business failures.",
    "Analyze the role of decision-making agents in the economy and their impact on input and output prices and resource allocation.",
    "Critically analyze the role of free markets, reasons for market failure, and the effects of government intervention.",
    "Acquire basic knowledge of issues arising from asymmetric market information."
  ],
  learningOutcomes: [
    "Acquire proficiency in using numerical and graphical techniques, as well as verbal presentation, to explain microeconomic concepts.",
    "Understand microeconomic theories and models in terms of their policy implications, advantages, and limitations.",
    "Explain consumer, firm, and market behaviour using mathematical tools and diagrams.",
    "Demonstrate and apply microeconomic models to develop solutions to practical economic issues and real-world scenarios."
  ],
  chapters: [
    {
      number: 1,
      title: "Introduction",
      topics: [
        "Analyzing Economic Problems",
        "Constructing Economic Models",
        "Optimization Principle"
      ]
    },
    {
      number: 2,
      title: "Consumer Theory",
      topics: [
        "Budget Constraint and Its Application",
        "Utility and Preferences",
        "Indifference Curve Analysis",
        "Optimal Choice of Consumer",
        "Application of Consumer Theory in Choosing Taxes",
        "Income Effect",
        "Substitution Effect",
        "Price Effect as a Combination of Income and Substitution Effects",
        "Decomposition of Price Effect into Income and Substitution Effects: All Approaches",
        "Marshallian and Hicksian Demand Curves: Normal, Inferior, and Giffen Goods"
      ]
    },
    {
      number: 3,
      title: "Theory of Demand and Supply",
      topics: [
        "Income Consumption Curve and Engel Curves",
        "Price Consumption Curve and the Demand Curve",
        "Derivation of Demand Curve",
        "Demand Function",
        "Supply Function",
        "Supply and Demand Equilibria",
        "Comparative Statics",
        "Inverse Demand Function"
      ]
    },
    {
      number: 4,
      title: "Producer Theory",
      topics: [
        "Producer's Objective",
        "Technology Constraints",
        "Short-Run and Long-Run Production Functions and Costs",
        "Diminishing Marginal Product",
        "Diminishing Technical Rate of Substitution",
        "Returns to Scale and Cost Function",
        "Isoquant and Isocost Analysis",
        "Cost Minimization in the Short Run and Long Run",
        "Short-Run and Long-Run Profit Maximization"
      ]
    },
    {
      number: 5,
      title: "Markets Analysis",
      topics: [
        "Perfectly Competitive Markets: Analysis and Application",
        "Perfect Competition: Short-Period Analysis, Equilibrium Cases, and Firm Supply Curve",
        "Perfect Competition: Long-Period Analysis, Firm Equilibrium, and Industry Supply Curve",
        "Monopoly Markets: Analysis and Application",
        "Monopoly: Short-Period Analysis, Equilibrium Cases, and Why There Is No Supply Curve of the Firm",
        "Monopoly: Long-Period Analysis, Firm Equilibrium, Sub-Optimum, Optimum, and Super-Optimum Cases",
        "Price Discrimination: Concept, Need, Possibility, Forms, and Degrees",
        "Monopolistic Competition: Analysis and Application",
        "Monopolistic Competition: Short-Period Equilibrium Cases",
        "Monopolistic Competition: Long-Period Firm Equilibrium",
        "Oligopoly: Analysis and Application",
        "Cournot Model",
        "Bertrand Model",
        "Stackelberg Model",
        "Sweezy's Kinked Demand Model"
      ]
    }
  ]
},


{ code: "ECON 211",
  title: "Intermediate Macroeconomics",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "ECON 111: Principles of Macroeconomics",
  description:
    "This course introduces the basic concepts and terminology of Macroeconomics. It helps students understand how economies behave in relation to national income, inflation, unemployment, and macroeconomic fluctuations in the short run and long run. It covers Aggregate Demand and Aggregate Supply and develops students' ability to think like economists.",
  objectives: [
    "Understand the concept of national income, how it works, and the causes and effects of inflation and unemployment.",
    "Learn to critically analyze economic fluctuations, including short-run and long-run shocks in the economy.",
    "Analyze and relate facts and figures with economic theory to support research and critical analysis."
  ],
  learningOutcomes: [
    "Acquire knowledge about the monetary system, inflation, and unemployment.",
    "Understand market equilibrium in the context of demand and supply of goods and services.",
    "Interpret and analyze data, graphs, and trends in macroeconomic indicators.",
    "Understand economic fluctuations in goods and money markets through IS and LM curves.",
    "Demonstrate macroeconomic concepts using appropriate terminology and country-specific examples.",
    "Apply macroeconomic theories and models to address macroeconomic issues."
  ],
  chapters: [
    {
      number: 1,
      title: "Introduction to Macroeconomics",
      topics: [
        "Introduction to Macroeconomics"
      ]
    },
    {
      number: 2,
      title: "National Income: Where It Comes from and Where It Goes",
      topics: [
        "What Determines the Total Production of Goods and Services?",
        "How Is National Income Distributed to the Factors of Production?",
        "What Determines the Demand for Goods and Services?",
        "Equilibrium in the Market for Goods and Services"
      ]
    },
    {
      number: 3,
      title: "Money, Prices and Unemployment",
      topics: [
        "The Monetary System: What It Is and How It Works",
        "What Is Money: Its Types and Role",
        "How the Quantity of Money Is Controlled and Measured",
        "Inflation: Its Causes, Effects, and Social Costs",
        "The Quantity Theory of Money",
        "Seigniorage: The Revenue from Printing Money",
        "Inflation and Interest Rates",
        "The Nominal Interest Rate and the Demand for Money",
        "The Social Costs of Inflation",
        "Hyperinflation",
        "Unemployment",
        "Job Loss, Job Finding, and the Natural Rate of Unemployment",
        "Job Search and Frictional Unemployment",
        "Real-Wage Rigidity and Structural Unemployment",
        "Labor-Market Experience: The United States",
        "Labor-Market Experience: Europe"
      ]
    },
    {
      number: 4,
      title: "The Economy in the Short Run: Economic Fluctuations",
      topics: [
        "Introduction to Economic Fluctuations",
        "The Facts About the Business Cycle",
        "How the Short Run and Long Run Differ",
        "The Model of Aggregate Supply and Aggregate Demand",
        "Aggregate Demand: The Quantity Equation, Slope, and Shifts in the Aggregate Demand Curve",
        "Aggregate Supply Curve in the Long Run and Short Run",
        "Stabilization Policy: Shocks to Aggregate Demand and Aggregate Supply",
        "Aggregate Demand I: Building the IS-LM Model",
        "The Goods Market and the IS Curve",
        "The Money Market and the LM Curve",
        "The Short-Run Equilibrium",
        "Aggregate Demand II: Applying the IS-LM Model",
        "Explaining Fluctuations with the IS-LM Model",
        "IS-LM as a Theory of Aggregate Demand",
        "The Great Depression",
        "Aggregate Supply and the Short-Run Tradeoff Between Inflation and Unemployment",
        "The Basic Theory of Aggregate Supply",
        "Inflation, Unemployment, and the Phillips Curve"
      ]
    }
  ]
},


{ code: "ECON 241",
  title: "Intermediate Mathematics",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "ECON 141: Basic Mathematics",
  description:
    "This course is the second part of a compulsory two-course sequence, taught in Semester II following Basic Mathematics in Semester I. The first course covered single-variable functions and optimization, while this course covers the essentials of linear algebra and optimization techniques required for analyzing functions of several variables commonly used in economics.",
  objectives: [
    "Transmit the basic mathematical knowledge that enables the study of economic theory at the undergraduate level.",
    "Apply mathematical techniques to economic theory in general.",
    "Apply mathematical strategies in practical and applied contexts.",
    "Learn mathematical concepts and skills relevant to Economics."
  ],
  learningOutcomes: [
    "Acquire basic knowledge of advanced areas of mathematics, including probability, real analysis, abstract algebra, complex analysis, partial differential equations, and discrete mathematics.",
    "Understand calculus, basic discrete mathematics, and linear algebra.",
    "Solve problems and apply mathematical methods in applied contexts.",
    "Evaluate differential equations, linear algebra, functions of several real variables, and multivariable optimization.",
    "Demonstrate algebraic proficiency in linear, quadratic, exponential, logarithmic, and trigonometric functions."
  ],
  chapters: [
    {
      number: 1,
      title: "Differential Equations",
      topics: [
        "First-Order Differential Equations",
        "Integral Curve",
        "Direction Diagram and Slope Field",
        "Qualitative Theory and Stability"
      ]
    },
    {
      number: 2,
      title: "Linear Algebra",
      topics: [
        "Vector Spaces: Algebraic and Geometric Properties",
        "Scalar Products, Norms, and Orthogonality",
        "Linear Transformations: Properties",
        "Matrix Representations and Elementary Operations",
        "Systems of Linear Equations: Properties of Their Solution Sets",
        "Determinants: Characterization, Properties, and Applications"
      ]
    },
    {
      number: 3,
      title: "Functions of Several Real Variables",
      topics: [
        "Geometric Representations: Graphs and Level Curves",
        "Differentiable Functions: Characterizations, Properties with Respect to Various Operations, and Applications",
        "Second-Order Derivatives: Properties and Applications",
        "The Implicit Function Theorem and Its Application to Comparative Statics Problems",
        "Homogeneous and Homothetic Functions: Characterizations and Applications"
      ]
    },
    {
      number: 4,
      title: "Multi-variable Optimization",
      topics: [
        "Convex Sets",
        "Geometric Properties of Functions",
        "Convex Functions: Characterizations, Properties, and Applications",
        "Further Geometric Properties of Functions",
        "Quasi-convex Functions: Characterizations, Properties, and Applications",
        "Unconstrained Optimization: Geometric Characterizations, Calculus-Based Characterizations, and Applications",
        "Constrained Optimization with Equality Constraints: Geometric Characterizations",
        "Lagrange Characterization Using Calculus and Applications",
        "Properties of Value Function",
        "Envelope Theorem and Applications"
      ]
    }
  ]
},


{ code: "ECON 221",
  title: "Statistics - II",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "ECON 121: Statistics - I (University may relax this prerequisite)",
  description:
    "This course deals with inferential statistics. It focuses on techniques used to make decisions about a statistical population based on sample data. Topics include sampling, estimation, hypothesis testing, and statistical inference.",
  objectives: [
    "Draw conclusions about a population based on sample data.",
    "Understand techniques of sampling, estimation, hypothesis testing, and experimental design.",
    "Analyze techniques of statistical inference."
  ],
  learningOutcomes: [
    "Understand the purpose and techniques of sampling.",
    "Apply the techniques of statistical inference.",
    "Interpret the meaning of calculated statistical results."
  ],
  chapters: [
    {
      number: 1,
      title: "Sampling and Sampling Distributions",
      topics: [
        "Sampling Techniques: Random, Cluster, Systematic, Convenience, Judgment, and Stratified Sampling",
        "Simple Random Sampling",
        "Point Estimation",
        "Introduction to Sampling Distributions",
        "Properties of Point Estimators"
      ]
    },
    {
      number: 2,
      title: "Interval Estimation",
      topics: [
        "Population with Sigma Known",
        "Population Mean with Sigma Unknown",
        "Determining the Sample Size",
        "Population Proportion"
      ]
    },
    {
      number: 3,
      title: "Hypothesis Testing",
      topics: [
        "Developing Null and Alternative Hypotheses",
        "Type I and Type II Errors",
        "Population Mean with Sigma Known",
        "Population Mean with Sigma Unknown",
        "Population Proportion",
        "Hypothesis Testing and Decision Making",
        "Calculating Probabilities of Type II Error",
        "Determining the Sample Size for Hypothesis Testing About a Population Mean"
      ]
    },
    {
      number: 4,
      title: "Statistical Inference About Mean and Proportions with Two Populations",
      topics: [
        "Inference About the Difference Between Two Population Means with Known and Unknown Values of Sigma 1 and Sigma 2",
        "Inference About the Difference Between Two Population Means: Matched Samples"
      ]
    },
    {
      number: 5,
      title: "Inferences About Population Variances",
      topics: [
        "Inferences About a Population Variance",
        "Inference About Two Population Variances"
      ]
    },
    {
      number: 6,
      title: "Tests of Goodness of Fit and Independence",
      topics: [
        "Goodness of Fit: A Multinomial Population",
        "Tests of Independence",
        "Goodness of Fit Tests"
      ]
    },
    {
      number: 7,
      title: "Analysis of Variance and Experimental Designs",
      topics: [
        "An Introduction to Analysis of Variance",
        "Analysis of Variance: Testing for the Equality of K Population Means",
        "Multiple Comparison Procedures",
        "An Introduction to Experimental Design",
        "Randomized Block Design",
        "Factorial Experiments"
      ]
    },
    {
      number: 8,
      title: "Nonparametric Methods",
      topics: [
        "Sign Test",
        "Wilcoxon Test",
        "Mann-Whitney-Wilcoxon Test",
        "Kruskal-Wallis Test",
        "Rank Correlation"
      ]
    }
  ]
},


{ code: "ECON 231",
  title: "Issues in World Economy",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "Nil",
  description:
    "This course offers a comprehensive analysis of global economic issues within International Economics. It investigates the global economy and develops an understanding of today's increasingly interdependent world. It considers the relationship between economics and other areas of social studies, including political economic theories and models, historical context, cultural phenomena, and the role of information and communication technologies.",
  objectives: [
    "Focus on major global economic issues that characterize the current world economy.",
    "Develop a deep and comprehensive understanding of the global economy and how to manage domestic economies in the context of a dynamic global economy.",
    "Examine processes involving the increasing interconnection of the world and their effects on people's lives.",
    "Provide an interdisciplinary perspective on major concepts to understand changes taking place at a global scale.",
    "Explore existing debates and case studies to illustrate ongoing challenges faced by communities."
  ],
  learningOutcomes: [
    "Learn the fundamentals of global economic dynamics, explore characteristics of capitalist and socialist economies, and examine new trends in the global economy.",
    "Become aware of data relating to global economic performance and interpret what the data show.",
    "Develop knowledge of the evolution of the world's monetary and trading systems.",
    "Apply economic theory to investigate and better understand contemporary world economic issues."
  ],
  chapters: [
    {
      number: 1,
      title: "Economic Geography: An Introduction",
      topics: [
        "Economic Geography: An Introduction"
      ]
    },
    {
      number: 2,
      title: "The Historical Development of Capitalism",
      topics: [
        "The Historical Development of Capitalism"
      ]
    },
    {
      number: 3,
      title: "Population",
      topics: [
        "Population"
      ]
    },
    {
      number: 4,
      title: "Resources and Environment",
      topics: [
        "Resources and Environment"
      ]
    },
    {
      number: 5,
      title: "Theoretical Considerations",
      topics: [
        "Theoretical Considerations"
      ]
    },
    {
      number: 6,
      title: "Agriculture",
      topics: [
        "Agriculture"
      ]
    },
    {
      number: 7,
      title: "Manufacturing",
      topics: [
        "Manufacturing"
      ]
    },
    {
      number: 8,
      title: "Services",
      topics: [
        "Services"
      ]
    },
    {
      number: 9,
      title: "Transportation and Communications",
      topics: [
        "Transportation and Communications"
      ]
    },
    {
      number: 10,
      title: "Cities and Urban Economies",
      topics: [
        "Cities and Urban Economies"
      ]
    },
    {
      number: 11,
      title: "Consumption",
      topics: [
        "Consumption"
      ]
    },
    {
      number: 12,
      title: "International Trade and Investment",
      topics: [
        "International Trade and Investment"
      ]
    },
    {
      number: 13,
      title: "International Trade Patterns",
      topics: [
        "International Trade Patterns"
      ]
    },
    {
      number: 14,
      title: "Development and Underdevelopment in the Developing World",
      topics: [
        "Development and Underdevelopment in the Developing World"
      ]
    }
  ]
},


{ code: "ECON 301",
  title: "Microeconomic Analysis",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "ECON 201: Intermediate Microeconomics",
  description:
    "This course covers advanced topics in microeconomics, with a focus on the mathematical treatment of consumer theory, production theory, and market analysis. Students are expected to have a good mathematical background.",
  objectives: [
    "Explain the technical concepts of microeconomics.",
    "Learn the latest developments in microeconomic theory.",
    "Understand the modeling of consumer theory and production theory."
  ],
  learningOutcomes: [
    "Recognize and identify the latest developments in microeconomic theory.",
    "Understand the modeling of consumer choices and production decisions.",
    "Apply theoretical knowledge in research."
  ],
  chapters: [
    {
      number: 1,
      title: "Introduction",
      topics: [
        "The Economic Problem",
        "Basic Economic Agents",
        "Microeconomics and Macroeconomics",
        "Types of Microeconomic Analysis",
        "Framework of Microeconomics"
      ]
    },
    {
      number: 2,
      title: "Consumer Behaviour",
      topics: [
        "Consumer Preferences and Consumption Bundle",
        "Axioms of Consumer Preferences",
        "Budget Constraint",
        "Consumer Choices",
        "Utility Maximization Subject to Budget Constraint",
        "Marshallian Demand Function: Concept, Derivation, and Properties",
        "Indirect Utility Function: Concept, Derivation, and Properties",
        "Budget Minimization Subject to Utility Constraint",
        "Hicksian Demand Function: Concept, Derivation, and Properties",
        "Expenditure Function: Concept, Derivation, and Properties",
        "Duality Between Hicksian and Marshallian Demand Functions",
        "Duality Between Utility Function and Indirect Utility Function",
        "Choice Under Uncertainty: Elementary Treatment",
        "Consumption Over Time: Elementary Treatment"
      ]
    },
    {
      number: 3,
      title: "Production Analysis",
      topics: [
        "Constraints",
        "Technical Constraints",
        "Production and Production Process",
        "Types of Inputs",
        "Concept of Net Output",
        "Production Plan and Production Set",
        "Concepts in Describing Technology",
        "Isoquants",
        "Technical Rate of Substitution",
        "Elasticity of Substitution",
        "Returns to Scale and Elasticity of Scale",
        "Homogeneous and Homothetic Technologies",
        "Euler's Theorem",
        "Technologies with Distinct Outputs and Inputs",
        "Production Function and Classification of Production Functions",
        "Fixed Coefficients Production Function",
        "Leontief Technology",
        "Linear Production Function",
        "Cobb-Douglas Production Function",
        "Constant Elasticity of Substitution Production Function",
        "Transcendental Logarithmic Production Function",
        "Financial Constraints",
        "Budget Constraint",
        "Cost of Production",
        "Economic Cost, Private Cost, and External Cost",
        "Implicit Cost and Explicit Cost",
        "Cost Equation and Cost Function",
        "Market Constraints",
        "Price Constraints: Price Takers, Price Regulations, Sticky Prices, and Minimum Prices",
        "Quantity Constraints: Quota",
        "Negatively Sloped Demand Curve",
        "Kinked Demand Curve"
      ]
    },
    {
      number: 4,
      title: "Optimization",
      topics: [
        "Profit Maximization",
        "Profit Equation",
        "Input Demand Function: Concept, Derivation, and Properties",
        "Output Supply Function: Concept, Derivation, and Properties",
        "Profit Function: Concept, Derivation, and Properties",
        "Cost Minimization",
        "The Cost Minimization Problem",
        "Conditional Input Demand Function: Concept, Derivation, and Properties",
        "Cost Function: Concept, Derivation, and Properties",
        "Revenue Maximization",
        "The Revenue Maximization Problem",
        "Revenue Function: Concept, Derivation, and Properties"
      ]
    }
  ]
},


{ code: "ECON 311",
  title: "Macroeconomic Analysis",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "ECON 211: Intermediate Macroeconomics",
  description:
    "This is an advanced Macroeconomics course built on the principles of Macroeconomics and Intermediate Macroeconomics. It provides in-depth analysis of macroeconomic theories and policies, with an emphasis on realistic applications to macroeconomic activities. The course focuses on long-run economic growth theories, microeconomic foundations of the macroeconomy, the open economy, and macroeconomic policy.",
  objectives: [
    "Develop a thorough understanding of the macroeconomic system, including the theoretical and empirical foundations of growth models and the conduct of monetary and fiscal policy in closed and open economies.",
    "Provide students with the mathematical tools required to analyze complex macroeconomic problems.",
    "Enable students to understand and analyze the short-run behaviour of an economy.",
    "Examine the role of different stabilization policies in the short run.",
    "Utilize macroeconomic theories in applied research."
  ],
  learningOutcomes: [
    "Strengthen understanding of macroeconomic tools through wider coverage of topics, scope of study, and real-life applications.",
    "Understand the main insights into the economic growth process developed by economists over the past half century.",
    "Identify applications and limitations of the macroeconomic models studied.",
    "Identify the underlying causes of important economic problems and possible strategies to address them.",
    "Critically analyze economic events and evaluate government economic policies.",
    "Understand the complexities of open economies and the ability of economies to compete globally."
  ],
  chapters: [
    {
      number: 1,
      title: "The Economy in the Very Long Run",
      topics: [
        "Economic Growth I: Capital Accumulation and Population Growth",
        "The Accumulation of Capital",
        "The Supply and Demand for Goods",
        "Growth in the Capital Stock and the Steady State",
        "Approaching the Steady State: A Numerical Example",
        "How Saving Affects Growth",
        "The Golden Rule Level of Capital",
        "Comparing Steady States",
        "Finding the Golden Rule Steady State: A Numerical Example",
        "The Transition to the Golden Rule Steady State",
        "Population Growth",
        "The Steady State with Population Growth",
        "The Effects of Population Growth",
        "Alternative Perspectives on Population Growth",
        "Economic Growth II: Technology, Empirics, Policy, and Human Capital",
        "Technological Progress in the Solow Model",
        "The Efficiency of Labor",
        "The Steady State with Technological Progress",
        "The Effects of Technological Progress",
        "From Growth Theory to Growth Empirics",
        "Balanced Growth",
        "Convergence",
        "Factor Accumulation Versus Production Efficiency",
        "Policies to Promote Growth",
        "Evaluating the Rate of Saving",
        "Changing the Rate of Saving",
        "Allocating the Economy's Investment",
        "Establishing the Right Institutions",
        "Encouraging Technological Progress",
        "Beyond the Solow Model: Endogenous Growth Theory",
        "The Basic Model",
        "A Two-Sector Model",
        "The Microeconomics of Research and Development",
        "The Process of Creative Destruction",
        "Economic Growth III: Beyond the Correlates of Economic Growth",
        "The Effect of Culture on Economic Growth",
        "Openness to New Ideas",
        "Hard Work",
        "Saving for the Future",
        "Trust, Social Capital, and Social Capability",
        "What Determines Culture?",
        "Climate and Natural Resources",
        "Cultural Homogeneity and Social Capital",
        "Population Density and Social Capability",
        "Cultural Change",
        "Economic Growth and Cultural Change",
        "Government Policy and Cultural Change",
        "Geography",
        "Location, Trade, and Growth",
        "Geographic Concentration and Spillovers",
        "Geography's Effect on Government",
        "Climate and Agricultural Productivity",
        "Climate and Disease",
        "Climate and Human Effort",
        "Natural Resources",
        "The Relationship Between Natural Resources and Growth",
        "Explanations for the Resource Curse"
      ]
    },
    {
      number: 2,
      title: "Towards Microeconomic Foundations of the Macro Economy",
      topics: [
        "Understanding Consumer Behavior",
        "John Maynard Keynes and the Consumption Function",
        "Keynes's Conjectures",
        "The Early Empirical Successes",
        "Secular Stagnation, Simon Kuznets, and the Consumption Puzzle",
        "Irving Fisher and Intertemporal Choice",
        "The Intertemporal Budget Constraint",
        "Consumer Preferences",
        "Optimization",
        "How Changes in Income Affect Consumption",
        "How Changes in the Real Interest Rate Affect Consumption",
        "Constraints on Borrowing",
        "Franco Modigliani and the Life-Cycle Hypothesis",
        "Milton Friedman and the Permanent-Income Hypothesis",
        "Robert Hall and the Random-Walk Hypothesis",
        "David Laibson and the Pull of Instant Gratification",
        "The Theory of Investment",
        "Business Fixed Investment",
        "The Rental Price of Capital",
        "The Cost of Capital",
        "The Determinants of Investment",
        "Taxes and Investment",
        "The Stock Market and Tobin's q",
        "Alternative Views of the Stock Market: The Efficient Markets Hypothesis Versus Keynes's Beauty Contest",
        "Financing Constraints",
        "Residential Investment",
        "The Stock Equilibrium and the Flow Supply",
        "Changes in Housing Demand",
        "Inventory Investment",
        "Reasons for Holding Inventories",
        "How the Real Interest Rate and Credit Conditions Affect Inventory Investment"
      ]
    },
    {
      number: 3,
      title: "International Macroeconomics: The Open Economy",
      topics: [
        "The Open Economy",
        "The International Flows of Capital and Goods",
        "The Role of Net Exports",
        "International Capital Flows and the Trade Balance",
        "International Flows of Goods and Capital: An Example",
        "Saving and Investment in a Small Open Economy",
        "Capital Mobility and the World Interest Rate",
        "Why Assume a Small Open Economy?",
        "The Model",
        "How Policies Influence the Trade Balance",
        "Evaluating Economic Policy",
        "Exchange Rates",
        "Nominal and Real Exchange Rates",
        "The Real Exchange Rate and the Trade Balance",
        "The Determinants of the Real Exchange Rate",
        "How Policies Influence the Real Exchange Rate",
        "The Effects of Trade Policies",
        "The Determinants of the Nominal Exchange Rate",
        "The Special Case of Purchasing-Power Parity",
        "Open Economy Revisited",
        "The Mundell-Fleming Model",
        "The Key Assumption: Small Open Economy with Perfect Capital Mobility",
        "The Goods Market and the IS* Curve",
        "The Money Market and the LM Curve",
        "Putting the Pieces Together",
        "The Small Open Economy Under Floating Exchange Rates",
        "Fiscal Policy",
        "Monetary Policy",
        "Trade Policy",
        "The Small Open Economy Under Fixed Exchange Rates",
        "How a Fixed-Exchange-Rate System Works",
        "Fiscal Policy, Monetary Policy, and Trade Policy",
        "Policy in the Mundell-Fleming Model: A Summary",
        "Interest Rate Differentials",
        "Country Risk and Exchange-Rate Expectations",
        "Differentials in the Mundell-Fleming Model",
        "Should Exchange Rates Be Floating or Fixed?",
        "Pros and Cons of Different Exchange-Rate Systems",
        "Speculative Attacks, Currency Boards, and Dollarization",
        "The Impossible Trinity",
        "From the Short Run to the Long Run: The Mundell-Fleming Model with a Changing Price Level"
      ]
    },
    {
      number: 4,
      title: "Macroeconomic Policy",
      topics: [
        "Alternative Perspectives on Stabilization Policy",
        "Should Policy Be Active or Passive?",
        "Lags in the Implementation and Effects of Policies",
        "The Difficult Job of Economic Forecasting",
        "Ignorance, Expectations, and the Lucas Critique",
        "The Historical Record",
        "Should Policy Be Conducted by Rule or by Discretion?",
        "Distrust of Policymakers and the Political Process",
        "The Time Inconsistency of Discretionary Policy",
        "Rules for Monetary Policy",
        "Government Debt and Budget Deficits",
        "The Size of the Government Debt",
        "Problems in Measurement",
        "Measurement Problem 1: Inflation",
        "Measurement Problem 2: Capital Assets",
        "Measurement Problem 3: Uncounted Liabilities",
        "Measurement Problem 4: The Business Cycle",
        "Summing Up",
        "The Traditional View of Government Debt",
        "The Ricardian View of Government Debt",
        "The Basic Logic of Ricardian Equivalence",
        "Consumers and Future Taxes",
        "Making a Choice",
        "Other Perspectives on Government Debt",
        "Balanced Budgets Versus Optimal Fiscal Policy",
        "Fiscal Effects on Monetary Policy",
        "The Financial System: Opportunities and Dangers",
        "What Does the Financial System Do?",
        "Financing Investment",
        "Sharing Risk",
        "Dealing with Asymmetric Information",
        "Fostering Economic Growth",
        "Financial Crises",
        "The Anatomy of a Crisis",
        "Policy Responses to a Crisis",
        "Policies to Prevent Crises"
      ]
    }
  ]
},


{ code: "ECON 321",
  title: "Econometrics",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "ECON 221: Statistics - II",
  description:
    "This course focuses on techniques for estimating linear regression models, common problems encountered in estimating these models, and interpretation of model estimates. It introduces econometric theory and practice and develops practical skills for estimating econometric models using actual data.",
  objectives: [
    "Apply econometric tools for modeling, estimation, inference, and forecasting in real-world economic problems.",
    "Apply appropriate estimation techniques under different types of data and model problems.",
    "Critically evaluate the results and conclusions of other researchers.",
    "Develop a foundation for advanced-level study in econometrics."
  ],
  learningOutcomes: [
    "Apply knowledge of regression techniques for analyzing economic data.",
    "Interpret and critically evaluate the outcomes of empirical analysis.",
    "Use elementary procedures for model validation in the single-equation context."
  ],
  chapters: [
    {
      number: 1,
      title: "An Introduction to Econometrics",
      topics: [
        "Why Study Econometrics?",
        "Methodology of Econometrics",
        "Types of Econometrics",
        "Data Types and Their Sources"
      ]
    },
    {
      number: 2,
      title: "The Classical Linear Regression Model (CLRM)",
      topics: [
        "Simple Regression Function",
        "Population Regression Function",
        "Linear Regression Function",
        "Linearity in Variables and Linearity in Parameters",
        "Simple Regression Analysis",
        "Estimation of Regression Equation Using OLS",
        "Statistical Properties of OLS Estimators (BLUE)",
        "CLRM and Its Assumptions",
        "Estimation of the Coefficient of Determination"
      ]
    },
    {
      number: 3,
      title: "The Multiple Linear Regression Model (MLRM)",
      topics: [
        "Multiple Regression Analysis",
        "Difference Between Simple and Multiple Regression Analysis",
        "OLS Estimation of Multiple Regression Equation",
        "Properties of OLS Estimators",
        "Coefficient of Determination (R²) and Adjusted R²",
        "Testing the Significance of Regression Coefficients (t-test)",
        "Testing the Overall Significance of the Model (F-test)"
      ]
    },
    {
      number: 4,
      title: "Regression with Qualitative Explanatory Variables",
      topics: [
        "Regression with a Single Qualitative Explanatory Variable",
        "Regression with Multiple Qualitative Explanatory Variables",
        "Regression with Both Quantitative and Qualitative Explanatory Variables",
        "Other Uses of Qualitative Variables: Piecewise Linear Regression",
        "Estimation of Seasonal Effects",
        "Testing for Structural Change"
      ]
    },
    {
      number: 5,
      title: "Matrix Approach of the Classical Linear Regression Model",
      topics: [
        "The Multiple Regression (K-variable) Model in Matrix Format",
        "Assumptions of the Model",
        "Least-Squares Estimation Procedure in Matrix Notation",
        "Properties of OLS Estimators",
        "Interpretation of Beta Coefficients (β1, β2, ..., βk)",
        "Hypothesis Testing Using the Matrix Approach",
        "Variance-Covariance Matrix of OLS Estimators",
        "Coefficient of Determination",
        "R² in Matrix Notation",
        "Correlation Matrix"
      ]
    },
    {
      number: 6,
      title: "Econometric Modeling: Model Specification",
      topics: [
        "Model Selection Criteria",
        "Types of Specification Errors",
        "Consequences of Model Specification Errors",
        "Tests of Specification Errors",
        "Errors of Measurement",
        "Endogeneity and Its Nature",
        "OLS Estimation in the Presence of Endogeneity",
        "Detection of Endogeneity",
        "BLUE Estimators in the Presence of Endogeneity",
        "Consequences of Endogeneity in OLS Estimation",
        "Remedial Measures"
      ]
    },
    {
      number: 7,
      title: "Deviation from the Classical Assumptions",
      topics: [
        "Assumptions of the Classical Model and Economic Reality",
        "Relaxation of the Assumptions and Estimation Issues",
        "Introduction to the Nature of Problems and Alternatives",
        "Multicollinearity: Nature, Severity, Causes, Detection and Remedial Measures",
        "Perfect and Partial Multicollinearity",
        "OLS Estimation in the Presence of Perfect Multicollinearity",
        "Heteroscedasticity: Nature and Causes",
        "Cross-Section Data and Non-Constant Variances",
        "Consequences for OLS Estimators",
        "Detection and Remedial Measures for Heteroscedasticity",
        "Introduction to the Generalized Least-Squares Model (GLS)",
        "Autocorrelation and Its Causes",
        "Time-Series Data and the Emergence of Autocorrelation",
        "Serial Correlation",
        "Consequences of Autocorrelation for OLS Estimators",
        "Detection and Remedial Measures for Autocorrelation"
      ]
    }
  ]
},


{ code: "ECON 312",
  title: "Monetary Economics",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "ECON 111: Principles of Macroeconomics",
  description:
    "This course provides a foundation in monetary economics. It covers the definitions and role of money, portfolio choice, financial markets and banks, exchange rate fluctuations, central banks, monetary policy, and the monetary transmission mechanism.",
  objectives: [
    "Provide a thorough understanding of monetary policy and financial markets.",
    "Develop comprehension of money and interest rates in the economy.",
    "Compare monetary policy in closed and open economies.",
    "Analyze Monetarist and Keynesian views of inflation."
  ],
  learningOutcomes: [
    "Acquire basic knowledge of money, money markets, and financial markets.",
    "Understand the transmission mechanism of monetary policy.",
    "Develop and evaluate monetary policy models.",
    "Evaluate monetary policies.",
    "Demonstrate understanding of the choices and objectives of monetary policy."
  ],
  chapters: [
    {
      number: 1,
      title: "Introduction and Development of Monetary Mechanism",
      topics: [
        "Evolution of Money and Payment System",
        "Definition and Functions of Money",
        "Measurement of Money",
        "Demand for Money and Supply of Money",
        "Classification of Money: M1, M2, M3, etc.",
        "Evolution of Monetary Thought",
        "Quantity Theory of Money",
        "Keynesian Tradition",
        "Monetarism and Modern Quantity Theory",
        "Rational Expectations Theory"
      ]
    },
    {
      number: 2,
      title: "Role of Money in the Economy",
      topics: [
        "Debate on Neutrality and Non-Neutrality of Money",
        "Classical Dichotomy and Keynesian Integration of Nominal and Real Sectors",
        "Role of Money in the IS-LM Framework",
        "Money in Aggregate Demand and Aggregate Supply Analysis",
        "Keynesian vs. Monetarist Views of Equilibrium Output, Employment, and Prices"
      ]
    },
    {
      number: 3,
      title: "Theory of Demand for Money",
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
      number: 4,
      title: "The Money Supply Process",
      topics: [
        "Monetary Base",
        "Keynesian Liquidity Preference Framework",
        "Friedman's Modern Quantity Theory of Money",
        "Multiple Deposit Creation and the Money Supply Process",
        "Determinants of Money Supply: Exogenous and Endogenous Factors",
        "Movements in the Monetary Base",
        "Money Multiplier",
        "Velocity of Money and Its Variability",
        "Depositor and Bank Behaviour",
        "The Complete Money Supply Model"
      ]
    },
    {
      number: 5,
      title: "The Conduct of Monetary Policy: Central Bank",
      topics: [
        "Structure and Functions of Central Bank",
        "Central Bank Independence and Its Role in Economic Growth",
        "Tools of Central Bank for Money Control",
        "Conduct of Monetary Policy: Goals and Targets",
        "Comparative Analysis of Monetary Policy Tools",
        "Impact Analysis of Monetary Policy Tools",
        "Financial Intermediaries",
        "Monetization of Public Debt",
        "Ineffectiveness of Stabilization Policies",
        "Targeting Interest Rate and Inflation"
      ]
    },
    {
      number: 6,
      title: "Money and Interest Rates",
      topics: [
        "Determinants of Interest Rates",
        "Kinds of Interest Rates",
        "Behaviour of Interest Rates",
        "Understanding and Measurement of Interest Rates",
        "Real and Nominal Interest Rates",
        "Theories of Interest Rate Determination",
        "Risk and Term Structure of Interest Rates",
        "Distinction Between Interest Rates and Returns",
        "Maturity and Volatility of Bond Returns",
        "Portfolio Choice: Theory of Asset Demand"
      ]
    },
    {
      number: 7,
      title: "Money and Inflation",
      topics: [
        "Inflation, Its Types, and Causes",
        "Demand-Pull Inflation",
        "Cost-Push Inflation",
        "Stagflation and Hyperinflation",
        "Inflation as a Monetary Phenomenon",
        "The Phillips Curve and Accelerating Inflation",
        "Historical Analysis of Inflation in Pakistan",
        "Causes of Inflation in Pakistan",
        "Policies to Combat Inflation in Pakistan"
      ]
    },
    {
      number: 8,
      title: "Monetary Policy in International Framework",
      topics: [
        "Money Demand and Empirical Evidence",
        "Money in Growth Models",
        "Inflationary Spiral",
        "Monetary and Financial Sector Reforms",
        "Financial Sector Reforms in Pakistan",
        "Monetary Policy under Fixed and Flexible Exchange Rates",
        "Perfect Capital Mobility and Money Control",
        "Impact of Reserves on Balance of Payments (BOP) and Exchange Rates",
        "Targeting Exchange Rate",
        "Managed Exchange Rate System and Monetary Policy",
        "Targeting Inflation, Exchange Rate, and Balance of Payments"
      ]
    }
  ]
},


{ code: "ECON 313",
  title: "Public Finance",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "Nil",
  description:
    "This course focuses on the economic analysis of the public sector. It covers theories of public expenditure and revenue (taxation), using concepts and tools from microeconomics and welfare economics. It also emphasizes the role of government in promoting efficiency and equity.",
  objectives: [
    "Provide arguments for government intervention in a modern economy.",
    "Develop an understanding of the functioning of public finance.",
    "Explain the rationale and forms of taxation."
  ],
  learningOutcomes: [
    "Analyze the functioning of modern public finance.",
    "Identify types of public needs and the mechanisms used to finance them.",
    "Understand the instruments and objectives of budgetary policy."
  ],
  chapters: [
    {
      number: 1,
      title: "Introduction",
      topics: [
        "The State and the Economy",
        "The Rationale for State Intervention"
      ]
    },
    {
      number: 2,
      title: "Fundamentals of Welfare Economics",
      topics: [
        "Market Efficiency",
        "Market Failure",
        "Efficiency and Equity"
      ]
    },
    {
      number: 3,
      title: "Analysis of Public Expenditure",
      topics: [
        "Public Goods",
        "Public Choice",
        "Public Production and Bureaucracy",
        "Externalities",
        "Cost-Benefit Analysis"
      ]
    },
    {
      number: 4,
      title: "Expenditure Programmes",
      topics: [
        "The Analysis of Expenditure Policy",
        "Cost-Benefit Analysis"
      ]
    },
    {
      number: 5,
      title: "The Theory of Taxation",
      topics: [
        "Introduction to Taxation",
        "Tax Incidence",
        "Taxation and Economic Efficiency",
        "Optimal Taxation"
      ]
    },
    {
      number: 6,
      title: "Selective Topics",
      topics: [
        "Public Finance in a Federal System",
        "Deficit Finance"
      ]
    }
  ]
},


{ code: "ECON 341",
  title: "Mathematical Economics",
  creditHours: 3,
  contactHours: 48,
  prerequisite:
    "ECON 241: Intermediate Mathematics (if offered); otherwise ECON 141: Basic Mathematics",
  description:
    "This course introduces basic mathematical tools used in the study of undergraduate economic theory, particularly microeconomic theory, macroeconomic theory, statistics, and econometrics. Economic models are used to illustrate how mathematical techniques can be applied to economic theory in general.",
  objectives: [
    "Enable students to use mathematical tools to clarify economic concepts and solve related problems.",
    "Develop the ability to apply mathematical tools and techniques in modern economic analysis.",
    "Strengthen the use of mathematics alongside theoretical reasoning in positive economics."
  ],
  learningOutcomes: [
    "Apply mathematical tools to clarify and analyze economic concepts.",
    "Express economic theories and relationships between variables in mathematical form.",
    "Use functions, equations, matrices, and calculus to solve economic problems.",
    "Apply optimization and linear programming techniques to economic models."
  ],
  chapters: [
    {
      number: 1,
      title: "The Nature of Mathematical Economics",
      topics: [
        "Pure vs. Applied Mathematics",
        "Use of Mathematical Tools in Social Sciences, Particularly Economics",
        "Economic Theory as a Description of Relationships Between Variables",
        "Mathematical Support: Expression of Theory in Functional Form",
        "Properties of Economic Parameters: Elasticity and Propensity to Consume",
        "Verification of Hypotheses and Use of Mathematical Models",
        "Parameters and Variables: Dependent and Independent Variables",
        "Linear and Non-Linear Functions",
        "Quadratic, Polynomial, and Circular Functions",
        "Types of Functions: Constant, Rational, and Non-Algebraic",
        "Logarithmic and Exponential Functions",
        "Rules of Logarithms and Exponents",
        "Functions of More Than Two Independent Variables",
        "Graphs of Various Functions",
        "Importance and Limitations of Mathematical Models"
      ]
    },
    {
      number: 2,
      title: "Equilibrium Analysis",
      topics: [
        "Equation of a Straight Line",
        "Intercept and Slope Parameters and Their Economic Interpretation",
        "Partial and General Equilibrium Analysis",
        "Single and Simultaneous Equation Models",
        "Market Models: Demand and Supply Equations",
        "Determination of Price and Quantity",
        "Calculation of Elasticities at Equilibrium"
      ]
    },
    {
      number: 3,
      title: "Linear Models and Matrix Algebra",
      topics: [
        "Simultaneous Equation Models and the Use of Matrices",
        "Types of Matrices: Square, Identity, Null, Idempotent, and Diagonal",
        "Transpose of a Matrix and Its Properties",
        "Laws of Matrix Operations: Addition, Subtraction, Scalar and Vector Multiplication",
        "Conditions for Non-Singularity of a Matrix",
        "Determinants and Their Properties",
        "Minors and Cofactors",
        "Adjoint and Inverse of a Matrix",
        "Properties of the Inverse of a Matrix",
        "Solution of Linear Equations: Gaussian Method",
        "Cramer's Rule and Inverse Matrix Method",
        "Economic Applications: Solution of Market Models",
        "Economic Applications: National Income Models"
      ]
    },
    {
      number: 4,
      title: "Differentiation",
      topics: [
        "Concept of Derivative",
        "Functions of One Variable",
        "Rules of Differentiation: Sum and Difference Rules",
        "Product and Quotient Rules",
        "Chain Rule and Power Function Rule",
        "Inverse Function Rule",
        "Implicit Function Rule",
        "Combinations of Differentiation Rules",
        "Differentiation of Logarithmic and Exponential Functions",
        "Higher-Order Derivatives",
        "Concept of Maxima and Minima",
        "First and Second Derivative Tests",
        "Point of Inflection",
        "Free and Constrained Optimization"
      ]
    },
    {
      number: 5,
      title: "Economic Applications of Differential Calculus",
      topics: [
        "Analysis of Utility, Demand, Production, Cost, and Supply Functions",
        "Lagrange Function",
        "Profit Maximization and Cost Minimization under Perfect Competition and Monopoly",
        "Maximizing Excise Tax Revenue in a Monopolistically Competitive Market",
        "Comparative-Static Analysis",
        "Partial Equilibrium Market Model",
        "National Income Model",
        "Optimization of Unconstrained Functions and Their Economic Applications",
        "Profit Maximization by Multi-Product and Multi-Plant Firms",
        "Price Discrimination and Monopoly",
        "Optimization Using Cobb-Douglas Functions",
        "Optimization Using CES and Translog Functions",
        "Interpretation of Optimization Results"
      ]
    },
    {
      number: 6,
      title: "Linear Programming",
      topics: [
        "Ingredients of Linear Programming",
        "Graphical Approach",
        "Simplex Method",
        "Economic Applications of Linear Programming",
        "Concept of Primal and Dual",
        "Duality Theorems",
        "Solving the Primal via the Dual",
        "Economic Interpretation of a Dual"
      ]
    }
  ]
},


{ code: "ECON 351",
  title: "International Economics",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "Nil",
  description:
    "This course examines the economic issues arising from interactions among nations. It explains the gains from trade, patterns of trade, protectionism, balance of payments, exchange-rate determination, international policy coordination, and the international capital market.",
  objectives: [
    "Apply theoretical models of international trade to practical situations.",
    "Introduce alternative trade barriers and enable students to critically analyze the advantages and disadvantages of free trade versus restricted trade.",
    "Provide information regarding the overall economic development of a country."
  ],
  learningOutcomes: [
    "Understand existing patterns of international trade, their determinants, and the theories and practices of world trade.",
    "Recognize the functioning of foreign exchange markets and the balance of payments.",
    "Analyze the implications of international trade for both developing and developed economies."
  ],
  chapters: [
    {
      number: 1,
      title: "Introduction",
      topics: [
        "International Economics and Economic Theory",
        "The Subject Matter of International Economics",
        "Importance of International Trade in the Changing World"
      ]
    },
    {
      number: 2,
      title: "Theories of International Trade",
      topics: [
        "History of International Trade",
        "Pre-Classical Theories: Mercantilism and Physiocracy",
        "Classical Theories of International Trade",
        "Absolute Advantage",
        "Comparative Advantage",
        "Reciprocal Demand",
        "Neo-Classical Theories: Opportunity Cost Theory",
        "Modern Theory of International Trade",
        "Heckscher-Ohlin (H-O) Theory",
        "H-O-S Hypothesis",
        "Leontief Paradox",
        "Alternative Theories of Trade",
        "Human Skills Theory",
        "Technology and Product Cycle Theories",
        "Use of Indifference Curves, Offer Curves, and Box Diagrams in Trade Theory"
      ]
    },
    {
      number: 3,
      title: "International Trade Policies",
      topics: [
        "Free Trade vs. Protected Trade",
        "Objectives of Commercial Policy",
        "Instruments of Trade Policy",
        "Tariff Barriers",
        "Non-Tariff Trade Barriers",
        "General Agreement on Tariffs and Trade (GATT)",
        "World Trade Organization (WTO)"
      ]
    },
    {
      number: 4,
      title: "Trade Policies in Developing Countries",
      topics: [
        "Import-Substituting Industrialization",
        "Export-Oriented Industrialization"
      ]
    },
    {
      number: 5,
      title: "Economic Integration",
      topics: [
        "Types and Reasons for Economic Integration",
        "Theory of Customs Unions",
        "Static and Dynamic Effects of Customs Unions",
        "Economic Integration Among Countries",
        "European Union (EU)",
        "South Asian Association for Regional Cooperation (SAARC)"
      ]
    },
    {
      number: 6,
      title: "Foreign Exchange Markets",
      topics: [
        "Definition and Functions of Foreign Exchange Markets",
        "Hedging and Speculation",
        "Types of Exchange Rates",
        "Determination of Exchange Rates"
      ]
    },
    {
      number: 7,
      title: "The Balance of Payments",
      topics: [
        "Balance of Payments Accounting",
        "Features of the Balance of Payments",
        "Components of the Balance of Payments",
        "Measuring the Balance of Payments Deficit or Surplus"
      ]
    }
  ]
},


{ code: "ECON 361",
  title: "Development Economics",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "Nil",
  description:
    "This course examines the process of economic development, including the determinants of underdevelopment, poverty, and inequality. It explores the problems faced by developing countries and their citizens, along with the policy implications of these issues. The course covers economic development theories and models, barriers to development, and potential solutions. It addresses microeconomic issues such as health, education, and credit, as well as macroeconomic issues including land reforms, industrial policy, savings, and trade.",
  objectives: [
    "Introduce students to the basic theories of development economics and the economic concerns of developing countries.",
    "Enable students to engage independently with development economics literature and understand current issues and policies at an intermediate level.",
    "Understand and analyze key development economics theories affecting contemporary development issues.",
    "Reflect on and critically examine the links between alternative development theories and approaches.",
    "Review the policy implications of key development economics theories."
  ],
  learningOutcomes: [
    "Acquire an understanding of various development theories and their policy outcomes.",
    "Understand different concepts related to the development of developing countries.",
    "Address critical development issues such as poverty, human development, and inequality.",
    "Evaluate available solutions and their alternative outcomes.",
    "Demonstrate, compare, and contrast alternative development theories and hypotheses."
  ],
  chapters: [
    {
      number: 1,
      title: "An Overview of Development",
      topics: [
        "Historical Experiences of Developing Countries",
        "Broad Conceptual Explanation of Underdevelopment",
        "Economic Growth versus Economic Development",
        "Comparative Economic Development",
        "Emerging Major Issues of the Developing World",
        "Basic Theories of Growth and Development",
        "Contemporary Models of Underdevelopment and Development"
      ]
    },
    {
      number: 2,
      title: "Domestic Problems and Policies",
      topics: [
        "The Nexus of Poverty, Inequality, and Underdevelopment",
        "Distribution of Wealth and Resources",
        "Poverty and Nutrition",
        "Demographic Transition and Population Growth",
        "Causes and Consequences of Population Growth",
        "Urbanization and Rural-Urban Migration",
        "Causes and Consequences of Migration",
        "Human Capital: Education, Health, and Development",
        "Human Development Index",
        "Agriculture and Rural Development",
        "Land Distribution",
        "Environment and Natural Resources",
        "Feudalism and Asiatic Mode of Production",
        "Colonial Path and Asiatic Capitalism in South Asia",
        "Agrarian Class Relations in Pakistan",
        "Industrial Relations in Pakistan"
      ]
    },
    {
      number: 3,
      title: "International Problems and Policies",
      topics: [
        "Trade and Access to Factor and Product Markets",
        "Trade and Development",
        "Balance of Payments Problems",
        "Debt and Stabilization Policies",
        "International Shocks and Foreign Finance",
        "Foreign Assistance and Aid",
        "International Wars, Conflicts, and Refugees",
        "Migration and Remittances"
      ]
    },
    {
      number: 4,
      title: "Markets and Development",
      topics: [
        "The Role of Markets in Development",
        "Credit and Financing",
        "Small and Medium Enterprises (SMEs)",
        "Industrial and Trade Policies",
        "Land, Labour, Agriculture, and Livestock",
        "Market Failure and Government Intervention",
        "Property Rights and Investment Incentives",
        "Technology Adoption and Learning",
        "Stabilization Policies"
      ]
    },
    {
      number: 5,
      title: "Institutions and Development",
      topics: [
        "Meaning and Nature of Institutions",
        "Political Institutions versus Economic Institutions",
        "Role of Institutions in Development",
        "Political Economy and Corruption",
        "Democracy versus Dictatorship",
        "Decentralization and Federalism",
        "Various Tiers of Government",
        "Good Governance and Corruption",
        "Rent Seeking",
        "Ethnic Conflict",
        "Gender Inequality",
        "Voting and Lobbying",
        "Role of Civil Society",
        "Role of the State in Economic Development",
        "Informal Institutions and Development",
        "Social Networks and Social Capital"
      ]
    },
    {
      number: 6,
      title: "Alternative Theories of Economic Development",
      topics: [
        "Culture Hypothesis",
        "Geography Hypothesis",
        "Institutions Hypothesis"
      ]
    }
  ]
},


{ code: "ECON 371",
  title: "Financial Economics",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "Nil",
  description:
    "This course provides an overview of financial economics as a specialized field of economics and serves as a foundation for studying courses such as international finance. It discusses the efficient markets theory, introduces quantitative methods in finance, and covers new developments in financial economics.",
  objectives: [
    "Introduce the fundamentals of financial economics.",
    "Develop an understanding of the financial system.",
    "Explain the financial decision-making process and its relevance to financial contracts such as stocks, bonds, and derivatives."
  ],
  learningOutcomes: [
    "Understand the primary functions of the financial system.",
    "Recognize the structure of financial markets.",
    "Identify financial market instruments and understand the causes of financial instability.",
    "Explain the role of central banking."
  ],
  chapters: [
    {
      number: 1,
      title: "An Introduction to Financial Economics",
      topics: [
        "Introduction to Financial Economics"
      ]
    },
    {
      number: 2,
      title: "Risk and Risk Aversion",
      topics: [
        "Risk",
        "Risk Aversion"
      ]
    },
    {
      number: 3,
      title: "The Capital Allocation Decision",
      topics: [
        "The Capital Allocation Decision"
      ]
    },
    {
      number: 4,
      title: "Optimal Risky Portfolios",
      topics: [
        "Optimal Risky Portfolios"
      ]
    },
    {
      number: 5,
      title: "The Capital Asset Pricing Model and Some of Its Limitations",
      topics: [
        "Capital Asset Pricing Model (CAPM)",
        "Limitations of the Capital Asset Pricing Model"
      ]
    },
    {
      number: 6,
      title: "Multi-Factor Models (Arbitrage Pricing Theory)",
      topics: [
        "Factor Model",
        "Arbitrage Opportunity",
        "Arbitrage Pricing Theory (APT)",
        "Fama-French Three-Factor Model"
      ]
    },
    {
      number: 7,
      title: "Efficient Markets Hypothesis",
      topics: [
        "Random Walk",
        "Autoregressive (AR) Process",
        "Unit Root Process",
        "Predictability"
      ]
    },
    {
      number: 8,
      title: "Rise of Behavioural Finance",
      topics: [
        "Rise of Behavioural Finance"
      ]
    },
    {
      number: 9,
      title: "Bond Yields and Interest Rate Risk",
      topics: [
        "Bond Yields",
        "Interest Rate Risk"
      ]
    },
    {
      number: 10,
      title: "The Term Structure of Interest Rates",
      topics: [
        "The Term Structure of Interest Rates"
      ]
    },
    {
      number: 11,
      title: "Minsky's Financial Instability Hypothesis and Financial Crises",
      topics: [
        "Minsky's Financial Instability Hypothesis",
        "Financial Crises"
      ]
    }
  ]
},


{ code: "ECON 381",
  title: "Research Methodology",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "ECON 212: Statistics-II",
  description:
    "This course introduces the fundamentals and process of research in economics, including research design, literature review, data sciences, sampling, data analysis, and thesis/report writing.",
  objectives: [
    "Understand the research process followed in economics.",
    "Apply research techniques for the analysis of economic problems.",
    "Identify researchable issues in the economy.",
    "Develop basic skills in data collection, analysis, academic writing, and presentation."
  ],
  learningOutcomes: [
    "Identify economic problems and analyze them through the scientific process of empirical inquiry in economics.",
    "Understand how to conduct research on economic issues.",
    "Describe research questions and explore the strengths of different methods and techniques for addressing research problems.",
    "Apply different computational techniques to analyze data."
  ],
  chapters: [
    {
      number: 1,
      title: "Introduction",
      topics: [
        "Basic Concepts",
        "Definitions",
        "Terminologies"
      ]
    },
    {
      number: 2,
      title: "Research Types and Designs",
      topics: [
        "Research Types",
        "Advantages and Disadvantages of Different Research Types",
        "Research Designs",
        "Advantages and Disadvantages of Different Research Designs"
      ]
    },
    {
      number: 3,
      title: "Literature Review",
      topics: [
        "Formats of Literature Review",
        "Finding Research Journals",
        "Journal Rankings and Themes",
        "Review Styles: Summary of Individual Papers",
        "Thematic Review: Reviewing Multiple Papers under One Theme",
        "Identifying Research Gaps"
      ]
    },
    {
      number: 4,
      title: "Sampling",
      topics: [
        "Types of Sampling",
        "Methods of Sampling",
        "Determining Sample Size",
        "Handling Sampling Issues"
      ]
    },
    {
      number: 5,
      title: "Data Sciences",
      topics: [
        "Primary and Secondary Data",
        "Qualitative and Quantitative Data",
        "Cross-Sectional Data",
        "Time Series Data",
        "Panel Data"
      ]
    },
    {
      number: 6,
      title: "Data Analysis",
      topics: [
        "Descriptive Analysis",
        "Regression Analysis",
        "Data Visualization"
      ]
    },
    {
      number: 7,
      title: "Thesis and Report Writing",
      topics: [
        "Elements of a Thesis or Report",
        "Abstract",
        "Introduction",
        "Review of Literature",
        "Framework of Analysis",
        "Estimation",
        "Results and Discussion",
        "Conclusion",
        "Referencing Formats: APA, AMA, MLA, and Others",
        "Plagiarism and Its Outcomes for Researchers"
      ]
    }
  ]
},


{ code: "ECON 401",
  title: "General Equilibrium and Welfare Economics",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "ECON 201: Intermediate Microeconomics",
  description:
    "This course extends partial equilibrium analysis to general equilibrium, examining the simultaneous interaction of consumers, producers, and multiple markets. It covers exchange and production economies, resource allocation, Pareto efficiency, social choice, welfare measurement, and the fundamental theorems of welfare economics.",
  objectives: [
    "Provide an overview of how the overall economic system works.",
    "Introduce the basic concepts and techniques related to equilibrium in the overall economy.",
    "Explain the welfare characteristics of the overall economy.",
    "Introduce applications of general equilibrium theory."
  ],
  learningOutcomes: [
    "Understand the aggregation of individual preferences into aggregate preferences.",
    "Identify how several markets interact and work simultaneously.",
    "Apply general equilibrium theory to alternative economic structures."
  ],
  chapters: [
    {
      number: 1,
      title: "Introduction to General Equilibrium",
      topics: [
        "Complete Markets",
        "Spot Market versus Forward Market",
        "Partial versus General Equilibrium",
        "The Walrasian System",
        "Exchange Economy",
        "Production Economy"
      ]
    },
    {
      number: 2,
      title: "Exchange Economy",
      topics: [
        "General Equilibrium of Pure Exchange Economy",
        "The Edgeworth Box Diagram",
        "Offer Curves",
        "Existence, Uniqueness and Stability of Equilibrium",
        "Mathematical and Graphical Representation of General Equilibrium",
        "Pareto Efficiency in Exchange Economy",
        "Contract Curve",
        "Core in Exchange Economy",
        "Interaction between Equilibrium, Pareto Efficiency and Core"
      ]
    },
    {
      number: 3,
      title: "Production Economy",
      topics: [
        "General Equilibrium of Production and Consumption",
        "A Robinson Crusoe Economy: One Consumer and One Producer",
        "Equation of Contract Curve",
        "Production Possibility Frontier",
        "ISO Welfare Line",
        "Pareto Efficiency in Robinson Crusoe Economy",
        "General Equilibrium in the Two-Sector Model",
        "The Production Economy in Edgeworth Box: 2x2 Model",
        "Pareto Efficiency in 2x2x2 Economy",
        "General Equilibrium and Allocation of Resources",
        "Extension of the General Equilibrium Model to Any Number of Consumers, Producers and Factors"
      ]
    },
    {
      number: 4,
      title: "Application of General Equilibrium Theory",
      topics: [
        "Applications of General Equilibrium Theory",
        "Heckscher-Ohlin Theory of Trade",
        "Stolper-Samuelson Theorems",
        "Problems of the General Equilibrium Model"
      ]
    },
    {
      number: 5,
      title: "Welfare Economics",
      topics: [
        "Meaning of Welfare",
        "Measurement of Social Welfare",
        "Utility Possibility Set",
        "Social Welfare Function",
        "Pareto Optimality",
        "Theory of Social Choice",
        "Majority Rules",
        "Condorcet's Paradox",
        "Borda Count",
        "Arrow's Impossibility Theorem",
        "Maximization of Social Welfare",
        "Welfare Maximization and Perfect Competition",
        "First Fundamental Theorem of Welfare",
        "Second Fundamental Theorem of Welfare",
        "Monopoly",
        "Externalities",
        "Imperfect Information",
        "Public Goods",
        "Criticism, Extensions and Policy Implications"
      ]
    }
  ]
},


{ code: "ECON 421",
  title: "Econometrics of Time Series and Panel Data",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "ECON 321: Econometrics",
  description:
    "This course develops an understanding of nonlinear estimation techniques, simultaneous equation models, panel data models, dummy dependent variable models, and time-series analysis. It emphasizes econometric model building, empirical analysis, forecasting, estimation, and interpretation using real-world economic data.",
  objectives: [
    "Estimate and interpret nonlinear regression models.",
    "Understand issues related to the estimation of limited dependent variable and time-series models.",
    "Identify appropriate simultaneous equations techniques for estimation.",
    "Evaluate econometric analysis with respect to model choice, estimation methods, and interpretation."
  ],
  learningOutcomes: [
    "Apply appropriate tools for analyzing economic data.",
    "Interpret and critically evaluate estimates and outcomes of empirical analysis.",
    "Validate econometric models using elementary procedures."
  ],
  chapters: [
    {
      number: 1,
      title: "Nonlinear Regression Models",
      topics: [
        "Intrinsically Linear and Intrinsically Nonlinear Regression Models",
        "Estimation of Nonlinear Regression Models"
      ]
    },
    {
      number: 2,
      title: "Qualitative Response Regression Models",
      topics: [
        "The Nature of Qualitative Response Models",
        "The Linear Probability Model",
        "Applications of the Linear Probability Model",
        "The Logit Model",
        "Estimation of the Logit Model",
        "The Grouped Logit Model",
        "The Logit Model for Ungrouped or Individual Data",
        "The Probit Model",
        "Probit Estimation with Grouped Data",
        "The Probit Model for Ungrouped or Individual Data",
        "Logit and Probit Models",
        "The Tobit Model"
      ]
    },
    {
      number: 3,
      title: "Pool and Panel Data",
      topics: [
        "Why Panel Data Regression Models",
        "Estimation of Pooled Data Regression Models",
        "Common Intercept Method",
        "Fixed-Effects Model",
        "Least Squares Dummy Variables Approach",
        "Random-Effects Model",
        "Generalized Least Squares Approach",
        "Fixed-Effects Model versus Random-Effects Model",
        "Hausman Specification Test"
      ]
    },
    {
      number: 4,
      title: "Simultaneous Equation Models and Estimation Methods",
      topics: [
        "Simultaneous Equation Models",
        "Nature of Simultaneous Equations",
        "Examples of Simultaneous Equation Models from Economic Theory",
        "Inconsistency of OLS Estimators",
        "Identification Problem",
        "Unidentified, Exactly Identified and Overidentified Models",
        "Rules for Identification",
        "Simultaneous Equations Approach to Estimation",
        "Indirect Least Squares",
        "Two-Stage Least Squares",
        "Instrumental Variables",
        "Seemingly Unrelated Regression (SUR)",
        "Nature of SUR Equations",
        "Method of Generalized Least Squares"
      ]
    },
    {
      number: 5,
      title: "Time-Series Econometrics",
      topics: [
        "Stationarity",
        "Tests for Stationarity",
        "Transforming Non-Stationary Time Series",
        "ARMA and ARIMA Models",
        "Comparison of Forecasts Based on ARIMA and Regression Models",
        "Cointegration and Error Correction Models (ECM)",
        "ARCH and GARCH Models"
      ]
    }
  ]
},


{ code: "ECON 441",
  title: "Dynamic Optimization",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "ECON 341: Mathematical Economics",
  description:
    "This course extends Mathematical Economics I by applying advanced mathematical techniques to economic theory and models. It covers integral calculus, differential and difference equations, dynamic stability, and nonlinear programming, with applications to microeconomics and macroeconomics.",
  objectives: [
    "Introduce students to advanced mathematical techniques.",
    "Formulate, analyze, and apply mathematical models.",
    "Develop the ability to express economic ideas and theories in mathematical form.",
    "Enable students to handle economic models, interpret results, and solve complex problems.",
    "Use basic mathematical tools to analyze economic models, particularly univariate and multivariate optimization models."
  ],
  learningOutcomes: [
    "Acquire basic knowledge to solve economic issues using calculus and linear algebra.",
    "Understand the general framework of mathematical research, including the role of axioms, assumptions, and theorems.",
    "Solve economic problems using the mathematical methods covered in the course.",
    "Evaluate standard economic problems using mathematical techniques, including consumption decisions, production decisions, cost minimization, and simple multi-period decision-making.",
    "Demonstrate basic computational methods in calculus, algebra, and differential equations."
  ],
  chapters: [
    {
      number: 1,
      title: "Complex Numbers and Circular Functions",
      topics: [
        "Imaginary and Complex Numbers",
        "Complex Roots",
        "Circular Functions"
      ]
    },
    {
      number: 2,
      title: "Integral Calculus",
      topics: [
        "Comparative Dynamics and Integration",
        "Nature of Indefinite Integrals",
        "Rules of Integration and Operations",
        "Substitution Rule",
        "Integration by Parts",
        "Definite Integrals and Their Properties",
        "Definite Integrals and Area under a Curve",
        "Improper Integrals",
        "Economic Applications of Integrals",
        "Finding Total Functions from Marginal Functions",
        "Investment and Capital Formation",
        "Present Value of Cash Flow",
        "Present Value of a Perpetual Flow",
        "The Domar Growth Model"
      ]
    },
    {
      number: 3,
      title: "First-Order Differential Equations",
      topics: [
        "Meaning and Definition",
        "Homogeneous and Non-Homogeneous Cases",
        "Solutions of First-Order Linear Differential Equations",
        "Constant Coefficients and Constant Terms",
        "Variable Coefficients and Variable Terms",
        "Qualitative Approach",
        "Concept of Phase Diagrams",
        "Types of Time Paths",
        "Dynamic Stability of Equilibrium",
        "Exact Differential Equations: Solution and Verification",
        "Bernoulli Equation",
        "Separable Variables",
        "Economic Applications: Dynamics of Market Models",
        "Solow Growth Model"
      ]
    },
    {
      number: 4,
      title: "Higher-Order Differential Equations",
      topics: [
        "Solution and Verification of Second-Order Linear Differential Equations with Constant Coefficients and Constant Terms",
        "Dynamic Stability of Equilibrium",
        "Economic Applications: Market Models with Price Expectations",
        "Interaction of Inflation and Unemployment in Continuous Time"
      ]
    },
    {
      number: 5,
      title: "First-Order Difference Equations",
      topics: [
        "Meaning and Definition",
        "First-Order Linear Difference Equations",
        "Solution and Verification of Results",
        "Conditions for Dynamic Stability of Equilibrium",
        "Types of Time Paths",
        "Economic Applications: The Cobweb Model",
        "Market Model with Inventory",
        "Model with Price Ceiling",
        "Nonlinear Difference Equations",
        "Qualitative and Graphical Approach",
        "Phase Diagrams"
      ]
    },
    {
      number: 6,
      title: "Higher-Order Difference Equations",
      topics: [
        "Solution and Verification of Second-Order Linear Difference Equations with Constant Coefficients and Constant Terms",
        "Real and Imaginary Roots",
        "Distinct, Repeated and Complex Roots",
        "Convergence and Divergence of Time Paths",
        "Economic Applications: Models of Business Cycles",
        "Multiplier-Acceleration Interaction Model",
        "Inflation-Unemployment Model in Discrete Time",
        "Convergence and Schur's Theorem",
        "Solution of Simultaneous Difference Equations"
      ]
    },
    {
      number: 7,
      title: "Nonlinear Programming",
      topics: [
        "Nature of Nonlinear Programming",
        "Nonlinearities in Economics",
        "Kuhn-Tucker Conditions and Their Interpretation",
        "Kuhn-Tucker Sufficiency Theorem: Concave Programming",
        "Arrow-Enthoven Sufficiency Theorem: Quasi-Concave Programming",
        "Economic Applications: Utility Maximization",
        "Least-Cost Combination"
      ]
    }
  ]
},


{ code: "ECON 461",
  title: "Economic Growth",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "Nil",
  description:
    "This course explores theoretical developments in the analysis of economic growth and introduces current debates on evidence and policy relevant to the growth performance of both developed and developing economies.",
  objectives: [
    "Introduce the theories of economic growth.",
    "Understand issues and ongoing debates in development economics.",
    "Understand the mechanisms of economic success and failure."
  ],
  learningOutcomes: [
    "Understand the insights of the economic growth process.",
    "Solve and manipulate a variety of simple models in economic growth.",
    "Identify applications and limitations of various growth models."
  ],
  chapters: [
    {
      number: 1,
      title: "Introduction",
      topics: [
        "The Growth Game",
        "The Economics of Growth: Capital, Labor and Technology",
        "The Historical Record: Kuznets Characteristics of Modern Economic Growth",
        "The Limited Value of Historical Growth Experience: Differing Initial Conditions"
      ]
    },
    {
      number: 2,
      title: "Concepts and Methods of Growth Theory and Growth Accounting",
      topics: [
        "Introduction",
        "The Variables and Aggregation",
        "Saving and Investment",
        "Technology and the Economy",
        "Rates of Growth",
        "Steady Growth",
        "A Brief History of Modern Growth Theory"
      ]
    },
    {
      number: 3,
      title: "The Harrod-Domar Model of Economic Growth",
      topics: [
        "Introduction",
        "The Harrod Model",
        "The First Harrod Problem",
        "The Harrod Stability Condition",
        "Domar's Model of Growth",
        "Harrod and Domar: Some Comparisons"
      ]
    },
    {
      number: 4,
      title: "The Neoclassical/Solow-Swan Growth Model",
      topics: [
        "Introduction",
        "The Assumptions",
        "The Fundamental Equation of Neoclassical Economic Growth",
        "Fundamental Propositions of Neoclassical Economic Growth"
      ]
    },
    {
      number: 5,
      title: "Two-Sector Models of Economic Growth",
      topics: [
        "Uzawa's Two-Sector Growth Model",
        "The Fel'dman Model of Growth"
      ]
    },
    {
      number: 6,
      title: "The Cambridge Critics",
      topics: [
        "The Capital Controversy",
        "The Kaldor Model",
        "The Pasinetti Model"
      ]
    },
    {
      number: 7,
      title: "Optimal Growth, Dynamic Efficiency and Welfare",
      topics: [
        "The Golden Rule of Accumulation",
        "Optimal Growth: Concepts and Problems",
        "The Keynes-Ramsey Rule"
      ]
    },
    {
      number: 8,
      title: "Theory and Models of Endogenous Growth",
      topics: [
        "Human Capital Model",
        "Research and Development Model"
      ]
    }
  ]
},


{ code: "ECON 462",
  title: "Issues in Pakistan Economy",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "Nil",
  description:
    "This course provides an overview of the economic issues of Pakistan. It begins with national income accounts and examines the major sectors of the economy, including agriculture, industry, fiscal and monetary policy, public and external debt, trade, and the social sector. It also highlights major challenges such as poverty, inflation, unemployment, energy crises, and circular debt.",
  objectives: [
    "Develop familiarity with the key features of socioeconomic problems and their solutions in Pakistan.",
    "Understand the emergence and development of economic issues in Pakistan.",
    "Analyze programs and policies dealing with economic issues in Pakistan."
  ],
  learningOutcomes: [
    "Identify the challenges facing the economy of Pakistan.",
    "Understand the problems of the economy of Pakistan.",
    "Develop knowledge about the state of Pakistan's economy."
  ],
  chapters: [
    {
      number: 1,
      title: "Quick Review of National Income Accounts",
      topics: [
        "GDP: Nominal and Real",
        "Gross National Product (GNP)",
        "Measures of Inflation and Employment",
        "Measures of Social Welfare",
        "Beyond GDP",
        "Basic Needs Approach",
        "Human Development Index (HDI) Approach"
      ]
    },
    {
      number: 2,
      title: "Review of Alternative Models of Economic Management",
      topics: [
        "Markets or Liberal Capitalism",
        "Socialism or State Capitalism",
        "Social Democracy or Mixed Economy",
        "Islamic Economics or Islamic Capitalism",
        "Pakistan's Models of Economic Management"
      ]
    },
    {
      number: 3,
      title: "Agricultural Sector of Pakistan",
      topics: [
        "1947–1958: The Neglected Agriculture Sector",
        "The Green Revolution and Its Impacts",
        "Evaluation of the Green Revolution as a Development Strategy",
        "Critical Analysis of Land Reforms in Pakistan",
        "Pakistan's Agricultural Sector: Historical Perspectives and Implications"
      ]
    },
    {
      number: 4,
      title: "Industrial Sector of Pakistan",
      topics: [
        "Composition of the Manufacturing Sector",
        "Process of Industrialization from 1947–1958",
        "The Development Decade of Ayub: 1958–1968",
        "The Experimental Regime of Bhutto: 1972–1977",
        "Zia Regime and Back to the Basics: 1977–1988",
        "Industry after the Structural Adjustment Program: 1988 Onwards",
        "Industrial Development in Pakistan: Factors and Development Programs"
      ]
    },
    {
      number: 5,
      title: "Fiscal and Monetary Policies and Inflation in Pakistan",
      topics: [
        "Fiscal Developments",
        "Structure and Trends in Revenue",
        "Structure of Expenditures and Trends of Fiscal Deficit",
        "Financing of Fiscal Deficit",
        "New NFC Award and Medium-Term Budgetary Framework",
        "Monetary Policy Management and Inflation in Pakistan",
        "Understanding Monetary Data",
        "Monetary Management",
        "Financial Sector Reforms",
        "Salient Features of the Banking Sector",
        "Inflation and Its Causes in Pakistan"
      ]
    },
    {
      number: 6,
      title: "Public and External Debts in Pakistan",
      topics: [
        "Difference between Public and External Debt",
        "Is Debt Creation Always Bad?",
        "Concerns Regarding Pakistan's Fiscal Deficit",
        "Reforms to Bring Debt under Control"
      ]
    },
    {
      number: 7,
      title: "Structural Adjustment Program (SAP) and Pakistan",
      topics: [
        "Globalization and Export of Development Thinking",
        "Composition of the Structural Adjustment Program",
        "Implementation of SAP in Pakistan",
        "Evaluation of the Results of SAP",
        "Did Pakistan Need to Adopt SAP?",
        "Why Does Pakistan Adopt IMF Programs?"
      ]
    },
    {
      number: 8,
      title: "Performance of Pakistan on the Foreign Economic Front",
      topics: [
        "Understanding Balance of Payments (BOP) Accounts",
        "Trends in Balance of Payments",
        "Composition of Exports and Imports",
        "Historical Directions of Pakistan's Trade Policy Regimes",
        "Impacts of Structural Adjustment Program on Trade Policy",
        "Dealing with Globalization and WTO",
        "Impacts of Globalization on Poverty and Other Socioeconomic Indicators in Pakistan",
        "Exchange Rate Regimes in Pakistan",
        "The Weakening Currency of Pakistan",
        "Why Can't Muslims Adopt a Common Currency?"
      ]
    },
    {
      number: 9,
      title: "Social Sector in Pakistan",
      topics: [
        "Health Sector and Its Issues",
        "Education and Its Issues",
        "Gender Inequality",
        "Regional Inequalities",
        "Structure of Population",
        "Population: Asset or Liability?",
        "Urbanization and Housing Problems",
        "Infrastructure Development",
        "Poverty and Income Distribution",
        "Measurement Issues of Poverty and Income Inequality",
        "Trends in Poverty and Income Distribution",
        "Implications of Poverty and Income Disparity",
        "Growth and Poverty",
        "Analysis of Poverty Alleviation Strategies"
      ]
    },
    {
      number: 10,
      title: "Recent Challenges Facing Pakistan Economy",
      topics: [
        "Law and Order Situation",
        "Energy Crises",
        "Rising Circular Debt"
      ]
    }
  ]
},


{ code: "ECON 491",
  title: "Islamic Economics",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "Nil",
  description:
    "This course examines the principles of Islamic economics as an alternative framework for understanding human wellbeing and economic activity. It compares conventional economic systems with Islamic economic principles and explores the role of values, factors of production, prohibition of interest, Islamic financial contracts, financing methods, and efforts to Islamize contemporary economic and financial institutions.",
  objectives: [
    "Introduce the basic concepts and principles of Islamic economics.",
    "Enable students to conduct comparative analysis of different economic systems.",
    "Develop an understanding of the role of values in the economy.",
    "Explain the theories and concepts of the Shariah-compliant financial system in an Islamic economy.",
    "Evaluate efforts undertaken in Pakistan and other Islamic countries by the state and private sector to reorganize the economy according to the universal principles of Shariah.",
    "Outline the challenges involved in transforming a contemporary interest-based economy into an interest-free economy."
  ],
  learningOutcomes: [
    "Differentiate between the major characteristics of conventional economic systems, including capitalism and communism/socialism, and an economic system based on the fundamental principles of Islam.",
    "Understand the conditions required for a just, well-balanced, stable, and growing economy from an Islamic perspective.",
    "Understand the Islamic principles governing the Islamic financial system."
  ],
  chapters: [
    {
      number: 1,
      title: "Definitions and Basics",
      topics: [
        "Definitions, Concepts and Terminologies",
        "Brief History of Islamic Economics",
        "Rationale for Islamic Economics",
        "Islamic Economic System",
        "Sources of Islamic Laws",
        "The Holy Qur'an",
        "Sunnah and Hadith",
        "Ijma",
        "Ijtihad, Qiyas and Reason"
      ]
    },
    {
      number: 2,
      title: "Islam and Other Economic Systems",
      topics: [
        "Introduction",
        "Capitalism",
        "Socialism",
        "Communism",
        "Mixed Economic System",
        "Comparison and Contrast of Economic Systems"
      ]
    },
    {
      number: 3,
      title: "Islamic Economics",
      topics: [
        "Defining Islamic Economics",
        "Principles of Islamic Economics",
        "Consumer Behavior",
        "Basic Values of the Islamic Economic System",
        "Philanthropic and Other-Regarding Behavior"
      ]
    },
    {
      number: 4,
      title: "Factors of Production",
      topics: [
        "Land as a Factor of Production",
        "Land Tenure System in Islam",
        "Place of Capital in the Islamic Socioeconomic Setup",
        "Labour-Capital Relationship and Islam",
        "Rent and Wages in Islam",
        "Islamic Values and Work Life"
      ]
    },
    {
      number: 5,
      title: "Interest, Its Prohibitions and Classifications",
      topics: [
        "Riba and Interest: Definitions and Types",
        "Riba in the Qur'an",
        "Riba in Hadith",
        "Commercial Interest and Usury",
        "Implications of Interest"
      ]
    },
    {
      number: 6,
      title: "Islamic Financial System",
      topics: [
        "Islamic Contracts",
        "Islamic Modes of Financing",
        "Banking in Islam"
      ]
    },
    {
      number: 7,
      title: "Financial System in Islamic Economy",
      topics: [
        "Applications of Islamic Financing",
        "Project Financing",
        "Working Capital Financing",
        "Import Financing",
        "Export Financing"
      ]
    },
    {
      number: 8,
      title: "Islamization of Economy",
      topics: [
        "Pre-Modern Muslim Thought on Economics",
        "Development of Islamic Economics as an Academic Discipline",
        "Achievements and Challenges",
        "Islamization of Financial Institutions in Pakistan",
        "Achievements, Problems and Prospects"
      ]
    },
    {
      number: 9,
      title: "Case Studies",
      topics: [
        "Islamic Financial Institutions: Banks and Insurance",
        "Islamization of Economy in at Least Two Countries"
      ]
    },
    {
      number: 10,
      title: "Emerging Trends and Recent Developments",
      topics: [
        "Emerging Trends in Islamic Economics",
        "Recent Developments"
      ]
    }
  ]
},


{ code: "ECON 402",
  title: "Game Theory",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "ECON 201: Intermediate Microeconomics",
  description:
    "This course introduces the economic study of strategic interactions, where individual decisions depend on the actions of other people. It develops game-theoretic tools and techniques and examines their applications to economic problems and everyday life, including bargaining, auctions, and mechanism design.",
  objectives: [
    "Explain how traditional decision-making differs from strategic interaction.",
    "Introduce the basic concepts and techniques related to strategic interaction.",
    "Demonstrate applications of game theory, including bargaining, auctions, and mechanism design."
  ],
  learningOutcomes: [
    "Understand how to transform a strategic interaction into a game.",
    "Identify equilibrium outcomes in strategic interactions.",
    "Apply game theory concepts to real-life strategic interactions."
  ],
  chapters: [
    {
      number: 1,
      title: "Principles and Basic Concepts of Game Theory",
      topics: [
        "Introduction: Basic Concepts",
        "Static Games of Complete Information",
        "Strategic Games: Simultaneous Games with Pure and Discrete Strategies",
        "Pure Strategy Nash Equilibrium",
        "Pure versus Behavioral Strategies",
        "Common Knowledge of Rationality",
        "Dominant and Dominated Strategies",
        "Iterative Elimination of Dominated Strategies",
        "Correlated Equilibrium",
        "Multiple Nash Equilibria",
        "Pareto Optimality",
        "Existence of Nash Equilibrium",
        "Static Games of Complete but Imperfect Information",
        "Simultaneous Games with Continuous and Mixed Strategies",
        "Non-Existence of a Pure Strategy Equilibrium",
        "Mixed Strategy Nash Equilibrium",
        "Dynamic Games of Complete Information",
        "Sequential Games: Extensive Form Representation",
        "Theory of Backward Induction",
        "Sequential Rationality and Backward Induction",
        "Subgame Perfect Nash Equilibrium (SPE)",
        "Critique of Backward Induction and Subgame Perfection",
        "Dynamic Games of Complete but Imperfect Information",
        "Subgames and Subgame Perfect Nash Equilibrium"
      ]
    },
    {
      number: 2,
      title: "Advanced Concepts of Game Theory",
      topics: [
        "Static Games of Incomplete Information",
        "Static Bayesian Games and Bayesian Nash Equilibrium",
        "Examples of Bayesian Equilibrium",
        "Dynamic Games of Incomplete Information",
        "Perfect Bayesian Equilibrium",
        "Signaling Games",
        "Repeated Games",
        "Finitely Repeated Games with Several Static Equilibria",
        "Infinitely Repeated Games",
        "Infinite Horizon Equilibria",
        "Folk Theorem"
      ]
    },
    {
      number: 3,
      title: "Applications of Game Theory",
      topics: [
        "Industrial Organization",
        "Cournot Model of Duopoly",
        "Cournot Competition under Asymmetric Information",
        "Providing a Public Good under Incomplete Information",
        "Bertrand Model of Duopoly",
        "The Problem of Commons",
        "Stackelberg Model of Duopoly",
        "Bargaining",
        "Rubinstein Model of Bargaining",
        "Uniqueness of Infinite Horizon Equilibria",
        "Comparative Statics",
        "Auctions",
        "Theory of Auctions and Competitive Bidding"
      ]
    }
  ]
},


{ code: "ECON 403",
  title: "Industrial Organization",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "ECON 201: Intermediate Microeconomics",
  description:
    "This applied microeconomics course examines the behavior of firms in markets, focusing on strategic interactions. It studies the determinants of market structure, firms' pricing decisions, strategic interactions among firms, and the effects of market structure on price and non-price dimensions.",
  objectives: [
    "Describe the basic models of interacting firms.",
    "Solve analytical problems relating to industrial organization.",
    "Study the rationale for government intervention in markets."
  ],
  learningOutcomes: [
    "Apply strategic concepts to analyze firms' and market behavior.",
    "Identify different strategic environments and discuss their welfare implications.",
    "Analyze basic antitrust and regulatory policy issues.",
    "Execute a research-based project."
  ],
  chapters: [
    {
      number: 1,
      title: "Monopoly Power and Practice",
      topics: [
        "Price Discrimination",
        "Product Variety and Quality"
      ]
    },
    {
      number: 2,
      title: "Game Theory and Oligopoly Markets",
      topics: [
        "Static Games and Cournot Competition",
        "Dynamic Games",
        "First and Second Movers"
      ]
    },
    {
      number: 3,
      title: "Anticompetitive Strategies",
      topics: [
        "Limit Pricing and Entry Deterrence",
        "Price-Fixing and Repeated Games"
      ]
    },
    {
      number: 4,
      title: "Contractual Relations between Firms",
      topics: [
        "Horizontal Mergers",
        "Vertical and Conglomerate Mergers"
      ]
    },
    {
      number: 5,
      title: "Non-Price Competition",
      topics: [
        "Advertising, Market Power, and Information",
        "Research and Development"
      ]
    },
    {
      number: 6,
      title: "New Developments in Industrial Organization",
      topics: [
        "Network Issues",
        "Auctions and Auction Markets"
      ]
    }
  ]
},


{ code: "ECON 404",
  title: "Behavioral Economics",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "ECON 201: Intermediate Microeconomics",
  description:
    "Behavioral economics extends traditional economics by incorporating insights into human behavior derived from psychology, sociology, and neuroscience. It examines judgment biases, framing effects, loss aversion, anchoring, preference reversals, fairness, reciprocity, and social preferences. Applications to microeconomics and macroeconomics, along with experimental research methods, are also considered.",
  objectives: [
    "Understand how behavioral economics extends traditional economics by incorporating insights into human behavior derived from psychology, sociology, and neuroscience."
  ],
  learningOutcomes: [
    "Explain behavioral patterns uncovered in behavioral economics.",
    "Explain techniques used by behavioral economics to create knowledge.",
    "Evaluate the contribution of behavioral economics to economic knowledge.",
    "Synthesize and contrast recently developed knowledge in behavioral economics with traditional economics."
  ],
  chapters: [
    {
      number: 1,
      title: "Introduction",
      topics: [
        "Introduction to Behavioral Economics"
      ]
    },
    {
      number: 2,
      title: "The Endowment Effect",
      topics: [
        "The Endowment Effect"
      ]
    },
    {
      number: 3,
      title: "Prospect Theory, Loss Aversion and Mental Accounting",
      topics: [
        "Prospect Theory",
        "Loss Aversion",
        "Mental Accounting"
      ]
    },
    {
      number: 4,
      title: "The Equity Premium Puzzle",
      topics: [
        "The Equity Premium Puzzle"
      ]
    },
    {
      number: 5,
      title: "Choosing the Reference Standard",
      topics: [
        "Choosing the Reference Standard"
      ]
    },
    {
      number: 6,
      title: "Visceral Influences",
      topics: [
        "Visceral Influences"
      ]
    },
    {
      number: 7,
      title: "Neuroeconomics",
      topics: [
        "Neuroeconomics"
      ]
    },
    {
      number: 8,
      title: "Present Biases",
      topics: [
        "Present Biases"
      ]
    },
    {
      number: 9,
      title: "Inequity Aversion",
      topics: [
        "Inequity Aversion"
      ]
    },
    {
      number: 10,
      title: "Self-Serving Bias and Bargaining Impasse",
      topics: [
        "Self-Serving Bias",
        "Bargaining Impasse"
      ]
    },
    {
      number: 11,
      title: "Identity",
      topics: [
        "Identity"
      ]
    },
    {
      number: 12,
      title: "Reciprocity and Wage Rigidity",
      topics: [
        "Reciprocity",
        "Wage Rigidity"
      ]
    },
    {
      number: 13,
      title: "Happiness",
      topics: [
        "Happiness"
      ]
    },
    {
      number: 14,
      title: "Incentives, Punishment and Behavior",
      topics: [
        "Incentives",
        "Punishment",
        "Behavior"
      ]
    },
    {
      number: 15,
      title: "Conclusion",
      topics: [
        "Conclusion"
      ]
    }
  ]
},


{ code: "ECON 405",
  title: "Experimental Economics",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "ECON 201: Intermediate Microeconomics",
  description:
    "This course introduces experimental methods in economics and presents key findings from laboratory experiments. Students participate in experiments, study the theories underlying experimental games, and analyze experimental data. By comparing actual individual behavior with theoretical predictions, the course develops an understanding of behavior in different markets.",
  objectives: [
    "Introduce experimental methods as applied in economics.",
    "Analyze possible differences between economic theory and actual behavior.",
    "Understand the importance of data generated through experiments."
  ],
  learningOutcomes: [
    "Understand the relationship between economic theory and actual behavior.",
    "Develop the ability to design experiments for testing theories.",
    "Understand data generated through experiments."
  ],
  chapters: [
    {
      number: 1,
      title: "Introduction to Experimental Economics",
      topics: [
        "Introduction to Experimental Economics"
      ]
    },
    {
      number: 2,
      title: "Markets, Institutions and Invisible Hand Theory",
      topics: [
        "Markets and Institutions",
        "Invisible Hand Theory"
      ]
    },
    {
      number: 3,
      title: "Market Experiments",
      topics: [
        "Market Experiments"
      ]
    },
    {
      number: 4,
      title: "Asset Markets and Price Bubbles",
      topics: [
        "Asset Markets",
        "Price Bubbles"
      ]
    },
    {
      number: 5,
      title: "Market Failure due to Unraveling: Lemons and Matching Markets",
      topics: [
        "Market Failure due to Unraveling",
        "Lemons",
        "Matching Markets"
      ]
    },
    {
      number: 6,
      title: "Bargaining and Behavioral Labor Economics",
      topics: [
        "Bargaining",
        "Behavioral Labor Economics"
      ]
    },
    {
      number: 7,
      title: "Public Goods and Enforcement of Cooperation",
      topics: [
        "Public Goods",
        "Enforcement of Cooperation"
      ]
    },
    {
      number: 8,
      title: "Designing an Experiment",
      topics: [
        "Designing an Experiment"
      ]
    },
    {
      number: 9,
      title: "Behavioral Game Theory",
      topics: [
        "Behavioral Game Theory"
      ]
    },
    {
      number: 10,
      title: "Auctions",
      topics: [
        "Auctions"
      ]
    },
    {
      number: 11,
      title: "Decision Making and Risk",
      topics: [
        "Decision Making",
        "Risk"
      ]
    }
  ]
},


{ code: "ECON 411",
  title: "Monetary Policy",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "ECON 211: Intermediate Macroeconomics",
  description:
    "This course examines the goals of monetary policy in developed and developing countries. It uses contemporary macroeconomic theory to explain what monetary policy can achieve, studies the instruments available to monetary authorities, and evaluates alternative approaches to implementing monetary policy.",
  objectives: [
    "Outline the goals of monetary policy.",
    "Review the instruments available to central banks for achieving monetary policy goals.",
    "Provide an overview of the implementation of monetary policy in practice."
  ],
  learningOutcomes: [
    "Outline and provide a detailed justification of the main goals of monetary policy.",
    "Evaluate the ability of different monetary policy instruments to achieve these goals.",
    "Review and assess the experience of different economies in conducting monetary policy.",
    "Explain the difficulties in designing optimal monetary policy and assess alternative solutions to these problems."
  ],
  chapters: [
    {
      number: 1,
      title: "Introduction",
      topics: [
        "Introduction to Monetary Policy"
      ]
    },
    {
      number: 2,
      title: "Rules versus Discretion",
      topics: [
        "Rules versus Discretion in Monetary Policy"
      ]
    },
    {
      number: 3,
      title: "Evolution of Monetary Policy",
      topics: [
        "Evolution of Monetary Policy"
      ]
    },
    {
      number: 4,
      title: "Goals of Monetary Policy",
      topics: [
        "Goals of Monetary Policy"
      ]
    },
    {
      number: 5,
      title: "Monetary Policy Targets: Intermediate and Operational",
      topics: [
        "Intermediate Targets",
        "Operational Targets"
      ]
    },
    {
      number: 6,
      title: "Tools of Monetary Policy",
      topics: [
        "Tools of Monetary Policy"
      ]
    },
    {
      number: 7,
      title: "Transmission Mechanism",
      topics: [
        "Monetary Policy Transmission Mechanism"
      ]
    },
    {
      number: 8,
      title: "Overview of Monetary Policy in Pakistan",
      topics: [
        "Present Monetary Policy in Pakistan",
        "Historical Monetary Policy in Pakistan"
      ]
    }
  ]
},


{ code: "ECON 412",
  title: "Fiscal Policy",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "ECON 313: Public Finance",
  description:
    "This course equips students with theoretical and analytical understanding of fiscal policy. It examines fiscal interventions and their impact on macroeconomic variables, public choice models, fiscal deficits, fiscal federalism, fiscal policy in an Islamic economy, and coordination between monetary and fiscal policy.",
  objectives: [
    "Understand the rationale of government interventions.",
    "Develop understanding of issues related to fiscal policy."
  ],
  learningOutcomes: [
    "Understand the scope of fiscal policy issues.",
    "Acquire knowledge of analytical details in assessing policy impacts.",
    "Understand the fiscal policy mechanism of Pakistan."
  ],
  chapters: [
    {
      number: 1,
      title: "Fiscal Policy in Equilibrium Models",
      topics: ["Fiscal Policy in Equilibrium Models"]
    },
    {
      number: 2,
      title: "Goals of Macro-Economic Policy",
      topics: ["Goals of Macro-Economic Policy"]
    },
    {
      number: 3,
      title: "Political Economy of Budget Deficits",
      topics: ["Political Economy of Budget Deficits"]
    },
    {
      number: 4,
      title: "Tax Smoothing",
      topics: ["Tax Smoothing"]
    },
    {
      number: 5,
      title: "Fiscal Policy Instruments as Automatic Stabilizers",
      topics: ["Fiscal Policy Instruments as Automatic Stabilizers"]
    },
    {
      number: 6,
      title: "Deficits and Interest Rate",
      topics: ["Deficits and Interest Rate"]
    },
    {
      number: 7,
      title: "Government Budget Constraint",
      topics: ["Government Budget Constraint"]
    },
    {
      number: 8,
      title: "Ricardian Approach to Budget Deficits",
      topics: ["Ricardian Approach to Budget Deficits"]
    },
    {
      number: 9,
      title: "Fiscal Sustainability",
      topics: ["Fiscal Sustainability"]
    },
    {
      number: 10,
      title: "Fiscal Decentralization",
      topics: ["Fiscal Decentralization"]
    },
    {
      number: 11,
      title: "Third World Debt Crisis",
      topics: ["Third World Debt Crisis"]
    },
    {
      number: 12,
      title: "Fiscal Policy and Long-Run Economic Growth",
      topics: ["Fiscal Policy and Long-Run Economic Growth"]
    },
    {
      number: 13,
      title: "Fiscal Policy in Pakistan",
      topics: ["Fiscal Policy in Pakistan"]
    },
    {
      number: 14,
      title: "Fiscal Policy and Resource Allocation in Islam",
      topics: ["Fiscal Policy and Resource Allocation in Islam"]
    }
  ]
},


{ code: "ECON 413",
  title: "Cost Benefit Analysis",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "Nil",
  description:
    "This course explains the phases of the project cycle and examines cash flows and benefits from the perspective of society as a whole. It emphasizes economic analysis rather than conducting only the financial analysis of a project.",
  objectives: [
    "Understand the principles of Cost Benefit Analysis (CBA) and project appraisal, with special emphasis on economic analysis.",
    "Provide introductory knowledge for undertaking project appraisal exercises independently."
  ],
  learningOutcomes: [
    "Understand the rationale of Cost Benefit Analysis.",
    "Differentiate between financial and economic analysis.",
    "Conduct cost and benefit analysis of a project."
  ],
  chapters: [
    {
      number: 1,
      title: "Introduction",
      topics: [
        "Rationale of a Project",
        "Cost Benefit Analysis"
      ]
    },
    {
      number: 2,
      title: "Project Cycle",
      topics: [
        "Identification",
        "Feasibility Report",
        "Preparation",
        "Appraisal",
        "Implementation",
        "Evaluation"
      ]
    },
    {
      number: 3,
      title: "Project Identification",
      topics: [
        "Sources of Project Identification",
        "Steps of Project Identification"
      ]
    },
    {
      number: 4,
      title: "Feasibility Report and Project Planning",
      topics: [
        "Dimensions of a Feasibility Study",
        "Problems in Project Preparation",
        "Linking Projects to Resources"
      ]
    },
    {
      number: 5,
      title: "Project Appraisal",
      topics: [
        "Purpose of Project Appraisal",
        "Technical, Managerial, Commercial, Financial and Economic Aspects",
        "Economic Analysis",
        "Pricing of Inputs and Outputs",
        "Identification and Discounting of Costs and Benefits",
        "Undiscounted and Discounted Appraisal Techniques",
        "Sensitivity Analysis"
      ]
    },
    {
      number: 6,
      title: "Project Approval",
      topics: ["Rules of Project Approval"]
    },
    {
      number: 7,
      title: "Project Implementation",
      topics: [
        "Monitoring Indicators",
        "Kinds of Monitoring",
        "Monitoring and Reviewing Techniques"
      ]
    },
    {
      number: 8,
      title: "Project Evaluation",
      topics: [
        "Significance and Purpose of Evaluation",
        "Types of Evaluation",
        "Indicators of Evaluation"
      ]
    }
  ]
},


{ code: "ECON 414",
  title: "Economics of Regulations and Competitive Policy",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "Nil",
  description:
    "This course examines the economic theories, concepts and techniques underpinning competition policy, competition law and enforcement. It explores how competition laws govern businesses and influence the operation of firms and the economic performance of nations.",
  objectives: [
    "Develop critical awareness of competition law and its economic foundations.",
    "Build foundational knowledge relevant to careers in competition law, regulatory bodies, business management and compliance."
  ],
  learningOutcomes: [
    "Understand the basic principles of competition law and their use in analysing anti-competitive behaviour and regulating markets.",
    "Develop foundational knowledge of the historical origins and development of competition systems, policy objectives and the role of economics in competition law.",
    "Develop cognitive and technical skills to independently and critically analyse and apply economic concepts relevant to competition law.",
    "Apply acquired knowledge with autonomy and judgement, demonstrating the importance of competition law compliance and consumer protection."
  ],
  chapters: [
    {
      number: 1,
      title: "Introduction to Economic Regulation",
      topics: ["Introduction to Economic Regulation"]
    },
    {
      number: 2,
      title: "Rationale for Regulation and Competition Policies",
      topics: ["Rationale for Regulation and Competition Policies"]
    },
    {
      number: 3,
      title: "History of Competition in Pakistan",
      topics: [
        "History of Competition in Pakistan",
        "Monopolies and Restrictive Trade Practices (MRTPO) Ordinance, 1970",
        "Competition Act, 2010"
      ]
    },
    {
      number: 4,
      title: "Market Power and Natural Monopoly",
      topics: [
        "Market Power",
        "Theory and Regulation of Natural Monopoly"
      ]
    },
    {
      number: 5,
      title: "Abuse of Dominant Position",
      topics: [
        "Limiting Production and Sales",
        "Unreasonable Increase in Price",
        "Urea-Fertiliser Case",
        "Unfair Trading Conditions",
        "Price Discrimination",
        "Tie-ins",
        "Predatory Pricing",
        "Boycotting or Excluding Undertakings"
      ]
    },
    {
      number: 6,
      title: "Assessing the Existence of a Dominant Position",
      topics: [
        "Defining the Relevant Market",
        "Assessing Market Shares"
      ]
    },
    {
      number: 7,
      title: "Cartel Agreements",
      topics: [
        "Types of Markets Prone to Cartelisation",
        "Typical Features of a Cartel Agreement",
        "Price Fixing",
        "Prosecuting Cartels",
        "Tools Available to CCP under Competition Act, 2010",
        "Leniency and Reward Payment Regulations"
      ]
    },
    {
      number: 8,
      title: "Mergers",
      topics: [
        "Horizontal Mergers",
        "Vertical Mergers",
        "Conglomerate Mergers",
        "Anti-Competitive Effects of Each Type of Merger",
        "Merger Review Process"
      ]
    },
    {
      number: 9,
      title: "Pro-Competitive and Anti-Competitive Agreements",
      topics: [
        "Distinguishing Between Pro-Competitive and Anti-Competitive Agreements"
      ]
    },
    {
      number: 10,
      title: "Regulation of Potentially Competitive Markets",
      topics: ["Regulation of Potentially Competitive Markets"]
    },
    {
      number: 11,
      title: "Franchise Bidding",
      topics: ["Franchise Bidding"]
    },
    {
      number: 12,
      title: "Public Enterprise",
      topics: ["Public Enterprise"]
    },
    {
      number: 13,
      title: "Deceptive Marketing",
      topics: ["Deceptive Marketing"]
    },
    {
      number: 14,
      title: "Compliance with Competition Law",
      topics: [
        "Compliance with Competition Law",
        "International Trends"
      ]
    },
    {
      number: 15,
      title: "Contemporary Issues in Competition Policy",
      topics: [
        "Contemporary Issues in Competition Policy",
        "Extending the Frontiers of Competition"
      ]
    }
  ]
},


{ code: "ECON 451",
  title: "Trade and Development",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "ECON 351: International Economics",
  description:
    "This course covers major issues facing developing economies in a global environment and introduces students to current policy debates concerning trade and development.",
  objectives: [
    "Study the linkage between trade and development.",
    "Understand current policy debates underlying trade and development issues.",
    "Understand the regulatory framework governing international trade."
  ],
  learningOutcomes: [
    "Understand the linkage between trade and development.",
    "Understand major issues of trade and development.",
    "Understand the international context of trade and development."
  ],
  chapters: [
    {
      number: 1,
      title: "Comparative Advantage, Trade and Protection",
      topics: ["Comparative Advantage", "Trade and Protection"]
    },
    {
      number: 2,
      title: "Trade in Goods and Technology Transfer",
      topics: ["Trade in Goods", "Technology Transfer"]
    },
    {
      number: 3,
      title: "Pathways to Growth and Role of Trade",
      topics: ["Pathways to Growth", "Role of Trade"]
    },
    {
      number: 4,
      title: "Global Economic Crises and Their Impact on Trade and Development",
      topics: [
        "Global Economic Crises",
        "Impact on Trade and Development"
      ]
    },
    {
      number: 5,
      title: "Private Foreign Direct Investment in Developing Countries",
      topics: ["Private Foreign Direct Investment in Developing Countries"]
    },
    {
      number: 6,
      title: "Trade in Goods and Services and Financial Development",
      topics: [
        "Trade in Goods and Services",
        "Financial Development"
      ]
    },
    {
      number: 7,
      title: "Role of Intellectual Property Rights in Trade Development",
      topics: ["Role of Intellectual Property Rights in Trade Development"]
    },
    {
      number: 8,
      title: "Political Economy of Outward Dependency and Impact of Trade on Poverty",
      topics: [
        "Political Economy of Outward Dependency",
        "Impact of Trade on Poverty"
      ]
    },
    {
      number: 9,
      title: "Welfare Effect of Trade Surplus and Trade Deficit",
      topics: [
        "Welfare Effect of Trade Surplus",
        "Welfare Effect of Trade Deficit"
      ]
    },
    {
      number: 10,
      title: "Role of WTO and UNCTAD in Trade and Development",
      topics: [
        "Role of WTO",
        "Role of UNCTAD",
        "Trade and Development"
      ]
    }
  ]
},


{ code: "ECON 452",
  title: "International Finance",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "ECON 351: International Economics",
  description:
    "This course introduces the main concepts and theories of international finance and illustrates them through real-world applications. It covers international economic interactions among sovereign states, balance of payments, exchange rates and their determination, foreign exchange markets, open economy macroeconomics, policy adjustment, and the role of monetary and fiscal policies in open economies.",
  objectives: [
    "Understand three important and related macroeconomic issues: exchange rates, capital flows and balance of payments.",
    "Introduce and critically evaluate the main economic theories, models and empirical work in key areas of international finance.",
    "Apply analytical tools to understand relevant economic developments and policy issues in the global economy."
  ],
  learningOutcomes: [
    "Understand basic international finance terminology and concepts, including balance of payments, exchange rates and foreign exchange markets.",
    "Illustrate and explain the working of foreign exchange markets, including spot and forward markets.",
    "Analyze modern and traditional theories of exchange rate and balance of payments determination.",
    "Evaluate open economy models used to address internal and external disequilibrium simultaneously, including the Swan and Mundell-Fleming models.",
    "Critically evaluate claims made by politicians and policymakers regarding the welfare effects of financial proposals."
  ],
  chapters: [
    {
      number: 1,
      title: "Introduction to International Finance",
      topics: [
        "Balance of Payments",
        "Foreign Exchange Rate and Market",
        "Arbitrage",
        "Hedging",
        "Foreign Bonds",
        "Euro-bonds",
        "Speculation"
      ]
    },
    {
      number: 2,
      title: "Balance of Payments and Its Accounts",
      topics: [
        "Description of Balance of Payments",
        "Current Account",
        "Capital Account",
        "Official Reserve Account"
      ]
    },
    {
      number: 3,
      title: "Foreign Exchange Markets",
      topics: [
        "Spot Market",
        "Forward Market",
        "Forward Premium and Discount"
      ]
    },
    {
      number: 4,
      title: "Interest Arbitrage and Efficiency of Foreign Exchange Markets",
      topics: [
        "Covered Interest Arbitrage",
        "Uncovered Interest Arbitrage",
        "Covered Interest Arbitrage Parity Line and Margin"
      ]
    },
    {
      number: 5,
      title: "Modern Theories of Exchange Rate and Balance of Payments Determination",
      topics: [
        "Purchasing Power Parity",
        "Monetary Approach to Balance of Payments",
        "Portfolio Balance Model"
      ]
    },
    {
      number: 6,
      title: "Traditional Theories of Balance of Payments",
      topics: [
        "Price Adjustment Mechanism",
        "Elasticity Approach to Balance of Payments",
        "Income Adjustment Mechanism",
        "Absorption Approach to Balance of Payments"
      ]
    },
    {
      number: 7,
      title: "Adjustment Policies in an Open Economy",
      topics: [
        "Internal and External Disequilibrium",
        "Swan Model",
        "Mundell-Fleming Model",
        "Perfect and Imperfect Capital Mobility",
        "Policy and Price Changes"
      ]
    },
    {
      number: 8,
      title: "Prices and Output in an Open Economy",
      topics: [
        "Aggregate Demand and Aggregate Supply",
        "Fixed Exchange Rate System",
        "Flexible Exchange Rate System"
      ]
    },
    {
      number: 9,
      title: "Economic Shocks and Aggregate Demand in an Open Economy",
      topics: [
        "Real Economic Shocks",
        "Nominal Economic Shocks",
        "Aggregate Demand in the Long Run"
      ]
    },
    {
      number: 10,
      title: "Fiscal and Monetary Policies in an Open Economy",
      topics: [
        "Role of Fiscal Policy in Aggregate Demand",
        "Role of Monetary Policy in Aggregate Demand"
      ]
    },
    {
      number: 11,
      title: "Macroeconomic Policies, Growth and Supply Shocks",
      topics: [
        "Macroeconomic Policies to Stimulate Growth",
        "Macroeconomic Adjustment to Supply Shocks in an Open Economy"
      ]
    },
    {
      number: 12,
      title: "European Monetary System and Exchange Rate Arrangements",
      topics: [
        "European Monetary System (1979–1998)",
        "Exchange Rate Bands",
        "Adjustable Pegs",
        "Crawling Pegs",
        "Managed Floating"
      ]
    }
  ]
},


{ code: "ECON 463",
  title: "Development Policy",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "ECON 361: Development Economics",
  description:
    "This course reviews development theories and empirical evidence on major drivers of economic development, including growth, geography, institutional quality, resource abundance and culture. It examines policy options and evaluates their effectiveness in addressing development issues in developing countries.",
  objectives: [
    "Explore and debate development issues and policies.",
    "Present an overview of existing evidence used in designing policies for developing countries."
  ],
  learningOutcomes: [
    "Understand and critically assess mainstream economic literature relating to economic development.",
    "Assess and formulate development policies and develop critical thinking.",
    "Demonstrate empirical approaches to understanding the process of development."
  ],
  chapters: [
    {
      number: 1,
      title: "What Is Development?",
      topics: [
        "Development Landscape of Developing Countries",
        "Evolving Thinking on Development",
        "Endogenous and Exogenous Theories of Growth",
        "Convergence",
        "Inclusive Growth",
        "Human Development",
        "Why Some Countries Are Rich and Others Poor",
        "East Asian Miracles and China"
      ]
    },
    {
      number: 2,
      title: "Growth and Development",
      topics: [
        "Millennium Development Goals (MDGs)",
        "Sustainable Development Goals (SDGs)",
        "Human Development Paradigm: Beyond Growth in Income",
        "Pakistan's Progress",
        "Dimensions of Development",
        "Development Policy Beyond MDGs"
      ]
    },
    {
      number: 3,
      title: "Development Policy and Governance",
      topics: [
        "Role of Institutions in Development",
        "Governance and Corruption",
        "Globalisation and Changing Role of the State"
      ]
    },
    {
      number: 4,
      title: "Global Influences on Development Policy",
      topics: [
        "Policy Debate on Foreign Aid",
        "Pros and Cons of Foreign Aid",
        "Channels of Foreign Aid",
        "Trade and International Finance",
        "World Trade Organization (WTO)"
      ]
    },
    {
      number: 5,
      title: "Poverty and Inequality",
      topics: [
        "Defining and Measuring Poverty and Inequality",
        "Policies to Manage Poverty",
        "Income Distribution and Social Welfare",
        "Middle-Income Trap",
        "Vulnerability",
        "Trickle-Down Effect",
        "Employment and Income Distribution",
        "Social Entrepreneurship",
        "Role of Microfinance in Poverty Alleviation"
      ]
    },
    {
      number: 6,
      title: "Education and Healthcare",
      topics: [
        "Role of Primary, Secondary and Tertiary Education in Development",
        "Vocational Education",
        "Human Capital Accumulation",
        "Human Development Index"
      ]
    },
    {
      number: 7,
      title: "Environment and Sustainable Development",
      topics: [
        "Food Security",
        "Agricultural Market Interventions and Reforms",
        "Agricultural Research and Extension",
        "Water Scarcity and Management",
        "Mineral Resources and Their Exploitation"
      ]
    },
    {
      number: 8,
      title: "Migration, Urbanization and Issues Facing Megacities",
      topics: [
        "Migration",
        "Urbanization",
        "Issues Facing Megacities"
      ]
    }
  ]
},


{ code: "ECON 464",
  title: "Poverty and Income Distribution",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "Nil",
  description:
    "This course examines poverty and income inequality, with emphasis on their empirical analysis. It covers technical issues related to measuring poverty, inequality and welfare, and their implications for economic growth and development.",
  objectives: [
    "Explain the distributional aspects of national income.",
    "Familiarize students with the effects of poverty and income inequality.",
    "Understand technical issues in the measurement of poverty and inequality."
  ],
  learningOutcomes: [
    "Understand the importance of income distribution in economic growth.",
    "Analyze and interpret poverty and inequality estimates.",
    "Identify sources and causes of poverty and inequality.",
    "Conduct independent research on poverty and inequality."
  ],
  chapters: [
    {
      number: 1,
      title: "Introduction to Poverty, Inequality and Well-Being",
      topics: [
        "Concept of Poverty, Inequality and Well-Being",
        "Correlation Between Inequality and Poverty",
        "Consequences of Inequality and Poverty",
        "Determinants and Sources of Poverty and Inequality"
      ]
    },
    {
      number: 2,
      title: "Issues in the Measurement of Poverty and Inequality",
      topics: [
        "Unit of Well-Being",
        "Unit of Measurement",
        "Sampling Procedure",
        "Problems of Grouped and Survey Data",
        "Issue of Relative Purchasing Power"
      ]
    },
    {
      number: 3,
      title: "Empirical Analysis of Poverty",
      topics: [
        "Defining and Estimating Poverty Lines",
        "Poverty Measures",
        "Desirable Qualities of a Good Poverty Measure",
        "Rigid and Adjustable Measures",
        "Subgroup Poverty Analysis",
        "Welfare Interpretation of Poverty Measures",
        "Multidimensional Poverty: Concept and Measurement"
      ]
    },
    {
      number: 4,
      title: "Empirical Analysis of Inequality",
      topics: [
        "Approaches to Measure Inequality",
        "Desirable Qualities of a Good Inequality Measure",
        "Classification of Inequality Measures",
        "Decomposition of Inequality"
      ]
    },
    {
      number: 5,
      title: "Empirical Analysis of Welfare",
      topics: [
        "Approaches to Measure Welfare",
        "Desirable Qualities of a Good Welfare Measure",
        "Classification of Welfare Measures",
        "Decomposition of Welfare"
      ]
    },
    {
      number: 6,
      title: "Issues in Poverty and Inequality",
      topics: [
        "Migration, Inequality and Poverty",
        "Fiscal Measures, Inequality and Poverty",
        "Economic Development, Inequality and Poverty",
        "Globalization, Inequality and Poverty"
      ]
    },
    {
      number: 7,
      title: "Poverty and Inequality in Pakistan",
      topics: [
        "Time Series Analysis of Inequality, Welfare and Poverty",
        "International Comparison"
      ]
    }
  ]
},


{ code: "ECON 465",
  title: "Political Economy",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "Nil",
  description:
    "This course provides an overview of the political dimensions of an economy and develops an understanding of the relationship between politics and economics. It examines political efficiencies and inefficiencies from individual and societal perspectives.",
  objectives: [
    "Understand definitions and basic concepts of political economy.",
    "Summarize the evolution of political economy.",
    "Examine economic and political interests in shaping economic behaviour.",
    "Explain political economy from individual and societal perspectives."
  ],
  learningOutcomes: [
    "Acquire fundamental notions of political economy.",
    "Analyze human responses to incentives based on cost-benefit analysis versus norm-based behaviour embedded in culture.",
    "Evaluate politically efficient and inefficient decisions.",
    "Differentiate efficient and inefficient institutions from the perspective of political economy."
  ],
  chapters: [
    {
      number: 1,
      title: "Introduction to Political Economy",
      topics: [
        "Meanings and Definitions of Political Economy",
        "Basic Concepts of Political Economy",
        "Economic and Political Integration",
        "Policy Reforms and Popular Organizations",
        "Key Social and Economic Indicators",
        "Political and Economic Institutions and Their Role in Decision-Making",
        "Linkages of Politics and Economics",
        "Conceptualizing the Changing Global Order",
        "Political Economy and the World Order",
        "Problem of Power and Knowledge",
        "New Millennium, Knowledge, Politics and Neo-Liberal Political Economy",
        "New Voices in the Globalization Debate",
        "Green Perspective",
        "Regional Phenomena and State Order",
        "New State Actors",
        "Theory of Economic and Political Exclusion"
      ]
    },
    {
      number: 2,
      title: "Regional Dynamics",
      topics: [
        "Regionalism and Globalization",
        "Political Economy of European Integration",
        "European Union and Brexit",
        "Regionalism in the Asia-Pacific",
        "Political Globalization and the Competition State",
        "Economic and Political Blocks",
        "ASEAN",
        "Shanghai Cooperation Organisation",
        "SAARC",
        "GCC",
        "OPEC"
      ]
    },
    {
      number: 3,
      title: "Political Economy of Economic Development",
      topics: [
        "International Politics and Transfer of Technology",
        "Sector-Specific Development Limitations",
        "Agriculture and Industry",
        "Political Slogans and Their Implementation",
        "International Challenge of Poverty",
        "Political Economy of Food Grain Prices",
        "Rural Development",
        "Regional Exporting Blocks and Their Markets",
        "Political Economy of Foreign Aid",
        "Foreign Private Investments and Foreign Trade"
      ]
    },
    {
      number: 4,
      title: "Political Economy of Pakistan",
      topics: [
        "Economics of Patronage and Elite Capture of Resources",
        "Political Economy of Land Reforms",
        "Nationalization and Privatization",
        "The Elitist Economic Model and Strategies for Self-Preservation",
        "Civil-Military Relationships",
        "Political Regimes and Economic Growth and Development Strategies",
        "Centre, Provincial and Local Government Relationships",
        "Political Economy of Resource Distribution",
        "NFC Awards",
        "PFC Awards"
      ]
    }
  ]
},


{ code: "ECON 466",
  title: "History of Economic Thought",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "Nil",
  description:
    "This course provides an overview of the development of economic theories and ideas from earliest times to the present, with emphasis on economic thought rather than general historical events. It surveys the development of economic ideas from Adam Smith onwards.",
  objectives: [
    "Develop historical consciousness of economic ideas.",
    "Provide an overview of developments in economics."
  ],
  learningOutcomes: [
    "Understand key models and concepts in the history of economic thought.",
    "Understand scholarly articles concerning the history of economic thought.",
    "Develop historical consciousness of economic ideas."
  ],
  chapters: [
    {
      number: 1,
      title: "Classical Economics",
      topics: [
        "Adam Smith",
        "Framework of Classical Economics",
        "Thomas Robert Malthus",
        "Elaborations and Cleavages within the Classical System",
        "John Stuart Mill",
        "Postscript to Classical Economists"
      ]
    },
    {
      number: 2,
      title: "Marxian Economics",
      topics: [
        "Karl Marx",
        "The Economics of Das Kapital",
        "Postscript to Marxian Economics"
      ]
    },
    {
      number: 3,
      title: "Neo-Classical Economics",
      topics: [
        "Alfred Marshall",
        "Framework of Neo-Classical Economics",
        "Pre-1914 Variations to Neo-Classical Themes",
        "Postscript to Neo-Classical Economics"
      ]
    },
    {
      number: 4,
      title: "Keynesian Economics",
      topics: [
        "The Economics of Keynes's General Theory",
        "Postscript to Keynesian Economics"
      ]
    },
    {
      number: 5,
      title: "Post-Keynesian Economics",
      topics: ["Post-Keynesian Economics"]
    }
  ]
},


{ code: "ECON 467",
  title: "World Economic History",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "ECON 231: Issues in World Economy",
  description:
    "This course examines the chronological historical events that shaped the modern economic system. It covers the early foundations of the modern economic system, European navigation and colonial expansion, industrialization, imperialism, the development of colonies, world wars, economic crises and the emergence of modern economic systems. It also examines the historical processes through which developed nations became developed and the underdeveloped Third World originated.",
  objectives: [
    "Become familiar with historical events in economic history that shaped the modern economic system.",
    "Understand the transition from agricultural economies to industrial economic systems through the Industrial Revolution in England.",
    "Develop understanding of colonial systems and trade and development in the Subcontinent under colonial powers.",
    "Understand the causes of the Great Depression and the birth of modern macroeconomics, including how world economies managed the crisis.",
    "Understand production systems during the First and Second World Wars and reconstruction through the new economic order, including the creation of the World Bank and IMF."
  ],
  learningOutcomes: [
    "Acquire basic background knowledge of the evolution of the world economic system.",
    "Understand exploitative methods of colonial economic systems.",
    "Develop the ability to analyze complex issues to understand future dimensions of economic realities.",
    "Evaluate the future role of their nation in improving participation in the global economic system.",
    "Demonstrate the ability to consider how economic systems can prevent future economic crises."
  ],
  chapters: [
    {
      number: 1,
      title: "European Navigation, Discovery and the Rise of Industrial Capitalism (1492–1770)",
      topics: [
        "European Navigation",
        "Discovery of the Americas, Asia and Africa",
        "Rise of the Industrial Capitalist System"
      ]
    },
    {
      number: 2,
      title: "Origins of the Slave Trade and the Industrial Revolution",
      topics: [
        "Origins of the Slave Trade",
        "Industrial Revolution in England"
      ]
    },
    {
      number: 3,
      title: "European Trade in the Subcontinent",
      topics: [
        "European Trade in the Subcontinent",
        "English and Portuguese Trade with the Sindh Coast",
        "Trade with the Existing Provinces of Pakistan"
      ]
    },
    {
      number: 4,
      title: "Colonial Expansion in the Subcontinent and Asia Minor",
      topics: [
        "Colonial Expansion in the Subcontinent and Asia Minor",
        "The East India Company",
        "The Bengal Famine of 1770"
      ]
    },
    {
      number: 5,
      title: "Rise of Labour Unions and Industrial Action",
      topics: [
        "Rise of Labour Unions",
        "Coal Miners' Industrial Action in America and England",
        "Haymarket Affair",
        "May Day (1886) in the United States of America"
      ]
    },
    {
      number: 6,
      title: "The Meiji Revolution in Japan (1868–1912)",
      topics: ["The Meiji Revolution in Japan"]
    },
    {
      number: 7,
      title: "Monopoly Capitalism, Colonial Expansion and the World Wars",
      topics: [
        "Monopoly Capitalism",
        "Colonial Expansion",
        "Factors Leading to the First World War",
        "Factors Leading to the Second World War"
      ]
    },
    {
      number: 8,
      title: "Russian Political and Economic Developments",
      topics: [
        "Russian Political Developments",
        "Russian Economic Developments",
        "Emergence of Socialism as a Major Economic System"
      ]
    },
    {
      number: 9,
      title: "The Great Depression in the USA (1929–1930)",
      topics: ["The Great Depression in the USA"]
    },
    {
      number: 10,
      title: "Emerging Economic Systems and Globalization",
      topics: [
        "Southeast Asia as Modern Economic Systems",
        "The Financial Crisis of 2007–2008",
        "Chinese Rapid Growth and Expansion",
        "Globalization and Its Discontents"
      ]
    }
  ]
},


{ code: "ECON 468",
  title: "Economics of Happiness and Wellbeing",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "Nil",
  description:
    "This course examines different dimensions of human happiness and wellbeing. It discusses measures of happiness, factors contributing to individual wellbeing, consequences of happiness on behaviour, whether happiness is a cause or an effect, and the relationship between income and happiness.",
  objectives: [
    "Explore the role of socioeconomic factors in determining individual wellbeing and happiness.",
    "Understand why people facing similar socioeconomic conditions may experience different levels of happiness."
  ],
  learningOutcomes: [
    "Understand different perspectives in the economics of happiness.",
    "Analyze economic indicators of happiness.",
    "Describe issues involved in measuring progress and linking it with happiness."
  ],
  chapters: [
    {
      number: 1,
      title: "Introduction to Happiness",
      topics: ["Understanding the Nature of Happiness"]
    },
    {
      number: 2,
      title: "Happiness and Utility",
      topics: ["Happiness and Utility"]
    },
    {
      number: 3,
      title: "Measuring Happiness",
      topics: ["Measuring Happiness"]
    },
    {
      number: 4,
      title: "Determinants of Happiness",
      topics: ["Determinants of Happiness"]
    },
    {
      number: 5,
      title: "Income and Happiness",
      topics: ["Income and Happiness"]
    },
    {
      number: 6,
      title: "Work and Happiness",
      topics: ["Work and Happiness"]
    },
    {
      number: 7,
      title: "Creativity and Happiness",
      topics: ["Creativity and Happiness"]
    },
    {
      number: 8,
      title: "Economic Growth and Happiness",
      topics: ["Economic Growth and Happiness"]
    },
    {
      number: 9,
      title: "Poverty, Inequality, Unemployment and Happiness",
      topics: [
        "Poverty and Happiness",
        "Inequality and Happiness",
        "Unemployment and Happiness"
      ]
    },
    {
      number: 10,
      title: "Happiness and Institutions",
      topics: ["Happiness and Institutions"]
    },
    {
      number: 11,
      title: "International Comparisons",
      topics: ["International Comparisons of Happiness"]
    }
  ]
},


{ code: "ECON 471",
  title: "Economics of Education",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "Nil",
  description:
    "This course examines the importance of education in economic development and its role in enhancing labour skills and productivity. It focuses on returns to education, the relationship between education and productivity, and the role of the state in providing education.",
  objectives: [
    "Analyze how education is organized and delivered to achieve economic growth efficiently.",
    "Understand the effectiveness of reforms relating to teacher salaries, student-teacher ratios and charter schools.",
    "Develop understanding of the importance of education in a country's economic growth."
  ],
  learningOutcomes: [
    "Identify the role of education and human development in economic growth.",
    "Understand the role of education in enhancing labour productivity, earnings and income distribution.",
    "Analyze the relationship between education, inequality and poverty in developing economies."
  ],
  chapters: [
    {
      number: 1,
      title: "Introduction: Economics and the Educational Problem",
      topics: [
        "Defining Economics",
        "The Educational Problem"
      ]
    },
    {
      number: 2,
      title: "Importance of Schooling",
      topics: ["Importance of Schooling"]
    },
    {
      number: 3,
      title: "Econometrics and Empirical Research Methods in Economics of Education",
      topics: [
        "Econometrics Overview",
        "Empirical Research Methods in the Economics of Education"
      ]
    },
    {
      number: 4,
      title: "Human Capital Theory",
      topics: ["The Basic Economic Perspective on Education"]
    },
    {
      number: 5,
      title: "Education as a Signal",
      topics: ["Signalling in the Labour Market"]
    },
    {
      number: 6,
      title: "Returns to Education in Developing Countries",
      topics: [
        "Returns to Education in Developing Countries",
        "Special Reference to Pakistan",
        "Social Rate of Returns to Education"
      ]
    },
    {
      number: 7,
      title: "Educational Production",
      topics: ["Educational Production"]
    },
    {
      number: 8,
      title: "Education and Health",
      topics: ["Education and Health"]
    },
    {
      number: 9,
      title: "Education and Inequality",
      topics: ["Education and Inequality"]
    },
    {
      number: 10,
      title: "School Accountability and Standards",
      topics: ["School Accountability and Standards"]
    },
    {
      number: 11,
      title: "Technology and Education",
      topics: ["Technology and Education"]
    },
    {
      number: 12,
      title: "Role of the State in Education",
      topics: ["Role of the State in Education"]
    },
    {
      number: 13,
      title: "Educational Privatization",
      topics: ["Educational Privatization"]
    }
  ]
},


{ code: "ECON 472",
  title: "Urban Economics",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "Nil",
  description:
    "This course introduces urban economics and examines the economic forces that lead to the existence of cities and regional clusters. It covers urbanization, housing, pollution, urban poverty, crime and related urban policy issues.",
  objectives: [
    "Analyze the economic forces that lead to the existence of cities and regional clusters.",
    "Study the factors influencing the location choices of firms and workers.",
    "Study the economics of urban problems such as crime, poverty and insufficient housing."
  ],
  learningOutcomes: [
    "Understand the mechanisms behind the emergence of cities and regional clusters.",
    "Identify the root causes of regional disparities.",
    "Understand the role of local government in the provision of public goods."
  ],
  chapters: [
    {
      number: 1,
      title: "Introduction to Urban Economics",
      topics: [
        "Emergence and Existence of Cities",
        "Clustering of Firms and Workers",
        "Expansion and Growth of Cities"
      ]
    },
    {
      number: 2,
      title: "Land Rent and Land Use Patterns",
      topics: [
        "Urban Land Rent",
        "Land Use Patterns",
        "Neighbourhood Choice"
      ]
    },
    {
      number: 3,
      title: "Urban Size and Growth",
      topics: [
        "Population Growth",
        "Life Expectancy Rate",
        "Mortality Rate"
      ]
    },
    {
      number: 4,
      title: "Policy Topics in Urban Economics",
      topics: [
        "Education and Crime",
        "Transportation",
        "Housing",
        "Local Government",
        "Role of Local Government",
        "Local Government Revenue"
      ]
    }
  ]
},


{ code: "ECON 473",
  title: "Transport Economics",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "Nil",
  description:
    "This course provides a critical understanding of how economics can address problems in the transport sector, including congestion, inadequate service quantity and quality, and high prices. It covers key concepts in transport economics and the graphical and numerical analytical techniques used by transport economists.",
  objectives: [
    "Understand the principles of transport economics and their application in transport policy.",
    "Analyze service levels, operating costs, and environmental and social aspects of transport.",
    "Draw conclusions from theories and practices and select appropriate transportation solutions."
  ],
  learningOutcomes: [
    "Evaluate the economic impacts of transport schemes using cost-benefit analysis and alternative methods.",
    "Assess issues relating to transport funding, road pricing, and public transport pricing.",
    "Prepare and present a critique of key economic issues in transport policy.",
    "Identify key issues in transport economics and economic appraisal."
  ],
  chapters: [
    {
      number: 1,
      title: "Introduction to Transport Economics",
      topics: ["Introduction to Transport Economics"]
    },
    {
      number: 2,
      title: "Mathematics for Transport Economists",
      topics: ["Mathematics for Transport Economists"]
    },
    {
      number: 3,
      title: "Demand for Transport: Theory and Practice",
      topics: ["Demand for Transport: Theory and Practice"]
    },
    {
      number: 4,
      title: "Supply of Transport: Theory and Practice",
      topics: ["Supply of Transport: Theory and Practice"]
    },
    {
      number: 5,
      title: "Pricing of Transport: Theory and Practice",
      topics: ["Pricing of Transport: Theory and Practice"]
    },
    {
      number: 6,
      title: "Transport Appraisal and Evaluation: Theory",
      topics: ["Transport Appraisal and Evaluation: Theory"]
    },
    {
      number: 7,
      title: "Cost Benefit Analysis and Transport Investment in Developed Countries",
      topics: ["Cost Benefit Analysis and Transport Investment in Developed Countries"]
    },
    {
      number: 8,
      title: "Cost Benefit Analysis and Transport Investment in Developing Countries",
      topics: ["Cost Benefit Analysis and Transport Investment in Developing Countries"]
    },
    {
      number: 9,
      title: "Road User Charging and Public Transport Pricing",
      topics: ["Road User Charging and Public Transport Pricing"]
    },
    {
      number: 10,
      title: "Transport and the Location of Economic Activity",
      topics: ["Transport and the Location of Economic Activity"]
    },
    {
      number: 11,
      title: "Transport and the Level of Economic Activity",
      topics: ["Transport and the Level of Economic Activity"]
    }
  ]
},


{ code: "ECON 475",
  title: "Institutional Economics",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "Nil",
  description:
    "This course examines how formal and informal institutions influence social, political, and economic outcomes. It covers Original Institutional Economics and New Institutional Economics, institutional constraints, institutional change, and the effects of institutions on economic growth.",
  objectives: [
    "Familiarize students with basic instruments of microeconomic choice theory.",
    "Widen students' perspectives regarding formal and informal constraints that determine behavior.",
    "Explain the relationship between institutions and economic growth."
  ],
  learningOutcomes: [
    "Acquire basic instruments of microeconomic choice theory.",
    "Understand the formal and informal constraints that determine behavior.",
    "Solve institutional issues through the application of modern microeconomic theory.",
    "Evaluate and explain the relationship between institutional characteristics and economic growth.",
    "Critically analyze formal and informal institutions, institutional change, and their effects on economic growth."
  ],
  chapters: [
    {
      number: 1,
      title: "Introduction to Institutional Economics",
      topics: [
        "Introduction to Institutional Economics",
        "Historical Overview of Original Institutionalists: Veblen, Commons, and Foster",
        "New Institutionalists: Coase and North"
      ]
    },
    {
      number: 2,
      title: "Formal Institutions",
      topics: [
        "Institutional Constraints in the Economy",
        "Legal System as an Institution",
        "Property Rights",
        "Enforcement of Contracts and Laws",
        "Common Law and Civil Law: Effects on Markets and Economic Development",
        "Political Regulation and Market Intervention",
        "Regulation, Control, and Politics",
        "Central Banks, Fiscal Authorities, and Economic Growth"
      ]
    },
    {
      number: 3,
      title: "Informal Institutions",
      topics: [
        "Historical and Cultural Overview of Religious Development",
        "Religion as an Informal Constraint",
        "Max Weber's Protestant Ethic",
        "Social Classes and Economic Growth",
        "Inequality and Discrimination",
        "Economic Consequences of Discrimination",
        "Welfare State",
        "Gender and Gender Segregation"
      ]
    },
    {
      number: 4,
      title: "International Institutions",
      topics: [
        "International Institutions and Nation States",
        "European Union (EU)",
        "World Trade Organization (WTO)",
        "North Atlantic Treaty Organization (NATO)",
        "Economic Consequences of Membership and Non-Membership"
      ]
    },
    {
      number: 5,
      title: "Institutional Change",
      topics: [
        "Development and Change of Informal Institutions",
        "Path Dependence and Incremental Change",
        "Change in Formal Institutions",
        "Interest Groups in Institutional Change",
        "Revolutions, Reforms, Wars, and Transformation",
        "Institutional Change and Development Paths"
      ]
    },
    {
      number: 6,
      title: "Rent Seeking and Rent Avoidance",
      topics: [
        "Institutional Change under Democratic Systems",
        "Majority Interests and Pressure Groups",
        "Rent Seeking versus Profit Seeking",
        "Social Cost of Rent Seeking"
      ]
    },
    {
      number: 7,
      title: "Coase versus Pigou",
      topics: [
        "Market Failures",
        "Pigouvian Taxes and Subsidies",
        "Coase's Criticism of Pigouvian Assumptions",
        "The Coase Theorem"
      ]
    },
    {
      number: 8,
      title: "New Political Economy",
      topics: [
        "Critical Perspectives on Welfare Economics",
        "Rational Politicians",
        "Public Sector Failure",
        "Theories of Tullock and Buchanan"
      ]
    }
  ]
},


{ code: "ECON 476",
  title: "Real Estate Economics",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "Nil",
  description:
    "This course provides a microeconomic perspective on real estate markets and policy. It examines land and housing markets, spatial development of cities, economic development, migration of labor and capital, transportation policy, local government, and the relationship between property and business cycles.",
  objectives: [
    "Distinguish among residential, commercial, agricultural, and special-purpose property markets.",
    "Understand the phases and turning points of business cycles and real estate cycles.",
    "Differentiate among real estate investors, investment criteria, and investment characteristics.",
    "Critically analyze free markets, market failures, and government intervention.",
    "Understand asymmetric market information and identify income and expenses generated by investment properties."
  ],
  learningOutcomes: [
    "Acquire an understanding of economic factors and policies influencing real estate markets.",
    "Understand real estate sectors, market players, stakeholders, activities, and management concepts.",
    "Explain standard economic models and their application to property markets and public policy.",
    "Apply analytical and empirical tools to assess changes in supply, demand, and public policy.",
    "Critically analyze real estate market fundamentals, forecast supply and demand, and evaluate location choices.",
    "Develop solutions to real estate pricing and investment issues using analytical skills and mathematical modeling."
  ],
  chapters: [
    {
      number: 1,
      title: "Introduction",
      topics: [
        "The Real Estate Sector: Capital and Property Markets",
        "Comparative Statics: Predicting Changes in Real Estate Markets",
        "Real Estate Life-Cycles and Business Cycles"
      ]
    },
    {
      number: 2,
      title: "Residential Land Markets and Development: Prices and Land Use",
      topics: [
        "Location and Rents: The Indifference Principle",
        "Submarkets and Land Use Segregation",
        "Urban Growth, Rents, and Prices",
        "The Highest Use for Residential Development",
        "Location, Land Use, and Density",
        "Transition between Land Uses"
      ]
    },
    {
      number: 3,
      title: "Industrial Location",
      topics: [
        "Historical Development and Changing Technology",
        "Transportation and Shipping Costs",
        "Tax and Public Policy Effects"
      ]
    },
    {
      number: 4,
      title: "Office Location",
      topics: [
        "The Office Market and the Labor Market",
        "Theories of Multiple-Centered Cities",
        "Agglomeration and Clustering",
        "The Commercial Land Market"
      ]
    },
    {
      number: 5,
      title: "Retail Development",
      topics: [
        "Retail Travel Patterns and the Distribution of Stores",
        "Pricing and Spatial Competition",
        "Shopping Centers and Store Clustering"
      ]
    },
    {
      number: 6,
      title: "Local Government and Land Markets",
      topics: [
        "Property Taxes, Public Expenditure, and Local Services",
        "Community Choice, Capitalization, and Income Segregation",
        "Fiscal Incentives for Land Use Regulation",
        "Congestion and Transportation Infrastructure",
        "Planning Regional Development"
      ]
    },
    {
      number: 7,
      title: "Macroeconomic Analysis of Housing",
      topics: [
        "Units, Households, and Tenure Choice",
        "Demographic and Economic Influences",
        "Housing Appreciation, Mortgages, and the Cost of Owning",
        "Moving, Vacancy, and Sales",
        "Demand for Housing Quality"
      ]
    },
    {
      number: 8,
      title: "Macroeconomic Analysis of Non-Residential Property",
      topics: [
        "The Operation of Non-Residential Markets",
        "Vacancy, Absorption, and Market Frictions",
        "Leasing and Term Structures",
        "Long-Term Trends in Space Usage and Demand"
      ]
    },
    {
      number: 9,
      title: "Time Series Analysis of Real Estate Markets",
      topics: [
        "Time-Series Properties of Housing and Commercial Space Markets",
        "Special Features of Real Estate as an Asset",
        "Stock-Flow Theory and Real Estate Cycles",
        "Expectations, Information, and Efficient Markets",
        "Can Real Estate Markets Be Forecast?"
      ]
    },
    {
      number: 10,
      title: "Regional Growth and Real Estate Markets",
      topics: [
        "Determinants of Metropolitan Growth",
        "Export Demand and Industrial Development",
        "Birth Rates, Migration, and Wages",
        "A Model Analyzing Metropolitan Growth",
        "Demand and Supply Shocks, Real Estate, and the Cost of Living"
      ]
    }
  ]
},


{ code: "ECON 477",
  title: "Economics of Terrorism, War and Conflicts",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "Nil",
  description:
    "This course examines the economics of terrorism, war, and internal conflicts. It analyzes patterns and economic rationales of terrorism, counter-terrorism measures, the economics and consequences of war, civil war, distributional distress, crime, corruption, and ethnic diversity in relation to conflict.",
  objectives: [
    "Apply economic theory to the study of terrorism, war, and conflicts.",
    "Critically evaluate contemporary global terrorism issues."
  ],
  learningOutcomes: [
    "Understand economic thinking pertaining to terrorism, war, and conflicts.",
    "Learn and apply economic techniques to understand the political economy behind war, terrorism, and conflicts.",
    "Understand the design of economic policies addressing terrorism, war, and internal conflicts."
  ],
  chapters: [
    {
      number: 1,
      title: "Introduction to Terrorism",
      topics: [
        "Definition of Terrorism",
        "History of Terrorism",
        "Types of Terrorism",
        "Behavior and Motivations of Terrorists",
        "Economic Theories of Terrorism, War, and Conflicts"
      ]
    },
    {
      number: 2,
      title: "Causes of Terrorism",
      topics: [
        "Socioeconomic Conditions",
        "Geopolitical Factors",
        "Religious Motivations",
        "Economic Rationales"
      ]
    },
    {
      number: 3,
      title: "Consequences of Terrorism",
      topics: [
        "Consequences of Terrorism at Micro Level",
        "Consequences of Terrorism at Macro Level",
        "Consequences of Terrorism on Regional and Global Economic Imbalance"
      ]
    },
    {
      number: 4,
      title: "Globalization and Terrorism",
      topics: [
        "Definition and Description of Globalization",
        "Globalization and Terrorism"
      ]
    },
    {
      number: 5,
      title: "Global Terrorist Groups and their Economic Conditions",
      topics: [
        "LTTE",
        "ISIS",
        "Al-Qaida",
        "Taliban",
        "Boko Haram",
        "Other Groups Declared Terrorist Organizations by the UN"
      ]
    },
    {
      number: 6,
      title: "Conflicts and Development",
      topics: [
        "Violent Conflicts and Conflict Risks",
        "Causes of Armed Conflicts and Risk Factors",
        "Consequences of Armed Conflicts",
        "Resolution and Prevention of Armed Conflicts"
      ]
    },
    {
      number: 7,
      title: "Causes of Civil War",
      topics: [
        "Political Economy of Civil War",
        "Internal Regional Autonomy",
        "Territorial Disputes",
        "Resource Distribution"
      ]
    }
  ]
},


{ code: "ECON 482",
  title: "Labour Economics",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "Nil",
  description:
    "This course introduces the functioning of labour markets and develops an understanding of labour demand and supply, wage determination, labour migration, unemployment, and the role of labour unions.",
  objectives: [
    "Understand the dynamics of the labour market.",
    "Understand employment decisions initiated by firms.",
    "Understand the mechanism of wage determination.",
    "Analyze the causes of unemployment for potential policy interventions."
  ],
  learningOutcomes: [
    "Understand how firms make decisions about their demand for workers, how workers make labour supply decisions, and how wages and other benefits are determined.",
    "Identify the role of migration and labour unions.",
    "Acquire knowledge of relevant public policies, such as minimum wage policy."
  ],
  chapters: [
    {
      number: 1,
      title: "Introduction",
      topics: [
        "Introduction to the Labour Market",
        "Important Actors in the Labour Market",
        "Importance of Understanding the Labour Market"
      ]
    },
    {
      number: 2,
      title: "Labour Supply",
      topics: [
        "Defining and Measuring the Labour Force",
        "Factors behind Labour Supply",
        "Understanding Workers' Preferences",
        "Derivation of the Labour Supply Curve",
        "Measuring the Elasticity of Labour Supply"
      ]
    },
    {
      number: 3,
      title: "Labour Demand",
      topics: [
        "The Production Function",
        "Employment Decisions by Firms and Related Factors",
        "Cost Adjustment and Labour Demand",
        "The Effect of Minimum Wage on Labour Demand"
      ]
    },
    {
      number: 4,
      title: "Labour Market Equilibrium",
      topics: [
        "Labour Market Equilibrium in a Competitive Environment",
        "Competitive Equilibrium across Labour Markets",
        "Economic Impact of Labour Force Migration",
        "The Cobweb Model in the Labour Market",
        "Non-Competitive Labour Markets"
      ]
    },
    {
      number: 5,
      title: "Compensating Wage Differentials",
      topics: [
        "The Market for Risky Jobs",
        "Hedonic Wage Estimation",
        "Safety and Health Regulations",
        "Compensating Wage Differentials",
        "Health Insurance and the Labour Market"
      ]
    },
    {
      number: 6,
      title: "Human Capital",
      topics: [
        "Education and the Labour Market",
        "Present Value of Education",
        "The Schooling Model",
        "Education and Earnings",
        "On-the-Job Training"
      ]
    },
    {
      number: 7,
      title: "The Wage Structure",
      topics: [
        "The Earnings Distribution",
        "Explanation of Wage Inequality",
        "Family Migration",
        "The Job Match",
        "Job Turnover and Retention Policies"
      ]
    },
    {
      number: 8,
      title: "Labour Market Discrimination",
      topics: [
        "Race- and Gender-Based Discrimination in the Labour Market",
        "Estimation of the Coefficient for Discrimination",
        "Employer Discrimination",
        "Employee Discrimination",
        "Discrimination among Other Groups"
      ]
    },
    {
      number: 9,
      title: "Labour Unions and Collective Bargaining",
      topics: [
        "Labour Unions: Background and Facts",
        "Determinants of Union Membership",
        "Unions and Monopoly",
        "Efficient Bargaining",
        "Strikes",
        "Wage and Non-Wage Effects of Unions"
      ]
    },
    {
      number: 10,
      title: "Unemployment",
      topics: [
        "Types of Unemployment",
        "Mismatching and Unemployment",
        "Unemployment Compensation",
        "Intervention in Labour Markets and Unemployment"
      ]
    }
  ]
},


{ code: "ECON 483",
  title: "Population Economics",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "Nil",
  description:
    "This course familiarizes students with the basic concepts of demography, including demographic processes, theories, population characteristics, methods of demographic analysis, and demographic transitions. It also examines urbanization, family change, population ageing, and health-related issues.",
  objectives: [
    "Provide initial exposure to important demographic issues.",
    "Enable students to establish linkages between economic and demographic factors."
  ],
  learningOutcomes: [
    "Understand the importance of demography.",
    "Identify factors related to population policies.",
    "Acquire knowledge of the population dynamics of Pakistan."
  ],
  chapters: [
    {
      number: 1,
      title: "Introduction",
      topics: [
        "Understanding Demography",
        "Importance of Demography",
        "Sources of Demographic Data",
        "Processes of Demography"
      ]
    },
    {
      number: 2,
      title: "Theories of Population",
      topics: [
        "Mercantilist Perspective",
        "Malthusian Theory of Population",
        "The Marxist Perspective",
        "John Stuart Mill",
        "Lujo Brentano's Theory",
        "Emile Durkheim's Perspective",
        "The Theory of Demographic Transition",
        "Theory of Relative Income"
      ]
    },
    {
      number: 3,
      title: "Fertility",
      topics: [
        "Understanding the Concept",
        "Measuring Fertility",
        "Period Measures of Fertility",
        "Cohort Measures of Fertility",
        "Fertility Trends",
        "Fertility and Population Growth in Pakistan"
      ]
    },
    {
      number: 4,
      title: "Mortality",
      topics: [
        "Components of Mortality",
        "Measuring Mortality",
        "Differentials in Mortality",
        "Estimates of Mortality in Pakistan"
      ]
    },
    {
      number: 5,
      title: "Migration",
      topics: [
        "Definition and Measurement",
        "Causes of Migration",
        "Internal versus International Migration",
        "Individual and Social Consequences of Migration",
        "Migration Trends in Pakistan: Causes and Consequences"
      ]
    },
    {
      number: 6,
      title: "Population Composition: Age and Sex Composition",
      topics: [
        "Measuring the Age Composition",
        "Measuring the Sex Composition",
        "Impact of Population Processes on Age Composition",
        "Impact of Age Composition on Population Processes",
        "Dynamics of Age and Sex Compositions",
        "Age-Stratification Theory"
      ]
    },
    {
      number: 7,
      title: "Population Growth and Ageing",
      topics: [
        "Demographic Composition of the Elderly",
        "Dynamic Scenarios",
        "Biological and Social Aspects of Ageing",
        "Implications for Society"
      ]
    },
    {
      number: 8,
      title: "Urbanization",
      topics: [
        "Demographic Components of Urbanization",
        "Internal Rural-to-Urban Migration",
        "Impact of Population Processes and Urbanization in Pakistan"
      ]
    },
    {
      number: 9,
      title: "Population Policy",
      topics: [
        "Need for Population Policy",
        "Influencing Population Processes",
        "Case Studies of Pakistan"
      ]
    }
  ]
},


{ code: "ECON 484",
  title: "Natural Resource Economics",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "Nil",
  description:
    "This course explores the use of natural resources from an economic perspective. It examines theories of efficient resource utilization, current resource-use practices, allocation problems under different social objectives, sustainability, conservation, and preservation of natural resources.",
  objectives: [
    "Understand the economics and management of natural resources.",
    "Familiarize students with different categories of natural resources and the economic theory associated with their optimal use."
  ],
  learningOutcomes: [
    "Recognize and explain the key categories of natural resources.",
    "Understand the optimal use and depletion of natural resources."
  ],
  chapters: [
    {
      number: 1,
      title: "Introduction",
      topics: [
        "An Introduction to Natural Resource Economics",
        "Economy–Environment Interdependence",
        "Natural Resource Economics: Overview"
      ]
    },
    {
      number: 2,
      title: "Reasons for Studying Natural Resource Economics",
      topics: [
        "Property Rights",
        "Open Access Resources",
        "Tragedy of the Commons",
        "Market Failures, Externalities, and Environmental Problems",
        "Dynamic Decisions and Irreversible Consequences",
        "Fundamental Issues in the Economic Approach to Natural Resource Economics"
      ]
    },
    {
      number: 3,
      title: "Imperfect Competition in Natural Resource Markets",
      topics: [
        "Review of Basic Concepts",
        "Perfect Competition and Imperfect Competition",
        "Economic Approach and Economic Efficiency",
        "Social Decision-Making and Socially Efficient Level",
        "Economic Methods: Strengths and Weaknesses"
      ]
    },
    {
      number: 4,
      title: "Natural Resources: Types, Classification and Scarcity",
      topics: [
        "Classification of Natural Resources: Renewable and Non-Renewable",
        "Measuring Resource Scarcity",
        "Natural Resource Use and Conflicts"
      ]
    },
    {
      number: 5,
      title: "Fundamentals of Renewable Resources",
      topics: [
        "Open-Access Resources and Steady-State Harvests",
        "Socially Efficient Resource Harvesting",
        "The Dynamics of Renewable Resource Harvesting"
      ]
    },
    {
      number: 6,
      title: "Economics of Non-Renewable Resources",
      topics: [
        "Resource Taxonomy: Current Reserves, Potential Reserves, and Resource Endowment",
        "Price and Size of Reserves",
        "Theory of Efficient Extraction",
        "Hotelling Rule: Mathematical and Graphical Explanations"
      ]
    },
    {
      number: 7,
      title: "Optimal Allocation of Scarce Natural Resources",
      topics: [
        "Efficient and Optimal Use of Natural Resources",
        "Resource Scarcity and Economic Growth",
        "Social Welfare Function and Optimal Allocation of Natural Resources",
        "Economic Efficiency, Resource Allocation, and Equity"
      ]
    },
    {
      number: 8,
      title: "Economic Valuation and Evaluation",
      topics: [
        "Concepts and Measurement of Value for Decision-Making",
        "Direct Method of Valuation",
        "Indirect Method of Valuation",
        "Contributions of Nature and Non-Market Valuation Methods",
        "Hedonic Models"
      ]
    },
    {
      number: 9,
      title: "Sustainability, Conservation and Preservation",
      topics: [
        "Origins of the Sustainability Problem",
        "The Pursuit of Sustainable Development",
        "Sustainability, Conservation, and Preservation"
      ]
    },
    {
      number: 10,
      title: "Population Growth and Natural Resources",
      topics: [
        "Impact of Population Growth on Economic Development",
        "Poverty, Population, and Natural Resources",
        "Poverty, Inequality, and Natural Resources"
      ]
    },
    {
      number: 11,
      title: "Input-Output Analysis, Technology and Environment",
      topics: [
        "Origin, Derivation, and Usefulness of the Model"
      ]
    },
    {
      number: 12,
      title: "Computable General Equilibrium Models and Natural Resources Accounting",
      topics: [
        "Computable General Equilibrium Models and Natural Resources Accounting"
      ]
    }
  ]
},


{ code: "ECON 485",
  title: "Environmental Economics",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "Nil",
  description:
    "This course applies welfare economics to the efficient and equitable use of scarce environmental resources. It examines the interdependence between the environment and the economy, market failures, externalities, common property resources, economic valuation of environmental amenities, sustainability, conservation, and preservation.",
  objectives: [
    "Demonstrate how environmental problems such as global warming, ozone depletion, and air and water pollution threaten the global economy.",
    "Understand how environmental problems can be approached and analyzed using economic theory."
  ],
  learningOutcomes: [
    "Explain how economics can be used to address important environmental problems.",
    "Demonstrate the relationship between the economy and the environment.",
    "Examine techniques for quantifying the benefits and costs of improving environmental quality."
  ],
  chapters: [
    {
      number: 1,
      title: "Introduction",
      topics: [
        "An Introduction to Environmental Economics",
        "Economy–Environment Interdependence",
        "Main Environmental Problems",
        "Environmental Economics: An Overview"
      ]
    },
    {
      number: 2,
      title: "Reasons for Studying Environmental Economics",
      topics: [
        "Market Failures and Externalities",
        "Imperfect Competition",
        "Dynamic Decisions and Irreversible Consequences",
        "Public versus Private Goods",
        "Property Rights and Open Access Resources"
      ]
    },
    {
      number: 3,
      title: "Economic Efficiency and Social Efficiency",
      topics: [
        "Review of Basic Concepts",
        "Economic Approach and Economic Efficiency",
        "Social Decision-Making and Socially Efficient Level"
      ]
    },
    {
      number: 4,
      title: "Externalities",
      topics: [
        "Private Costs and Benefits",
        "Social Costs and Benefits",
        "External Costs and Benefits",
        "Partial Welfare Analysis of External Effects",
        "Benefits and Costs of Environmental Resources",
        "Regulation of External Effects"
      ]
    },
    {
      number: 5,
      title: "Environmental Pollution and Control Mechanisms",
      topics: [
        "Pollution Control: Targets",
        "Pollution Flows and Stocks",
        "Privately and Socially Efficient Level of Pollution",
        "Pollution Control: Instruments"
      ]
    },
    {
      number: 6,
      title: "Environmental Policy Instruments",
      topics: [
        "Command and Control Instruments",
        "Economic and Market-Based Instruments",
        "Institutional Instruments",
        "Taxes, Subsidies, and Tradable Permits",
        "Pigouvian Taxation"
      ]
    },
    {
      number: 7,
      title: "Criteria for Evaluating Environmental Policies",
      topics: [
        "Cost Efficiency",
        "Cost Effectiveness"
      ]
    },
    {
      number: 8,
      title: "Economic Valuation",
      topics: [
        "Concepts and Measurement of Value for Decision-Making",
        "Direct Method of Valuation",
        "Indirect Method of Valuation",
        "Contributions of Non-Market Valuation Methods",
        "Hedonic Models"
      ]
    },
    {
      number: 9,
      title: "Sustainability and Development",
      topics: [
        "Limits to Growth",
        "Origins of the Sustainability Problem",
        "The Pursuit of Sustainable Development"
      ]
    },
    {
      number: 10,
      title: "Population Growth and Natural Resources",
      topics: [
        "Impact of Population Growth on Economic Development",
        "Poverty, Population, and Natural Resources",
        "Poverty, Inequality, and Natural Resources"
      ]
    },
    {
      number: 11,
      title: "Input-Output Analysis, Technology and Environment",
      topics: [
        "Origin, Derivation, and Usefulness of the Model"
      ]
    },
    {
      number: 12,
      title: "Global Environmental Problems",
      topics: [
        "Global Environmental Problems",
        "Role of International Environmental Treaties in Controlling Global Pollution"
      ]
    }
  ]
},


{ code: "ECON 486",
  title: "Energy Economics",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "Nil",
  description:
    "This course explores the economics and market structures of different energy sources, including oil, coal, and natural gas, with particular focus on electricity, industry structure, and regulatory frameworks. It also examines public policy issues arising from electricity production and use, and the relationship between energy, economic growth, and the environment.",
  objectives: [
    "Provide a better understanding and analysis of global energy trends and the current energy situation.",
    "Enable students to combine economic tools with the goals of energy policy."
  ],
  learningOutcomes: [
    "Describe the historical background, production, and markets of oil, natural gas, and coal.",
    "Explain the regulatory framework of the electric utility industry.",
    "Summarize and explain major public policy issues regarding energy efficiency and carbon emissions.",
    "Analyze energy-related policy issues using standard economic tools."
  ],
  chapters: [
    {
      number: 1,
      title: "Introduction and Background",
      topics: [
        "Global Energy Trends and Current Situation",
        "Energy and the Economy: Biophysical Foundations"
      ]
    },
    {
      number: 2,
      title: "Oil Industry, History and Market Structure",
      topics: [
        "Oil, Gas, and Coal Resources: Geology, Discovery, Development, Production, and Refining",
        "World Distribution of Oil Resources and Production",
        "Non-Renewable Resource Scarcity Theory",
        "Oil Markets, Market Structure, and Pricing",
        "Oil Price Shocks and the Economy"
      ]
    },
    {
      number: 3,
      title: "Natural Gas, Nuclear and Coal Industry",
      topics: [
        "World Distribution of Coal, Gas, and Uranium Resources and Production",
        "Nuclear Energy"
      ]
    },
    {
      number: 4,
      title: "Supply and Demand for Electricity",
      topics: [
        "Supply and Demand for Electricity in the United States",
        "Supply and Demand for Electricity in Pakistan",
        "Supply and Demand for Electricity in the Rest of the World"
      ]
    },
    {
      number: 5,
      title: "State Regulatory Model",
      topics: [
        "State Regulatory Model"
      ]
    },
    {
      number: 6,
      title: "Economics of Electric Power Production",
      topics: [
        "Economics of Electric Power Production",
        "Linear Programming",
        "Marginal Costs"
      ]
    },
    {
      number: 7,
      title: "Topics in Electric Tariff Design",
      topics: [
        "Topics in Electric Tariff Design"
      ]
    },
    {
      number: 8,
      title: "Electric Industry Restructuring",
      topics: [
        "Electric Industry Restructuring"
      ]
    },
    {
      number: 9,
      title: "Renewable Resources and Portfolio Standards",
      topics: [
        "Innovation and Learning Curve: Analysis of Alternative Energy Technologies",
        "Renewable Energy: Wind, Solar, and Geothermal",
        "Energy Storage"
      ]
    }
  ]
},


{ code: "ECON 487",
  title: "Economics of Climate Change",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "Nil",
  description:
    "This course examines climate change as a phenomenon affecting human livelihoods and economic sectors, particularly agriculture and natural resources. It explores human-induced environmental degradation, including natural resource mismanagement, overexploitation, deforestation, and unsustainable agricultural practices, alongside the need for adaptation and mitigation measures.",
  objectives: [
    "Impart a basic understanding of climate change concepts and adaptation and mitigation measures.",
    "Increase knowledge about climate risks, vulnerabilities, and potential impacts on economic development and poverty.",
    "Provide an up-to-date economic interpretation of climate change.",
    "Discuss and compare theoretical economic solutions to combating climate change.",
    "Outline possible future climate policy issues and their solutions."
  ],
  learningOutcomes: [
    "Clarify the concept of climate change, its causes, and consequences.",
    "Understand the threats climate change poses to global and local economies.",
    "Recognize potential measures needed to minimize the adverse economic impacts of climate change.",
    "Understand ways and means of addressing climate change-related research.",
    "Contribute to policy and development-related dialogue pertaining to climate change."
  ],
  chapters: [
    {
      number: 1,
      title: "Introduction",
      topics: [
        "Climate Change",
        "Climate Change Factors",
        "Global Warming"
      ]
    },
    {
      number: 2,
      title: "Causes and Consequences of Climate Change",
      topics: [
        "Greenhouse Gas Effect",
        "Trends in Global Carbon Emissions",
        "Trends and Projections for Global Climate"
      ]
    },
    {
      number: 3,
      title: "Economic Analysis of Climate Change",
      topics: [
        "Cost-Benefit Studies of Global Climate Change",
        "Climate Change and Inequality"
      ]
    },
    {
      number: 4,
      title: "Policy Responses to Climate Change",
      topics: [
        "Adaptation and Mitigation",
        "Climate Change Adaptation Studies",
        "Climate Change Mitigation: Economic Policy Options",
        "Carbon Taxes",
        "Tradable Permits",
        "Carbon Taxes versus Cap and Trade",
        "Other Policy Tools: Subsidies, Standards, Research and Development, and Technology Transfer",
        "The Technical Challenge"
      ]
    },
    {
      number: 5,
      title: "Climate Change Policy in Practice",
      topics: [
        "The Paris Agreement of 2015",
        "Adequacy of Climate Commitments",
        "Regional, National, and Local Actions",
        "Water, Forests, and Soils"
      ]
    }
  ]
},


{ code: "ECON 492",
  title: "Islamic Banking: Theory and Practice",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "Nil",
  description:
    "This course examines the Islamic banking system, emphasizing its historical development, Shariah-compliant financial structures, and Islamic retail, corporate, and treasury products.",
  objectives: [
    "Understand the features, evolution, growth, and development of the Islamic banking system across different periods.",
    "Understand the origin, legitimacy, Shariah principles, structure, mechanisms, and flows of different Islamic finance structures.",
    "Understand Islamic retail, corporate, and treasury products.",
    "Understand various forms of Islamic investment funds, Sukuk, and Takaful."
  ],
  learningOutcomes: [
    "Defend Islamic banking practices on Shariah grounds and address misconceptions about the functioning of dual banking systems.",
    "Recognize and identify corporate and investment banking products.",
    "Apply various Islamic finance structures to design Islamic retail products.",
    "Calculate returns, profits, and installments for Islamic retail, corporate, investment, and treasury products, Sukuk, and Takaful.",
    "Understand the key features, mechanisms, operations, and required documentation for Sukuk and Takaful."
  ],
  chapters: [
    {
      number: 1,
      title: "Introduction to Islamic Banking",
      topics: [
        "Salient Features of Islamic Finance and Banking Based on Shariah and Fiqh",
        "Prohibition of Riba",
        "Prohibition of Gharar",
        "Prohibition of Maysir",
        "Prohibition of Dealing in Unlawful Goods and Services",
        "Justice, Equity, and Business Ethics",
        "History and Development of Islamic Banking: 650 AD–750 AD",
        "History and Development of Islamic Banking: 750 AD–1900 AD",
        "History and Development of Islamic Banking: 1900 AD–2000 AD",
        "Islamic Banking from 2000 AD to the Present",
        "Difference between Islamic and Conventional Banking"
      ]
    },
    {
      number: 2,
      title: "Islamic Retail Products",
      topics: [
        "Islamic Finance Structures for Home Finance",
        "Islamic Finance Structures for Vehicle Finance",
        "Islamic Finance Structures for Personal Finance",
        "Islamic Finance Structures for Goods Finance",
        "Ujrah-Based Credit Card",
        "Islamic Bank Accounts: Current, Saving, and Investment Accounts"
      ]
    },
    {
      number: 3,
      title: "Islamic Corporate Products",
      topics: [
        "Islamic Bank Guarantee",
        "Islamic Finance Structures Based on Letters of Credit",
        "Corporate Finance Based on Islamic Finance Structures",
        "Working Capital Finance Based on Islamic Finance Structures",
        "Syndicate Finance Based on Islamic Finance Structures",
        "Current Account Based on Islamic Finance Structures"
      ]
    },
    {
      number: 4,
      title: "Islamic Treasury Products for Liquidity Management",
      topics: [
        "Commodity Instruments Based on Islamic Finance Structures",
        "Tawarruq Instruments Based on Islamic Finance Structures",
        "Islamic Agency Instruments",
        "Sukuk Instruments: Asset-Based Sukuk and Debt-Based Sukuk"
      ]
    },
    {
      number: 5,
      title: "Islamic Treasury Products for Risk Management",
      topics: [
        "Introduction to Risk Management",
        "Islamic Profit Rate Swap",
        "Currency Swap Based on Islamic Finance Structures",
        "Mechanism of Islamic Options Based on Islamic Finance Structures"
      ]
    },
    {
      number: 6,
      title: "Conventional Insurance Policy versus Islamic Takaful",
      topics: [
        "Takaful Models",
        "Contractual Relationship",
        "Takaful Account",
        "Takaful Indemnity",
        "Takaful Surplus",
        "Expiry of Takaful Policy",
        "Difference between Insurance and Takaful"
      ]
    },
    {
      number: 7,
      title: "Zakat Calculation in Case of Islamic Banks",
      topics: [
        "Legitimacy of Zakat",
        "Zakat on Fixed and Liquid/Current Assets",
        "Zakat on Liabilities, Provisions, and Reserves"
      ]
    }
  ]
},


{ code: "ECON 493",
  title: "Islamic Finance",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "Nil",
  description:
    "This course examines the Islamic financial system, focusing on its fundamental features, Shariah principles, and Shariah-compliant financial structures.",
  objectives: [
    "Explain the fundamental principles of Islamic Finance.",
    "Understand the evolution, growth, and development of Islamic Finance across different periods.",
    "Understand the origin, legitimacy, Shariah principles, structure, mechanisms, and flows of different Islamic finance structures."
  ],
  learningOutcomes: [
    "Understand the salient features of the Islamic financial system.",
    "Recognize and identify the differences between Islamic and conventional finance.",
    "Apply Islamic finance structures in the monetary and capital institutions of an Islamic state."
  ],
  chapters: [
    {
      number: 1,
      title: "Definition of Islamic Finance Based on Shariah and Fiqh",
      topics: [
        "Definition of Islamic Finance Based on Shariah and Fiqh"
      ]
    },
    {
      number: 2,
      title: "Features of Islamic Finance",
      topics: [
        "Prohibition of Riba",
        "Prohibition of Gharar",
        "Prohibition of Maysir",
        "Prohibition of Dealing in Unlawful Goods and Services",
        "Justice, Equity, and Business Ethics"
      ]
    },
    {
      number: 3,
      title: "History and Development of Islamic Finance",
      topics: [
        "Islamic Finance during 650 AD–750 AD",
        "Islamic Finance during 750 AD–1900 AD",
        "Islamic Finance during 1900 AD–2000 AD",
        "Islamic Finance from 2000 AD to the Present"
      ]
    },
    {
      number: 4,
      title: "Shariah-Compliant Islamic Finance Structures",
      topics: [
        "Barter Trading (Bay al-Muqayada)",
        "General Sale (Bay al-Mutlaq)",
        "Exchange Sale (Bay al-Sarf)",
        "Markup Sale (Murabaha)",
        "Deferred Payment Sale (Bay' Bithaman Ajil)",
        "Monetization (Tawarruq)",
        "Ena Contract",
        "Salam Sale (Bai Salam)",
        "Manufacturing Finance (Istisna)",
        "Partnership (Musharaka)",
        "Venture Capital (Mudaraba)",
        "Islamic Lease (Ijara)",
        "Pledge (Rahn)",
        "Guarantee (Kafala)",
        "Wakala",
        "Hawala",
        "Wadia",
        "Muqassa",
        "Urboun",
        "Waad (Promise)",
        "Qard"
      ]
    },
    {
      number: 5,
      title: "Difference between Islamic Finance and Conventional Finance",
      topics: [
        "Difference between Islamic Finance and Conventional Finance"
      ]
    }
  ]
},


{ code: "ECON 494",
  title: "Introduction to Divine Economics",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "Nil",
  description:
    "This course introduces Divine Economics as a relatively new branch of economics. It examines similarities and differences between Islamic Economics, conventional economics, and Economics of Religion developed by Western economists, before introducing the mechanism of Divine Economics.",
  objectives: [
    "Study the basic concepts, terms, and definitions of Divine Economics.",
    "Introduce similarities and differences between Islamic Economics, conventional economics, and Economics of Religion developed by Western economists.",
    "Empirically analyze the effects of non-economic factors, including faith, spirituality, ethics, and values, on economic allocation decisions and vice versa."
  ],
  learningOutcomes: [
    "Understand the fundamentals of Divine Economics.",
    "Differentiate between Islamic Economics, conventional economics, and Economics of Religion developed by Western economists.",
    "Analyze the interrelationships among economic and non-economic variables."
  ],
  chapters: [
    {
      number: 1,
      title: "Background",
      topics: [
        "Introduction to Conventional Economics",
        "Basic Assumptions and Implications of Conventional Economics",
        "Critical Appraisal of Conventional Economics",
        "The Need for Divine Economics",
        "Historical Perspective: Economy before Economics",
        "Recent Developments: Islamic Economics",
        "Christian Economics",
        "Social Economics",
        "Human Economics and Neo-Home Economics",
        "New Economics"
      ]
    },
    {
      number: 2,
      title: "The Divine Economics",
      topics: [
        "The Point of Departure from Convention: The Concept of Life after Death",
        "The Concept of Rationality",
        "The Concept of Two Lives and the Life-Cycle in Religious Perspective",
        "The Concept of Utility"
      ]
    },
    {
      number: 3,
      title: "General Divine Economics Model",
      topics: [
        "Recognizing Both the Body and the Soul",
        "The Divine Requirements of Economic Behavior",
        "Consumer Problem, Objective, and Constraint",
        "Econometric Framework"
      ]
    },
    {
      number: 4,
      title: "The Empirical Testing of Divine Economics",
      topics: [
        "Identifying and Defining Socioeconomic Variables",
        "Demographic, Cultural, Environmental, and Religious Variables",
        "Developing Research Tools",
        "Conducting Faith-Based Economic Surveys",
        "Use of Qualitative Data and Mixed Methods"
      ]
    },
    {
      number: 5,
      title: "Measuring Religiosity",
      topics: [
        "Categories of Population According to Religiosity",
        "Developing Religiosity Scales",
        "Problems and Limitations of Religiosity Scales"
      ]
    },
    {
      number: 6,
      title: "Interpreting the Results of Faith-Based Economics",
      topics: [
        "Descriptive Analysis",
        "Regression Analysis",
        "Data Visualization",
        "Empirical Results of Divine Economics and the Knowledge of Religions"
      ]
    },
    {
      number: 7,
      title: "Recent Empirical Findings",
      topics: [
        "Role of Religiosity in Labour Supply Decisions",
        "Religiosity and Charity",
        "Leisure",
        "Voluntary Work",
        "Religious Activities",
        "Home Production Activities",
        "Spirituality and Economic Behavior",
        "Values and Economic Behavior"
      ]
    }
  ]
},


{ code: "ECON 495",
  title: "Comparative Economic Systems",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "Nil",
  description:
    "This course examines major economic systems of the world in theory and practice. It explores how economic systems operate and how economic theory interacts with government policy, history, and culture to explain economic performance. It covers advanced capitalist economies, former socialist economies, East Asian economies, Iran as an example of an Islamic-based economy, and India's integration into the global economy.",
  objectives: [
    "Understand major economic systems.",
    "Understand how economic systems work and how economic theory interacts with government policy, history, and culture to explain economic performance.",
    "Develop an in-depth understanding of advanced market capitalist countries in comparison with socialist, transitional, and emerging economies."
  ],
  learningOutcomes: [
    "Acquire knowledge of economic concepts important to understanding how economies perform.",
    "Understand how government policies affect economic performance and how major economic events and associated policies influence the performance of major economies.",
    "Address institutional issues through informed application of modern microeconomic theory.",
    "Evaluate how economic events and associated government policies affect economic performance.",
    "Demonstrate understanding of major economic events and policies and collect, analyze, and present data on economic performance in major world economies."
  ],
  chapters: [
    {
      number: 1,
      title: "Economic Growth and Performance",
      topics: [
        "Measuring Economic Growth and Performance",
        "Markets and Government",
        "What Makes Economies Grow?",
        "Selected Studies of Economic Growth and Performance"
      ]
    },
    {
      number: 2,
      title: "Capitalism and its Alternatives",
      topics: [
        "The Developing World Economy",
        "Economic Development and Policy in Western Europe: United Kingdom, France, Germany, Ireland, and Sweden",
        "The United States and Western Offshoots",
        "East Asian Capitalism: Japan, Singapore, South Korea, and Taiwan",
        "Selected Research Papers on Capitalism and its Alternatives"
      ]
    },
    {
      number: 3,
      title: "The Socialist Experiment",
      topics: [
        "The Soviet Union and Eastern Europe",
        "Reform and Transition after the Collapse",
        "China's Development Experience",
        "Selected Research Papers on Socialism"
      ]
    },
    {
      number: 4,
      title: "Economic Performance in the Rest of the World",
      topics: [
        "Economic Performance in the Rest of the World"
      ]
    },
    {
      number: 5,
      title: "Exceptions of Mainstream Economic Systems",
      topics: [
        "Exceptions of Mainstream Economic Systems"
      ]
    },
    {
      number: 6,
      title: "Transitional and Emerging Economies",
      topics: [
        "Transitional and Emerging Economies"
      ]
    },
    {
      number: 7,
      title: "Selected Research Papers on Socialism",
      topics: [
        "Selected Research Papers on Socialism"
      ]
    }
  ]
},


{ code: "ECON 496",
  title: "Economy, Ethics and Universal Values",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "Nil",
  description:
    "This course introduces basic ethics, ethical theories, and their applications in daily life. It aims to help students improve their everyday behavior through ethical principles and apply these principles to economic performance.",
  objectives: [
    "Understand the basics of ethics in general and Islamic ethics in particular.",
    "Identify and comprehend ethical issues and values with important implications for individual, local, and global economies.",
    "Identify practical remedies for economic problems caused by ethical issues.",
    "Apply universal values and ethical principles, such as the Golden Rule, to improve human well-being."
  ],
  learningOutcomes: [
    "Know and apply ethical principles in daily life from the perspective of universal values and Islamic principles."
  ],
  chapters: [
    {
      number: 1,
      title: "Introduction",
      topics: [
        "Ethics",
        "Universal Values",
        "Basic Concepts",
        "Terms, Definitions, and Philosophy",
        "Difference between Ethics, Values, Norms, Principles, Codes, Standards, Etiquettes, and Laws"
      ]
    },
    {
      number: 2,
      title: "Importance of Ethics and Values in Economy",
      topics: [
        "Human Domain: Self, Family, Society, Nation, World, Environment, and Perceived Ultimate Reality",
        "Implications of Ethics for Economic Decision-Making"
      ]
    },
    {
      number: 3,
      title: "Philosophy of Ethics",
      topics: [
        "Aristotle, Naraqi, Ghazali, Shah Waliullah, Adam Smith, Kant, Bentham, Rawls, and Amartya Sen",
        "Ethical Theories and Evolution of Economics",
        "Egoism",
        "Utilitarianism",
        "Right Theory",
        "Deontology",
        "Divine Command Theory"
      ]
    },
    {
      number: 4,
      title: "Islamic Philosophy of Ethics",
      topics: [
        "Human Nature",
        "The Body, Soul, and Self",
        "Types and Levels of Soul and Self",
        "Soul Purification and Adornment"
      ]
    },
    {
      number: 5,
      title: "Science of Economics and Islamic Philosophy of Ethics",
      topics: [
        "Science of Economics and Islamic Philosophy of Ethics"
      ]
    },
    {
      number: 6,
      title: "Powers of Soul",
      topics: [
        "Power of Anger",
        "Power of Intellect",
        "Power of Imagination",
        "Power of Passion"
      ]
    },
    {
      number: 7,
      title: "Universal Values",
      topics: [
        "Nature, Type, and Classification of Values",
        "Conventional Approaches to Universal Values",
        "Divine Economics Approach to Universal Values",
        "Universal Values and Religions",
        "Alternative Lists of Universal Values"
      ]
    },
    {
      number: 8,
      title: "Workshop on Theory and Practice of Ethics",
      topics: [
        "Emerging Trends and Recent Developments",
        "Student Presentations"
      ]
    },
    {
      number: 9,
      title: "Introduction to Contemporary Values Survey",
      topics: [
        "World Values Survey",
        "European Social Survey",
        "American Values Survey",
        "Universal Values Survey"
      ]
    }
  ]
},


{ code: "ENG 101",
  title: "English I",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "Nil",
  description:
    "This course aims to enhance students' English language skills and develop critical thinking through grammar, comprehension, discussion, listening, translation, paragraph writing, and presentation skills.",
  objectives: [
    "Enhance English language skills.",
    "Develop critical thinking."
  ],
  learningOutcomes: [
    "Apply basic grammar rules, including parts of speech, articles, sentence structure, voice, and punctuation.",
    "Comprehend written texts and answer questions based on them.",
    "Participate in discussions and everyday conversations.",
    "Improve listening skills through selected documentaries and films.",
    "Translate Urdu text into English.",
    "Write unified paragraphs and deliver basic presentations."
  ],
  chapters: [
    {
      number: 1,
      title: "Basics of Grammar",
      topics: [
        "Parts of Speech and Use of Articles",
        "Sentence Structure",
        "Active and Passive Voice",
        "Practice in Unified Sentence",
        "Analysis of Phrase, Clause, and Sentence Structure",
        "Transitive and Intransitive Verbs",
        "Punctuation and Spelling"
      ]
    },
    {
      number: 2,
      title: "Comprehension",
      topics: [
        "Answers to Questions on a Given Text"
      ]
    },
    {
      number: 3,
      title: "Discussion",
      topics: [
        "General Topics",
        "Everyday Conversation",
        "Teacher-Selected Discussion Topics According to Student Level"
      ]
    },
    {
      number: 4,
      title: "Listening Skills",
      topics: [
        "Listening Practice through Carefully Selected Documentaries and Films"
      ]
    },
    {
      number: 5,
      title: "Translation Skills",
      topics: [
        "Translation from Urdu to English"
      ]
    },
    {
      number: 6,
      title: "Paragraph Writing",
      topics: [
        "Paragraph Writing",
        "Topics Selected at the Discretion of the Teacher"
      ]
    },
    {
      number: 7,
      title: "Presentation Skills",
      topics: [
        "Introduction to Presentation Skills"
      ]
    },
    {
      number: 8,
      title: "Extensive Reading and Vocabulary Building",
      topics: [
        "Extensive Reading for Vocabulary Building"
      ]
    }
  ]
},


{ code: "ENG 102",
  title: "English II",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "English I (Functional English)",
  description:
    "This course develops students' communication skills to enable them to meet real-life communication needs. It covers paragraph and essay writing, CVs and job applications, translation, study skills, academic communication, and presentation skills.",
  objectives: [
    "Enable students to meet their real-life communication needs."
  ],
  learningOutcomes: [
    "Write unified and coherent paragraphs and introductory essays.",
    "Prepare CVs and job applications.",
    "Translate Urdu text into English.",
    "Apply skimming, scanning, intensive reading, extensive reading, and speed-reading techniques.",
    "Write summaries and précis and demonstrate comprehension.",
    "Prepare letters, memos, and meeting minutes.",
    "Use libraries and the internet for academic purposes.",
    "Deliver presentations with attention to content, style, pronunciation, and personality development."
  ],
  chapters: [
    {
      number: 1,
      title: "Paragraph Writing",
      topics: [
        "Writing a Good Paragraph",
        "Unity and Coherence in Paragraph Writing"
      ]
    },
    {
      number: 2,
      title: "Essay Writing",
      topics: [
        "Introduction to Essay Writing"
      ]
    },
    {
      number: 3,
      title: "CV and Job Application",
      topics: [
        "CV Writing",
        "Job Application Writing"
      ]
    },
    {
      number: 4,
      title: "Translation Skills",
      topics: [
        "Translation from Urdu to English"
      ]
    },
    {
      number: 5,
      title: "Study Skills",
      topics: [
        "Skimming and Scanning",
        "Intensive and Extensive Reading",
        "Speed Reading",
        "Summary Writing",
        "Précis Writing",
        "Comprehension"
      ]
    },
    {
      number: 6,
      title: "Academic Skills",
      topics: [
        "Letter Writing",
        "Memo Writing",
        "Minutes of Meetings",
        "Use of Library",
        "Use of Internet"
      ]
    },
    {
      number: 7,
      title: "Presentation Skills",
      topics: [
        "Personality Development",
        "Presentation Content and Style",
        "Pronunciation",
        "Documentary Discussions and Reviews"
      ]
    }
  ]
},


{ code: "ENG 103",
  title: "English III",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "English II (Communication Skills)",
  description:
    "This course enhances English language skills and critical thinking through presentation skills, different forms of essay writing, academic and research writing, technical report writing, and progress report writing.",
  objectives: [
    "Enhance English language skills.",
    "Develop critical thinking."
  ],
  learningOutcomes: [
    "Deliver effective presentations.",
    "Write descriptive, narrative, discursive, and argumentative essays.",
    "Prepare proposals for research papers and term papers.",
    "Write research papers and term papers with appropriate style, content, language, form, clarity, and consistency.",
    "Prepare technical reports and progress reports.",
    "Improve vocabulary through extensive reading."
  ],
  chapters: [
    {
      number: 1,
      title: "Presentation Skills",
      topics: [
        "Presentation Skills"
      ]
    },
    {
      number: 2,
      title: "Essay Writing",
      topics: [
        "Descriptive Essay Writing",
        "Narrative Essay Writing",
        "Discursive Essay Writing",
        "Argumentative Essay Writing"
      ]
    },
    {
      number: 3,
      title: "Academic Writing",
      topics: [
        "Writing a Proposal for a Research Paper or Term Paper",
        "Writing a Research Paper or Term Paper",
        "Style and Content",
        "Language and Form",
        "Clarity and Consistency"
      ]
    },
    {
      number: 4,
      title: "Technical Report Writing",
      topics: [
        "Technical Report Writing"
      ]
    },
    {
      number: 5,
      title: "Progress Report Writing",
      topics: [
        "Progress Report Writing"
      ]
    },
    {
      number: 6,
      title: "Extensive Reading and Vocabulary Building",
      topics: [
        "Extensive Reading for Vocabulary Building"
      ]
    }
  ]
},


{ code: "PAK 101",
  title: "Pakistan Studies",
  creditHours: 2,
  contactHours: 32,
  prerequisite: "Nil",
  description:
    "This course develops an understanding of Pakistan's historical perspective, ideological foundations, government, politics, contemporary society, national development, and challenges facing the country.",
  objectives: [
    "Develop a vision of the historical perspective, government, politics, contemporary Pakistan, and the ideological background of Pakistan.",
    "Study the process of governance, national development, and issues arising in the modern age that pose challenges to Pakistan."
  ],
  learningOutcomes: [
    "Explain the ideological and historical foundations of Pakistan.",
    "Understand the factors leading to Muslim separatism.",
    "Describe the people, land, and geographical features of Pakistan.",
    "Understand the political and constitutional phases of Pakistan.",
    "Analyze contemporary economic, social, ethnic, and foreign policy issues of Pakistan."
  ],
  chapters: [
    {
      number: 1,
      title: "Historical Perspective",
      topics: [
        "Ideological Rationale with Special Reference to Sir Syed Ahmed Khan",
        "Allama Muhammad Iqbal",
        "Quaid-i-Azam Muhammad Ali Jinnah",
        "Factors Leading to Muslim Separatism",
        "People and Land",
        "Indus Civilization",
        "Muslim Advent",
        "Location and Geo-Physical Features"
      ]
    },
    {
      number: 2,
      title: "Government and Politics in Pakistan",
      topics: [
        "Political and Constitutional Phase: 1947–1958",
        "Political and Constitutional Phase: 1958–1971",
        "Political and Constitutional Phase: 1971–1977",
        "Political and Constitutional Phase: 1977–1988",
        "Political and Constitutional Phase: 1988–1999",
        "Political and Constitutional Phase: 1999 Onward"
      ]
    },
    {
      number: 3,
      title: "Contemporary Pakistan",
      topics: [
        "Economic Institutions and Issues",
        "Society and Social Structure",
        "Ethnicity",
        "Foreign Policy of Pakistan and Challenges",
        "Futuristic Outlook of Pakistan"
      ]
    }
  ]
},


{ code: "ISL 101",
  title: "Islamic Studies",
  creditHours: 2,
  contactHours: 32,
  prerequisite: "Nil",
  description:
    "This course provides basic information about Islamic Studies, Islamic civilization, Quranic studies, Sunnah, Islamic law, worship, faith, Islamic economic and political systems, and the social and ethical foundations of Islam.",
  objectives: [
    "Provide basic information about Islamic Studies.",
    "Enhance students' understanding of Islamic Civilization.",
    "Improve students' skills in performing prayers and other acts of worship.",
    "Enhance students' skills in understanding issues related to faith and religious life."
  ],
  learningOutcomes: [
    "Understand basic concepts and history of the Quran and Uloom-ul-Quran.",
    "Understand selected Quranic texts and their ethical and religious themes.",
    "Explain the Seerat of the Holy Prophet (S.A.W.) in Makkah and Madina.",
    "Understand Hadith, Sunnah, and their legal position.",
    "Understand Islamic law, jurisprudence, culture, civilization, and history.",
    "Recognize the contributions of Muslims to science.",
    "Understand the Islamic economic, political, and social systems."
  ],
  chapters: [
    {
      number: 1,
      title: "Introduction to Quran Studies",
      topics: [
        "Basic Concepts of Quran",
        "History of Quran",
        "Uloom-ul-Quran"
      ]
    },
    {
      number: 2,
      title: "Study of Selected Text of Holy Quran",
      topics: [
        "Verses of Surah Al-Baqarah Related to Faith (284–286)",
        "Verses of Surah Al-Hujurat Related to Adab Al-Nabi (1–18)",
        "Verses of Surah Al-Muminoon Related to Characteristics of the Faithful (1–11)",
        "Verses of Surah Al-Furqan Related to Social Ethics (63–77)",
        "Verses of Surah Al-An'am Related to Ahkam (152–154)"
      ]
    },
    {
      number: 3,
      title: "Selected Quranic Texts: Adab, Reflection and Judgment",
      topics: [
        "Verses of Surah Al-Ahzab Related to Adab al-Nabi (6, 21, 40, 56, 57, 58)",
        "Verses of Surah Al-Hashr Related to Thinking and the Day of Judgment (18–20)",
        "Verses of Surah Al-Saff Related to Tafakkur and Tadabbur (1–14)"
      ]
    },
    {
      number: 4,
      title: "Seerat of the Holy Prophet (S.A.W.) I",
      topics: [
        "Life of Muhammad Bin Abdullah before Prophethood",
        "Life of the Holy Prophet (S.A.W.) in Makkah",
        "Important Lessons Derived from the Life of the Holy Prophet in Makkah"
      ]
    },
    {
      number: 5,
      title: "Seerat of the Holy Prophet (S.A.W.) II",
      topics: [
        "Life of the Holy Prophet (S.A.W.) in Madina",
        "Important Events of the Life of the Holy Prophet in Madina",
        "Important Lessons Derived from the Life of the Holy Prophet in Madina"
      ]
    },
    {
      number: 6,
      title: "Introduction to Sunnah",
      topics: [
        "Basic Concepts of Hadith",
        "History of Hadith",
        "Kinds of Hadith",
        "Uloom-ul-Hadith",
        "Sunnah and Hadith",
        "Legal Position of Sunnah"
      ]
    },
    {
      number: 7,
      title: "Selected Study from Text of Hadith",
      topics: [
        "Selected Study from Text of Hadith"
      ]
    },
    {
      number: 8,
      title: "Introduction to Islamic Law and Jurisprudence",
      topics: [
        "Basic Concepts of Islamic Law and Jurisprudence",
        "History and Importance of Islamic Law and Jurisprudence",
        "Sources of Islamic Law and Jurisprudence",
        "Nature of Differences in Islamic Law",
        "Islam and Sectarianism"
      ]
    },
    {
      number: 9,
      title: "Islamic Culture and Civilization",
      topics: [
        "Basic Concepts of Islamic Culture and Civilization",
        "Historical Development of Islamic Culture and Civilization",
        "Characteristics of Islamic Culture and Civilization",
        "Islamic Culture and Civilization and Contemporary Issues"
      ]
    },
    {
      number: 10,
      title: "Islam and Science",
      topics: [
        "Basic Concepts of Islam and Science",
        "Contributions of Muslims in the Development of Science",
        "Quran and Science"
      ]
    },
    {
      number: 11,
      title: "Islamic Economic System",
      topics: [
        "Basic Concepts of Islamic Economic System",
        "Means of Distribution of Wealth in Islamic Economics",
        "Islamic Concept of Riba",
        "Islamic Ways of Trade and Commerce"
      ]
    },
    {
      number: 12,
      title: "Political System of Islam",
      topics: [
        "Basic Concepts of Islamic Political System",
        "Islamic Concept of Sovereignty",
        "Basic Institutions of Government in Islam"
      ]
    },
    {
      number: 13,
      title: "Islamic History",
      topics: [
        "Period of Khilafat-e-Rashida",
        "Period of Umayyads",
        "Period of Abbasids"
      ]
    },
    {
      number: 14,
      title: "Social System of Islam",
      topics: [
        "Basic Concepts of Social System of Islam",
        "Elements of Family",
        "Ethical Values of Islam"
      ]
    }
  ]
},


{ code: "MAT 101",
  title: "Mathematics I (Algebra)",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "Mathematics at Secondary Level",
  description:
    "This course prepares students who are not majoring in Mathematics with essential algebraic tools and techniques that can be applied in their respective disciplines.",
  objectives: [
    "Prepare non-mathematics students with essential tools of algebra.",
    "Enable students to apply algebraic concepts and techniques in their respective disciplines."
  ],
  learningOutcomes: [
    "Understand real and complex number systems, sets, and functions.",
    "Perform matrix operations and solve systems of linear equations.",
    "Solve quadratic equations and analyze their roots.",
    "Understand arithmetic, geometric, and harmonic progressions.",
    "Apply mathematical induction and the binomial theorem.",
    "Use fundamental trigonometric concepts and identities."
  ],
  chapters: [
    {
      number: 1,
      title: "Preliminaries",
      topics: [
        "Real-Number System",
        "Complex Numbers",
        "Introduction to Sets",
        "Set Operations",
        "Functions",
        "Types of Functions"
      ]
    },
    {
      number: 2,
      title: "Matrices",
      topics: [
        "Introduction to Matrices",
        "Types of Matrices",
        "Matrix Inverse",
        "Determinants",
        "Systems of Linear Equations",
        "Cramer's Rule"
      ]
    },
    {
      number: 3,
      title: "Quadratic Equations",
      topics: [
        "Solution of Quadratic Equations",
        "Qualitative Analysis of Roots",
        "Equations Reducible to Quadratic Equations",
        "Cube Roots of Unity",
        "Relation between Roots and Coefficients of Quadratic Equations"
      ]
    },
    {
      number: 4,
      title: "Sequences and Series",
      topics: [
        "Arithmetic Progression",
        "Geometric Progression",
        "Harmonic Progression"
      ]
    },
    {
      number: 5,
      title: "Binomial Theorem",
      topics: [
        "Introduction to Mathematical Induction",
        "Binomial Theorem with Rational Indices",
        "Binomial Theorem with Irrational Indices"
      ]
    },
    {
      number: 6,
      title: "Trigonometry",
      topics: [
        "Fundamentals of Trigonometry",
        "Trigonometric Identities"
      ]
    }
  ]
},


{ code: "STA 101",
  title: "Statistics-I",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "Nil",
  description:
    "This course introduces the definition, importance, classification, tabulation, and graphical presentation of data. It covers measures of central tendency and dispersion, with practical applications in statistical data analysis.",
  objectives: [
    "Introduce the definition and importance of Statistics.",
    "Develop skills in classifying, tabulating, and presenting data.",
    "Understand and calculate measures of central tendency and dispersion.",
    "Develop practical skills in statistical calculations and graphical representation."
  ],
  learningOutcomes: [
    "Explain the importance and applications of Statistics.",
    "Distinguish between different types of data and variables.",
    "Construct frequency distributions and graphical presentations.",
    "Calculate arithmetic, geometric, and harmonic means, median, quantiles, and mode.",
    "Calculate range, quartile deviation, mean deviation, variance, and standard deviation.",
    "Interpret coefficient of variation, skewness, and kurtosis."
  ],
  chapters: [
    {
      number: 1,
      title: "Introduction to Statistics and Data",
      topics: [
        "Definition and Importance of Statistics in Agriculture",
        "Data",
        "Different Types of Data",
        "Variables"
      ]
    },
    {
      number: 2,
      title: "Classification and Tabulation of Data",
      topics: [
        "Classification of Data",
        "Tabulation of Data",
        "Frequency Distribution"
      ]
    },
    {
      number: 3,
      title: "Graphical Representation of Data",
      topics: [
        "Stem-and-Leaf Diagram",
        "Histogram",
        "Frequency Polygon",
        "Frequency Curve",
        "Various Types of Graphs"
      ]
    },
    {
      number: 4,
      title: "Measures of Central Tendency",
      topics: [
        "Definition and Calculation of Arithmetic Mean",
        "Geometric Mean",
        "Harmonic Mean",
        "Median",
        "Quantiles",
        "Mode",
        "Grouped and Ungrouped Data"
      ]
    },
    {
      number: 5,
      title: "Measures of Dispersion",
      topics: [
        "Range",
        "Quartile Deviation",
        "Mean Deviation",
        "Standard Deviation",
        "Variance",
        "Coefficient of Variation"
      ]
    },
    {
      number: 6,
      title: "Practical Statistical Analysis",
      topics: [
        "Construction of Frequency Distribution",
        "Stem-and-Leaf Diagram",
        "Preparation of Various Types of Graphs",
        "Calculation of Arithmetic Mean, Geometric Mean, and Harmonic Mean",
        "Calculation of Median, Quartiles, and Mean Deviation",
        "Calculation of Standard Deviation and Variance",
        "Coefficient of Variation",
        "Skewness and Kurtosis"
      ]
    }
  ]
},


{ code: "STA 102",
  title: "Statistics-II",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "Statistics-I",
  description:
    "This course covers sampling techniques, probability and sampling distributions, estimation, hypothesis testing, and statistical inference. Practical work includes sampling methods, statistical tests, correlation, regression, and analysis of variance.",
  objectives: [
    "Understand probability and sampling techniques.",
    "Develop knowledge of sampling distributions and statistical inference.",
    "Apply estimation and hypothesis-testing procedures.",
    "Develop practical skills in statistical tests and data analysis."
  ],
  learningOutcomes: [
    "Distinguish between probability and non-probability sampling methods.",
    "Apply simple random, stratified random, and systematic sampling.",
    "Understand sampling distributions of means and differences between means.",
    "Perform estimation and hypothesis testing.",
    "Explain Type I and Type II errors.",
    "Apply Z-tests, t-tests, paired t-tests, and chi-square tests.",
    "Test hypotheses about population variance.",
    "Apply correlation, regression, and analysis of variance techniques."
  ],
  chapters: [
    {
      number: 1,
      title: "Sampling Techniques",
      topics: [
        "Probability Sampling",
        "Non-Probability Sampling",
        "Simple Random Sampling",
        "Stratified Random Sampling",
        "Systematic Sampling",
        "Sampling Error"
      ]
    },
    {
      number: 2,
      title: "Sampling Distributions",
      topics: [
        "Sampling Distribution of Mean",
        "Sampling Distribution of Difference between Two Means"
      ]
    },
    {
      number: 3,
      title: "Estimation and Hypothesis Testing",
      topics: [
        "Theory of Estimation",
        "Testing of Hypotheses",
        "Type I Error",
        "Type II Error"
      ]
    },
    {
      number: 4,
      title: "Tests of Means",
      topics: [
        "Testing Hypotheses about Population Mean",
        "Z-Test",
        "t-Test",
        "Testing the Difference between Two Population Means",
        "Paired t-Test"
      ]
    },
    {
      number: 5,
      title: "Chi-Square Test and Testing of Variance",
      topics: [
        "Test of Association of Attributes",
        "Chi-Square (χ²) Test",
        "Testing Hypotheses about Variance"
      ]
    },
    {
      number: 6,
      title: "Practical Sampling and Statistical Inference",
      topics: [
        "Random Sampling",
        "Stratified Random Sampling",
        "Sampling Distribution of Mean",
        "Testing Hypotheses Regarding Population Mean",
        "Testing Hypotheses about the Difference between Population Means",
        "Chi-Square Test"
      ]
    },
    {
      number: 7,
      title: "Correlation and Regression",
      topics: [
        "Testing of Correlation Coefficient",
        "Fitting of Simple Linear Regression"
      ]
    },
    {
      number: 8,
      title: "Analysis of Variance",
      topics: [
        "One-Way ANOVA",
        "Two-Way ANOVA"
      ]
    }
  ]
},


{ code: "ICT 101",
  title: "Introduction to Information and Communication Technologies",
  creditHours: 3,
  contactHours: 48,
  prerequisite: "None",
  description:
    "This introductory course covers ICT terminology, computer hardware and software, operating systems, programming, databases, information systems, networking, data communication, the Internet, World Wide Web, and ICT-based applications.",
  objectives: [
    "Introduce fundamental concepts and terminology associated with Information and Communication Technologies.",
    "Develop practical understanding of computer systems, software, networking, and Internet applications.",
    "Enable students to use common ICT tools for information processing, communication, and presentation."
  ],
  learningOutcomes: [
    "Understand different terms associated with ICT.",
    "Identify various components of a computer system.",
    "Identify categories of software and their uses.",
    "Define basic terms associated with communications and networking.",
    "Understand terminology associated with the Internet and World Wide Web.",
    "Use web browsers, email clients, and search utilities.",
    "Use text processing, spreadsheet, and presentation tools.",
    "Understand enabling and pervasive features of ICT."
  ],
  chapters: [
    {
      number: 1,
      title: "Basic Definitions and Concepts",
      topics: [
        "Basic Definitions of ICT",
        "Fundamental ICT Concepts",
        "ICT Terminologies"
      ]
    },
    {
      number: 2,
      title: "Computer Hardware and Components",
      topics: [
        "Computer Systems and Components",
        "Storage Devices",
        "Number Systems"
      ]
    },
    {
      number: 3,
      title: "Computer Software",
      topics: [
        "Operating Systems",
        "Programming Software",
        "Application Software"
      ]
    },
    {
      number: 4,
      title: "Programming, Databases and Information Systems",
      topics: [
        "Introduction to Programming",
        "Databases",
        "Information Systems"
      ]
    },
    {
      number: 5,
      title: "Computer Networks and Data Communication",
      topics: [
        "Networks",
        "Data Communication",
        "Basic Communication and Networking Concepts"
      ]
    },
    {
      number: 6,
      title: "The Internet, Browsers and Search Engines",
      topics: [
        "The Internet",
        "World Wide Web",
        "Web Browsers",
        "Search Engines"
      ]
    },
    {
      number: 7,
      title: "Internet Applications and Communication",
      topics: [
        "Email",
        "Collaborative Computing",
        "Social Networking",
        "E-Commerce"
      ]
    },
    {
      number: 8,
      title: "IT Security and Other Issues",
      topics: [
        "IT Security",
        "Other Issues in Information and Communication Technologies"
      ]
    },
    {
      number: 9,
      title: "Project Week",
      topics: [
        "Project Week"
      ]
    },
    {
      number: 10,
      title: "Review Week",
      topics: [
        "Review Week"
      ]
    }
  ]
}


];
