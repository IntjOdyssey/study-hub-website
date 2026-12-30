export type LearningQuestion = {
  id: string;
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
  topic?: string;
};

export type ChapterLearningActivity = {
  objectives: string[];
  questions: LearningQuestion[];
};

// Chapter activities are aligned with the HEC BS Economics 2018 ECON 101 outline.
export const principlesMicroLearningActivities: Record<number, ChapterLearningActivity> = {
  1: {
    objectives: [
      "Explain the central economic problem of scarcity and the need for choice.",
      "Identify households, firms and governments as economic decision makers.",
      "Interpret the circular flow model and distinguish microeconomics from macroeconomics.",
      "Describe how markets coordinate decisions in a market system.",
    ],
    questions: [
      { id: "q1", topic: "Scarcity and Choice", prompt: "The basic economic problem exists because:", options: ["Wants are limited and resources are unlimited", "Resources are scarce relative to wants", "All goods are free", "Production never involves choices"], answer: 1, explanation: "Scarcity means resources are limited relative to people's wants, so choices are necessary." },
      { id: "q2", topic: "Economic Decision Makers", prompt: "Which of the following is an economic decision maker?", options: ["Households", "Firms", "Government", "All of these"], answer: 3, explanation: "Households, firms and governments all make choices about the use of scarce resources." },
      { id: "q3", topic: "Circular Flow Model", prompt: "In the circular flow model, households typically provide firms with:", options: ["Factors of production", "Finished goods only", "Tax legislation", "Foreign exchange reserves"], answer: 0, explanation: "Households supply labour, land, capital and entrepreneurship to firms through factor markets." },
      { id: "q4", topic: "Microeconomics", prompt: "Microeconomics primarily studies:", options: ["The overall price level only", "Individual consumers, firms and markets", "The national unemployment rate only", "The economy's total output only"], answer: 1, explanation: "Microeconomics examines decisions and interactions of individual economic agents and specific markets." },
      { id: "q5", topic: "Market System", prompt: "A market system coordinates many economic decisions mainly through:", options: ["Prices", "Weather forecasts", "Population censuses", "Fixed production quotas in every industry"], answer: 0, explanation: "Prices communicate information about relative scarcity and help coordinate buyers and sellers." },
    ],
  },
  2: {
    objectives: [
      "Explain the laws of demand and supply and identify their determinants.",
      "Distinguish a movement along a curve from a shift of the curve.",
      "Determine market equilibrium and explain shortages and surpluses.",
      "Analyse consumer surplus, producer surplus, price controls, taxes and subsidies.",
    ],
    questions: [
      { id: "q1", topic: "Law of Demand", prompt: "According to the law of demand, other things equal, when price rises:", options: ["Quantity demanded rises", "Quantity demanded falls", "Demand always shifts right", "Supply falls"], answer: 1, explanation: "A higher price generally reduces quantity demanded, producing a movement along the demand curve." },
      { id: "q2", topic: "Demand Shifts", prompt: "An increase in consumer income will shift demand for a normal good:", options: ["To the left", "To the right", "Nowhere; only supply shifts", "Into a vertical line"], answer: 1, explanation: "For a normal good, higher income increases demand at each price, shifting the demand curve right." },
      { id: "q3", topic: "Market Equilibrium", prompt: "A market is in equilibrium when:", options: ["Demand is zero", "Quantity demanded equals quantity supplied", "Price is always zero", "There is a permanent shortage"], answer: 1, explanation: "Equilibrium occurs at the price where quantity demanded equals quantity supplied." },
      { id: "q4", topic: "Price Controls", prompt: "A binding price ceiling set below equilibrium price usually creates:", options: ["A surplus", "A shortage", "No change in quantity traded", "An outward shift in supply"], answer: 1, explanation: "At a binding ceiling, quantity demanded exceeds quantity supplied, creating a shortage." },
      { id: "q5", topic: "Consumer Surplus", prompt: "Consumer surplus is the difference between:", options: ["What consumers are willing to pay and what they actually pay", "Revenue and production cost", "Tax revenue and subsidy spending", "Fixed cost and variable cost"], answer: 0, explanation: "Consumer surplus measures the benefit buyers receive when willingness to pay exceeds the market price." },
    ],
  },
  3: {
    objectives: [
      "Define price elasticity of demand and supply.",
      "Calculate and interpret point and arc elasticity.",
      "Explain income elasticity and classify normal and inferior goods.",
      "Use cross elasticity to analyse relationships between goods.",
    ],
    questions: [
      { id: "q1", topic: "Price Elasticity", prompt: "Price elasticity of demand measures the responsiveness of:", options: ["Quantity demanded to a change in price", "Income to a change in population", "Supply to a change in technology only", "Price to a change in advertising"], answer: 0, explanation: "Price elasticity of demand measures the percentage responsiveness of quantity demanded to a percentage change in price." },
      { id: "q2", topic: "Elastic and Inelastic Demand", prompt: "Demand is price elastic when the absolute value of its price elasticity is:", options: ["Less than 1", "Equal to 0", "Greater than 1", "Always negative 1"], answer: 2, explanation: "Elastic demand has an absolute price elasticity greater than one." },
      { id: "q3", topic: "Arc Elasticity", prompt: "Arc elasticity is generally used to measure responsiveness:", options: ["Between two points on a curve", "At one exact point only", "Without any price or quantity data", "Only for labour supply"], answer: 0, explanation: "Arc elasticity uses changes between two observations and commonly applies the midpoint method." },
      { id: "q4", topic: "Income Elasticity", prompt: "A positive income elasticity of demand usually indicates a:", options: ["Normal good", "Inferior good", "Public bad", "Fixed-cost input"], answer: 0, explanation: "Demand for a normal good rises as consumer income rises, giving positive income elasticity." },
      { id: "q5", topic: "Cross-Price Elasticity", prompt: "A positive cross-price elasticity generally indicates that two goods are:", options: ["Complements", "Substitutes", "Unrelated by definition", "Both inferior goods"], answer: 1, explanation: "A rise in the price of one good increasing demand for another indicates substitute goods." },
    ],
  },
  4: {
    objectives: [
      "Explain cardinal utility, marginal utility and diminishing marginal utility.",
      "Apply the equi-marginal principle to consumer equilibrium.",
      "Interpret indifference curves and their main properties.",
      "Use the budget line and ordinal approach to explain optimal consumer choice.",
    ],
    questions: [
      { id: "q1", topic: "Marginal Utility", prompt: "Marginal utility is the:", options: ["Total satisfaction from all units", "Additional utility from consuming one more unit", "Market price of a good", "Total expenditure on a good"], answer: 1, explanation: "Marginal utility is the change in total utility resulting from consuming an additional unit." },
      { id: "q2", topic: "Diminishing Marginal Utility", prompt: "The law of diminishing marginal utility states that, other things equal:", options: ["Marginal utility tends to fall as more is consumed", "Total utility must immediately become negative", "Price always rises with consumption", "Income falls after every purchase"], answer: 0, explanation: "As consumption increases, the additional satisfaction from successive units generally declines." },
      { id: "q3", topic: "Indifference Curves", prompt: "A typical indifference curve represents combinations of goods that provide:", options: ["Equal total expenditure", "Equal satisfaction to the consumer", "Equal market supply", "Equal production cost"], answer: 1, explanation: "Every point on a given indifference curve yields the same level of utility or satisfaction." },
      { id: "q4", topic: "Budget Line", prompt: "A consumer's budget line represents combinations that:", options: ["Use the available budget at given prices", "Always maximise production", "Have identical marginal utility", "Are all free"], answer: 0, explanation: "The budget line shows affordable combinations given income and the prices of goods." },
      { id: "q5", topic: "Consumer Equilibrium", prompt: "In the standard ordinal model, an interior consumer optimum occurs where:", options: ["The budget line is tangent to the highest attainable indifference curve", "The budget line never touches an indifference curve", "Income is necessarily zero", "Both goods have zero prices"], answer: 0, explanation: "At an interior optimum, the marginal rate of substitution equals the price ratio at the tangency point." },
    ],
  },
  5: {
    objectives: [
      "Distinguish short-run and long-run production and cost decisions.",
      "Explain production functions and total, average and marginal product.",
      "Analyse diminishing returns and returns to scale.",
      "Interpret economies of scale and the relationship between production and cost.",
    ],
    questions: [
      { id: "q1", topic: "Short-Run and Long-Run", prompt: "In the short run, a firm has:", options: ["At least one fixed factor of production", "No production costs", "No variable inputs", "The ability to change every input freely"], answer: 0, explanation: "The short run is defined by at least one factor of production being fixed." },
      { id: "q2", topic: "Marginal Product", prompt: "Marginal product of labour is the:", options: ["Change in output from employing one additional unit of labour", "Total wage bill", "Average price of output", "Fixed cost per unit"], answer: 0, explanation: "Marginal product measures the additional output generated by an additional unit of an input, holding other inputs constant." },
      { id: "q3", topic: "Diminishing Returns", prompt: "The law of diminishing marginal returns applies when:", options: ["More of a variable input is added to fixed inputs and marginal product eventually falls", "All inputs increase proportionately in the long run", "Technology always improves", "Fixed cost becomes zero"], answer: 0, explanation: "With at least one input fixed, adding more of a variable input eventually reduces its marginal product." },
      { id: "q4", topic: "Economies of Scale", prompt: "Economies of scale occur when long-run average cost:", options: ["Falls as output expands", "Rises at every output level", "Is always equal to marginal cost", "Does not depend on output"], answer: 0, explanation: "Economies of scale mean that increasing the scale of production lowers long-run average cost." },
      { id: "q5", topic: "Returns to Scale", prompt: "Returns to scale examine the effect on output when:", options: ["All inputs are changed proportionately", "Only price changes", "Only one input changes while others are fixed", "Consumer income changes"], answer: 0, explanation: "Returns to scale describe how output changes when all inputs are increased or decreased in the same proportion." },
    ],
  },
  6: {
    objectives: [
      "Identify the main characteristics of different market structures.",
      "Distinguish between perfect competition, monopoly, monopolistic competition and oligopoly.",
      "Explain short-run and long-run firm equilibrium under perfect competition.",
      "Analyse profit maximisation and firm supply decisions under perfect competition and monopoly.",
    ],
    questions: [
      { id: "q1", topic: "Perfect Competition", prompt: "Which feature is most closely associated with perfect competition?", options: ["A single seller controls the market", "Many buyers and sellers trade a homogeneous product", "Firms face no competition", "One firm determines the market price"], answer: 1, explanation: "Perfect competition is characterized by many buyers and sellers and a homogeneous product." },
      { id: "q2", topic: "Monopoly", prompt: "A monopoly is a market structure with:", options: ["Many small sellers", "Two equally sized firms only", "A single seller with no close substitutes", "Perfectly identical competing firms"], answer: 2, explanation: "A monopoly has one seller and significant barriers that prevent close competition." },
      { id: "q3", topic: "Monopolistic Competition", prompt: "In a perfectly competitive market, an individual firm is generally a:", options: ["Price taker", "Price maker", "Market regulator", "Sole supplier"], answer: 0, explanation: "An individual competitive firm accepts the market price because it is too small to influence it." },
    ],
  },
};
