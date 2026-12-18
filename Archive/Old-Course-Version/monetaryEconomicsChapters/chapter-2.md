# Learning Objectives

By the end of this topic, you should be able to:

1. Calculate **present value (PV)** of future cash flows and **yield to maturity (YTM)** for four credit market instruments.
2. Understand the difference between **yield to maturity, current yield, rate of return, and capital gain**.
3. Distinguish between **real and nominal interest rates**.

# Introduction

Imagine interest rates as the **"price of borrowing money"** or the **"reward for saving money."**

- **If you are a borrower** (taking a mortgage, a car loan, a business loan), the interest rate is the extra cost you pay for the privilege of using someone else's money now.
- **If you are a saver or investor** (putting money in a savings account, buying a bond), the interest rate is the reward you receive for letting someone else use your money.

They are crucial because they influence every financial decision in the economy, from your choice to buy a house to a company's decision to build a new factory.

### The Key to Comparing: Present Value (PV)

You can't directly compare \$100 today with \$110 next year. Why? Because of the **time value of money**: money available today is worth more than the same amount in the future due to its potential earning capacity (you could invest it and earn interest).

**Present Value (PV) (or present discounted value)** is a formula that lets us translate a future amount of money into what it is worth *today*, given a specific interest rate.

**Formula:**

$$
PV = \frac{CF}{(1+i)^n}
$$

Where:

- $PV$ = Present Value
- $CF$ = Future Cash Flow
- $i$ = interest rate
- $n$ = number of years
# Example: Simple Loan
**Try it yourself: Change the future cash flow, interest rate and time to calculate present value.**
:::simulation{id=pv-calculator}
:::

:::question
### Example 2: Jackpot
Lottery pays \$1 million every year for 20 years = \$20 million total. But at 10% interest, the **present value** is only **\$9.4 million**. How???
:::

:::simulation{id=annuity-pv-calculator}
:::

# Four Types of Credit Market Instruments

In terms of the timing of their cash flow payments, there are four basic types of credit market instruments.

**1. Simple Loan:** A loan where the borrower receives money today and pays back the **principal + interest** in one lump sum at maturity.

**Example:** You borrow **\$100** today and agree to pay back **\$110** after 1 year.

**2. Fixed-Payment Loan (Amortized Loan):** A **fixed-payment loan** is when you borrow money and then repay it by making the **same payment** every period (like every month or year).

Each payment includes two parts:

1. **Principal** (the actual money you borrowed)
2. **Interest** (the cost of borrowing)

The payments continue until the loan is completely paid off.

**Example:** If you borrow **\$1,000**, you might agree to pay **\$126 every year for 25 years**. After 25 years, you will have fully repaid the loan.

**3. Coupon Bond:** A **coupon bond** is a type of loan you give to a government or company. In return, they promise to pay you:

1. A **fixed interest payment** (called a *coupon payment*) every year until the bond ends (maturity).
2. The **face value (par value)** of the bond when it matures.

**Example:** Suppose you buy a bond with a **face value of \$1,000**. It pays you **\$100 every year** for **10 years** (this is the coupon payment). At the end of the 10th year, you also get back the **\$1,000 face value**. So, you earn interest each year *plus* you get your original money back at maturity.

:::note
It’s called a **coupon bond** because **in the past**, bonds were printed on paper, and they had small slips (called *coupons*) attached to them.

- Each coupon represented one interest payment.
- When the payment date came, the bondholder would **cut (clip) the coupon** from the bond and send it to the issuer (like a government or company).
- In return, the issuer would send back the interest payment.

This is why the yearly (or half-yearly) interest is still called a **coupon payment**, even though today everything is electronic and you don’t need to clip coupons anymore.
:::

**4. Discount Bond (Zero-Coupon Bond):** A **discount bond** is a bond that you buy **for less than its face value** (at a discount).

- It does **not pay interest** during its life.
- Instead, at maturity, you get back the **full face value**.

**Example:** Suppose you buy a one-year discount bond with a **face value of \$1,000**.

- Today, you pay **\$900** to buy it.
- After one year (at maturity), you receive **\$1,000**.
- Your profit = \$1,000 – \$900 = **\$100**.

**Key Point:** Unlike a coupon bond (which gives you interest every year), a discount bond **only pays once—at maturity**.

> How can you decide which of these instruments will provide you with the most income? They all seem so different because they make payments at different times. To solve this problem, we use the concept of present value, explained earlier, to provide us with a procedure for measuring interest rates on these different types of instruments.

# **The Most Accurate Measure: Yield to Maturity (YTM)**

The **Yield to Maturity (YTM)** is the most accurate measure of an interest rate. In simple terms:

