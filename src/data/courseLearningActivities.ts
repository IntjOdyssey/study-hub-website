import type { ChapterLearningActivity } from "./principlesMicroLearningActivities";

/**
 * MANUALLY AUTHORED COURSE LEARNING ACTIVITIES
 *
 * Add future chapter objectives and MCQs in this file.
 *
 * HOW TO ADD ANOTHER CHAPTER:
 * 1. Find the course key used in the URL, e.g. "public-finance".
 * 2. Add a chapter number under that course.
 * 3. Write 5–8 measurable objectives based on that chapter's actual Markdown notes.
 * 4. Add MCQs in `questions` when they are ready. Use [] for now if none are ready.
 *
 * COPY THIS TEMPLATE:
 *
 * "course-url-slug": {
 *   2: {
 *     objectives: [
 *       "Explain ...",
 *       "Distinguish ...",
 *       "Apply ...",
 *     ],
 *     questions: [],
 *   },
 * },
 *
 * MCQ shape (when adding questions):
 * {
 *   id: "course-ch2-q1",
 *   prompt: "Question text?",
 *   options: ["Option A", "Option B", "Option C", "Option D"],
 *   answer: 0, // zero-based index: 0 = A, 1 = B, 2 = C, 3 = D
 *   explanation: "Why this answer is correct.",
 *   topic: "Related chapter topic",
 * }
 */

const authoredCourseLearningActivities: Record<
  string,
  Record<number, ChapterLearningActivity>
