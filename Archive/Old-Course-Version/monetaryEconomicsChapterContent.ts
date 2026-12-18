
export interface ChapterContentSection {
  id: string;
  title: string;
  paragraphs?: string[];
  points?: string[];
  image?: string;
  imageAlt?: string;
  equation?: string;
  example?: string;
}

export const monetaryEconomicsChapterContent: Record<
  number,
  ChapterContentSection[]
> = {
  1: [
    {
      id: "why-study-money",
      title: "Why Study Money, Banking and Financial Markets?",
      paragraphs: [
        "Money, banks and financial markets are central to understanding how an economy works. They influence personal financial decisions, business investment, employment, prices and economic growth.",
        "This subject helps explain how savings move from people who have money to businesses and individuals who need financing."
      ],
      image: "/images/monetary-economics/chapter-1/financial-markets.png",
      imageAlt: "Financial markets connecting savers and borrowers"
    },
    {
      id: "financial-markets",
      title: "1. Financial Markets",
      paragraphs: [
        "Financial markets are places and systems through which funds move from people who have savings to people and organizations that need funds."
      ],
      points: [
        "Bond Market: A bond is a debt instrument through which a government or company borrows money and promises repayment.",
        "Interest Rate: The cost of borrowing money or the return earned on lending and saving.",
        "Stock Market: A market where ownership shares of companies are bought and sold.",
        "KSE-100: Pakistan's main stock market index, representing the performance of selected listed companies."
      ],
      image: "/images/monetary-economics/chapter-1/financial-markets.png",
      imageAlt: "Bond and stock financial markets"
    },
    {
      id: "financial-institutions",
      title: "2. Financial Institutions and Banking",
      paragraphs: [
        "Financial institutions include banks, insurance companies and mutual funds. They help transfer funds between savers and borrowers.",
        "Banks collect deposits and provide loans to individuals and businesses. They generally earn income from the difference between the interest charged on loans and the interest paid on deposits.",
        "Financial crises occur when financial institutions or markets experience serious disruption. The 2008 global financial crisis is an important example."
      ],
      image: "/images/monetary-economics/chapter-1/financial-institutions.png",
      imageAlt: "Banking and financial institutions"
    },
    {
      id: "money-monetary-policy",
      title: "3. Money and Monetary Policy",
      paragraphs: [
        "Money supply and monetary policy influence economic activity and the general price level.",
        "The State Bank of Pakistan (SBP) is Pakistan's central bank. Its policy decisions influence interest rates, borrowing, spending and inflation.",
        "When the policy rate increases, borrowing generally becomes more expensive. This can reduce spending and investment and help moderate inflationary pressure."
      ],
      image: "/images/monetary-economics/chapter-1/money-functions.png",
      imageAlt: "Money and monetary policy"
    },
    {
      id: "international-finance",
      title: "4. International Finance",
      paragraphs: [
        "Countries are connected through international trade and financial transactions.",
        "The foreign exchange market determines exchange rates between currencies. Changes in the value of the Pakistani rupee against the US dollar can affect the cost of imported goods.",
        "The International Monetary Fund (IMF) and World Bank are important international financial institutions. Pakistan may approach the IMF for financial assistance during balance of payments difficulties."
      ],
      image: "/images/monetary-economics/chapter-1/international-finance.png",
      imageAlt: "International finance and foreign exchange"
    },
    {
      id: "aggregate-output-income",
      title: "5. Aggregate Output and Income",
      paragraphs: [
        "Aggregate Output (Real GDP) refers to the total quantity of final goods and services produced in an economy during a particular period.",
        "It excludes the sale of previously produced goods and purely financial transactions because these do not represent current production.",
        "Aggregate Income is the total income earned through wages, profits, rent and other sources.",
        "Aggregate output and aggregate income are equal because expenditure on final goods and services becomes income for someone in the economy."
      ],
      image: "/images/monetary-economics/chapter-1/aggregate-output-income.png",
      imageAlt: "Circular flow of aggregate output and income"
    },
    {
      id: "real-nominal",
      title: "6. Real GDP and Nominal GDP",
      paragraphs: [
        "Nominal GDP measures the value of production using current prices.",
        "Real GDP measures production using prices from a fixed base year. It helps separate changes in actual production from changes in prices."
      ],
      example: "If income increases from PKR 20,000 to PKR 40,000 while the price of a motorcycle also increases from PKR 20,000 to PKR 40,000, the purchasing power in terms of motorcycles remains unchanged.",
      image: "/images/monetary-economics/chapter-1/real-vs-nominal-gdp.png",
      imageAlt: "Comparison of real GDP and nominal GDP"
    },
    {
      id: "price-level",
      title: "7. Aggregate Price Level",
      paragraphs: [
        "The aggregate price level measures the average prices of goods and services in an economy.",
        "The GDP Deflator is a broad measure of the price level.",
        "The Consumer Price Index (CPI) measures changes in the cost of a selected basket of goods and services purchased by consumers."
      ],
      equation: "GDP Deflator = (Nominal GDP / Real GDP) × 100",
      image: "/images/monetary-economics/chapter-1/aggregate-price-level.png",
      imageAlt: "Aggregate price level and consumer price index"
    },
    {
      id: "inflation-growth",
      title: "8. Inflation Rate and Growth Rate",
      paragraphs: [
        "The inflation rate measures the percentage change in the price level over a period.",
        "The economic growth rate usually measures the percentage change in Real GDP."
      ],
      equation: "Inflation Rate = [(Price Level this year − Price Level last year) / Price Level last year] × 100",
      example: "If CPI increases from 100 to 105, the inflation rate is 5%.",
      image: "/images/monetary-economics/chapter-1/inflation-growth-rates.png",
      imageAlt: "Inflation and economic growth rates"
    },
    {
      id: "what-is-money",
      title: "9. What Money Is and What Money Is Not",
      paragraphs: [
        "Money is anything generally accepted as payment for goods and services or repayment of debts.",
        "Money is not limited to physical currency. Certain bank deposits that can be readily used for payments are also included.",
        "Money and wealth are different. Money is the liquid part of wealth, while wealth includes the total value of assets owned.",
        "Money is a stock measured at a point in time, whereas income is a flow measured over a period of time."
      ],
      image: "/images/monetary-economics/chapter-1/money-vs-wealth-income.png",
      imageAlt: "Difference between money, wealth and income"
    },
    {
      id: "functions-of-money",
      title: "10. The Three Functions of Money",
      paragraphs: [
        "Money performs three basic functions in an economy."
      ],
      points: [
        "Medium of Exchange: Money is used to purchase goods and services and settle debts. It eliminates the need for barter and the double coincidence of wants.",
        "Unit of Account: Money provides a common unit for expressing and comparing the prices of goods and services.",
        "Store of Value: Money allows purchasing power to be transferred from the present to the future. Its usefulness as a store of value can be weakened by inflation."
      ],
      image: "/images/monetary-economics/chapter-1/money-functions.png",
      imageAlt: "Medium of exchange, unit of account and store of value"
    },
    {
      id: "evolution-money",
      title: "11. Evolution of the Payments System",
      paragraphs: [
        "The payments system consists of the arrangements through which people exchange goods and services. The forms of money and payment methods have changed over time."
      ],
      points: [
        "Commodity Money: Valuable commodities such as gold and silver were used as money.",
        "Fiat Money: Modern paper currency is not backed by a commodity such as gold. Its value depends on legal recognition and public confidence.",
        "Checks: A check is an instruction to a bank to transfer funds from one account to another. It is not money itself."
      ],
      image: "/images/monetary-economics/chapter-1/evolution-of-money.png",
      imageAlt: "Evolution from commodity money to modern currency"
    },
    {
      id: "electronic-payments",
      title: "12. Electronic Payments",
      paragraphs: [
        "Electronic payments allow money to be transferred without physically moving cash.",
        "A debit card transfers funds from the cardholder's bank account. A credit card provides access to a loan that must be repaid later.",
        "Electronic Funds Transfers move funds directly between bank accounts. Examples include salary deposits and automatic bill payments.",
        "Stored-value cards contain prepaid funds, while electronic money supports digital payments through electronic accounts."
      ],
      points: [
        "Debit Cards",
        "Credit Cards",
        "Electronic Funds Transfers",
        "Stored-Value Cards",
        "Electronic Money"
      ],
      image: "/images/monetary-economics/chapter-1/electronic-payment-system.png",
      imageAlt: "Electronic payment methods"
    },
    {
      id: "cashless-society",
      title: "13. Are We Becoming a Cashless Society?",
      paragraphs: [
        "Electronic payments are becoming more common, but cash has not disappeared.",
        "The major challenges include the cost of digital infrastructure, security risks and privacy concerns."
      ],
      image: "/images/monetary-economics/chapter-1/cashless-society.png",
      imageAlt: "Cash and digital payment methods"
    },
    {
      id: "bitcoin",
      title: "14. Bitcoin and the Future of Money",
      paragraphs: [
        "Bitcoin is a form of digital currency. The chapter discusses its ability to perform the functions of money.",
        "Its high price volatility makes it difficult to use as a stable unit of account and store of value."
      ],
      image: "/images/monetary-economics/chapter-1/bitcoin-digital-currency.png",
      imageAlt: "Bitcoin as a digital currency"
    },
    {
      id: "money-measurement",
      title: "15. How Do We Measure Money?",
      paragraphs: [
        "Economists measure money supply using monetary aggregates. Liquidity refers to how easily an asset can be converted into a means of payment.",
        "M1 is a narrow measure of money consisting of highly liquid assets. M2 is a broader measure that includes M1 and additional deposits and near-money assets."
      ],
      points: [
        "M1: Currency held by the public, checking account deposits and other specified highly liquid payment instruments.",
        "M2: M1 plus savings deposits, certain time deposits and other near-money assets."
      ],
      image: "/images/monetary-economics/chapter-1/money-aggregates.png",
      imageAlt: "M1 and M2 monetary aggregates"
    },
    {
      id: "pakistan-aggregates",
      title: "16. Pakistan's Monetary Aggregates",
      paragraphs: [
        "The State Bank of Pakistan measures money supply through monetary aggregates, including M0, M1, M2 and M3, as described in the supplied chapter material.",
        "M0 represents reserve money or the monetary base.",
        "M1 represents narrow money, including currency held by the public and demand deposits.",
        "M2 represents broad money and includes M1 along with specified savings, time and foreign currency deposits.",
        "M3 is a broader measure that includes M2 and specified deposits with non-bank financial institutions."
      ],
      image: "/images/monetary-economics/chapter-1/pakistan-monetary-aggregates.png",
      imageAlt: "Pakistan monetary aggregates M0, M1, M2 and M3"
    },
    {
      id: "chapter-lessons",
      title: "17. Chapter Lessons",
      points: [
        "Money is an asset generally accepted in payment for goods and services or repayment of debts.",
        "Money performs three basic functions: medium of exchange, unit of account and store of value.",
        "Liquidity is the ease with which an asset can be converted into a means of payment.",
        "The payments system includes cash, checks and electronic payments."
      ]
    }
  ]
};