> YTM = the interest rate that equates today’s price with the **present value of all future payments**. In other contexts, the yield to maturity is also called **the internal rate of return.**
> 

It's the economist's all-in-one measure that allows you to compare different financial products with different payment schedules.  

To better understand the yield to maturity, we now look at how it is calculated for the four types of credit market instruments. In all of these examples, the key to understanding the calculation of the yield to maturity is realizing that we are equating today’s value of the debt instrument with the present value of all of its future cash flow payments.

## 1. Simple Loan & Yield to Maturity (YTM)

A **simple loan** is when you borrow money today and repay **both the principal + interest** in one lump sum at maturity.

To measure how much you “earn” (if lending) or “pay” (if borrowing), we use the concept of **Present Value ($PV$)** and solve for the **Yield to Maturity ($i$)**.

### **Formula for Yield to Maturity on a Simple Loan:**

$PV = \frac{CF}{(1+i)^n}$

Where:

- **$PV =$**  Present Value (amount borrowed today)
- **$CF =$**  Future Cash Flow (amount repaid = principal + interest)
- **$n =$** number of years (loan period)
- **$i =$** yield to maturity (interest rate)

Example: Pete borrows **\$100** today (PV = 100). After **1 year**, he must repay **\$110** (CF = 110).

$100 = \frac{110}{1+i}$

Multiply both sides: $1+i = \frac{110}{100} = 1.10$

$i= 0.10 = 10\%$

The Yield to Maturity (YTM) = **10%**.

> For **simple loans**, the **simple <u>interest rate = yield to maturity</u>**. That’s why the \$10 interest on $100 = 10% is the same as the YTM.
> 
## 2. Fixed-Payment Loan
A **fixed-payment loan** is a loan where the borrower pays the **same amount** (instalment) in every period until the loan is fully repaid.

Examples: Mortgages (home loans), Car loans, Student loans. Each payment includes **interest + part of the principal**.

The loan’s present value (LV) must equal the **sum of all discounted fixed payments (FP)**:

$LV = \frac{FP}{(1+i)} + \frac{FP}{(1+i)^2} + \frac{FP}{(1+i)^3} + \cdots + \frac{FP}{(1+i)^n}$

Where:

- $LV =$ Loan Value (the amount borrowed today)
- $FP =$ Fixed payment each year
- $i =$ Yield to Maturity (interest rate per year)
- $n =$ Number of years

This is basically the **present value of an annuity** formula.

For example:

- Loan Value $= \\$100,000$
- Annual Payment $= \\$9,439.29$
- Number of years $= 20$

Solution : Using the formula: $LV= FP \times \frac{1 - (1+i)^{-n}}{i}$

Substituting the given values:

$100,000=9,439.29[\frac {1 - (1+i)^{-20}}{i}]$

Now divide both sides by $9,439.29$:

$\frac {100,000}{9,439.29}=\frac {1 - (1+i)^{-20}}{i}$

$10.594≈\frac {1 - (1+i)^{-20}}{i}$

Since $i$ cannot be easily isolated using basic algebra, we use **trial and error** to find the interest rate.

Try $i=7\%=0.07$:

$10.594≈\frac {1 - 0.25842}{0.07}$

$10.594≈\frac {0.74158}{0.07}$

Therefore: $10.594= 10.594$

Since the present value of the payments is approximately equal to the loan value, the required interest rate is: $YTM=7\%$

Thus, the **Yield to Maturity is 7%**.

## 3. Coupon Bond :

A **coupon bond** pays you interest (the coupon payment) every year (or every 6 months in practice) **and** returns the **face value** (usually $1,000) at maturity.

For example:

- Face Value = $1,000
- Coupon Rate = 10% → pays $100 each year
- Maturity = 10 years

At the end of 10 years, you get: 10 payments of \$100 (\$100 coupons ) + \$1,000 (the face value back at maturity) = \$2000

### 🔹 Present Value Formula

The price of the bond today (P) is just the sum of the present values of all those payments: 
$$
P = \frac{C}{(1+i)} + \frac{C}{(1+i)^2} + \cdots + \frac{C}{(1+i)^n} + \frac{F}{(1+i)^n}
$$

Where:

- $P =$ Price of the bond
- $C =$ Coupon payment (e.g., \$100 per year)
- $F =$ Face value (e.g., \$1,000)
- $i =$ Yield to Maturity (YTM)
- $n =$ Number of years

This is like the **fixed-payment loan formula**, except now there’s a big final payment (the face value) at maturity.

**Example:** Suppose a bond has:

- Face Value = \$1,000
- Coupon Rate = 10%
- Annual Coupon = \$100
- Maturity = 8 years
- Current Market Price = \$886.65

We want to find the **YTM ($i$)**.

