import type { LearningQuestion } from "./principlesMicroLearningActivities";

/** Initial chapter-aligned assessment bank for BS Economics core courses.
 * Questions are introductory/conceptual and can be expanded after detailed course content is added.
 */
export const coreEconomicsAssessmentQuestions: Record<string, Record<number, LearningQuestion[]>> = {
  "ECON 111": { // Principles of Macroeconomics
    1: [ // Introduction
      { id: "q1", topic: "Introduction", prompt: "Macroeconomics primarily studies:", options: ["Individual household choices only", "The economy as a whole", "One firm’s production decisions", "A single product market"], answer: 1, explanation: "Macroeconomics studies aggregate output, employment, inflation and other economy-wide outcomes." },
      { id: "q2", topic: "Introduction", prompt: "Gross domestic product (GDP) measures:", options: ["The market value of final goods and services produced within a country in a period", "All intermediate sales added together", "Only government tax revenue", "The value of household wealth"], answer: 0, explanation: "GDP measures the market value of final goods and services produced within a country during a given period." },
    ],
    2: [ // National Income Accounting
      { id: "q1", topic: "National Income Accounting", prompt: "In the expenditure approach, aggregate demand is commonly represented as:", options: ["C + I + G + (X − M)", "Wages + rent only", "Taxes − transfers", "Saving − consumption"], answer: 0, explanation: "The expenditure identity adds consumption, investment, government purchases and net exports." },
      { id: "q2", topic: "National Income Accounting", prompt: "A recessionary output gap occurs when:", options: ["Actual output is below potential output", "Actual output exceeds potential output", "Inflation is exactly zero", "Exports equal imports"], answer: 0, explanation: "A recessionary gap means actual real GDP is below the economy’s potential output." },
    ],
    3: [ // Components of Aggregate Demand
      { id: "q1", topic: "Components of Aggregate Demand", prompt: "Macroeconomics primarily studies:", options: ["Individual household choices only", "The economy as a whole", "One firm’s production decisions", "A single product market"], answer: 1, explanation: "Macroeconomics studies aggregate output, employment, inflation and other economy-wide outcomes." },
      { id: "q2", topic: "Components of Aggregate Demand", prompt: "Gross domestic product (GDP) measures:", options: ["The market value of final goods and services produced within a country in a period", "All intermediate sales added together", "Only government tax revenue", "The value of household wealth"], answer: 0, explanation: "GDP measures the market value of final goods and services produced within a country during a given period." },
    ],
  },
  "ECON 121": { // Statistics
    1: [ // Statistics and Statistical Thinking
      { id: "q1", topic: "Statistics and Statistical Thinking", prompt: "The primary purpose of descriptive statistics is to:", options: ["Summarize and present data", "Prove causation automatically", "Eliminate sampling error", "Guarantee a normal distribution"], answer: 0, explanation: "Descriptive statistics organize and summarize observed data." },
      { id: "q2", topic: "Statistics and Statistical Thinking", prompt: "The arithmetic mean is calculated by:", options: ["Dividing the sum of observations by their number", "Selecting the most frequent value", "Taking the middle observation only", "Subtracting the minimum from the maximum"], answer: 0, explanation: "The mean is the sum of observations divided by the number of observations." },
    ],
    2: [ // Organizing Data
      { id: "q1", topic: "Organizing Data", prompt: "A price index is primarily used to measure:", options: ["Changes in prices over time", "Changes in population only", "The level of real output directly", "The distribution of firm sizes"], answer: 0, explanation: "An index number summarizes relative change in a variable, such as prices, across periods." },
      { id: "q2", topic: "Organizing Data", prompt: "In a time series, a long-term persistent movement is called:", options: ["Trend", "Sampling frame", "Mode", "Random assignment"], answer: 0, explanation: "Trend is the long-run direction or movement in a time-series variable." },
    ],
    3: [ // Descriptive Measures
      { id: "q1", topic: "Descriptive Measures", prompt: "The probability of an impossible event is:", options: ["0", "0.5", "1", "−1"], answer: 0, explanation: "An impossible event has probability zero." },
      { id: "q2", topic: "Descriptive Measures", prompt: "A discrete random variable:", options: ["Takes countable values", "Must take every value in an interval", "Cannot have a probability distribution", "Is always normally distributed"], answer: 0, explanation: "A discrete random variable takes a finite or countably infinite set of values." },
    ],
    4: [ // Index Numbers
      { id: "q1", topic: "Index Numbers", prompt: "The total area under a normal probability density curve is:", options: ["1", "0", "0.5", "Dependent on the mean"], answer: 0, explanation: "A probability density integrates to one over its full range." },
      { id: "q2", topic: "Index Numbers", prompt: "The primary purpose of descriptive statistics is to:", options: ["Summarize and present data", "Prove causation automatically", "Eliminate sampling error", "Guarantee a normal distribution"], answer: 0, explanation: "Descriptive statistics organize and summarize observed data." },
    ],
    5: [ // Time Series Analysis
      { id: "q1", topic: "Time Series Analysis", prompt: "The arithmetic mean is calculated by:", options: ["Dividing the sum of observations by their number", "Selecting the most frequent value", "Taking the middle observation only", "Subtracting the minimum from the maximum"], answer: 0, explanation: "The mean is the sum of observations divided by the number of observations." },
      { id: "q2", topic: "Time Series Analysis", prompt: "A price index is primarily used to measure:", options: ["Changes in prices over time", "Changes in population only", "The level of real output directly", "The distribution of firm sizes"], answer: 0, explanation: "An index number summarizes relative change in a variable, such as prices, across periods." },
    ],
    6: [ // Probability
      { id: "q1", topic: "Probability", prompt: "In a time series, a long-term persistent movement is called:", options: ["Trend", "Sampling frame", "Mode", "Random assignment"], answer: 0, explanation: "Trend is the long-run direction or movement in a time-series variable." },
      { id: "q2", topic: "Probability", prompt: "The probability of an impossible event is:", options: ["0", "0.5", "1", "−1"], answer: 0, explanation: "An impossible event has probability zero." },
    ],
    7: [ // Random Variable and Discrete Distributions
      { id: "q1", topic: "Random Variable and Discrete Distributions", prompt: "A discrete random variable:", options: ["Takes countable values", "Must take every value in an interval", "Cannot have a probability distribution", "Is always normally distributed"], answer: 0, explanation: "A discrete random variable takes a finite or countably infinite set of values." },
      { id: "q2", topic: "Random Variable and Discrete Distributions", prompt: "The total area under a normal probability density curve is:", options: ["1", "0", "0.5", "Dependent on the mean"], answer: 0, explanation: "A probability density integrates to one over its full range." },
    ],
    8: [ // The Normal Distribution
      { id: "q1", topic: "The Normal Distribution", prompt: "The primary purpose of descriptive statistics is to:", options: ["Summarize and present data", "Prove causation automatically", "Eliminate sampling error", "Guarantee a normal distribution"], answer: 0, explanation: "Descriptive statistics organize and summarize observed data." },
      { id: "q2", topic: "The Normal Distribution", prompt: "The arithmetic mean is calculated by:", options: ["Dividing the sum of observations by their number", "Selecting the most frequent value", "Taking the middle observation only", "Subtracting the minimum from the maximum"], answer: 0, explanation: "The mean is the sum of observations divided by the number of observations." },
    ],
  },
  "ECON 141": { // Basic Mathematics
    1: [ // Preliminaries
      { id: "q1", topic: "Preliminaries", prompt: "A function assigns:", options: ["Each permitted input exactly one output", "Every input two outputs", "Only positive outputs", "A price to every market"], answer: 0, explanation: "A function maps each element of its domain to exactly one element of its codomain." },
      { id: "q2", topic: "Preliminaries", prompt: "The derivative of a function represents its:", options: ["Instantaneous rate of change", "Total accumulated area", "Fixed intercept only", "Average of all values"], answer: 0, explanation: "The derivative measures the instantaneous rate of change with respect to the variable." },
    ],
    2: [ // Functions of One Real Variable
      { id: "q1", topic: "Functions of One Real Variable", prompt: "For an interior maximum of a differentiable single-variable function, a necessary condition is:", options: ["First derivative equals zero", "Second derivative is always positive", "Function value equals zero", "Variable must be negative"], answer: 0, explanation: "At an interior stationary optimum, the first-order condition sets the derivative to zero." },
      { id: "q2", topic: "Functions of One Real Variable", prompt: "A definite integral can be interpreted geometrically as:", options: ["Signed area under a curve over an interval", "Slope at a point", "The number of roots", "The function’s intercept"], answer: 0, explanation: "A definite integral represents accumulated signed area over the integration interval." },
    ],
    3: [ // Single-Variable Optimization
      { id: "q1", topic: "Single-Variable Optimization", prompt: "A difference equation describes:", options: ["A variable’s evolution across discrete time periods", "Only continuous-time motion", "A static geometric shape", "A probability density only"], answer: 0, explanation: "Difference equations model changes in a variable from one discrete period to another." },
      { id: "q2", topic: "Single-Variable Optimization", prompt: "A function assigns:", options: ["Each permitted input exactly one output", "Every input two outputs", "Only positive outputs", "A price to every market"], answer: 0, explanation: "A function maps each element of its domain to exactly one element of its codomain." },
    ],
    4: [ // Integration of Functions
      { id: "q1", topic: "Integration of Functions", prompt: "The derivative of a function represents its:", options: ["Instantaneous rate of change", "Total accumulated area", "Fixed intercept only", "Average of all values"], answer: 0, explanation: "The derivative measures the instantaneous rate of change with respect to the variable." },
      { id: "q2", topic: "Integration of Functions", prompt: "For an interior maximum of a differentiable single-variable function, a necessary condition is:", options: ["First derivative equals zero", "Second derivative is always positive", "Function value equals zero", "Variable must be negative"], answer: 0, explanation: "At an interior stationary optimum, the first-order condition sets the derivative to zero." },
    ],
    5: [ // Difference Equations
      { id: "q1", topic: "Difference Equations", prompt: "A definite integral can be interpreted geometrically as:", options: ["Signed area under a curve over an interval", "Slope at a point", "The number of roots", "The function’s intercept"], answer: 0, explanation: "A definite integral represents accumulated signed area over the integration interval." },
      { id: "q2", topic: "Difference Equations", prompt: "A difference equation describes:", options: ["A variable’s evolution across discrete time periods", "Only continuous-time motion", "A static geometric shape", "A probability density only"], answer: 0, explanation: "Difference equations model changes in a variable from one discrete period to another." },
    ],
  },
  "ECON 201": { // Intermediate Microeconomics
    1: [ // Introduction
      { id: "q1", topic: "Introduction", prompt: "A consumer’s budget constraint is determined by:", options: ["Income and the prices of goods", "Technology and firm size", "The money supply only", "Government expenditure only"], answer: 0, explanation: "The budget constraint identifies affordable consumption bundles given income and prices." },
      { id: "q2", topic: "Introduction", prompt: "An indifference curve shows bundles that provide:", options: ["The same level of utility", "The same money income", "The same production cost", "The same market supply"], answer: 0, explanation: "All bundles on a given indifference curve yield the same utility to the consumer." },
    ],
    2: [ // Consumer Theory
      { id: "q1", topic: "Consumer Theory", prompt: "The law of demand states that, other things equal:", options: ["Quantity demanded falls as price rises", "Demand always rises with price", "Supply falls when income rises", "Price is independent of quantity"], answer: 0, explanation: "The law of demand describes an inverse relationship between own price and quantity demanded, ceteris paribus." },
      { id: "q2", topic: "Consumer Theory", prompt: "A production function expresses the relationship between:", options: ["Inputs and maximum output", "Income and consumption only", "Price and tax revenue", "Saving and investment only"], answer: 0, explanation: "A production function relates quantities of inputs to the output they can produce." },
    ],
    3: [ // Theory of Demand and Supply
      { id: "q1", topic: "Theory of Demand and Supply", prompt: "A price-taking firm maximizes profit by choosing output where, for an interior solution:", options: ["Marginal revenue equals marginal cost", "Average cost equals fixed cost", "Price equals zero", "Total revenue is minimized"], answer: 0, explanation: "The standard profit-maximizing condition is marginal revenue equal to marginal cost, subject to relevant conditions." },
      { id: "q2", topic: "Theory of Demand and Supply", prompt: "A consumer’s budget constraint is determined by:", options: ["Income and the prices of goods", "Technology and firm size", "The money supply only", "Government expenditure only"], answer: 0, explanation: "The budget constraint identifies affordable consumption bundles given income and prices." },
    ],
    4: [ // Producer Theory
      { id: "q1", topic: "Producer Theory", prompt: "An indifference curve shows bundles that provide:", options: ["The same level of utility", "The same money income", "The same production cost", "The same market supply"], answer: 0, explanation: "All bundles on a given indifference curve yield the same utility to the consumer." },
      { id: "q2", topic: "Producer Theory", prompt: "The law of demand states that, other things equal:", options: ["Quantity demanded falls as price rises", "Demand always rises with price", "Supply falls when income rises", "Price is independent of quantity"], answer: 0, explanation: "The law of demand describes an inverse relationship between own price and quantity demanded, ceteris paribus." },
    ],
    5: [ // Markets Analysis
      { id: "q1", topic: "Markets Analysis", prompt: "A production function expresses the relationship between:", options: ["Inputs and maximum output", "Income and consumption only", "Price and tax revenue", "Saving and investment only"], answer: 0, explanation: "A production function relates quantities of inputs to the output they can produce." },
      { id: "q2", topic: "Markets Analysis", prompt: "A price-taking firm maximizes profit by choosing output where, for an interior solution:", options: ["Marginal revenue equals marginal cost", "Average cost equals fixed cost", "Price equals zero", "Total revenue is minimized"], answer: 0, explanation: "The standard profit-maximizing condition is marginal revenue equal to marginal cost, subject to relevant conditions." },
    ],
  },
  "ECON 211": { // Intermediate Macroeconomics
    1: [ // Introduction to Macroeconomics
      { id: "q1", topic: "Introduction to Macroeconomics", prompt: "The central focus of macroeconomics is:", options: ["Aggregate economic performance", "One consumer’s preferences only", "A single firm’s cost curve only", "Individual product branding"], answer: 0, explanation: "Macroeconomics examines aggregate output, employment, inflation and growth." },
      { id: "q2", topic: "Introduction to Macroeconomics", prompt: "In the circular-flow model, household saving is a:", options: ["Leakage from the spending stream", "Direct component of exports", "Type of indirect tax", "Factor payment to firms"], answer: 0, explanation: "Saving is a leakage from the circular flow because it is income not spent on current consumption." },
    ],
    2: [ // National Income: Where It Comes from and Where It Goes
      { id: "q1", topic: "National Income: Where It Comes from and Where It Goes", prompt: "In the classical model, the real interest rate adjusts to equilibrate:", options: ["Saving and investment", "Imports and exports only", "Money demand and population", "Taxes and transfers"], answer: 0, explanation: "In the loanable-funds framework, the real interest rate balances desired saving and investment." },
      { id: "q2", topic: "National Income: Where It Comes from and Where It Goes", prompt: "An increase in the money supply, in the long run under monetary neutrality, primarily changes:", options: ["Nominal variables rather than real output", "Real technology permanently", "The labour force size directly", "The capital stock instantly"], answer: 0, explanation: "Monetary neutrality holds that a change in money affects nominal variables but not long-run real variables." },
    ],
    3: [ // Money, Prices and Unemployment
      { id: "q1", topic: "Money, Prices and Unemployment", prompt: "A negative demand shock in the short run tends to:", options: ["Reduce output and the price level or inflationary pressure", "Increase output and employment immediately", "Raise potential output permanently", "Eliminate unemployment"], answer: 0, explanation: "A fall in aggregate demand reduces short-run output and puts downward pressure on prices." },
      { id: "q2", topic: "Money, Prices and Unemployment", prompt: "The central focus of macroeconomics is:", options: ["Aggregate economic performance", "One consumer’s preferences only", "A single firm’s cost curve only", "Individual product branding"], answer: 0, explanation: "Macroeconomics examines aggregate output, employment, inflation and growth." },
    ],
    4: [ // The Economy in the Short Run: Economic Fluctuations
      { id: "q1", topic: "The Economy in the Short Run: Economic Fluctuations", prompt: "In the circular-flow model, household saving is a:", options: ["Leakage from the spending stream", "Direct component of exports", "Type of indirect tax", "Factor payment to firms"], answer: 0, explanation: "Saving is a leakage from the circular flow because it is income not spent on current consumption." },
      { id: "q2", topic: "The Economy in the Short Run: Economic Fluctuations", prompt: "In the classical model, the real interest rate adjusts to equilibrate:", options: ["Saving and investment", "Imports and exports only", "Money demand and population", "Taxes and transfers"], answer: 0, explanation: "In the loanable-funds framework, the real interest rate balances desired saving and investment." },
    ],
  },
  "ECON 221": { // Statistics - II
    1: [ // Sampling and Sampling Distributions
      { id: "q1", topic: "Sampling and Sampling Distributions", prompt: "A sampling distribution is the probability distribution of:", options: ["A statistic across repeated samples", "All population observations in one census", "A single raw observation", "The researcher’s preferences"], answer: 0, explanation: "A sampling distribution describes how a statistic varies across repeated samples." },
      { id: "q2", topic: "Sampling and Sampling Distributions", prompt: "A confidence interval provides:", options: ["A range of plausible values for a population parameter", "The exact value of every observation", "A guarantee that a sample mean is correct", "A measure of data entry errors"], answer: 0, explanation: "A confidence interval is an interval procedure for estimating an unknown population parameter." },
    ],
    2: [ // Interval Estimation
      { id: "q1", topic: "Interval Estimation", prompt: "The null hypothesis is:", options: ["A statement tested using sample evidence", "Always the researcher’s preferred conclusion", "A value calculated from the sample only", "A statement that must be true"], answer: 0, explanation: "Hypothesis testing evaluates sample evidence against a specified null hypothesis." },
      { id: "q2", topic: "Interval Estimation", prompt: "A Type I error occurs when a researcher:", options: ["Rejects a true null hypothesis", "Fails to reject a false null hypothesis", "Uses a large sample", "Calculates a sample mean"], answer: 0, explanation: "A Type I error is rejection of a true null hypothesis." },
    ],
    3: [ // Hypothesis Testing
      { id: "q1", topic: "Hypothesis Testing", prompt: "Analysis of variance (ANOVA) is commonly used to compare:", options: ["Means across multiple groups", "Only two individual observations", "Population medians in all cases", "Time-series trends only"], answer: 0, explanation: "ANOVA tests whether there are statistically significant differences among group means." },
      { id: "q2", topic: "Hypothesis Testing", prompt: "A nonparametric method is useful when:", options: ["Parametric assumptions are unsuitable or cannot be justified", "Data must always be normally distributed", "The sample contains no observations", "Causality is already proven"], answer: 0, explanation: "Nonparametric procedures can be used when particular distributional assumptions are not appropriate." },
    ],
    4: [ // Statistical Inference About Mean and Proportions with Two Populations
      { id: "q1", topic: "Statistical Inference About Mean and Proportions with Two Populations", prompt: "A sampling distribution is the probability distribution of:", options: ["A statistic across repeated samples", "All population observations in one census", "A single raw observation", "The researcher’s preferences"], answer: 0, explanation: "A sampling distribution describes how a statistic varies across repeated samples." },
      { id: "q2", topic: "Statistical Inference About Mean and Proportions with Two Populations", prompt: "A confidence interval provides:", options: ["A range of plausible values for a population parameter", "The exact value of every observation", "A guarantee that a sample mean is correct", "A measure of data entry errors"], answer: 0, explanation: "A confidence interval is an interval procedure for estimating an unknown population parameter." },
    ],
    5: [ // Inferences About Population Variances
      { id: "q1", topic: "Inferences About Population Variances", prompt: "The null hypothesis is:", options: ["A statement tested using sample evidence", "Always the researcher’s preferred conclusion", "A value calculated from the sample only", "A statement that must be true"], answer: 0, explanation: "Hypothesis testing evaluates sample evidence against a specified null hypothesis." },
      { id: "q2", topic: "Inferences About Population Variances", prompt: "A Type I error occurs when a researcher:", options: ["Rejects a true null hypothesis", "Fails to reject a false null hypothesis", "Uses a large sample", "Calculates a sample mean"], answer: 0, explanation: "A Type I error is rejection of a true null hypothesis." },
    ],
    6: [ // Tests of Goodness of Fit and Independence
      { id: "q1", topic: "Tests of Goodness of Fit and Independence", prompt: "Analysis of variance (ANOVA) is commonly used to compare:", options: ["Means across multiple groups", "Only two individual observations", "Population medians in all cases", "Time-series trends only"], answer: 0, explanation: "ANOVA tests whether there are statistically significant differences among group means." },
      { id: "q2", topic: "Tests of Goodness of Fit and Independence", prompt: "A nonparametric method is useful when:", options: ["Parametric assumptions are unsuitable or cannot be justified", "Data must always be normally distributed", "The sample contains no observations", "Causality is already proven"], answer: 0, explanation: "Nonparametric procedures can be used when particular distributional assumptions are not appropriate." },
    ],
    7: [ // Analysis of Variance and Experimental Designs
      { id: "q1", topic: "Analysis of Variance and Experimental Designs", prompt: "A sampling distribution is the probability distribution of:", options: ["A statistic across repeated samples", "All population observations in one census", "A single raw observation", "The researcher’s preferences"], answer: 0, explanation: "A sampling distribution describes how a statistic varies across repeated samples." },
      { id: "q2", topic: "Analysis of Variance and Experimental Designs", prompt: "A confidence interval provides:", options: ["A range of plausible values for a population parameter", "The exact value of every observation", "A guarantee that a sample mean is correct", "A measure of data entry errors"], answer: 0, explanation: "A confidence interval is an interval procedure for estimating an unknown population parameter." },
    ],
    8: [ // Nonparametric Methods
      { id: "q1", topic: "Nonparametric Methods", prompt: "The null hypothesis is:", options: ["A statement tested using sample evidence", "Always the researcher’s preferred conclusion", "A value calculated from the sample only", "A statement that must be true"], answer: 0, explanation: "Hypothesis testing evaluates sample evidence against a specified null hypothesis." },
      { id: "q2", topic: "Nonparametric Methods", prompt: "A Type I error occurs when a researcher:", options: ["Rejects a true null hypothesis", "Fails to reject a false null hypothesis", "Uses a large sample", "Calculates a sample mean"], answer: 0, explanation: "A Type I error is rejection of a true null hypothesis." },
    ],
  },
  "ECON 231": { // Issues in World Economy
    1: [ // Economic Geography: An Introduction
      { id: "q1", topic: "Economic Geography: An Introduction", prompt: "Economic geography examines:", options: ["The spatial organization of economic activities", "Only the calculation of national income", "Only individual utility maximization", "The chemical composition of resources"], answer: 0, explanation: "Economic geography studies where economic activities occur and why they are distributed spatially." },
      { id: "q2", topic: "Economic Geography: An Introduction", prompt: "The development of capitalism is historically associated with:", options: ["Private ownership and market-oriented production", "The abolition of all markets", "Production without specialization", "The absence of capital accumulation"], answer: 0, explanation: "Capitalism is generally characterized by private ownership of productive assets and market-based exchange." },
    ],
    2: [ // The Historical Development of Capitalism
      { id: "q1", topic: "The Historical Development of Capitalism", prompt: "A demographic transition describes changes in:", options: ["Birth rates and death rates as societies develop", "Exchange rates only", "Industrial product prices", "Government budget balances"], answer: 0, explanation: "The demographic transition framework describes shifts in fertility and mortality patterns." },
      { id: "q2", topic: "The Historical Development of Capitalism", prompt: "A negative externality exists when:", options: ["An activity imposes an uncompensated cost on third parties", "All production costs are paid by the producer", "A consumer receives a private benefit only", "A market has many sellers"], answer: 0, explanation: "Negative externalities impose costs on people not directly involved in the transaction." },
    ],
    3: [ // Population
      { id: "q1", topic: "Population", prompt: "Comparative advantage is based on differences in:", options: ["Opportunity costs", "Absolute population size", "Currency names", "Geographical area alone"], answer: 0, explanation: "Comparative advantage arises when producers face different opportunity costs." },
      { id: "q2", topic: "Population", prompt: "Urban agglomeration can generate benefits through:", options: ["Knowledge spillovers and shared labour markets", "Higher transport costs in every case", "Elimination of specialization", "The absence of firms"], answer: 0, explanation: "Agglomeration economies can arise from knowledge spillovers, input sharing and labour-market pooling." },
    ],
    4: [ // Resources and Environment
      { id: "q1", topic: "Resources and Environment", prompt: "Economic geography examines:", options: ["The spatial organization of economic activities", "Only the calculation of national income", "Only individual utility maximization", "The chemical composition of resources"], answer: 0, explanation: "Economic geography studies where economic activities occur and why they are distributed spatially." },
      { id: "q2", topic: "Resources and Environment", prompt: "The development of capitalism is historically associated with:", options: ["Private ownership and market-oriented production", "The abolition of all markets", "Production without specialization", "The absence of capital accumulation"], answer: 0, explanation: "Capitalism is generally characterized by private ownership of productive assets and market-based exchange." },
    ],
    5: [ // Theoretical Considerations
      { id: "q1", topic: "Theoretical Considerations", prompt: "A demographic transition describes changes in:", options: ["Birth rates and death rates as societies develop", "Exchange rates only", "Industrial product prices", "Government budget balances"], answer: 0, explanation: "The demographic transition framework describes shifts in fertility and mortality patterns." },
      { id: "q2", topic: "Theoretical Considerations", prompt: "A negative externality exists when:", options: ["An activity imposes an uncompensated cost on third parties", "All production costs are paid by the producer", "A consumer receives a private benefit only", "A market has many sellers"], answer: 0, explanation: "Negative externalities impose costs on people not directly involved in the transaction." },
    ],
    6: [ // Agriculture
      { id: "q1", topic: "Agriculture", prompt: "Comparative advantage is based on differences in:", options: ["Opportunity costs", "Absolute population size", "Currency names", "Geographical area alone"], answer: 0, explanation: "Comparative advantage arises when producers face different opportunity costs." },
      { id: "q2", topic: "Agriculture", prompt: "Urban agglomeration can generate benefits through:", options: ["Knowledge spillovers and shared labour markets", "Higher transport costs in every case", "Elimination of specialization", "The absence of firms"], answer: 0, explanation: "Agglomeration economies can arise from knowledge spillovers, input sharing and labour-market pooling." },
    ],
    7: [ // Manufacturing
      { id: "q1", topic: "Manufacturing", prompt: "Economic geography examines:", options: ["The spatial organization of economic activities", "Only the calculation of national income", "Only individual utility maximization", "The chemical composition of resources"], answer: 0, explanation: "Economic geography studies where economic activities occur and why they are distributed spatially." },
      { id: "q2", topic: "Manufacturing", prompt: "The development of capitalism is historically associated with:", options: ["Private ownership and market-oriented production", "The abolition of all markets", "Production without specialization", "The absence of capital accumulation"], answer: 0, explanation: "Capitalism is generally characterized by private ownership of productive assets and market-based exchange." },
    ],
    8: [ // Services
      { id: "q1", topic: "Services", prompt: "A demographic transition describes changes in:", options: ["Birth rates and death rates as societies develop", "Exchange rates only", "Industrial product prices", "Government budget balances"], answer: 0, explanation: "The demographic transition framework describes shifts in fertility and mortality patterns." },
      { id: "q2", topic: "Services", prompt: "A negative externality exists when:", options: ["An activity imposes an uncompensated cost on third parties", "All production costs are paid by the producer", "A consumer receives a private benefit only", "A market has many sellers"], answer: 0, explanation: "Negative externalities impose costs on people not directly involved in the transaction." },
    ],
    9: [ // Transportation and Communications
      { id: "q1", topic: "Transportation and Communications", prompt: "Comparative advantage is based on differences in:", options: ["Opportunity costs", "Absolute population size", "Currency names", "Geographical area alone"], answer: 0, explanation: "Comparative advantage arises when producers face different opportunity costs." },
      { id: "q2", topic: "Transportation and Communications", prompt: "Urban agglomeration can generate benefits through:", options: ["Knowledge spillovers and shared labour markets", "Higher transport costs in every case", "Elimination of specialization", "The absence of firms"], answer: 0, explanation: "Agglomeration economies can arise from knowledge spillovers, input sharing and labour-market pooling." },
    ],
    10: [ // Cities and Urban Economies
      { id: "q1", topic: "Cities and Urban Economies", prompt: "Economic geography examines:", options: ["The spatial organization of economic activities", "Only the calculation of national income", "Only individual utility maximization", "The chemical composition of resources"], answer: 0, explanation: "Economic geography studies where economic activities occur and why they are distributed spatially." },
      { id: "q2", topic: "Cities and Urban Economies", prompt: "The development of capitalism is historically associated with:", options: ["Private ownership and market-oriented production", "The abolition of all markets", "Production without specialization", "The absence of capital accumulation"], answer: 0, explanation: "Capitalism is generally characterized by private ownership of productive assets and market-based exchange." },
    ],
    11: [ // Consumption
      { id: "q1", topic: "Consumption", prompt: "A demographic transition describes changes in:", options: ["Birth rates and death rates as societies develop", "Exchange rates only", "Industrial product prices", "Government budget balances"], answer: 0, explanation: "The demographic transition framework describes shifts in fertility and mortality patterns." },
      { id: "q2", topic: "Consumption", prompt: "A negative externality exists when:", options: ["An activity imposes an uncompensated cost on third parties", "All production costs are paid by the producer", "A consumer receives a private benefit only", "A market has many sellers"], answer: 0, explanation: "Negative externalities impose costs on people not directly involved in the transaction." },
    ],
    12: [ // International Trade and Investment
      { id: "q1", topic: "International Trade and Investment", prompt: "Comparative advantage is based on differences in:", options: ["Opportunity costs", "Absolute population size", "Currency names", "Geographical area alone"], answer: 0, explanation: "Comparative advantage arises when producers face different opportunity costs." },
      { id: "q2", topic: "International Trade and Investment", prompt: "Urban agglomeration can generate benefits through:", options: ["Knowledge spillovers and shared labour markets", "Higher transport costs in every case", "Elimination of specialization", "The absence of firms"], answer: 0, explanation: "Agglomeration economies can arise from knowledge spillovers, input sharing and labour-market pooling." },
    ],
    13: [ // International Trade Patterns
      { id: "q1", topic: "International Trade Patterns", prompt: "Economic geography examines:", options: ["The spatial organization of economic activities", "Only the calculation of national income", "Only individual utility maximization", "The chemical composition of resources"], answer: 0, explanation: "Economic geography studies where economic activities occur and why they are distributed spatially." },
      { id: "q2", topic: "International Trade Patterns", prompt: "The development of capitalism is historically associated with:", options: ["Private ownership and market-oriented production", "The abolition of all markets", "Production without specialization", "The absence of capital accumulation"], answer: 0, explanation: "Capitalism is generally characterized by private ownership of productive assets and market-based exchange." },
    ],
    14: [ // Development and Underdevelopment in the Developing World
      { id: "q1", topic: "Development and Underdevelopment in the Developing World", prompt: "A demographic transition describes changes in:", options: ["Birth rates and death rates as societies develop", "Exchange rates only", "Industrial product prices", "Government budget balances"], answer: 0, explanation: "The demographic transition framework describes shifts in fertility and mortality patterns." },
      { id: "q2", topic: "Development and Underdevelopment in the Developing World", prompt: "A negative externality exists when:", options: ["An activity imposes an uncompensated cost on third parties", "All production costs are paid by the producer", "A consumer receives a private benefit only", "A market has many sellers"], answer: 0, explanation: "Negative externalities impose costs on people not directly involved in the transaction." },
    ],
  },
  "ECON 241": { // Intermediate Mathematics
    1: [ // Differential Equations
      { id: "q1", topic: "Differential Equations", prompt: "A first-order differential equation contains:", options: ["A function and its first derivative", "Only a matrix determinant", "No dependent variable", "Only discrete observations"], answer: 0, explanation: "A first-order differential equation involves the first derivative of the unknown function." },
      { id: "q2", topic: "Differential Equations", prompt: "The determinant of a square matrix is:", options: ["A scalar associated with the matrix", "A vector of probabilities", "Always equal to the trace", "Defined only for rectangular matrices"], answer: 0, explanation: "The determinant is a scalar-valued property of a square matrix." },
    ],
    2: [ // Linear Algebra
      { id: "q1", topic: "Linear Algebra", prompt: "A partial derivative measures change in a function with respect to:", options: ["One variable while holding other variables constant", "All variables changing simultaneously", "Time only", "The function’s maximum only"], answer: 0, explanation: "A partial derivative measures the marginal change in a multivariable function with respect to one variable, ceteris paribus." },
      { id: "q2", topic: "Linear Algebra", prompt: "A Hessian matrix contains:", options: ["Second-order partial derivatives", "Only first-order coefficients", "Observed sample frequencies", "Budget shares only"], answer: 0, explanation: "The Hessian is the matrix of second-order partial derivatives." },
    ],
    3: [ // Functions of Several Real Variables
      { id: "q1", topic: "Functions of Several Real Variables", prompt: "A first-order differential equation contains:", options: ["A function and its first derivative", "Only a matrix determinant", "No dependent variable", "Only discrete observations"], answer: 0, explanation: "A first-order differential equation involves the first derivative of the unknown function." },
      { id: "q2", topic: "Functions of Several Real Variables", prompt: "The determinant of a square matrix is:", options: ["A scalar associated with the matrix", "A vector of probabilities", "Always equal to the trace", "Defined only for rectangular matrices"], answer: 0, explanation: "The determinant is a scalar-valued property of a square matrix." },
    ],
    4: [ // Multi-variable Optimization
      { id: "q1", topic: "Multi-variable Optimization", prompt: "A partial derivative measures change in a function with respect to:", options: ["One variable while holding other variables constant", "All variables changing simultaneously", "Time only", "The function’s maximum only"], answer: 0, explanation: "A partial derivative measures the marginal change in a multivariable function with respect to one variable, ceteris paribus." },
      { id: "q2", topic: "Multi-variable Optimization", prompt: "A Hessian matrix contains:", options: ["Second-order partial derivatives", "Only first-order coefficients", "Observed sample frequencies", "Budget shares only"], answer: 0, explanation: "The Hessian is the matrix of second-order partial derivatives." },
    ],
  },
  "ECON 301": { // Microeconomic Analysis
    1: [ // Introduction
      { id: "q1", topic: "Introduction", prompt: "In consumer theory, utility is used to represent:", options: ["Preferences over consumption bundles", "The firm’s accounting profit", "The government’s tax rate", "The market’s total supply"], answer: 0, explanation: "Utility functions provide a numerical representation of consumer preferences." },
      { id: "q2", topic: "Introduction", prompt: "The marginal rate of substitution measures:", options: ["The rate at which a consumer is willing to trade one good for another", "The rate of inflation", "The firm’s marginal cost", "The tax paid per unit"], answer: 0, explanation: "The MRS measures the consumer’s willingness to substitute between goods while maintaining utility." },
    ],
    2: [ // Consumer Behaviour
      { id: "q1", topic: "Consumer Behaviour", prompt: "Marginal product is the change in output resulting from:", options: ["An additional unit of an input, holding other inputs constant", "A change in the product price only", "A change in consumer income", "A tax on final goods"], answer: 0, explanation: "Marginal product measures the additional output generated by an additional unit of an input." },
      { id: "q2", topic: "Consumer Behaviour", prompt: "A constrained optimization problem involves:", options: ["Maximizing or minimizing an objective subject to restrictions", "Choosing without any restrictions", "Only describing historical data", "Calculating a frequency table"], answer: 0, explanation: "Constrained optimization finds an optimum while satisfying specified constraints." },
    ],
    3: [ // Production Analysis
      { id: "q1", topic: "Production Analysis", prompt: "In consumer theory, utility is used to represent:", options: ["Preferences over consumption bundles", "The firm’s accounting profit", "The government’s tax rate", "The market’s total supply"], answer: 0, explanation: "Utility functions provide a numerical representation of consumer preferences." },
      { id: "q2", topic: "Production Analysis", prompt: "The marginal rate of substitution measures:", options: ["The rate at which a consumer is willing to trade one good for another", "The rate of inflation", "The firm’s marginal cost", "The tax paid per unit"], answer: 0, explanation: "The MRS measures the consumer’s willingness to substitute between goods while maintaining utility." },
    ],
    4: [ // Optimization
      { id: "q1", topic: "Optimization", prompt: "Marginal product is the change in output resulting from:", options: ["An additional unit of an input, holding other inputs constant", "A change in the product price only", "A change in consumer income", "A tax on final goods"], answer: 0, explanation: "Marginal product measures the additional output generated by an additional unit of an input." },
      { id: "q2", topic: "Optimization", prompt: "A constrained optimization problem involves:", options: ["Maximizing or minimizing an objective subject to restrictions", "Choosing without any restrictions", "Only describing historical data", "Calculating a frequency table"], answer: 0, explanation: "Constrained optimization finds an optimum while satisfying specified constraints." },
    ],
  },
  "ECON 311": { // Macroeconomic Analysis
    1: [ // The Economy in the Very Long Run
      { id: "q1", topic: "The Economy in the Very Long Run", prompt: "Long-run economic growth is commonly measured by the increase in:", options: ["Real output per person over time", "The nominal price level alone", "The money supply alone", "The number of currencies"], answer: 0, explanation: "A common measure of living-standard growth is the trend in real GDP per capita." },
      { id: "q2", topic: "The Economy in the Very Long Run", prompt: "Microeconomic foundations of macroeconomics seek to explain aggregate outcomes using:", options: ["Decisions and interactions of households and firms", "Only accounting identities", "Only weather conditions", "Only central bank announcements"], answer: 0, explanation: "Microfoundations link macroeconomic outcomes to the optimizing behaviour and interactions of individual agents." },
    ],
    2: [ // Towards Microeconomic Foundations of the Macro Economy
      { id: "q1", topic: "Towards Microeconomic Foundations of the Macro Economy", prompt: "In an open economy, net exports equal:", options: ["Exports minus imports", "Imports minus consumption", "Investment plus taxes", "Government spending minus saving"], answer: 0, explanation: "Net exports are the value of exports less the value of imports." },
      { id: "q2", topic: "Towards Microeconomic Foundations of the Macro Economy", prompt: "Expansionary fiscal policy typically involves:", options: ["Higher government spending or lower taxes", "Lower government spending and higher taxes", "A mandatory reduction in exports", "A reduction in the money stock only"], answer: 0, explanation: "Expansionary fiscal policy raises aggregate demand through increased spending or reduced taxes." },
    ],
    3: [ // International Macroeconomics: The Open Economy
      { id: "q1", topic: "International Macroeconomics: The Open Economy", prompt: "Long-run economic growth is commonly measured by the increase in:", options: ["Real output per person over time", "The nominal price level alone", "The money supply alone", "The number of currencies"], answer: 0, explanation: "A common measure of living-standard growth is the trend in real GDP per capita." },
      { id: "q2", topic: "International Macroeconomics: The Open Economy", prompt: "Microeconomic foundations of macroeconomics seek to explain aggregate outcomes using:", options: ["Decisions and interactions of households and firms", "Only accounting identities", "Only weather conditions", "Only central bank announcements"], answer: 0, explanation: "Microfoundations link macroeconomic outcomes to the optimizing behaviour and interactions of individual agents." },
    ],
    4: [ // Macroeconomic Policy
      { id: "q1", topic: "Macroeconomic Policy", prompt: "In an open economy, net exports equal:", options: ["Exports minus imports", "Imports minus consumption", "Investment plus taxes", "Government spending minus saving"], answer: 0, explanation: "Net exports are the value of exports less the value of imports." },
      { id: "q2", topic: "Macroeconomic Policy", prompt: "Expansionary fiscal policy typically involves:", options: ["Higher government spending or lower taxes", "Lower government spending and higher taxes", "A mandatory reduction in exports", "A reduction in the money stock only"], answer: 0, explanation: "Expansionary fiscal policy raises aggregate demand through increased spending or reduced taxes." },
    ],
  },
  "ECON 312": { // Monetary Economics
    1: [ // Introduction and Development of Monetary Mechanism
      { id: "q1", topic: "Introduction and Development of Monetary Mechanism", prompt: "One fundamental function of money is to serve as:", options: ["A medium of exchange", "A production technology", "A natural resource", "A tax rate"], answer: 0, explanation: "Money facilitates transactions by serving as a generally accepted medium of exchange." },
      { id: "q2", topic: "Introduction and Development of Monetary Mechanism", prompt: "The quantity theory identity is commonly written as:", options: ["MV = PY", "C = I + G", "S = T − G", "Q = A + L"], answer: 0, explanation: "The equation of exchange relates money, velocity, the price level and real output." },
    ],
    2: [ // Role of Money in the Economy
      { id: "q1", topic: "Role of Money in the Economy", prompt: "The Baumol–Tobin model explains money holdings as a trade-off between:", options: ["Transaction costs and the opportunity cost of holding money", "Exports and imports", "Taxes and subsidies", "Wages and rents"], answer: 0, explanation: "The model treats cash management as a balance between transaction costs and foregone interest." },
      { id: "q2", topic: "Role of Money in the Economy", prompt: "An open-market purchase by a central bank generally tends to:", options: ["Increase bank reserves and the monetary base", "Reduce the monetary base automatically", "Decrease all prices immediately", "Eliminate the demand for money"], answer: 0, explanation: "Purchases of securities inject reserves into the banking system and expand the monetary base." },
    ],
    3: [ // Theory of Demand for Money
      { id: "q1", topic: "Theory of Demand for Money", prompt: "A rise in the nominal interest rate generally increases the opportunity cost of holding:", options: ["Non-interest-bearing money", "Physical capital only", "Foreign trade", "Human capital"], answer: 0, explanation: "Higher nominal interest rates make holding non-interest-bearing money relatively more costly." },
      { id: "q2", topic: "Theory of Demand for Money", prompt: "Demand-pull inflation is associated with:", options: ["Aggregate demand rising faster than productive capacity", "A fall in aggregate demand", "A permanent fall in input costs", "A decline in the money supply in every case"], answer: 0, explanation: "Demand-pull inflation occurs when aggregate demand pressures push the general price level upward." },
    ],
    4: [ // The Money Supply Process
      { id: "q1", topic: "The Money Supply Process", prompt: "A contractionary monetary policy is generally intended to:", options: ["Reduce inflationary pressure", "Increase aggregate demand without limit", "Raise the money supply rapidly", "Fix every relative price"], answer: 0, explanation: "Contractionary policy restrains monetary and credit conditions to reduce inflationary pressure." },
      { id: "q2", topic: "The Money Supply Process", prompt: "One fundamental function of money is to serve as:", options: ["A medium of exchange", "A production technology", "A natural resource", "A tax rate"], answer: 0, explanation: "Money facilitates transactions by serving as a generally accepted medium of exchange." },
    ],
    5: [ // The Conduct of Monetary Policy: Central Bank
      { id: "q1", topic: "The Conduct of Monetary Policy: Central Bank", prompt: "The quantity theory identity is commonly written as:", options: ["MV = PY", "C = I + G", "S = T − G", "Q = A + L"], answer: 0, explanation: "The equation of exchange relates money, velocity, the price level and real output." },
      { id: "q2", topic: "The Conduct of Monetary Policy: Central Bank", prompt: "The Baumol–Tobin model explains money holdings as a trade-off between:", options: ["Transaction costs and the opportunity cost of holding money", "Exports and imports", "Taxes and subsidies", "Wages and rents"], answer: 0, explanation: "The model treats cash management as a balance between transaction costs and foregone interest." },
    ],
    6: [ // Money and Interest Rates
      { id: "q1", topic: "Money and Interest Rates", prompt: "An open-market purchase by a central bank generally tends to:", options: ["Increase bank reserves and the monetary base", "Reduce the monetary base automatically", "Decrease all prices immediately", "Eliminate the demand for money"], answer: 0, explanation: "Purchases of securities inject reserves into the banking system and expand the monetary base." },
      { id: "q2", topic: "Money and Interest Rates", prompt: "A rise in the nominal interest rate generally increases the opportunity cost of holding:", options: ["Non-interest-bearing money", "Physical capital only", "Foreign trade", "Human capital"], answer: 0, explanation: "Higher nominal interest rates make holding non-interest-bearing money relatively more costly." },
    ],
    7: [ // Money and Inflation
      { id: "q1", topic: "Money and Inflation", prompt: "Demand-pull inflation is associated with:", options: ["Aggregate demand rising faster than productive capacity", "A fall in aggregate demand", "A permanent fall in input costs", "A decline in the money supply in every case"], answer: 0, explanation: "Demand-pull inflation occurs when aggregate demand pressures push the general price level upward." },
      { id: "q2", topic: "Money and Inflation", prompt: "A contractionary monetary policy is generally intended to:", options: ["Reduce inflationary pressure", "Increase aggregate demand without limit", "Raise the money supply rapidly", "Fix every relative price"], answer: 0, explanation: "Contractionary policy restrains monetary and credit conditions to reduce inflationary pressure." },
    ],
    8: [ // Monetary Policy in International Framework
      { id: "q1", topic: "Monetary Policy in International Framework", prompt: "One fundamental function of money is to serve as:", options: ["A medium of exchange", "A production technology", "A natural resource", "A tax rate"], answer: 0, explanation: "Money facilitates transactions by serving as a generally accepted medium of exchange." },
      { id: "q2", topic: "Monetary Policy in International Framework", prompt: "The quantity theory identity is commonly written as:", options: ["MV = PY", "C = I + G", "S = T − G", "Q = A + L"], answer: 0, explanation: "The equation of exchange relates money, velocity, the price level and real output." },
    ],
  },
  "ECON 321": { // Econometrics
    1: [ // An Introduction to Econometrics
      { id: "q1", topic: "An Introduction to Econometrics", prompt: "Econometrics combines economic theory, mathematics and:", options: ["Statistical methods", "Literary criticism", "Chemical analysis", "Geological surveying"], answer: 0, explanation: "Econometrics uses statistical techniques to quantify economic relationships and test hypotheses." },
      { id: "q2", topic: "An Introduction to Econometrics", prompt: "In a simple linear regression, the slope coefficient measures:", options: ["The expected change in the dependent variable for a one-unit change in the regressor", "The sample size", "The variance of the error only", "The intercept of the x-axis"], answer: 0, explanation: "The slope gives the change in the conditional mean of the dependent variable for a one-unit increase in X." },
    ],
    2: [ // The Classical Linear Regression Model (CLRM)
      { id: "q1", topic: "The Classical Linear Regression Model (CLRM)", prompt: "The ordinary least squares method chooses coefficients to minimize:", options: ["The sum of squared residuals", "The sum of explanatory variables", "The sample size", "The number of observations"], answer: 0, explanation: "OLS selects coefficients that minimize the sum of squared residuals." },
      { id: "q2", topic: "The Classical Linear Regression Model (CLRM)", prompt: "A dummy variable is commonly used to represent:", options: ["A qualitative category using numerical coding", "A missing dependent variable", "A continuous variable’s derivative", "A random sample size"], answer: 0, explanation: "Dummy variables encode categories, often using values such as zero and one." },
    ],
    3: [ // The Multiple Linear Regression Model (MLRM)
      { id: "q1", topic: "The Multiple Linear Regression Model (MLRM)", prompt: "Perfect multicollinearity means that:", options: ["One explanatory variable is an exact linear combination of others", "The dependent variable is always zero", "Errors are normally distributed", "The sample is randomly selected"], answer: 0, explanation: "Perfect multicollinearity prevents unique estimation because regressors are exactly linearly dependent." },
      { id: "q2", topic: "The Multiple Linear Regression Model (MLRM)", prompt: "Omitted-variable bias can arise when an excluded factor:", options: ["Affects the dependent variable and is correlated with an included regressor", "Is unrelated to all included variables", "Has no effect on the dependent variable", "Is measured in different units"], answer: 0, explanation: "Omitting a relevant variable correlated with an included regressor can bias the estimated coefficient." },
    ],
    4: [ // Regression with Qualitative Explanatory Variables
      { id: "q1", topic: "Regression with Qualitative Explanatory Variables", prompt: "Heteroskedasticity means that the error variance:", options: ["Is not constant across observations", "Is always zero", "Is identical by assumption", "Equals the regression coefficient"], answer: 0, explanation: "Heteroskedasticity occurs when the conditional variance of the error term is non-constant." },
      { id: "q2", topic: "Regression with Qualitative Explanatory Variables", prompt: "Econometrics combines economic theory, mathematics and:", options: ["Statistical methods", "Literary criticism", "Chemical analysis", "Geological surveying"], answer: 0, explanation: "Econometrics uses statistical techniques to quantify economic relationships and test hypotheses." },
    ],
    5: [ // Matrix Approach of the Classical Linear Regression Model
      { id: "q1", topic: "Matrix Approach of the Classical Linear Regression Model", prompt: "In a simple linear regression, the slope coefficient measures:", options: ["The expected change in the dependent variable for a one-unit change in the regressor", "The sample size", "The variance of the error only", "The intercept of the x-axis"], answer: 0, explanation: "The slope gives the change in the conditional mean of the dependent variable for a one-unit increase in X." },
      { id: "q2", topic: "Matrix Approach of the Classical Linear Regression Model", prompt: "The ordinary least squares method chooses coefficients to minimize:", options: ["The sum of squared residuals", "The sum of explanatory variables", "The sample size", "The number of observations"], answer: 0, explanation: "OLS selects coefficients that minimize the sum of squared residuals." },
    ],
    6: [ // Econometric Modeling: Model Specification
      { id: "q1", topic: "Econometric Modeling: Model Specification", prompt: "A dummy variable is commonly used to represent:", options: ["A qualitative category using numerical coding", "A missing dependent variable", "A continuous variable’s derivative", "A random sample size"], answer: 0, explanation: "Dummy variables encode categories, often using values such as zero and one." },
      { id: "q2", topic: "Econometric Modeling: Model Specification", prompt: "Perfect multicollinearity means that:", options: ["One explanatory variable is an exact linear combination of others", "The dependent variable is always zero", "Errors are normally distributed", "The sample is randomly selected"], answer: 0, explanation: "Perfect multicollinearity prevents unique estimation because regressors are exactly linearly dependent." },
    ],
    7: [ // Deviation from the Classical Assumptions
      { id: "q1", topic: "Deviation from the Classical Assumptions", prompt: "Omitted-variable bias can arise when an excluded factor:", options: ["Affects the dependent variable and is correlated with an included regressor", "Is unrelated to all included variables", "Has no effect on the dependent variable", "Is measured in different units"], answer: 0, explanation: "Omitting a relevant variable correlated with an included regressor can bias the estimated coefficient." },
      { id: "q2", topic: "Deviation from the Classical Assumptions", prompt: "Heteroskedasticity means that the error variance:", options: ["Is not constant across observations", "Is always zero", "Is identical by assumption", "Equals the regression coefficient"], answer: 0, explanation: "Heteroskedasticity occurs when the conditional variance of the error term is non-constant." },
    ],
  },
};