> = {
  "public-finance": {
    1: {
      objectives: [
        "Define public finance and explain how it differs from private finance in its objectives, scope, and constraints.",
        "Describe the main components of public finance, including government revenue, public expenditure, fiscal policy, and public debt.",
        "Explain the economic characteristics of private goods, public goods, club goods, and common resources, using suitable examples.",
        "Analyse the free-rider problem and explain why markets may underprovide non-excludable public goods.",
        "Explain how rivalry and excludability determine the classification and efficient provision of different types of goods.",
        "Identify the conditions under which competitive private markets can achieve an efficient allocation of resources.",
        "Evaluate major sources of market failure, including externalities, monopoly power, information asymmetry, and missing markets.",
        "Assess the main economic roles of government in correcting market failures, stabilising the economy, providing social protection, and supporting development.",
      ],
      questions: [],
    },

    // Chapter 2 — Fundamentals of Welfare Economics
    2: {
      objectives: [
        "Explain the concept of welfare economics and the role of Pareto efficiency in evaluating economic outcomes.",
        "Distinguish between exchange efficiency, production efficiency, and product-mix efficiency.",
        "Explain how the Edgeworth Exchange Box, contract curve, and marginal rates of substitution illustrate exchange efficiency.",
        "Identify the major sources of market failure, including imperfect competition, public goods, externalities, incomplete markets, information failures, and macroeconomic instability.",
        "Evaluate the economic rationale for government intervention in correcting market failures.",
        "Explain the relationship between economic efficiency and equity using utility possibilities curves and social welfare functions.",
        "Compare utilitarian, egalitarian, and Rawlsian approaches to social welfare.",
        "Explain consumer surplus, willingness to pay, deadweight loss, and the compensation principle.",
        "Evaluate public policies by considering their efficiency, equity, costs, benefits, and distributional effects.",
      ],
      questions: [],
    },

    // Chapter 3 — Public Goods and Externalities
    3: {
      objectives: [
        "Explain the characteristics of public goods, private goods, and impure public goods.",
        "Distinguish between horizontal and vertical summation of individual demand curves.",
        "Explain the efficient provision of public goods using marginal willingness to pay and marginal cost.",
        "Analyse the free-rider problem and its impact on public goods provision.",
        "Explain collective decision-making, voting mechanisms, Arrow's Impossibility Theorem, and Lindahl equilibrium.",
        "Define positive and negative externalities and analyse their effects on economic efficiency.",
        "Use marginal benefit, marginal private cost, marginal damage, and marginal social cost to evaluate externalities.",
        "Compare private and government approaches to correcting externalities.",
        "Explain natural monopolies, declining average costs, sunk costs, and barriers to entry.",
        "Evaluate government regulation, subsidies, cross-subsidisation, and public production.",
        "Compare public-sector and private-sector efficiency in providing goods and services.",
        "Explain government failure, bureaucratic limitations, and the role of corporatisation.",
        "Analyse how voters, politicians, bureaucrats, and special-interest groups influence public expenditure decisions.",
      ],
      questions: [],
    },

    // Chapter 4 — Expenditure Programmes
    4: {
      objectives: [
        "Explain the rationale and need for government expenditure programmes.",
        "Identify market failures and other reasons that justify government intervention.",
        "Compare public production, private production with taxes and subsidies, regulation, and public-private partnerships.",
        "Evaluate how programme design and eligibility criteria affect efficiency and equity.",
        "Analyse how individuals and private firms respond to government expenditure programmes.",
        "Explain the methods used to assess the efficiency consequences of public expenditure policies.",
        "Evaluate the distributional impacts of government programmes across different population groups.",
        "Analyse the relationship between fairness and efficiency in expenditure policy.",
        "Explain how public policy objectives influence the choice of government intervention.",
        "Evaluate the influence of voters, special-interest groups, politicians, and bureaucrats on public expenditure programmes.",
        "Apply the ten-step framework for analysing public expenditure programmes to real-world policy examples."
      ],
      questions: [],
    },

    // Chapter 5 — The Theory of Taxation
    5: {
      objectives: [
        "Explain the role of taxation in financing public goods and government services.",
        "Identify the key characteristics of a good tax system, including equity, efficiency, simplicity, adequacy, and flexibility.",
        "Distinguish between direct and indirect taxes and identify their major forms.",
        "Explain the difference between legal incidence and economic incidence of taxation.",
        "Distinguish between functional and size distributions of income.",
        "Explain proportional, progressive, and regressive taxation using average and marginal tax rates.",
        "Analyse the effects of unit taxes on market equilibrium using partial-equilibrium models.",
        "Explain why the economic incidence of a tax is independent of its statutory incidence.",
        "Analyse how the elasticities of supply and demand determine the distribution of tax burdens.",
        "Explain ad valorem taxation and compare it with unit taxation.",
        "Evaluate the use of general-equilibrium models in analysing tax incidence across interconnected markets.",
        "Describe the assumptions and applications of the Harberger model.",
        "Explain the effects of taxation on labour, capital, and resource allocation.",
        "Analyse how government subsidies affect market prices, quantities, and economic welfare.",
        "Calculate the total government expenditure on a per-unit subsidy.",
        "Explain consumer surplus, producer surplus, and deadweight loss under government subsidies."
      ],
      questions: [],
    },

    // Chapter 6 — Selective Topics
    6: {
      objectives: [
        "Explain the federal structure of Pakistan and distinguish federal, provincial, and shared responsibilities.",
        "Describe the roles of the National Assembly, Senate, and Council of Common Interests in Pakistan's federal system.",
        "Explain the fiscal implications of the 18th Constitutional Amendment and the abolition of the Concurrent Legislative List.",
        "Distinguish between federal and provincial revenue powers and sources.",
        "Classify federal resources into tax revenue, non-tax revenue, capital receipts, public-account receipts, and external resources.",
        "Explain the divisible pool, straight transfers, and the role of the National Finance Commission.",
        "Analyse federal and provincial expenditure responsibilities and fiscal imbalances.",
        "Define fiscal deficit and explain how persistent deficits contribute to public debt.",
        "Identify the major structural and economic causes of Pakistan's fiscal deficit.",
        "Explain crowding out and crowding in and their effects on private investment.",
        "Evaluate domestic and external borrowing and their implications for public debt.",
        "Explain debt servicing and the intergenerational burden of public debt.",
        "Analyse the effects of fiscal deficits on economic growth, investment, and public services.",
        "Evaluate tax reforms, expenditure controls, and IMF-supported programmes as fiscal adjustment measures.",
        "Explain when deficit financing can support economic activity and productive investment.",
        "Identify policy priorities for improving Pakistan's fiscal sustainability."
      ],
      questions: [],
    },
  },

  "islamic-economics": {
    1: {
      objectives: [
        "Define Islamic Economics and explain its scope at the micro, meso, and macro levels.",
        "Explain the major differences between Islamic and Western approaches to economics, including their sources of knowledge and values.",
        "Identify the primary sources of Islamic Economics, including the Qur’an, Sunnah, Hadith, Ijma, and Ijtihad/Qiyas.",
      ],
      questions: [
        {
          id: "islamic-economics-ch1-q1",
          prompt: "According to Asad Zaman's proposed definition, Islamic Economics is the effort to implement Allah's orders relating to economic affairs at which levels?",
          options: [
            "Individual and national levels only",
            "Micro, meso, and macro levels",
            "Local and international levels only",
            "Production and consumption levels only",
          ],
          answer: 1,
          explanation: "The proposed definition covers individual lives at the micro level, communities at the meso level, and the Ummah at the macro level.",
          topic: "Redefining Islamic Economics",
        },
        {
          id: "islamic-economics-ch1-q2",
          prompt: "In the proposed definition of Islamic Economics, the macro level primarily refers to:",
          options: [
            "Individual households",
            "Private businesses",
            "The Ummah",
            "Local communities",
          ],
          answer: 2,
          explanation: "The macro level refers to the Ummah, or the global Muslim community.",
          topic: "Micro, Meso, and Macro Levels",
        },
        {
          id: "islamic-economics-ch1-q3",
          prompt: "According to the Chapter 1 material, Islamic Economics is considered a form of worship because:",
          options: [
            "It focuses only on earning wealth",
            "Economic activities are separated from religion",
            "Efforts to establish Deen in economic affairs are directed towards Allah",
            "It promotes unlimited consumption",
          ],
          answer: 2,
          explanation: "The chapter explains that striving to implement Allah's guidance in economic affairs is part of worship.",
          topic: "Purpose and Nature of Islamic Economics",
        },
        {
          id: "islamic-economics-ch1-q4",
          prompt: "Which of the following best describes the Islamic view of knowledge presented in the chapter?",
          options: [
            "Knowledge is based only on observable facts",
            "Knowledge develops through struggle, experience, and action",
            "Knowledge excludes spiritual understanding",
            "Knowledge is limited to mathematical reasoning",
          ],
          answer: 1,
          explanation: "The chapter presents Islamic knowledge as dynamic, experiential, spiritual, and action-based.",
          topic: "Islamic and Western Theories of Knowledge",
        },
        {
          id: "islamic-economics-ch1-q5",
          prompt: "Which three dimensions of knowledge are identified in the chapter's Islamic perspective?",
          options: [
            "Political, social, and economic",
            "Positive, normative, and empirical",
            "Epistemic, technical, and Hikma",
            "Theoretical, statistical, and historical",
          ],
          answer: 2,
          explanation: "The three dimensions are epistemic knowledge, technical knowledge, and Hikma or practical wisdom.",
          topic: "Islamic and Western Theories of Knowledge",
        },
        {
          id: "islamic-economics-ch1-q6",
          prompt: "The conventional Western approach to social science generally expects researchers to act as:",
          options: [
            "Active participants in every social process",
            "Neutral and detached observers",
            "Religious authorities",
            "Political decision-makers",
          ],
          answer: 1,
          explanation: "The chapter describes the conventional social scientist as a neutral and detached observer who studies social processes.",
          topic: "Neutrality and Detachment in Social Science",
        },
        {
          id: "islamic-economics-ch1-q7",
          prompt: "What is the central distinction between the transformative approach of Islamic Economics and a purely descriptive approach?",
          options: [
            "Islamic Economics only studies historical events",
            "Islamic Economics describes an ideal and encourages efforts to achieve it",
            "Islamic Economics rejects all economic analysis",
            "Islamic Economics focuses exclusively on market prices",
          ],
          answer: 1,
          explanation: "Islamic Economics presents an ideal economic vision and encourages practical efforts to transform society towards that ideal.",
          topic: "Transformative Nature of Islamic Economics",
        },
        {
          id: "islamic-economics-ch1-q8",
          prompt: "In the chapter, the concept of Homo Islamicus is presented primarily as:",
          options: [
            "A model of unlimited material consumption",
            "An ideal model that guides human transformation",
            "A model of profit maximization",
            "A description of purely selfish behaviour",
          ],
          answer: 1,
          explanation: "Homo Islamicus is presented as an ideal model that guides behaviour and transformation rather than simply describing existing behaviour.",
          topic: "Homo Islamicus and Economic Behaviour",
        },
        {
          id: "islamic-economics-ch1-q9",
          prompt: "According to the Islamic consumer perspective discussed in Chapter 1, human welfare involves:",
          options: [
            "Satisfying every desire without restriction",
            "Maximizing luxury consumption",
            "Fulfilling legitimate needs and controlling idle desires",
            "Accumulating wealth without spending",
          ],
          answer: 2,
          explanation: "The chapter emphasizes fulfilling legitimate needs, avoiding extravagance, and controlling unnecessary desires.",
          topic: "Islamic Microeconomics: Consumer Theory",
        },
        {
          id: "islamic-economics-ch1-q10",
          prompt: "What is identified as the primary motive of production in the Islamic perspective presented in the chapter?",
          options: [
            "Wealth accumulation for its own sake",
            "Service to the community",
            "Elimination of all private businesses",
            "Maximization of consumption",
          ],
          answer: 1,
          explanation: "The chapter emphasizes service to the community as the primary motive of production rather than wealth accumulation for its own sake.",
          topic: "Islamic Microeconomics: Producer Theory",
        },
        {
          id: "islamic-economics-ch1-q11",
          prompt: "Islamic meso-economics emphasizes which principle?",
          options: [
            "Cooperation and community building",
            "Competition at all costs",
            "Individualism without social responsibility",
            "Wealth concentration",
          ],
          answer: 0,
          explanation: "Islamic meso-economics emphasizes cooperation, community relationships, and collective responsibility.",
          topic: "Islamic Meso-Economics",
        },
        {
          id: "islamic-economics-ch1-q12",
          prompt: "In the Islamic macroeconomic perspective described in the chapter, the main collective unit is:",
          options: [
            "The individual firm",
            "The nation-state",
            "The Ummah",
            "The household",
          ],
          answer: 2,
          explanation: "The chapter identifies the Ummah as the collective unit of Islamic macroeconomics.",
          topic: "Islamic Macroeconomics",
        },
        {
          id: "islamic-economics-ch1-q13",
          prompt: "According to the chapter, Islamic Economics gives importance to the process of economic activity because:",
          options: [
            "Only the final amount of profit matters",
            "Economic success should be judged only by GDP",
            "Economic activities must follow halal principles, justice, and honesty",
            "The method of earning wealth is irrelevant",
          ],
          answer: 2,
          explanation: "Islamic Economics evaluates how wealth is earned and requires economic activities to follow halal principles, justice, and honesty.",
          topic: "Focus on Process, Not Outcomes",
        },
        {
          id: "islamic-economics-ch1-q14",
          prompt: "Which of the following is a major difference between Islamic and conventional economic approaches to welfare?",
          options: [
            "Islamic Economics considers only material prosperity",
            "Islamic Economics includes material and spiritual well-being",
            "Conventional Economics gives no attention to resources",
            "Conventional Economics is based entirely on divine revelation",
          ],
          answer: 1,
          explanation: "Islamic Economics considers both worldly material welfare and spiritual well-being, including success in the Hereafter.",
          topic: "Goals and Scope of Islamic Economics",
        },
        {
          id: "islamic-economics-ch1-q15",
          prompt: "Which of the following is included among the sources of Islamic Economics and Islamic legal guidance in the Chapter 1 course material?",
          options: [
            "Qur'an, Sunnah, Hadith, Ijma, and Ijtihad/Qiyas",
            "GDP, CPI, and national income",
            "Demand, supply, and elasticity",
            "Capital, labour, and land",
          ],
          answer: 0,
          explanation: "The Chapter 1 course material identifies the Qur'an, Sunnah, Hadith, Ijma, and Ijtihad/Qiyas as sources of Islamic legal and economic guidance.",
          topic: "Sources of Islamic Economics",
        },
      ],
    },
    2: {
      objectives: [
        "Explain the meaning, foundations, goals, and functions of the Islamic Economic System.",
        "Describe the fundamental principles and institutions of the Islamic Economic System, including private ownership, Zakat, inheritance, trade, and prohibition of Riba.",
        "Explain how Islamic economic values such as justice, cooperation, welfare, and equitable distribution guide economic activities.",
      ],
      questions: [
        {
          id: "islamic-economics-ch2-q1",
          prompt: "What is a system?",
          options: [
            "A group of unrelated activities",
            "A group of connected things working together as a whole",
            "A collection of individual opinions",
            "A temporary arrangement without common purpose",
          ],
          answer: 1,
          explanation: "A system consists of connected parts or organized principles that work together to form a whole.",
          topic: "Meaning of a System",
        },
        {
          id: "islamic-economics-ch2-q2",
          prompt: "Which of the following is NOT identified as a necessary condition for a system?",
          options: [
            "Interconnected parts",
            "Resilience",
            "Unified purpose",
            "Unlimited competition",
          ],
          answer: 3,
          explanation: "The three necessary conditions identified are interconnected parts, resilience, and unified purpose.",
          topic: "Necessary Conditions for a System",
        },
        {
          id: "islamic-economics-ch2-q3",
          prompt: "What is the ultimate goal of the Islamic system of life?",
          options: [
            "Material wealth only",
            "Political power only",
            "Success and well-being in this world and the afterlife",
            "Individual economic competition",
          ],
          answer: 2,
          explanation: "Islamic beliefs, practices, and values aim to achieve well-being in both this world and the Hereafter.",
          topic: "Islam as a System of Life",
        },
        {
          id: "islamic-economics-ch2-q4",
          prompt: "An economic system primarily deals with how society:",
          options: [
            "Produces, distributes, and uses wealth and resources",
            "Organizes only its political institutions",
            "Controls religious practices only",
            "Determines international borders",
          ],
          answer: 0,
          explanation: "An economic system organizes the production, distribution, and use of wealth and resources in society.",
          topic: "Meaning of an Economic System",
        },
        {
          id: "islamic-economics-ch2-q5",
          prompt: "What distinguishes the goal of the Islamic economic system from systems based mainly on materialistic ideas?",
          options: [
            "It rejects all forms of economic development",
            "It focuses only on increasing private profits",
            "It seeks material as well as spiritual and eternal well-being",
            "It considers production unnecessary",
          ],
          answer: 2,
          explanation: "The Islamic economic system seeks both material welfare and spiritual and eternal well-being.",
          topic: "Goals of the Economic System",
        },
        {
          id: "islamic-economics-ch2-q6",
          prompt: "Which of the following is one of the fundamental questions addressed by an economic system?",
          options: [
            "Which political party should govern?",
            "Which goods and services should be produced and in what quantities?",
            "Which language should society use?",
            "Which country should control international trade?",
          ],
          answer: 1,
          explanation: "Economic systems determine what goods and services should be produced and in what quantities, along with production methods and distribution.",
          topic: "Functions of the Economic System",
        },
        {
          id: "islamic-economics-ch2-q7",
          prompt: "The Islamic economic system guides economic activities primarily according to:",
          options: [
            "The Qur'an and Sunnah",
            "Individual preferences alone",
            "Profit maximization without restrictions",
            "Government instructions without moral principles",
          ],
          answer: 0,
          explanation: "The Islamic economic system is based on the teachings of the Qur'an and Sunnah and their associated moral values.",
          topic: "Meaning of the Islamic Economic System",
        },
        {
          id: "islamic-economics-ch2-q8",
          prompt: "Which of the following is identified as an important institution of the Islamic economic system?",
          options: [
            "Interest-based lending",
            "Gambling",
            "Zakat and inheritance laws",
            "Unrestricted wealth hoarding",
          ],
          answer: 2,
          explanation: "Zakat and inheritance laws are among the institutions that support the goals of the Islamic economic system.",
          topic: "Institutions of the Islamic Economic System",
        },
        {
          id: "islamic-economics-ch2-q9",
          prompt: "The concept of real welfare in the Islamic economic system includes:",
          options: [
            "Temporary material satisfaction only",
            "Temporal and eternal welfare",
            "Maximum consumption regardless of consequences",
            "Accumulation of wealth without social responsibility",
          ],
          answer: 1,
          explanation: "Real welfare includes well-being in this world and the Hereafter and is linked with earning the pleasure of Allah.",
          topic: "Welfare of People",
        },
        {
          id: "islamic-economics-ch2-q10",
          prompt: "According to the chapter, why is the elimination of poverty important in the Islamic economic system?",
          options: [
            "It supports economic stability and preservation of faith",
            "It eliminates the need for productive work",
            "It discourages economic development",
            "It promotes wealth concentration",
          ],
          answer: 0,
          explanation: "The chapter explains that poverty alleviation supports human welfare, economic stability, and the preservation of faith.",
          topic: "Elimination of Poverty and Hunger",
        },
        {
          id: "islamic-economics-ch2-q11",
          prompt: "Which institutions are specifically mentioned as mechanisms for fair distribution of wealth?",
          options: [
            "Interest and gambling",
            "Zakat, Anfaq, Bait-al-Mal, inheritance laws, and Waqf",
            "Monopoly and unrestricted accumulation",
            "Luxury consumption and speculation",
          ],
          answer: 1,
          explanation: "The chapter identifies Zakat, Anfaq, Bait-al-Mal, inheritance laws, and the Waqf system as mechanisms supporting fair distribution.",
          topic: "Fair Distribution of Wealth",
        },
        {
          id: "islamic-economics-ch2-q12",
          prompt: "What does the Islamic economic system emphasize regarding the use of natural resources?",
          options: [
            "Resources should remain unused",
            "Resources should be monopolized by a few individuals",
            "Resources should be utilized effectively and responsibly",
            "Resources should be used without accountability",
          ],
          answer: 2,
          explanation: "The chapter emphasizes maximizing resource utilization, responsible use, innovation, and prevention of waste.",
          topic: "Maximizing Resource Utilization",
        },
        {
          id: "islamic-economics-ch2-q13",
          prompt: "According to the chapter, economic freedom in Islam means:",
          options: [
            "Complete freedom without ethical restrictions",
            "Freedom to earn and use wealth within Islamic principles",
            "The abolition of private ownership",
            "Freedom to engage in any form of transaction",
          ],
          answer: 1,
          explanation: "Individuals have economic freedom, but earning and spending must remain within the limits established by Sharia.",
          topic: "Economic Freedom",
        },
        {
          id: "islamic-economics-ch2-q14",
          prompt: "How does the Islamic economic system view the price mechanism?",
          options: [
            "It completely rejects supply and demand",
            "It allows prices to be determined without any ethical oversight",
            "It supports supply and demand while using moral values and state oversight to prevent exploitation",
            "It requires the state to fix every price permanently",
          ],
          answer: 2,
          explanation: "The chapter supports the operation of supply and demand while emphasizing moral regulation and state intervention when necessary.",
          topic: "Regulating the Mechanism of Prices",
        },
        {
          id: "islamic-economics-ch2-q15",
          prompt: "Which statement best describes the role of the state in the Islamic economic system?",
          options: [
            "The state has no responsibility for economic welfare",
            "The state should focus only on collecting taxes",
            "The state should replace all private economic activity",
            "The state should promote justice, reduce exploitation, and help meet people's basic needs",
          ],
          answer: 3,
          explanation: "The chapter assigns the state a positive role in poverty alleviation, economic stability, regulation, and protection of public welfare.",
          topic: "Positive Role of the State",
        },
      ],
    },
    3: {
      objectives: [
        "Explain the philosophical foundations, characteristics, merits, and demerits of capitalism.",
        "Describe the foundations, characteristics, merits, and limitations of socialism and communism.",
        "Compare Islamic Economics with capitalism, socialism, and communism in terms of ownership, distribution of wealth, economic freedom, and the role of the state.",
      ],
      questions: [
  {
    id: "islamic-economics-ch3-q1",
    prompt: "According to the chapter, what is a fundamental characteristic of capitalism?",
    options: [
      "State ownership of all means of production",
      "Private ownership of most means of production and profit-making",
      "Equal distribution of all income by the government",
      "Abolition of private investment",
    ],
    answer: 1,
    explanation: "Capitalism is defined as an economic system in which most means of production and distribution are privately managed and directed towards profit-making.",
    topic: "Meaning and Nature of Capitalism",
  },
  {
    id: "islamic-economics-ch3-q2",
    prompt: "Which three philosophical foundations are associated with capitalism in the chapter?",
    options: [
      "Materialism, liberalism, and hedonism",
      "Socialism, collectivism, and equality",
      "Spiritualism, cooperation, and charity",
      "Nationalism, democracy, and federalism",
    ],
    answer: 0,
    explanation: "The chapter identifies materialism, liberalism, and hedonism as the philosophical foundations of capitalism.",
    topic: "Philosophical Foundations of Capitalism",
  },
  {
    id: "islamic-economics-ch3-q3",
    prompt: "Which feature of capitalism allows individuals to invest resources in businesses offering the highest returns?",
    options: [
      "Central planning",
      "Collective ownership",
      "Profit motive",
      "State-controlled production",
    ],
    answer: 2,
    explanation: "The profit motive encourages individuals to invest capital and skills in ventures expected to generate higher returns.",
    topic: "Characteristics of Capitalism",
  },
  {
    id: "islamic-economics-ch3-q4",
    prompt: "What is meant by consumer sovereignty in a capitalist economy?",
    options: [
      "The government determines all consumer preferences",
      "Consumers influence production through their demand for goods and services",
      "Producers decide what consumers must purchase",
      "Consumers own all means of production",
    ],
    answer: 1,
    explanation: "Consumer sovereignty means that consumer demand influences the direction of production and wealth creation.",
    topic: "Consumer Sovereignty",
  },
  {
    id: "islamic-economics-ch3-q5",
    prompt: "Which of the following is identified as a merit of capitalism?",
    options: [
      "Elimination of all economic inequalities",
      "Complete prevention of economic crises",
      "Inventions and technical advances driven by profit and competition",
      "Equal ownership of all productive resources",
    ],
    answer: 2,
    explanation: "The chapter explains that profit motives and competition encourage innovation, technological development, and improved production techniques.",
    topic: "Merits of Capitalism",
  },
  {
    id: "islamic-economics-ch3-q6",
    prompt: "According to the chapter, how can wealth concentration contribute to economic crises in capitalism?",
    options: [
      "It increases the purchasing power of all consumers",
      "It reduces the purchasing power of the masses and may decrease demand",
      "It eliminates unemployment",
      "It ensures equal distribution of income",
    ],
    answer: 1,
    explanation: "The chapter links wealth concentration with reduced purchasing power, lower demand, unsold goods, production slowdowns, and unemployment.",
    topic: "Demerits of Capitalism",
  },
  {
    id: "islamic-economics-ch3-q7",
    prompt: "According to the chapter, what is the Marxian explanation of class divisions under capitalism?",
    options: [
      "Society is divided between capitalists who own means of production and workers who sell their labour",
      "All individuals have equal ownership of productive resources",
      "The state owns all factories and businesses",
      "Consumers and producers receive identical incomes",
    ],
    answer: 0,
    explanation: "Marx described capitalism as a system in which capitalists own the means of production while workers sell their labour for wages.",
    topic: "Marxian Perspective on Capitalism",
  },
  {
    id: "islamic-economics-ch3-q8",
    prompt: "According to the chapter, what is the central feature of the socialist or communist economic system as described in the lesson?",
    options: [
      "Private ownership of all major industries",
      "Production based entirely on consumer sovereignty",
      "State ownership and control of the means of production",
      "Complete absence of economic planning",
    ],
    answer: 2,
    explanation: "The lesson describes socialism or communism as a system in which the state owns and controls the means of production and organizes production and distribution.",
    topic: "Meaning of Socialism",
  },
  {
    id: "islamic-economics-ch3-q9",
    prompt: "Which economist is identified in the chapter as a major contributor to the development of scientific socialism?",
    options: [
      "Adam Smith",
      "Karl Marx",
      "Alfred Marshall",
      "David Ricardo",
    ],
    answer: 1,
    explanation: "The chapter identifies Karl Marx as a key figure in developing socialism into a theoretical and practical system known as scientific socialism.",
    topic: "Background and Development of Socialism",
  },
  {
    id: "islamic-economics-ch3-q10",
    prompt: "What does Marx's theory of surplus value argue?",
    options: [
      "Workers always receive the full value of their production",
      "Only land creates economic value",
      "Workers receive less value for their work than the value they produce",
      "Government planning eliminates all production costs",
    ],
    answer: 2,
    explanation: "Marx argued that workers are exploited because they receive less value in wages than the value generated through their labour.",
    topic: "Philosophical Foundations of Socialism",
  },
  {
    id: "islamic-economics-ch3-q11",
    prompt: "Which of the following is a characteristic of the communist system described in the chapter?",
    options: [
      "Private ownership of factories and mines",
      "Central planning of production and distribution",
      "Unrestricted competition between private firms",
      "Profit maximization by individual capitalists",
    ],
    answer: 1,
    explanation: "The communist system described in the lesson relies on comprehensive central planning to coordinate production and distribution.",
    topic: "Characteristics of the Communist System",
  },
  {
    id: "islamic-economics-ch3-q12",
    prompt: "Which of the following is identified as a demerit of the communist system?",
    options: [
      "Excessive private wealth accumulation",
      "Absence of all state planning",
      "Weakening of the incentive to work due to the absence of a personal profit motive",
      "Unrestricted private ownership of production",
    ],
    answer: 2,
    explanation: "The chapter argues that the absence of a personal profit motive may weaken work incentives, innovation, and productivity.",
    topic: "Demerits of the Communist System",
  },
  {
    id: "islamic-economics-ch3-q13",
    prompt: "How does the Islamic economic system view private ownership compared with communism?",
    options: [
      "Islam completely abolishes private ownership",
      "Islam allows private ownership within Shariah restrictions",
      "Islam permits ownership without any social responsibility",
      "Islam allows only state ownership of productive assets",
    ],
    answer: 1,
    explanation: "Islam recognizes private ownership but treats property as a trust from Allah and requires its use within Shariah principles.",
    topic: "Islamic and Communist Economic Systems",
  },
  {
    id: "islamic-economics-ch3-q14",
    prompt: "Which mechanisms are identified in the chapter as supporting wealth distribution in the Islamic economic system?",
    options: [
      "Interest and unrestricted lending",
      "Monopoly and private accumulation",
      "Central planning and abolition of all ownership",
      "Zakat, Sadaqah, and inheritance laws",
    ],
    answer: 3,
    explanation: "The chapter identifies Zakat, voluntary charity (Sadaqah), and inheritance laws as mechanisms for promoting equitable wealth distribution.",
    topic: "Islam and Capitalism: Distribution of Wealth",
  },
  {
    id: "islamic-economics-ch3-q15",
    prompt: "What distinguishes the Islamic economic system from both capitalism and communism according to the chapter?",
    options: [
      "It rejects both material and spiritual welfare",
      "It combines private ownership and economic incentives with moral restrictions and social justice",
      "It gives the state complete control over every economic activity",
      "It permits unrestricted profit-making without ethical limitations",
    ],
    answer: 1,
    explanation: "The chapter presents Islam as a balanced system that recognizes private ownership and profit incentives while regulating economic activity through moral principles and social justice.",
    topic: "Comparison of Islamic and Other Economic Systems",
  },
],
    },
    4: {
      objectives: [
        "Explain the Islamic perspective on the factors of production and compare it with capitalist and socialist approaches.",
        "Describe the importance, rights, responsibilities, and remuneration of labour, including lawful and unlawful wages.",
        "Explain the principles of land ownership, tenancy, irrigation, capital formation, and investment in the Islamic Economic System.",
      ],
      questions: [
  {
    id: "islamic-economics-ch4-q1",
    prompt: "According to the capitalist system, how many factors of production are recognized?",
    options: [
      "Two",
      "Three",
      "Four",
      "Five",
    ],
    answer: 2,
    explanation: "The capitalist system recognizes four factors: capital, labour, land, and entrepreneur or organization.",
    topic: "Capitalist View of Factors of Production",
  },
  {
    id: "islamic-economics-ch4-q2",
    prompt: "What is the reward of capital under the traditional capitalist system?",
    options: [
      "Wages",
      "Interest",
      "Rent",
      "Sadaqah",
    ],
    answer: 1,
    explanation: "In the capitalist distribution system, capital receives its share of wealth in the form of interest.",
    topic: "Distribution of Wealth in Capitalism",
  },
  {
    id: "islamic-economics-ch4-q3",
    prompt: "Under the theoretical socialist system, who is considered to have the right to wealth?",
    options: [
      "Landowners",
      "Private entrepreneurs",
      "Capital owners",
      "Labour",
    ],
    answer: 3,
    explanation: "In the socialist theory described in the lesson, land and capital are collective property, while labour receives wealth in the form of wages.",
    topic: "Socialist View of Factors of Production",
  },
  {
    id: "islamic-economics-ch4-q4",
    prompt: "What does the primary right to wealth mean in Islamic economics?",
    options: [
      "A right arising from direct participation in production",
      "A right given only to government officials",
      "A right based entirely on inheritance",
      "A right given to people who do not participate in production",
    ],
    answer: 0,
    explanation: "Primary right belongs to those factors of production that directly contribute to producing wealth.",
    topic: "Primary Right to Wealth",
  },
  {
    id: "islamic-economics-ch4-q5",
    prompt: "Who are the secondary right holders in the Islamic distribution of wealth?",
    options: [
      "Only capital investors",
      "Only landowners",
      "People who do not directly participate in production but are entitled to a share in wealth",
      "Only business managers",
    ],
    answer: 2,
    explanation: "Secondary right holders do not directly contribute to production, but producers are required to share wealth with them, such as beneficiaries of Sadaqat-ul-Wajibaat.",
    topic: "Secondary Right to Wealth",
  },
  {
    id: "islamic-economics-ch4-q6",
    prompt: "How can capital earn a return under Islamic economic principles?",
    options: [
      "Through a guaranteed interest payment",
      "Through legitimate business investment and profit",
      "Through compulsory wages",
      "Through unrestricted lending at interest",
    ],
    answer: 1,
    explanation: "Islam prohibits interest on capital. Capital can earn returns through legitimate business ventures involving profit and risk-sharing.",
    topic: "Capital and Its Reward in Islam",
  },
  {
    id: "islamic-economics-ch4-q7",
    prompt: "Which of the following is classified as land under the Islamic definition presented in the lesson?",
    options: [
      "Liquid money",
      "Raw materials consumed in production",
      "Foodstuffs used up in production",
      "Buildings and machinery that retain their original form",
    ],
    answer: 3,
    explanation: "The lesson classifies assets that are not wholly consumed in their use, such as buildings and machinery, under land.",
    topic: "Land as a Factor of Production",
  },
  {
    id: "islamic-economics-ch4-q8",
    prompt: "Which forms of effort are included in labour according to Islamic economic theory?",
    options: [
      "Only physical work",
      "Only intellectual work",
      "Both physical and intellectual work",
      "Only managerial work",
    ],
    answer: 2,
    explanation: "Labour includes manual and intellectual efforts, including planning, management, and organizational work.",
    topic: "Labour as a Factor of Production",
  },
  {
    id: "islamic-economics-ch4-q9",
    prompt: "What is Mudarabah in Islamic economics?",
    options: [
      "A partnership in which one person provides capital and another manages the business",
      "A system of fixed interest payments",
      "A contract for government ownership of land",
      "A wage agreement between two workers",
    ],
    answer: 0,
    explanation: "In Mudarabah, one party provides capital (Rabb-ul-Mal) and the other manages the business (Mudarib), with profits shared according to agreed proportions.",
    topic: "Mudarabah",
  },
  {
    id: "islamic-economics-ch4-q10",
    prompt: "In a Mudarabah business, who bears the financial loss if the business suffers a loss?",
    options: [
      "The manager alone",
      "The capital provider",
      "Both parties equally in every case",
      "The government",
    ],
    answer: 1,
    explanation: "According to the lesson, the capital provider bears the financial loss, while the manager loses the effort and labour invested in the business.",
    topic: "Risk Sharing in Mudarabah",
  },
  {
    id: "islamic-economics-ch4-q11",
    prompt: "What is Musharakah or Shirkat in Islamic finance?",
    options: [
      "A fixed-interest loan",
      "A land tax arrangement",
      "A wage-only employment contract",
      "A partnership in which partners contribute capital and share profits and losses",
    ],
    answer: 3,
    explanation: "In Musharakah, partners contribute capital to a business and share its profits and losses according to their agreement.",
    topic: "Musharakah and Partnership",
  },
  {
    id: "islamic-economics-ch4-q12",
    prompt: "What is meant by capital formation?",
    options: [
      "Increasing the stock of real capital in a country",
      "Increasing consumption of luxury goods",
      "Reducing productive investment",
      "Keeping wealth idle instead of investing it",
    ],
    answer: 0,
    explanation: "Capital formation means increasing the stock of real capital through the production of capital goods, savings, and investment.",
    topic: "Capital Formation",
  },
  {
    id: "islamic-economics-ch4-q13",
    prompt: "How does Zakat encourage capital formation according to the lesson?",
    options: [
      "By rewarding the hoarding of idle wealth",
      "By guaranteeing interest on savings",
      "By encouraging owners to invest idle wealth in productive activities",
      "By prohibiting all forms of investment",
    ],
    answer: 2,
    explanation: "Zakat on hoarded wealth encourages its owners to put idle money into productive channels rather than allowing it to remain unused.",
    topic: "Zakat and Capital Formation",
  },
  {
    id: "islamic-economics-ch4-q14",
    prompt: "What was one major objective of Caliph Umar's decision to retain conquered agricultural lands under state control?",
    options: [
      "To distribute all lands among soldiers",
      "To preserve the benefit of land and its revenue for the Muslim Ummah and future generations",
      "To stop agricultural production",
      "To transfer all agricultural land to private merchants",
    ],
    answer: 1,
    explanation: "Caliph Umar wanted conquered lands to remain a source of revenue and benefit for the wider Muslim community, including future generations.",
    topic: "State or Public Ownership of Land",
  },
  {
    id: "islamic-economics-ch4-q15",
    prompt: "What does the lesson identify as an important Islamic principle regarding the use of excess water?",
    options: [
      "Water should be reserved exclusively for landowners",
      "Excess water should always be sold at the highest price",
      "Farmers should prevent neighbours from accessing water",
      "Excess water should not be withheld to prevent others from benefiting",
    ],
    answer: 3,
    explanation: "The lesson cites Ahadith prohibiting the withholding of excess water when doing so would prevent the growth of additional herbage or deprive others of its benefit.",
    topic: "Irrigation and Water Rights",
  },
]
    },
    5: {
      objectives: [
        "Define Riba and explain its prohibition in the light of the Qur’an and Hadith.",
        "Distinguish between the major classifications of Riba, particularly Riba al-Nasi'ah and Riba al-Fadl.",
        "Explain the economic and social rationale for the prohibition of interest and distinguish interest from trade, rent, and other lawful transactions.",
      ],
      questions: [
  {
    id: "islamic-economics-ch5-q1",
    prompt: "What is Riba in the context of a loan?",
    options: [
      "A voluntary charitable donation",
      "An additional amount charged over the principal for lending money",
      "A payment for using land",
      "A share in business profit",
    ],
    answer: 1,
    explanation: "Riba in a loan refers to an additional amount charged by the lender over the principal amount.",
    topic: "Definition of Riba",
  },
  {
    id: "islamic-economics-ch5-q2",
    prompt: "Why were the Qur'anic injunctions regarding interest revealed gradually?",
    options: [
      "Interest was not known in Arabian society",
      "Trade had completely stopped",
      "Interest was deeply rooted in economic life, so abrupt prohibition could disrupt the economy",
      "Only barter transactions involved interest",
    ],
    answer: 2,
    explanation: "Interest was common in money loans and barter transactions, so its prohibition was revealed gradually to avoid abruptly disrupting economic life.",
    topic: "Gradual Prohibition of Riba",
  },
  {
    id: "islamic-economics-ch5-q3",
    prompt: "Which Qur'anic verse is identified in the lesson as the first revelation concerning interest?",
    options: [
      "Surah Al-Rum 30:39",
      "Surah Al-Baqarah 2:275",
      "Surah Al-Imran 3:130",
      "Surah Al-Nisa 4:160",
    ],
    answer: 0,
    explanation: "The lesson identifies Surah Al-Rum 30:39 as the first Qur'anic verse revealed concerning interest.",
    topic: "Riba in the Qur'an",
  },
  {
    id: "islamic-economics-ch5-q4",
    prompt: "What distinction does the Qur'an make in Surah Al-Baqarah 2:275?",
    options: [
      "Wages and rent are identical",
      "Charity and trade are prohibited",
      "Interest and inheritance are the same",
      "Trade is permitted while interest is prohibited",
    ],
    answer: 3,
    explanation: "Surah Al-Baqarah 2:275 clearly distinguishes trade from interest, stating that Allah has permitted trade and forbidden Riba.",
    topic: "Trade and Interest",
  },
  {
    id: "islamic-economics-ch5-q5",
    prompt: "What does Surah Al-Baqarah 2:278-279 instruct believers to do regarding outstanding interest?",
    options: [
      "Double the amount due",
      "Give up the remaining interest and retain only the principal",
      "Convert interest into rent",
      "Transfer the interest to another lender",
    ],
    answer: 1,
    explanation: "These verses instruct believers to abandon outstanding interest and state that they may retain their principal amounts without charging interest.",
    topic: "Final Prohibition of Riba",
  },
  {
    id: "islamic-economics-ch5-q6",
    prompt: "Which form of Riba is specifically mentioned in Surah Al-Imran 3:130?",
    options: [
      "Interest on agricultural land",
      "Interest on wages",
      "Interest that doubles and quadruples the loan amount",
      "Profit from partnership",
    ],
    answer: 2,
    explanation: "Surah Al-Imran 3:130 warns believers against consuming Riba that is doubled and multiplied.",
    topic: "Compound Riba",
  },
  {
    id: "islamic-economics-ch5-q7",
    prompt: "According to the Hadith concerning six commodities, which condition applies when exchanging the same commodity for itself?",
    options: [
      "The exchange must be equal in quantity and hand to hand",
      "One party must receive an additional amount",
      "Payment may always be delayed",
      "The exchange must involve a third party",
    ],
    answer: 0,
    explanation: "The Hadith mentions gold, silver, wheat, barley, dates and salt, requiring equal exchange and hand-to-hand transaction when exchanging the same commodity.",
    topic: "Riba in Commodity Transactions",
  },
  {
    id: "islamic-economics-ch5-q8",
    prompt: "What did the Prophet (PBUH) advise Bilal to do when exchanging inferior dates for superior dates?",
    options: [
      "Exchange two measures of inferior dates for one measure of superior dates",
      "Exchange the dates through a delayed payment",
      "Avoid purchasing superior dates altogether",
      "Sell the inferior dates for money and then buy the superior dates",
    ],
    answer: 3,
    explanation: "The Prophet (PBUH) instructed Bilal to sell the inferior dates for money first and then use the money to purchase superior dates.",
    topic: "Riba in Barter Transactions",
  },
  {
    id: "islamic-economics-ch5-q9",
    prompt: "According to the Hadith cited in the lesson, what is prohibited when exchanging gold for gold?",
    options: [
      "An equal quantity exchanged immediately",
      "An unequal quantity of gold exchanged for gold",
      "Selling gold for silver",
      "Using money to purchase gold",
    ],
    answer: 1,
    explanation: "The Hadith prohibits exchanging gold for gold in unequal quantities. The same principle applies to silver for silver.",
    topic: "Riba in Gold and Silver Exchange",
  },
  {
    id: "islamic-economics-ch5-q10",
    prompt: "What is the main difference between interest and rent described in the lesson?",
    options: [
      "Interest is payment for using land, while rent is payment for borrowing money",
      "Both are always identical in Islamic law",
      "Interest is charged on a loan, while rent is paid for using another person's property",
      "Rent is always prohibited while interest is permitted",
    ],
    answer: 2,
    explanation: "Interest is an additional payment charged on a money loan, whereas rent is payment for the use of an asset such as land, a building or machinery.",
    topic: "Interest and Rent",
  },
  {
    id: "islamic-economics-ch5-q11",
    prompt: "According to the lesson, how does a conventional interest-bearing loan allocate business risk?",
    options: [
      "The borrower generally remains responsible for repayment even if the business suffers a loss",
      "The lender automatically shares every business loss",
      "The loan is converted into a charitable donation",
      "The borrower pays only when the business earns profit",
    ],
    answer: 0,
    explanation: "Under a conventional interest-bearing loan, the borrower generally remains obligated to repay principal and interest regardless of the business outcome.",
    topic: "Risk in Interest and Rent",
  },
  {
    id: "islamic-economics-ch5-q12",
    prompt: "Which of the following is identified as a moral harm associated with interest?",
    options: [
      "Encouraging cooperation in production",
      "Promoting charitable giving",
      "Increasing voluntary assistance to borrowers",
      "Encouraging greed and selfishness",
    ],
    answer: 3,
    explanation: "The lesson identifies greed, selfishness, miserliness and callousness among the negative moral qualities that interest may encourage.",
    topic: "Moral Effects of Interest",
  },
  {
    id: "islamic-economics-ch5-q13",
    prompt: "How can high interest rates contribute to unemployment?",
    options: [
      "They make labour completely free",
      "They increase borrowing costs and may discourage business investment and hiring",
      "They guarantee more factories will open",
      "They eliminate production costs",
    ],
    answer: 1,
    explanation: "High interest rates can make borrowing expensive, reduce business investment and lead firms to hire fewer workers.",
    topic: "Economic Effects of Interest",
  },
  {
    id: "islamic-economics-ch5-q14",
    prompt: "Why might an investor reject a socially beneficial project under an interest-based financing arrangement?",
    options: [
      "The project has no social value",
      "The government prohibits all investment",
      "Expected project profit may be insufficient to cover the interest cost",
      "The project does not require any capital",
    ],
    answer: 2,
    explanation: "The lesson explains that projects with important social benefits may be rejected if their expected financial returns cannot cover the prevailing interest cost.",
    topic: "Interest and Investment Decisions",
  },
  {
    id: "islamic-economics-ch5-q15",
    prompt: "According to the lesson, what is the Islamic approach when a debtor is facing genuine financial hardship?",
    options: [
      "Increase the interest rate",
      "Demand immediate repayment regardless of circumstances",
      "Charge additional interest for every delay",
      "Grant the debtor more time to repay",
    ],
    answer: 3,
    explanation: "The lesson refers to the Qur'anic instruction to give a debtor in hardship time until repayment becomes easier, and notes that waiving the debt as charity is better.",
    topic: "Debtor's Rights and Islamic Ethics",
  },
]
    },
    6: {
      objectives: [
        "Explain the basic principles and Shariah requirements of the Islamic Financial System and asset-backed financing.",
        "Describe the structures, rules, and applications of Musharakah, Mudarabah, Murabahah, and Ijarah.",
        "Explain other Islamic financing and investment instruments, including Salam, Istisna, Sukuk, Islamic investment funds, and Takaful.",
      ],
      questions: [
  {
    id: "islamic-economics-ch6-q1",
    prompt: "What is the main principle of asset-backed financing in Islamic finance?",
    options: [
      "Financing must be based on interest-bearing loans",
      "Money should generate fixed returns without business activity",
      "Financing should involve real assets, goods or services",
      "Banks should avoid all forms of trade",
    ],
    answer: 2,
    explanation: "Islamic finance connects financial transactions with real assets, goods and services rather than earning returns merely by lending money at interest.",
    topic: "Asset-Backed Financing",
  },
  {
    id: "islamic-economics-ch6-q2",
    prompt: "What is Musharakah in Islamic finance?",
    options: [
      "A partnership in which partners contribute capital and share profits and losses",
      "A loan with a guaranteed interest rate",
      "A contract for hiring an employee",
      "A sale in which payment is always made in advance",
    ],
    answer: 0,
    explanation: "Musharakah is a joint business partnership in which partners contribute capital and share profits and losses according to Islamic contractual principles.",
    topic: "Musharakah",
  },
  {
    id: "islamic-economics-ch6-q3",
    prompt: "What is the difference between Shirkat-ul-Milk and Shirkat-ul-Aqd?",
    options: [
      "Shirkat-ul-Milk is a loan, while Shirkat-ul-Aqd is a lease",
      "Both refer only to inheritance",
      "Shirkat-ul-Milk involves joint ownership of property, while Shirkat-ul-Aqd is a contractual partnership",
      "Shirkat-ul-Milk is based on interest, while Shirkat-ul-Aqd is based on wages",
    ],
    answer: 2,
    explanation: "Shirkat-ul-Milk refers to joint ownership of an asset, whereas Shirkat-ul-Aqd is established through an agreement for commercial partnership.",
    topic: "Types of Shirkah",
  },
  {
    id: "islamic-economics-ch6-q4",
    prompt: "In Musharakah, how should business losses generally be distributed?",
    options: [
      "According to the profit-sharing ratio",
      "According to the capital contribution of each partner",
      "Entirely by the managing partner",
      "Equally regardless of investment",
    ],
    answer: 1,
    explanation: "The lesson states that losses in Musharakah must be distributed in proportion to the capital invested by each partner.",
    topic: "Rules of Musharakah",
  },
  {
    id: "islamic-economics-ch6-q5",
    prompt: "What is Mudarabah?",
    options: [
      "A partnership where all partners must contribute equal capital",
      "A sale contract with deferred payment",
      "A lease contract for machinery",
      "A partnership where one party provides capital and another manages the business",
    ],
    answer: 3,
    explanation: "In Mudarabah, the capital provider is called Rabb-ul-Mal, while the person who manages the business is called Mudarib.",
    topic: "Mudarabah",
  },
  {
    id: "islamic-economics-ch6-q6",
    prompt: "What is the difference between restricted and unrestricted Mudarabah?",
    options: [
      "Restricted Mudarabah limits the manager to specified business activities, while unrestricted Mudarabah gives broader investment freedom",
      "Restricted Mudarabah prohibits profit sharing",
      "Unrestricted Mudarabah requires both parties to contribute capital",
      "There is no difference between the two",
    ],
    answer: 0,
    explanation: "In restricted Mudarabah (Muqayyadah), the capital provider specifies the business. In unrestricted Mudarabah (Mutlaqah), the manager has broader freedom to choose suitable business activities.",
    topic: "Types of Mudarabah",
  },
  {
    id: "islamic-economics-ch6-q7",
    prompt: "How should profit be determined in a valid Mudarabah agreement?",
    options: [
      "As a fixed amount of money for the manager",
      "As a guaranteed percentage of the invested capital",
      "As an agreed proportion of the actual business profit",
      "Entirely at the discretion of the capital provider after the business ends",
    ],
    answer: 2,
    explanation: "The parties must agree in advance on the proportion of actual profit each will receive. A fixed amount or guaranteed return on capital is not permitted under the lesson's stated rules.",
    topic: "Profit Distribution in Mudarabah",
  },
  {
    id: "islamic-economics-ch6-q8",
    prompt: "What happens in Diminishing Musharakah?",
    options: [
      "The financier immediately transfers the entire asset to the client",
      "The client gradually purchases the financier's ownership share until becoming the sole owner",
      "The client pays interest on a conventional loan",
      "The financier permanently retains the entire ownership of the asset",
    ],
    answer: 1,
    explanation: "In Diminishing Musharakah, the financier and client initially own an asset jointly. The client gradually purchases the financier's units until full ownership transfers to the client.",
    topic: "Diminishing Musharakah",
  },
  {
    id: "islamic-economics-ch6-q9",
    prompt: "What is Murabaha?",
    options: [
      "A sale in which the seller discloses the actual cost and adds an agreed profit margin",
      "A partnership where both parties share business losses",
      "A contract in which goods are paid for entirely in advance",
      "A contract for hiring labour at a fixed wage",
    ],
    answer: 0,
    explanation: "Murabaha is a cost-plus sale. The seller discloses the actual cost of the item and adds a known profit margin.",
    topic: "Murabaha",
  },
  {
    id: "islamic-economics-ch6-q10",
    prompt: "Which condition is essential for a valid Murabaha transaction by an Islamic bank?",
    options: [
      "The bank must charge interest on the purchase price",
      "The bank can sell an asset before owning it",
      "The customer must bear all ownership risks before the bank purchases the asset",
      "The bank must own and possess the asset before selling it to the customer",
    ],
    answer: 3,
    explanation: "The lesson states that the bank must own and possess the asset, physically or constructively, before selling it to the customer through Murabaha.",
    topic: "Murabaha Conditions",
  },
  {
    id: "islamic-economics-ch6-q11",
    prompt: "What is Bai' Mu'ajjal?",
    options: [
      "A partnership based on joint ownership",
      "A sale in which payment is deferred to a clearly fixed future date",
      "A sale in which the full price must always be paid immediately",
      "A contract for managing another person's investment",
    ],
    answer: 1,
    explanation: "Bai' Mu'ajjal is a deferred-payment sale. The payment date or period must be clearly determined when the contract is made.",
    topic: "Bai' Mu'ajjal",
  },
  {
    id: "islamic-economics-ch6-q12",
    prompt: "What is the main difference between Ijarah and an interest-based loan?",
    options: [
      "Ijarah transfers permanent ownership to the lessee immediately",
      "Ijarah requires the customer to pay interest on borrowed money",
      "Ijarah transfers the right to use an asset while ownership remains with the lessor",
      "Ijarah does not involve any payment",
    ],
    answer: 2,
    explanation: "In Ijarah, the lessor retains ownership of the asset while the lessee receives the right to use it for an agreed period in return for rent (Ujrah).",
    topic: "Ijarah",
  },
  {
    id: "islamic-economics-ch6-q13",
    prompt: "What is Salam in Islamic finance?",
    options: [
      "A contract where the buyer pays the full price in advance for specified goods delivered later",
      "A contract where the seller receives payment only after an uncertain event",
      "A partnership in which all parties manage a business",
      "A lease agreement for commercial property",
    ],
    answer: 0,
    explanation: "Salam is an advance-payment sale in which the buyer pays the full price and the seller delivers clearly specified goods at an agreed future date.",
    topic: "Salam Financing",
  },
  {
    id: "islamic-economics-ch6-q14",
    prompt: "What is Istisna'a mainly used for?",
    options: [
      "Exchanging gold and silver",
      "Hiring a worker for a fixed period",
      "Providing an interest-bearing cash loan",
      "Ordering the manufacture or construction of an item according to agreed specifications",
    ],
    answer: 3,
    explanation: "Istisna'a is a contract in which a buyer orders a manufacturer or contractor to produce or construct something according to agreed specifications and price.",
    topic: "Istisna'a Financing",
  },
  {
    id: "islamic-economics-ch6-q15",
    prompt: "What is Wakalah in Islamic finance?",
    options: [
      "A contract in which a lender charges interest",
      "An agency arrangement in which one person appoints another to act on their behalf",
      "A partnership where all parties must contribute equal capital",
      "A sale contract requiring full advance payment",
    ],
    answer: 1,
    explanation: "Wakalah is an agency contract. The person appointing the agent is the Muwakkil, and the appointed agent is the Wakeel.",
    topic: "Wakalah",
  },
]
    },
    7: {
      objectives: [
        "Describe the historical development of Islamic economic thought and the contributions of prominent Muslim economists and scholars.",
        "Explain the major efforts and institutional developments involved in the Islamization of Pakistan’s economy and financial system.",
        "Evaluate the progress, challenges, and policy issues involved in transforming a conventional interest-based economy into an Islamic economic system.",
      ],
      questions: [
  {
    id: "islamic-economics-ch7-q1",
    prompt: "Which book by Abu Yusuf is an important early work on Islamic public finance?",
    options: [
      "Kitab al-Kasb",
      "Kitab al-Kharaj",
      "Al-Muqaddimah",
      "Iqtisaduna"
    ],
    answer: 1,
    explanation: "Abu Yusuf's Kitab al-Kharaj discusses taxation, agricultural development, public revenue and government responsibilities.",
    topic: "Early Muslim Economic Thought"
  },
  {
    id: "islamic-economics-ch7-q2",
    prompt: "Which scholar wrote Kitab al-Kasb, focusing on lawful earning and economic responsibility?",
    options: [
      "Al-Ghazali",
      "Abu Ubayd",
      "Muhammad ibn al-Hasan al-Shaybani",
      "Ibn Khaldun"
    ],
    answer: 2,
    explanation: "Al-Shaybani discussed lawful earning, work, self-sufficiency and social responsibility in Kitab al-Kasb.",
    topic: "Early Muslim Economic Thought"
  },
  {
    id: "islamic-economics-ch7-q3",
    prompt: "Which scholar explained that excessive taxation can discourage economic activity and reduce government revenue?",
    options: [
      "Ibn Khaldun",
      "Al-Farabi",
      "Ibn Sina",
      "Al-Mawardi"
    ],
    answer: 0,
    explanation: "Ibn Khaldun explained that excessive taxation can weaken incentives to produce and earn, eventually reducing economic activity and government revenue.",
    topic: "Ibn Khaldun's Economic Thought"
  },
  {
    id: "islamic-economics-ch7-q4",
    prompt: "According to the lesson, what was Al-Ghazali's view of wealth?",
    options: [
      "Wealth should be the ultimate objective of life.",
      "Wealth should remain concentrated among merchants.",
      "Wealth should replace social responsibilities.",
      "Wealth is a means of fulfilling human needs, not an ultimate objective."
    ],
    answer: 3,
    explanation: "Al-Ghazali viewed wealth as a means to fulfil human needs and emphasized morality and social welfare in economic activity.",
    topic: "Classical Muslim Economic Thought"
  },
  {
    id: "islamic-economics-ch7-q5",
    prompt: "Which Muslim scholar discussed changes in market prices due to supply and demand and supported intervention against market injustice?",
    options: [
      "Abu Yusuf",
      "Ibn Taymiyyah",
      "Muhammad Iqbal",
      "Usman dan Fodio"
    ],
    answer: 1,
    explanation: "Ibn Taymiyyah discussed supply and demand, fair pricing, market supervision and intervention against manipulation and injustice.",
    topic: "Market Regulation"
  },
  {
    id: "islamic-economics-ch7-q6",
    prompt: "Which event in February 1976 helped establish Islamic Economics as a more organized academic discipline?",
    options: [
      "Establishment of Meezan Bank",
      "Introduction of Takaful Rules",
      "First International Conference on Islamic Economics in Makkah",
      "Establishment of the Islamic Banking Department"
    ],
    answer: 2,
    explanation: "The First International Conference on Islamic Economics was held in Makkah in February 1976 under the auspices of King Abdulaziz University.",
    topic: "Development of Islamic Economics"
  },
  {
    id: "islamic-economics-ch7-q7",
    prompt: "Who authored Iqtisaduna, an influential theoretical work comparing Islamic Economics with capitalism and socialism?",
    options: [
      "Muhammad Baqir al-Sadr",
      "M. Umer Chapra",
      "Muhammad Nejatullah Siddiqi",
      "Abul A'la Maududi"
    ],
    answer: 0,
    explanation: "Muhammad Baqir al-Sadr wrote Iqtisaduna and discussed ownership, distribution, economic freedom and the role of government.",
    topic: "Modern Muslim Economic Thought"
  },
  {
    id: "islamic-economics-ch7-q8",
    prompt: "Which scholar is particularly associated with the book Banking Without Interest?",
    options: [
      "Monzer Kahf",
      "Syed Nawab Haider Naqvi",
      "Mohammad Abdul Mannan",
      "Muhammad Nejatullah Siddiqi"
    ],
    answer: 3,
    explanation: "Muhammad Nejatullah Siddiqi made major contributions to interest-free banking, profit-and-loss sharing and Islamic financial intermediation.",
    topic: "Contemporary Islamic Economics"
  },
  {
    id: "islamic-economics-ch7-q9",
    prompt: "When was the State Bank of Pakistan formally inaugurated?",
    options: [
      "14 August 1947",
      "1 July 1948",
      "1 January 1981",
      "1 July 1985"
    ],
    answer: 1,
    explanation: "The State Bank of Pakistan was formally inaugurated on 1 July 1948. Muhammad Ali Jinnah expressed the hope for a banking system compatible with Islamic principles.",
    topic: "Early Foundations of Islamization in Pakistan"
  },
  {
    id: "islamic-economics-ch7-q10",
    prompt: "Which ordinance introduced a legal framework for Modaraba companies in Pakistan in 1980?",
    options: [
      "Companies Act, 2017",
      "Takaful Rules, 2005",
      "Modaraba Companies and Modaraba (Floatation and Control) Ordinance, 1980",
      "Shariah Governance Regulations, 2018"
    ],
    answer: 2,
    explanation: "The 1980 Ordinance provided the legal framework for establishing Modaraba companies and issuing Modaraba certificates.",
    topic: "First Major Islamization Attempt"
  },
  {
    id: "islamic-economics-ch7-q11",
    prompt: "What was introduced in nationalized commercial banks on 1 January 1981?",
    options: [
      "Separate interest-free counters accepting Profit and Loss Sharing deposits",
      "Full conversion of all banks into Islamic banks",
      "The Islamic Banking Department",
      "Takaful insurance services"
    ],
    answer: 0,
    explanation: "Separate interest-free counters were introduced to accept deposits on a Profit and Loss Sharing basis.",
    topic: "Profit and Loss Sharing Banking"
  },
  {
    id: "islamic-economics-ch7-q12",
    prompt: "Which approach did Pakistan adopt in 2001 to promote Islamic banking?",
    options: [
      "Immediate closure of all conventional banks",
      "Complete replacement of the currency system",
      "Elimination of all private financial institutions",
      "Promotion of Islamic banking alongside conventional banking"
    ],
    answer: 3,
    explanation: "The government and State Bank adopted a parallel banking approach instead of converting the entire banking system simultaneously.",
    topic: "Parallel Islamic Banking System"
  },
  {
    id: "islamic-economics-ch7-q13",
    prompt: "Which institution was established by the State Bank of Pakistan in September 2003 to develop and supervise Islamic banking?",
    options: [
      "Islamic Finance Department of SECP",
      "Islamic Banking Department",
      "Federal Shariat Court",
      "Council of Islamic Ideology"
    ],
    answer: 1,
    explanation: "The State Bank established its Islamic Banking Department in September 2003 to develop the regulatory framework, supervise institutions and strengthen Shariah compliance.",
    topic: "Institutional Development of Islamic Banking"
  },
  {
    id: "islamic-economics-ch7-q14",
    prompt: "What was the main significance of the Federal Shariat Court judgment announced on 28 April 2022?",
    options: [
      "It introduced conventional banking in Pakistan.",
      "It established the first Islamic commercial bank.",
      "It declared Riba prohibited in all its forms and directed transformation by 31 December 2027.",
      "It abolished the role of the State Bank."
    ],
    answer: 2,
    explanation: "The 2022 judgment stated that Riba is prohibited in all its forms and directed the transformation of the financial system by 31 December 2027.",
    topic: "Judicial Developments on Riba"
  },
  {
    id: "islamic-economics-ch7-q15",
    prompt: "What change did the Constitution (Twenty-Sixth Amendment) Act, 2024 make to Article 38(f)?",
    options: [
      "It specified that the State must eliminate Riba completely before 1 January 2028.",
      "It removed the State's responsibility regarding Riba.",
      "It required all banks to close by 2025.",
      "It transferred banking regulation to the Federal Shariat Court."
    ],
    answer: 0,
    explanation: "The amendment introduced a specific constitutional deadline requiring the State to eliminate Riba completely before 1 January 2028.",
    topic: "Constitutional and Regulatory Developments"
  }
]
    },
    8: {
      objectives: [
        "Explain the development, institutional structure, and major features of Islamic banking in Iran and Malaysia.",
        "Describe the regulatory frameworks, banking practices, and Shariah governance arrangements of Islamic finance in Saudi Arabia and the UAE.",
        "Compare the experiences of these four countries and identify the major opportunities, challenges, and lessons for Islamic financial development.",
      ],
      questions: [
  {
    id: "islamic-economics-ch8-q1",
    prompt: "Which law introduced a fully Islamic banking framework in Iran in 1983?",
    options: [
      "Islamic Financial Services Act",
      "Usury-Free Banking Law",
      "Banking Control Law",
      "Modaraba Ordinance"
    ],
    answer: 1,
    explanation: "Iran introduced the Usury-Free Banking Law in 1983, restructuring its banking system according to Islamic principles and prohibiting Riba.",
    topic: "Islamic Banking in Iran"
  },
  {
    id: "islamic-economics-ch8-q2",
    prompt: "What is the main difference between Iran's banking system and Malaysia's banking system?",
    options: [
      "Iran operates a fully Islamic banking system, while Malaysia operates a dual-banking system.",
      "Both countries operate only conventional banking systems.",
      "Malaysia has no Islamic financial institutions.",
      "Iran operates only Islamic banking windows within conventional banks."
    ],
    answer: 0,
    explanation: "Iran's entire banking system follows Islamic principles, whereas Malaysia allows Islamic and conventional banks to operate alongside each other.",
    topic: "Comparison of Iran and Malaysia"
  },
  {
    id: "islamic-economics-ch8-q3",
    prompt: "Which institution was established in Malaysia in 1963 to help Muslims save for Hajj through Sharia-compliant investments?",
    options: [
      "Bank Islam Malaysia",
      "Bank Negara Malaysia",
      "Lembaga Tabung Haji",
      "Securities Commission Malaysia"
    ],
    answer: 2,
    explanation: "Lembaga Tabung Haji was established in 1963 to facilitate Hajj savings through Sharia-compliant investments.",
    topic: "Islamic Banking in Malaysia"
  },
  {
    id: "islamic-economics-ch8-q4",
    prompt: "Which legislation was introduced in Malaysia in 2013 to strengthen Sharia compliance in Islamic financial services?",
    options: [
      "Islamic Banking Act 1983",
      "Banking Control Law 1966",
      "Usury-Free Banking Act 1983",
      "Islamic Financial Services Act 2013"
    ],
    answer: 3,
    explanation: "The Islamic Financial Services Act 2013 strengthened the regulatory framework and Sharia compliance requirements for Islamic financial institutions in Malaysia.",
    topic: "Islamic Banking Regulation in Malaysia"
  },
  {
    id: "islamic-economics-ch8-q5",
    prompt: "Which Malaysian institution is the highest authority for determining Islamic law matters in banking and Takaful?",
    options: [
      "Shariah Advisory Council",
      "Saudi Central Bank",
      "Federal Shariat Court",
      "Higher Shari’ah Authority"
    ],
    answer: 0,
    explanation: "Malaysia's Shariah Advisory Council, established under Bank Negara Malaysia in 1997, provides authoritative Shariah guidance for banking and Takaful.",
    topic: "Shariah Governance in Malaysia"
  },
  {
    id: "islamic-economics-ch8-q6",
    prompt: "Which Islamic financing contract is widely used in Malaysia for home financing through gradual purchase of the bank's ownership share?",
    options: [
      "Gharz-al-hasaneh",
      "Musharakah Mutanaqisah",
      "Salam",
      "Wakalah"
    ],
    answer: 1,
    explanation: "Musharakah Mutanaqisah is a diminishing partnership in which the customer gradually purchases the bank's share of the property while paying rent on the remaining share.",
    topic: "Islamic Financing in Malaysia"
  },
  {
    id: "islamic-economics-ch8-q7",
    prompt: "Which institution became Saudi Arabia's first full-fledged Islamic commercial bank after consolidating in 1987?",
    options: [
      "Bank AlBilad",
      "Alinma Bank",
      "Al Rajhi Bank",
      "Bank AlJazira"
    ],
    answer: 2,
    explanation: "Al Rajhi consolidated as Al Rajhi Banking and Investment Corporation in 1987 and became Saudi Arabia's first full-fledged Islamic commercial bank.",
    topic: "Islamic Banking in Saudi Arabia"
  },
  {
    id: "islamic-economics-ch8-q8",
    prompt: "What is a distinctive feature of Shariah governance in Saudi Arabia?",
    options: [
      "All banks follow the Malaysian Shariah Advisory Council.",
      "There is no Shariah supervision in banks.",
      "Only conventional banks have Shariah committees.",
      "Each bank maintains its own Shariah committee under SAMA's governance framework."
    ],
    answer: 3,
    explanation: "Saudi banks maintain independent Shariah committees, while SAMA's 2020 framework regulates their qualifications, independence and internal Shariah auditing.",
    topic: "Shariah Governance in Saudi Arabia"
  },
  {
    id: "islamic-economics-ch8-q9",
    prompt: "Which Islamic financing contract is widely used in Saudi Arabia for personal consumer financing and corporate working capital?",
    options: [
      "Tawarruq",
      "Salam",
      "Gharz-al-hasaneh",
      "Mudarabah only"
    ],
    answer: 0,
    explanation: "Tawarruq, also known as Commodity Murabaha, is widely used in Saudi Arabia for personal cash financing and corporate working capital.",
    topic: "Islamic Financing in Saudi Arabia"
  },
  {
    id: "islamic-economics-ch8-q10",
    prompt: "Which institution was established in the UAE in 1975 as the world's first full-fledged commercial Islamic bank?",
    options: [
      "Abu Dhabi Islamic Bank",
      "Dubai Islamic Bank",
      "Emirates Islamic",
      "Sharjah Islamic Bank"
    ],
    answer: 1,
    explanation: "Dubai Islamic Bank was founded in 1975 and is recognized as the world's first full-fledged commercial Islamic bank.",
    topic: "Islamic Banking in the UAE"
  },
  {
    id: "islamic-economics-ch8-q11",
    prompt: "Which UAE authority was established in 2018 to centralize and standardize Shariah rulings for Islamic financial institutions?",
    options: [
      "Bank Negara Malaysia",
      "Capital Market Authority",
      "Higher Shari’ah Authority",
      "Federal Shariat Court"
    ],
    answer: 2,
    explanation: "The UAE established the Higher Shari’ah Authority under the Central Bank framework in 2018 to standardize Shariah governance across Islamic financial institutions.",
    topic: "Shariah Governance in the UAE"
  },
  {
    id: "islamic-economics-ch8-q12",
    prompt: "What is the main characteristic of the dual-banking model?",
    options: [
      "Only government-owned Islamic banks are allowed.",
      "Conventional banking is completely prohibited.",
      "Islamic banks operate without regulatory supervision.",
      "Islamic and conventional banking institutions operate alongside each other."
    ],
    answer: 3,
    explanation: "A dual-banking model allows Islamic and conventional financial institutions to operate simultaneously under the country's regulatory framework.",
    topic: "Comparative Islamic Banking Systems"
  },
  {
    id: "islamic-economics-ch8-q13",
    prompt: "Which country in the case studies uses a fully Islamic banking system rather than a dual-banking model?",
    options: [
      "Iran",
      "Malaysia",
      "Saudi Arabia",
      "United Arab Emirates"
    ],
    answer: 0,
    explanation: "According to the case study, Iran follows a fully Islamic banking system, while Malaysia, Saudi Arabia and the UAE operate dual-banking systems.",
    topic: "Comparative Islamic Banking Systems"
  },
  {
    id: "islamic-economics-ch8-q14",
    prompt: "What is a common challenge faced by Islamic banks in Malaysia and Saudi Arabia?",
    options: [
      "Complete absence of Islamic financial products",
      "Heavy reliance on Tawarruq and debate over limited use of genuine risk-sharing contracts",
      "Prohibition of all asset-backed financing",
      "Absence of customer demand for Islamic banking"
    ],
    answer: 1,
    explanation: "Both case studies discuss concerns about extensive use of Tawarruq and the need to strengthen genuine partnership-based financing such as Musharakah and Mudarabah.",
    topic: "Challenges in Islamic Banking"
  },
  {
    id: "islamic-economics-ch8-q15",
    prompt: "Which financing arrangement involves a bank leasing an asset to a customer with an eventual transfer of ownership?",
    options: [
      "Gharz-al-hasaneh",
      "Musharakah",
      "Ijarah Muntahia Bittamleek",
      "Wakalah"
    ],
    answer: 2,
    explanation: "Ijarah Muntahia Bittamleek is a lease-to-own arrangement used for property and other asset financing.",
    topic: "Islamic Financial Institutions"
  }
]
    },
    9: {
      objectives: [
        "Explain the role of public policy and government institutions in promoting economic justice, good governance, and social welfare under the Islamic Economic System.",
        "Examine the economic and social development of OIC countries using indicators such as HDI, education, health, gender equality, income, and poverty.",
        "Discuss the rise, development, opportunities, and challenges of Islamic finance in the contemporary global economy.",
      ],
      questions: [
  {
    id: "islamic-economics-ch9-q1",
    prompt: "What is the primary objective of public policy in an Islamic economic system?",
    options: [
      "Maximizing government revenue only",
      "Promoting collective welfare, justice and social development",
      "Eliminating all private economic activities",
      "Increasing public debt"
    ],
    answer: 1,
    explanation: "Islamic public policy aims to promote collective welfare, justice and the well-being of society, particularly where individual actions fail to ensure fairness.",
    topic: "Islamic Public Policy"
  },
  {
    id: "islamic-economics-ch9-q2",
    prompt: "Which of the following is an essential element of good governance in the Islamic public sector?",
    options: [
      "Political favoritism",
      "Unrestricted government power",
      "Accountability, efficiency and absence of corruption",
      "Concentration of wealth among officials"
    ],
    answer: 2,
    explanation: "Good governance requires accountability, efficiency, stability, quality regulation and freedom from corruption and violence.",
    topic: "Good Governance"
  },
  {
    id: "islamic-economics-ch9-q3",
    prompt: "What does a fair legal system require according to Islamic public policy?",
    options: [
      "Independent and impartial courts",
      "Different legal rights for wealthy individuals",
      "Government control over every judicial decision",
      "Preferential treatment for specific social groups"
    ],
    answer: 0,
    explanation: "An Islamic public policy framework emphasizes independent and impartial courts to protect justice and people's rights.",
    topic: "Legal System and Justice"
  },
  {
    id: "islamic-economics-ch9-q4",
    prompt: "Which of the following is a major environmental responsibility of an Islamic state?",
    options: [
      "Unlimited exploitation of natural resources",
      "Prioritizing industrial growth over all environmental concerns",
      "Ignoring biodiversity and water conservation",
      "Managing natural resources responsibly for present and future generations"
    ],
    answer: 3,
    explanation: "Islamic public policy emphasizes careful use of water, air, biodiversity and other natural resources for the benefit of current and future generations.",
    topic: "Environmental Protection"
  },
  {
    id: "islamic-economics-ch9-q5",
    prompt: "Which policy objective is directly related to fair income and wealth distribution?",
    options: [
      "Increasing inequality",
      "Eradicating poverty and ensuring access to basic needs",
      "Restricting employment opportunities",
      "Encouraging wealth concentration"
    ],
    answer: 1,
    explanation: "Islamic public policy aims to ensure fair distribution of income and wealth, eradicate poverty and provide basic necessities when charity is insufficient.",
    topic: "Income Distribution and Poverty Reduction"
  },
  {
    id: "islamic-economics-ch9-q6",
    prompt: "Under an ideal Islamic economic system, when should the government intervene in economic activities?",
    options: [
      "Whenever an individual starts a business",
      "To eliminate all private ownership",
      "When necessary to protect justice, provide public services or address failures in individual conduct",
      "To control every private transaction"
    ],
    answer: 2,
    explanation: "The ideal Islamic state has a limited role but intervenes when necessary, including infrastructure, justice, defense and situations where individuals fail to follow Islamic rules.",
    topic: "Role of the State in the Economy"
  },
  {
    id: "islamic-economics-ch9-q7",
    prompt: "What does the Human Development Index (HDI) measure?",
    options: [
      "Health, education and living standards",
      "Only national income and exports",
      "Government expenditure and public debt",
      "Only employment and industrial production"
    ],
    answer: 0,
    explanation: "The HDI combines three dimensions: health, education and living standards. It is expressed on a scale between 0 and 1.",
    topic: "Human Development Index"
  },
  {
    id: "islamic-economics-ch9-q8",
    prompt: "How have OIC countries performed in HDI compared with the global average according to the lesson?",
    options: [
      "All OIC countries consistently performed above the OECD average.",
      "OIC countries have always ranked first in human development.",
      "OIC countries have performed equally with all comparator groups.",
      "OIC countries as a group have generally performed below the global average."
    ],
    answer: 3,
    explanation: "The lesson explains that OIC countries, as a group, have consistently lagged behind the global average in broad-based human development.",
    topic: "Development Performance of OIC Countries"
  },
  {
    id: "islamic-economics-ch9-q9",
    prompt: "Which group of OIC countries has performed above the global average in HDI, although below the OECD benchmark?",
    options: [
      "All non-Arab OIC countries",
      "Gulf Cooperation Council (GCC) countries",
      "All African OIC countries",
      "All South Asian OIC countries"
    ],
    answer: 1,
    explanation: "The six GCC countries have performed above the global average in HDI, but their performance remains below OECD countries.",
    topic: "GCC Development Performance"
  },
  {
    id: "islamic-economics-ch9-q10",
    prompt: "Which organization is represented by the abbreviation OIC?",
    options: [
      "Organisation for International Commerce",
      "Organization of Industrial Cooperation",
      "Organisation of Islamic Cooperation",
      "Organization for Islamic Currency"
    ],
    answer: 2,
    explanation: "OIC stands for Organisation of Islamic Cooperation, which consists of 57 member states according to the lesson.",
    topic: "Organisation of Islamic Cooperation"
  },
  {
    id: "islamic-economics-ch9-q11",
    prompt: "How does the UN Education Index assess educational achievement according to the lesson?",
    options: [
      "Through adult literacy and combined gross enrolment ratios",
      "Only through university graduation rates",
      "Only through government education expenditure",
      "Through the number of schools and teachers only"
    ],
    answer: 0,
    explanation: "The Education Index uses adult literacy with a two-thirds weight and combined primary, secondary and tertiary gross enrolment ratios with a one-third weight.",
    topic: "Education and Human Development"
  },
  {
    id: "islamic-economics-ch9-q12",
    prompt: "Why is women's equal access to education and economic opportunities important for development?",
    options: [
      "It reduces women's participation in society.",
      "It limits investment in children's welfare.",
      "It increases barriers to employment.",
      "It promotes inclusive development and improves investment in children's education and health."
    ],
    answer: 3,
    explanation: "The lesson explains that gender equality improves economic efficiency, expands women's contributions and can increase investment in children's education, health and well-being.",
    topic: "Gender Equality and Economic Development"
  },
  {
    id: "islamic-economics-ch9-q13",
    prompt: "Which indicator is used in the lesson to assess health conditions across countries?",
    options: [
      "Adult literacy rate",
      "Life expectancy at birth",
      "Female labour force participation",
      "Gross domestic product"
    ],
    answer: 1,
    explanation: "The UN Health Index discussed in the lesson measures health conditions through life expectancy at birth.",
    topic: "Health and Human Development"
  },
  {
    id: "islamic-economics-ch9-q14",
    prompt: "According to the lesson, which group has consistently performed better in the health indicator than non-Arab OIC countries?",
    options: [
      "OECD countries only",
      "All South Asian countries",
      "Arab countries",
      "All non-Muslim countries"
    ],
    answer: 2,
    explanation: "The lesson states that Arab countries have consistently performed better than non-Arab OIC countries in the health indicator.",
    topic: "Health Performance of OIC Countries"
  },
  {
    id: "islamic-economics-ch9-q15",
    prompt: "Which of the following is a key objective of an Islamic financial system under public policy?",
    options: [
      "Developing a financial system without debt and interest",
      "Increasing interest-based public borrowing",
      "Encouraging excessive public debt",
      "Removing financial institutions from economic activity"
    ],
    answer: 0,
    explanation: "Islamic public policy supports a financial system without Riba and aims to keep public debt low and interest-free.",
    topic: "Islamic Financial Policy"
  }
]
    },
  },
};

export function getAuthoredCourseLearningActivity(
  subjectId: string,
  chapterNumber: number,
): ChapterLearningActivity | undefined {
  return authoredCourseLearningActivities[subjectId]?.[chapterNumber];
}