Using the present value equation:
$$
886.65=\frac {100}{(1+i)}+\frac {100}{(1+i)^2}+⋯+\frac {100}{(1+i)^8}+\frac {1000}{(1+i)^8}
$$

Here, $i$ cannot be isolated using ordinary algebra because it appears both in the denominator and as an exponent.

The equation is therefore solved using a **financial calculator, Excel, or a numerical equation-solving method**.

Solving the equation gives: $i≈0.1225$

Therefore: $YTM≈12.25\%$

### **Why is the bond selling below face value?**

The bond's coupon rate is: 10%

while its YTM is: 12.25%

Since: **YTM > Coupon Rate** the bond's market price is below its face value: \$886.65 < \$1,000

Thus, the bond is selling at a **discount**.

### **Key Relationship Between Bond Price and YTM**

The price of a bond and its YTM have an **inverse relationship**:

$P↑⇒YTM↓$

$P↓⇒YTM↑$

Therefore:

1. If **Price = Face Value**, then **YTM = Coupon Rate**.
2. If **Price < Face Value**, then **YTM > Coupon Rate**.
3. If **Price > Face Value**, then **YTM < Coupon Rate**.

## 🔹 Special Case: Consol (Perpetuity)

A **consol bond** pays coupon payments forever (no maturity, no repayment of face value).

Formula: $P_c = \frac{C}{i_c}$ or equivalently: $i_c = \frac{C}{P_c}$

Example:

- Bond pays $100 forever
- Price = $2,000

$i_c = \frac{100}{2000} = 0.05 = 5\%$

✅ So, for **long-term bonds (20+ years)** , YTM ≈ Current Yield ( $\frac{C}{P}$), since payments far in the future are worth very little in present value.

## **4. Discount Bond (Zero-Coupon Bond)**

A **discount bond** is sold at a price **below its face value**. You don’t get yearly interest payments (like coupons). At maturity, you just get the **full face value**.

**Example:** A one-year U.S. Treasury bill has:

- **Face Value (F):** $1,000
- **Current Price (P):** $900

### **Yield to Maturity (YTM)**

The **yield to maturity** is basically the return (interest rate) you earn if you buy the bond today and hold it until maturity.

Formula: $i = \frac{F - P}{P}$

where

- F= face value
- P= current price

 **Example:** $F=1000,  P=900$

$i = \frac{1000 - 900}{900}$ = 0.111 = 11.1%

✅ So the yield to maturity is **11.1%**.

:::note
### **Key Insight**

- If bond price **rises** → yield **falls**.
- If bond price **falls** → yield **rises**.

(Example: If the bond price rises from \$900 to \$950, the yield falls from 11.1% to 5.3%.)
:::

> Our calculations of the yield to maturity for a variety of bonds reveal the important fact that current bond prices and interest rates are negatively related: When the interest rate rises, the price of the bond falls, and vice versa.
> 

# The Distinction Between Interest Rates And Returns

- Many people think the **interest rate (yield to maturity)** on a bond tells them how much they’ll earn.
- But that’s not the full story. What really matters is the **return**, which depends on:
    1. The coupon payments you get.
    2. The change in the bond’s price while you own it (capital gain or loss).

### **Return Formula**

$$
R = \frac{Coupon}{Purchase \, Price} + \frac{Price_{next} - Price_{now}}{Price_{now}}
$$

Or in words:

**Return = Current Yield (coupon ÷ price) + Capital Gain/Loss (price change ÷ price).**

**Example:** You buy a bond with:

- Face value = $1,000
- Coupon rate = 10% → yearly coupon = $100
- Price you paid = $1,000
- After one year: Bond’s price rises to $1,200.

$\text {Your return}=\frac{100}{1000} + \frac{1200 - 1000}{1000}$ = $0.10 + 0.20$ = $0.30$ = $30\%$

:::note
The bond’s **yield to maturity was 10%**, but your **actual return was 30%** because you also earned a capital gain.
:::
### **What Happens When Interest Rates Rise?**

- Bond prices **fall** (inverse relationship).
- If you sell your bond after rates rise, you take a **capital loss**.
- Example: If Irving bought a long-term bond at 10% yield and interest rates jump to 20%, the value of his bond falls sharply. If he sells, he loses money.
:::note
### **Key Points :**

1. Only bonds where maturity = holding period have returns equal to their initial yield.
2. When interest rates rise, bond prices fall → capital losses.
3. Longer-term bonds fall more in price when rates change (more **interest rate risk**).
4. A bond with a high interest rate can still give you a **negative return** if rates rise a lot.
:::

1. **Maturity = Holding Period** → No risk. Your return = promised interest rate. Example: 1-year bond at 10%, held for 1 year → you earn exactly 10%.
2. **Sell Before Maturity** → Return depends on bond price.
    - If interest rates rise, new bonds pay more, so your bond’s price falls → you lose.
    - If interest rates fall, your bond looks attractive, price rises → you gain.
3. **Short-term bonds** are safe from interest-rate risk (prices don’t change much).
4. **Long-term bonds** are risky: even if they offer a high coupon, if market interest rates shoot up, your return may turn negative.

> Prices and returns for long-term bonds are more volatile than those for shorter-term bonds.
> 

# The Distinction Between Real And Nominal Interest Rates

1. **Nominal interest rate** = the interest rate you normally see (does **not** account for inflation). Example: A loan with 8% interest → you pay 8% more dollars.
2. **Real interest rate** = the interest rate **after adjusting for inflation** → shows the *true* cost of borrowing or the *true* return from lending.
    - Formula (Fisher Equation):$\quad r=i−π^e$
        
        $r = i - \pi^e$
        
        where:
        
        - $r$ = real interest rate
        - $i$ = nominal interest rate
        - $\pi^e$ = expected inflation

**Types of real interest rates**:

- **Ex ante real rate** → adjusted for **expected** inflation (what borrowers/lenders think will happen).
- **Ex post real rate** → adjusted for **actual** inflation (what really happened after the loan).

### Examples

- If **nominal $i = 5\%$** and **expected inflation $= 3\%$**:  $r= 5\% - 3\% = 2\%$ → You gain 2% in real terms.
- If **nominal $i = 8\%$** and **expected inflation $= 10\%$**: $r = 8\% - 10\% = -2\%$ → You **lose 2%** in purchasing power (bad for lenders, good for borrowers).

## Why This Matters

- **Lenders care about real interest rate** → it shows their actual gain in goods/services, not just in dollars.
- **Borrowers benefit from low or negative real rates** → they pay back money that’s worth *less*.
- **Nominal and real rates don’t always move together.** Example: In the 1970s, nominal rates in the U.S. were high, but inflation was even higher → real rates were often **negative**.
:::note
### Key Points:

- Nominal = money terms.
- Real = purchasing power (true cost/benefit).
- Economists focus on **real interest rates** because they better explain borrowing and lending behavior.
:::

# Chapter 2.1

### Learning Objectives

By the end of this chapter, you should be able to:

- Understand what factors influence the **demand for assets**.
- Draw and explain the **demand and supply curves** for the bond market, and find the **equilibrium interest rate**.
- Identify the factors that shift the **equilibrium interest rate** in the bond market.
- Explain how the **bond market** and the **money market** are linked through the liquidity preference framework.
- List the factors that affect the **money market** and its equilibrium interest rate.
- Show how **money growth over time** affects interest rates.

In this chapter, we focus on how the **overall level of interest rates** is determined and what factors influence their changes. From Chapter 4, we already know that **bond prices and interest rates move in opposite directions**. So, if we can explain why **bond prices** change, we can also explain why **interest rates** change. To do this, we use **supply and demand analysis** for both the **bond market** and the **money market**.

- First, we look at what determines the **demand for assets** (like money and bonds).
- We use **portfolio theory**, which explains how people decide how much of an asset to hold.
- Using this, we draw the **demand curve** for bonds or money.
- Next, we look at the **supply curve**.
- The point where demand and supply meet is called **market equilibrium**, which gives us the **equilibrium interest rate**.
- Finally, we use this model to explain why interest rates rise or fall over time.

Since interest rates on different securities usually move together, in this chapter we will **treat the economy as if there is only one interest rate**. In the next chapter, we will see why different securities can have **different interest rates**.

# Determinants of Asset Demand

Recall that an asset is a piece of property that is a store of value. Items such as money, bonds, stocks, art, land, houses, farm equipment, and manufacturing machinery are all assets. 

Faced with the question of whether to buy and hold an asset or whether to buy one asset rather than another, an individual must consider the following factors:

## 1. Wealth

Wealth = total resources you own (cash + bonds + stocks + property + etc.).

When a person’s **wealth increases** (for example, they get a higher salary, profit, or inheritance), they now have **more money to spend or invest**. Because of this, they can buy **more assets** such as houses, land, bonds, or shares.

So, keeping everything else the same: **More wealth = more demand for assets.**

## 2. Expected return

The **return** on an asset means how much profit or gain you get from holding it.

When we decide to buy something like a bond, stock, or land, we care about how much we **expect** it will give us in the future. This is called the **expected return**.

Example: If a bond can give you **15% profit half the time** and **5% profit the other half**, then on average you expect a **10% return**.

Now, if the **expected return** on this bond goes up compared to other assets (like shares in Google), then more people will want to buy this bond. Demand for the bond increases.

This can happen in two ways:

1. The bond’s return increases while others stay the same.
2. The return on other assets falls while the bond’s return stays the same.

In short: **If an asset’s expected return is higher than other options, people will demand more of it.**

## 3. Risk

The **risk** of an asset means the level of **uncertainty** about how much profit it will give.

Example:

- **Fly-by-Night Airlines stock** sometimes gives **15% return**, sometimes only **5%**, so on average it gives **10%**.
- **Feet-on-the-Ground Bus Company stock** always gives a **sure 10% return**.

Both have the same **average return** (10%), but the airline stock is **riskier** because its return is uncertain.

- A **risk-averse person** (someone who avoids risk) will prefer the bus company’s stock, because it is safer.
- A **risk lover** may still choose the airline stock, but most people are risk-averse in financial matters.

✅ In short: If the **risk of an asset increases compared to other assets**, people demand **less** of it.

## 4. Liquidity

**Liquidity** means how quickly and easily an asset can be turned into cash without losing much value or paying high costs.

Example:

- A **house** is **not very liquid** because it may take a long time to find a buyer. If you need money urgently, you might have to sell it at a much lower price. Plus, you must pay extra costs like broker’s fees and lawyer’s charges.
- A **Treasury bill (government security)** is **very liquid** because there are many buyers and sellers in the market. You can sell it quickly, and at almost the same price, with very little cost.

In short: The **more liquid an asset is compared to others, the higher its demand** will be.

## Theory of portfolio choice — putting it together

The theory explains how people decide **which assets to hold** (like money, bonds, stocks, or property) and **how much** of each to keep in their portfolio.

It says:

1. **Wealth ↑ → Demand ↑**
    
    When people become wealthier, they can afford to buy and hold more assets.
    
2. **Expected Return ↑ → Demand ↑**
    
    If an asset gives a higher expected profit compared to other options, people will want more of it.
    
3. **Risk ↑ → Demand ↓**
    
    If an asset becomes riskier than alternatives, most people will avoid it and demand less of it.
    
4. **Liquidity ↑ → Demand ↑**
    
    If an asset can be easily sold for cash at low cost, it becomes more attractive, so demand increases.
    

In short: People want more of assets that are **safe, profitable, liquid, and affordable with their wealth**, and they avoid those that are **risky or hard to sell**.

### These results are summarized in Table 1.

![](/images/monetary-economics/chapter-2/Table_1.PNG)

# Supply and Demand in the Bond Market

Economists use **supply and demand** to understand how the **price of bonds** and the **interest rate** are determined.

### 1. Bond Prices and Interest Rates

- Bond **price** and **interest rate** always move in **opposite directions**:
    - If the **price of a bond goes up**, the **interest rate goes down**.
    - If the **price goes down**, the **interest rate goes up**.

This is the key link between bonds and interest rates.

### Explanation (Figure 1)

- **Vertical axis**: Bond price (and also interest rate, since they are linked).
- **Horizontal axis**: Quantity of bonds.

### **Bond Demand Curve ($B^d$)**

- The **demand curve** shows how much people are willing to buy (demand) at different bond prices.
- Example with a $1,000 bond:
    - If the price = **$950**, interest rate = **5.3%**, quantity demanded = **$100 billion** → (Point A).
    - If the price = **$900**, interest rate = **11.1%**, quantity demanded = **$200 billion** → (Point B).
    - If the price = **$850**, interest rate = **17.6%**, demand increases further → (Point C).
    - If the price falls more ($800 or $750), interest rate rises (25% and 33.3%), and demand becomes even higher (Points D and E).

![Figure 1 Supply and Demand for Bonds](/images/monetary-economics/chapter-2/Figure_1.PNG)


**Conclusion**: The **lower the price**, the **higher the interest rate**, so people demand **more bonds**. That’s why the demand curve slopes **downward**.

### **Bond Supply Curve (Bs)**

- The **supply curve** shows how much firms/governments are willing to issue (supply) at different prices.
- Example:
    - At price = **$750** (interest rate 33.3%), quantity supplied = **$100 billion** → (Point F).
    - At price = **$800** (interest rate 25%), supply rises to **$200 billion** → (Point G).
    - At price = **$850** (interest rate 17.6%), supply = **$300 billion** → (Point C).
    - At higher prices ($900 and $950), supply increases even more (Points H and I).

**Conclusion**: The **higher the price**, the cheaper it is for borrowers to raise money, so they supply **more bonds**. That’s why the supply curve slopes **upward**.

### **Market Equilibrium**

- Equilibrium happens where **demand = supply** (Bd = Bs).
- In the example:
    - Equilibrium price = **$850**
    - Equilibrium interest rate = **17.6%**
    - Equilibrium quantity = **$300 billion**
    - This point is called **Point C** on the graph.

### What if the price is not at equilibrium?

- If **price is too high** (e.g., $950):
    - Supply (Point I) > Demand (Point A).
    - This creates **excess supply** → too many sellers, not enough buyers.
    - So the **price falls** until it reaches $850 (equilibrium).
- If **price is too low** (e.g., $750):
    - Demand (Point E) > Supply (Point F).
    - This creates **excess demand** → too many buyers, not enough sellers.
    - So the **price rises** until it reaches $850 (equilibrium).

**Conclusion**: The market always moves toward the **equilibrium price** and **equilibrium interest rate**.

# Changes in Equilibrium Interest Rates

## Movements vs. Shifts in Curves

- **Movement along a curve**: Happens when the **bond price (or interest rate)** changes. For example, in Figure 1 earlier, when the bond price fell from $950 to $900, demand moved from point A to B. That’s just moving along the same demand curve.
- **Shift of the curve**: Happens when **something other than bond price/interest rate changes** (like wealth, risk, expected inflation). Then the whole curve moves right (more demand/supply) or left (less demand/supply).
- A shift means the market finds a **new equilibrium interest rate**.

## Shifts in the Demand for Bonds

Factors that shift the demand curve (from portfolio theory):

- **Wealth** ↑ → more demand → demand curve shifts **right**.
- **Expected return on bonds vs. other assets** ↑ → more demand → demand curve shifts **right**.
- **Risk of bonds** ↑ → less demand → demand curve shifts **left**.
- **Liquidity of bonds** ↑ → more demand → demand curve shifts **right**.

### Graph (Figure 2)

- Demand curve moves from **Bd1** (original) to **Bd2** (new).
- Example: If wealth increases in an economic boom, people want more bonds at every price → curve shifts right.

![Figure 2 Shift in the Demand Curve for Bonds](/images/monetary-economics/chapter-2/Figure_2.PNG)

- At a given bond price, say point B, demand rises from B to B′.

## Shifts in the Supply of Bonds

Factors that shift the supply curve:

- **Profitability of investment opportunities** ↑ → businesses issue more bonds → supply shifts **right**.
- **Expected inflation** ↑ → real borrowing cost falls → firms issue more bonds → supply shifts **right**.
- **Government budget deficit** ↑ → government borrows more → supply shifts **right**.

### Graph (Figure 3)

- Supply curve moves from **Bs1** (original) to **Bs2** (new).

![Figure 3 Shift in the Supply Curve for Bonds](/images/monetary-economics/chapter-2/Figure_3.PNG)



- Example: In a boom, companies expect more profits → they issue more bonds → supply curve shifts right.

## Application: Expected Inflation (The Fisher Effect)

- If **expected inflation rises**:
    - People don’t like bonds (returns look worse in real terms) → demand shifts **left**.
    - Borrowing becomes cheaper in real terms → supply shifts **right**.
- Result:
    - Equilibrium price of bonds **falls** (from P1 to P2).
    - Interest rates **rise** (because bond price ↓ means yield ↑).

**Figure 4** shows this:

![Figure 4 Response to a Change in Expected Inflation](/images/monetary-economics/chapter-2/Figure_4.PNG)

- Demand shifts left (**Bd1 → Bd2**).
- Supply shifts right (**Bs1 → Bs2**).
- New intersection = higher interest rate.
- This is the **Fisher Effect**: higher expected inflation → higher nominal interest rates.

## Application: Business Cycle Expansion

- In a boom:
    - **Supply of bonds** ↑ (firms borrow more to invest).
    - **Demand for bonds** ↑ (people have more wealth).
- But usually, **supply shifts more than demand**.
- Result: Bond prices fall → interest rates rise.

**Figure 6** shows this:
![Figure 6 Response to a Business Cycle Expansion](/images/monetary-economics/chapter-2/Figure_6.PNG)
- Supply shifts right more than demand.
- Price drops from P1 to P2.
- Interest rate rises.
- Matches real-world data: during expansions, rates rise; in recessions, rates fall (see Figure 7).

## Application: Japan’s Low Interest Rates

- In the late 1990s/2000s, Japan had **recession + deflation** (negative inflation).
- Effects:
    - Demand for bonds ↑ (real assets became less attractive) → demand curve shifted right.
    - Supply of bonds ↓ (fewer investment opportunities, higher real borrowing costs) → supply curve shifted left.
- Result: Bond prices rose → interest rates fell (even negative at times!).

Lesson: Low interest rates aren’t always a “good” thing. In Japan’s case, they signaled economic trouble.

# The Liquidity Preference Framework (Keynes)

Instead of looking at bonds, Keynes analyzed **money vs. bonds** to explain how the **interest rate is determined**.

- People hold their wealth in **two assets only**:
    1. **Money** (cash, checking deposits → earns almost **no interest**)
    2. **Bonds** (pay interest).
- Total wealth = **money + bonds**.
- If the **money market is in equilibrium** (money demand = money supply), then the **bond market is also in equilibrium**.

This means analyzing either the **money market** or the **bond market** gives the same interest rate.

## Demand for Money (Md)

- Holding money has an **opportunity cost**: you lose the interest you could have earned by holding bonds instead.
- When the **interest rate ($i$) rises** → holding money is more costly → people hold **less money**.
- When the **interest rate falls** → holding money is cheap → people hold **more money**.

👉 Therefore, the **demand curve for money ($M^d$)** slopes **downward** (high interest = low demand for money; low interest = high demand).

## Supply of Money ($M^s$)

- Keynes assumed the **central bank controls the money supply**.
- So, **$M^s$** is fixed at a certain quantity → shown as a **vertical line** in the graph.

![Figure 8 Equilibrium in the Market for Money](/images/monetary-economics/chapter-2/Figure_8.PNG)

## Equilibrium

- The **equilibrium interest rate ($i^*$)** is where **$M^d = M^s$**.
- Example in the graph:
    - Money supply fixed at **$300 billion**.
    - Equilibrium occurs at **point C** → interest rate = **15%**.

## What Happens Away from Equilibrium?

- **Case 1: Interest rate too high (25%) → Point A**
    - At i = 25%, money demand = $100B (too low).
    - But supply of money = $300B → **excess supply of money**.
    - People don’t want to hold so much cash → they use it to **buy bonds**.
    - Bond prices ↑ → interest rates ↓ → moving back to equilibrium (15%).

---

- **Case 2: Interest rate too low (5%) → Point E**
    - At i = 5%, money demand = $500B (too high).
    - But supply of money = $300B → **excess demand for money**.
    - People need more cash → they **sell bonds**.
    - Bond prices ↓ → interest rates ↑ → moving back to equilibrium (15%).

✅ Only at **point C ($i^* = 15\%$)** is the system stable:

- Money demand = Money supply ($300B).
- No pressure for rates to move.

> So, the liquidity preference framework gives us the same result as the bond market model, but it’s easier to use when analyzing changes in **income, money supply, and price levels**.
> 

# Changes in Equilibrium Interest Rates in the Liquidity Preference Framework

The **liquidity preference framework** (developed by Keynes) explains how the demand and supply of money determine the **interest rate**.

To see how interest rates change, we need to look at what shifts the **demand for money** and the **supply of money**.

### Shifts in the Demand for Money

Two main factors shift the demand for money: **income** and the **price level**.

### (a) Income Effect

- When the economy grows and people’s **income increases**, two things happen:
    1. **Wealth rises** – people want to keep more money as a store of value.
    2. **Transactions increase** – more income means more buying and selling, so people need more money for daily use.
- As a result, **higher income increases the demand for money**, shifting the demand curve to the **right**.
- This means, at every interest rate, people now want to hold more money.

👉 Example: If your salary doubles, you not only save more but also spend more daily. So, you want to hold extra cash in hand.

![Figure 9 Response to a Change in Income or the Price Level](/images/monetary-economics/chapter-2/Figure_9.PNG)

### (b) Price-Level Effect

- People think about money in **real terms** (what goods/services it can buy).
- If **prices rise**, the same amount of money buys **fewer goods**.
- To maintain their old purchasing power, people want to hold **more money in nominal terms**.
- So, when the **price level rises**, the demand for money shifts to the **right**.

👉 Example: If inflation makes everything twice as expensive, you will want to carry twice as much cash to make the same purchases as before.

### Shifts in the Supply of Money

![Figure 10 Shifts in the Supply of Money](/images/monetary-economics/chapter-2/Figure_10.PNG)

- The **central bank** controls the money supply.
- If the central bank increases the money supply, the supply curve shifts to the **right**.
- If it decreases, the curve shifts to the **left**.

👉 Example: In Pakistan, when the State Bank increases money supply by printing more notes or lowering interest rates, the available money in the economy rises.

### Effects on Equilibrium Interest Rates
- **Income rises → demand for money rises → interest rates go up.**
    - Because more people want money, the “price of money” (interest rate) increases.
- **Price level rises → demand for money rises → interest rates go up.**
    - Higher prices force people to demand more money, pushing interest rates up.
- **Money supply rises → supply of money rises → interest rates go down.**
    - With more money available, it becomes “cheaper” to borrow, so interest rates fall.

![Table 4 Summary](/images/monetary-economics/chapter-2/Table_4.PNG)

## Money and Interest Rates: The Full Story

The **liquidity preference framework** (Keynes) shows that when the **money supply increases**, interest rates **fall** → because there is more money available, so borrowing becomes cheaper. This is called the <u>**Liquidity Effect**.</u>

👉 But Milton Friedman pointed out: this is not the whole story! Increasing money supply also changes **income, prices, and inflation expectations**, which can push **interest rates UP** instead.

### The Four Effects of Money Supply Growth

1. **Liquidity Effect**
    - More money supply → more funds available → interest rates fall.
    - Works immediately.
    - (This is what Figure 10 showed).
2. **Income Effect**
    - More money supply → economy grows (higher income & wealth).
    - People demand more money → interest rates rise.
3. **Price-Level Effect**
    - More money supply → higher prices (inflation).
    - People need more money to buy goods → interest rates rise.
4. **Expected-Inflation Effect**
    - If people expect more inflation in the future, they demand higher interest rates to compensate.
    - Interest rates rise.

:::note
**Key Idea**:

- **Liquidity Effect** → pushes rates **down**.
- **Income, Price-Level, Inflation Effects** → push rates **up**.

So, the final outcome depends on **which effect is stronger** and **how fast they act**.
:::

### Explaining the Graphs (Figure 11)

Each panel shows what happens to interest rates **over time** when money supply growth increases at time **T**.

### (a) Liquidity Effect Dominates

- At first, interest rates fall quickly (liquidity effect).
- Later, income and inflation push rates back up a little.
- But liquidity is stronger, so final interest rates are still **lower than before**.

👉 Rare in real life.

### (b) Liquidity Effect Smaller, Inflation Expectations Adjust Slowly

- At first, interest rates fall (liquidity effect).
- Over time, higher income, prices, and expected inflation push rates up.
- Eventually, interest rates rise **above the starting level**, but only after some time.

👉 This matches real-world evidence better: short-term drop, long-term rise.

### (c) Inflation Expectations Adjust Quickly (Expected-Inflation Dominates)

- People instantly expect inflation to rise.
- Interest rates jump **upward immediately**, overpowering liquidity.
- As income and prices also rise, interest rates climb even higher.

Figure 11 Response over Time to an Increase in Money Supply Growth

Figure 11 Response over Time to an Increase in Money Supply Growth

👉 Most dangerous case for policymakers — more money supply → **higher interest rates right away**.

# Why Interest Rates Rose in Pakistan (2021–2024) Despite Higher Money Supply

Here’s where real-world factors come in:

- **Liquidity Effect** (short run): More money supply → lower interest rates.
- **But other effects dominate in the medium/long run:**
    - **Income Effect**: More money supply raises output & income → people want more money for transactions → pushes interest rates up.
    - **Price-Level Effect**: More money → higher prices (inflation) → people demand more money → interest rates rise.
    - **Expected-Inflation Effect (Fisher Effect)**: If people expect future inflation, they demand higher nominal interest rates.

In Pakistan:

- Between **2021–2023**, SBP sharply increased money supply.
- But inflation expectations shot up to **30–35%** levels.
- YThe **expected-inflation effect** dominated, pushing **interest rates above 20%**.
- Thus, even though money supply increased, **interest rates also rose** — exactly what Milton Friedman predicted: in the long run, money growth creates higher inflation and higher interest rates.

### Liquidity vs. Inflation Expectations

- **2016–2019**: Inflation was moderate, so money supply growth kept interest rates relatively low.
- **2020 COVID period**: SBP cut policy rates and expanded money supply → short-term liquidity effect worked, interest rates fell.
- **2021–2023**: Inflation spiraled → SBP raised interest rates despite continuous money growth.
- **2024–2025**: As inflation eased, SBP started lowering rates — even though money supply was still rising.

:::note
- In **the short run**, more money supply can reduce interest rates (liquidity effect).
- In **the long run**, excessive money growth fuels inflation expectations → pushing interest rates higher (Fisher effect).
- Pakistan’s data (especially 2021–2023) is an example of how **inflation expectations dominate liquidity effects** in determining interest rates.
:::

# Chapter Summary

- **Portfolio Choice Theory**: Asset demand rises with wealth, higher expected returns, and liquidity, but falls with greater risk.
- **Bond Market Theory**: Interest rates are determined by bond supply and demand, influenced by factors like income, risk, liquidity, investment opportunities, borrowing costs, and government budget.
- **Liquidity Preference Theory**: Interest rates depend on money supply and demand, affected by income, price level, and monetary policy.
- **Money Supply Effects**: An increase in money supply can affect interest rates through four channels—liquidity (lowers rates), income, price-level, and expected inflation (raise rates). Evidence shows the latter three usually dominate, so higher money growth often raises interest rates.