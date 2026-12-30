## Introduction to Dynamics and Integration

### What Does Dynamics Mean in Economics?

The word **dynamics** comes from the Greek word *dynamis* meaning “force” or “movement.”

In economics, **dynamics** means studying how variables **change over time**.

- **Statics** → we study the value of variables in one particular point of time.
- **Comparative statics** → we compare two equilibria, before and after a change.
- **Dynamics** → we study the **entire adjustment process**: how the variable moves over time, whether it stabilizes, oscillates, or diverges.

👉 Example 1:

- In **statics**, we say: supply = demand at price $P^*$.
- In **dynamics**, we ask: if demand suddenly rises, how will price move over days/weeks until it reaches the new equilibrium?

👉 Example 2:

- In **statics**, we find the equilibrium growth rate of population.
- In **dynamics**, we study the whole path of population over time (how it grows each year).

### Why Do We Need Dynamics?

Static and comparative static analysis assume that the economy **always reaches equilibrium.**

But in real life, that’s not guaranteed.

Dynamic analysis asks:

1. Will the system **actually move toward equilibrium**?
2. If yes, what path will it follow? Straight, oscillating, or exponential?
3. How long will it take to reach equilibrium?

### Time in Dynamics: Continuous vs. Discrete

Dynamic analysis always includes **time**. There are two ways to think about time:

1. **Continuous time**: The variable changes at every instant (like water flowing). Example: Continuous compounding of interest.
2. **Discrete time**: The variable changes at specific intervals. Example: Bank interest added every 6 months.

Both approaches are important in economics:

- Continuous models are used in growth theory, capital accumulation, optimal control.
- Discrete models are used in macroeconomics with yearly/quarterly data.

### From Static to Dynamic Models

- **Static model**: Solve for equilibrium values of variables.
    
    👉 Example: Find $Q$ that maximizes profit $π(Q)=R(Q)−C(Q)$.
    
- **Dynamic model**: Solve for the **time path** of variables given how they change over time.
    
    👉 Example: If we know how fast population grows, find its size at each time t.
    

This is where **integral calculus** enters.

## Integration in Dynamics

In differential calculus, we move from a function to its rate of change:

- If $H(t) = 2t^{\tfrac{1}{2}} + 100$, then  $\dfrac{dH}{dt} = t^{-\frac{1}{2}}.$

In dynamics, often we know the **rate of change** $\dfrac{dH}{dt}$ but not the original function. So we must go **backward**: from derivative → to original function. This backward process is called **integration**.

### Example: Population Growth

Suppose the rate of change of population is given by:  $\dfrac{dH}{dt} = t^{-\tfrac{1}{2}}$

This says: at any time t, population increases at a rate proportional to $t^{-\tfrac{1}{2}}$.

#### Step 1: Integrate

$H(t) = \int t^{-1/2} dt = 2t^{1/2} + c$

So the general solution is:  $H(t) = 2\sqrt{t} + c$

#### Step 2: Interpretation

- This gives us a **family of possible time paths**, depending on the constant ccc.
- For example:
    - $H(t) = 2\sqrt{t} + 50$
    - $H(t) = 2\sqrt{t} + 100$
    - $H(t) = 2\sqrt{t} + 200$
        
        All of these have the same derivative (growth rate).
        

#### Step 3: Use Initial Condition

Suppose at t=0, the population is 100.

$H(0) = 2\sqrt{0} + c = c = 100$

So the unique solution is:  $H(t) = 2\sqrt{t} + 100$

#### Step 4: Interpretation

- At t=0, population = 100.
- At t=1, population = $2(1)^{1/2} + 100 = 102$.
- At t=4, population = $2(2) + 100 = 104$.

Population grows slowly over time, following a square-root curve.

### Why the Derivative Alone Isn’t Enough

Someone may ask: why not just use the derivative equation  $\frac{dH}{dt} = t^{-1/2}$  as the solution?

Because that only tells us the **rate of change**, not the actual values of population.

👉 Knowing that "the population grows at 2 people per year" is different from knowing "the population is 100 in year 0, 102 in year 1, etc."

Dynamic economics requires the **full path of the variable**, not just its slope. That’s why we solve for H(t).

### Another Example: Investment Dynamics

Suppose the change in capital stock is given by: $\frac{dK}{dt} = I - \delta K$

where

- I = investment per year,
- $\delta K$ = depreciation.

If I=50 and δ=0.1, the equation is:  $\frac{dK}{dt} = 50 - 0.1K$

This is a **differential equation**. Solving it (by integration methods), we find:

$K(t) = 500 + (K(0) - 500)e^{-0.1t}$

👉 Interpretation:

- In the long run, capital stock approaches 500.
- The speed of adjustment depends on depreciation rate (0.1).

This is a **dynamic path toward equilibrium**.

<aside>
💡

- **Statics** = equilibrium values.
- **Dynamics** = full time paths of variables.
- Dynamics uses **differentiation** (to find rates of change) and **integration** (to find time paths).
- Arbitrary constants appear after integration → fixed by **initial/boundary conditions**.
- Simple cases solved by **integral calculus**; complex cases by **differential equations**.
</aside>

### The Nature of Integration

#### 🔹 1. Integration as the Reverse of Differentiation

- Differentiation takes a function F(x) and produces its derivative  $\frac{d}{dx}[F(x)] = f(x)$
- Integration reverses this process: given f(x), we find $\int f(x)\, dx = F(x) + c$

Here:

- f(x) = **integrand** (the function to be integrated).
- dx = tells us that integration is with respect to x.
- F(x) = **antiderivative** of f(x).
- c = **constant of integration** (since infinitely many “parent” functions exist).

👉 Analogy:

- Differentiation → tracing descendants (child function).
- Integration → tracing ancestors (many possible parents).

#### Notation:  $\int f(x)\, dx$

- The elongated **$∫$** symbol comes from the idea of “summation.”
- It is a command: "reverse differentiation."
- The result is always $F(x)+c$.

### Indefinite vs. Definite Integrals

- **Indefinite integral**: produces a function (F(x)+c), no fixed value.
- **Definite integral**: (covered later) produces a number, representing the **area under the curve**.

### Basic Rules of Integration

These rules are derived from the **rules of differentiation**.

#### Rule I: **The Power Rule**

$\int x^n \, dx = \frac{x^{n+1}}{n+1} + c \quad (n \neq -1)$

Examples:

1. $\int x^3 dx = \frac{x^4}{4} + c$
2. $\int x dx = \frac{x^2}{2} + c$
3. $\int 1 dx = x + c \,(since \,\, x^0 = 1)$
4. $\int \sqrt{x^3} dx = \int x^{3/2} dx = \frac{x^{5/2}}{5/2} + c = \frac{2}{5}x^{5/2} + c$
5. $\int \frac{1}{x^4} dx = \int x^{-4} dx = \frac{x^{-3}}{-3} + c = -\frac{1}{3x^3} + c$

✅ Always check by differentiating back!

#### Rule II: **Exponential Rule**

Since $\frac{d}{dx}(e^x) = e^x,$ it follows that $\int e^x dx = e^x + c$

👉 Example:  $\int 5e^x dx = 5e^x + c$

#### Rule IIa: **Exponential with a Function**

$\int f'(x)\, e^{f(x)} dx = e^{f(x)} + c$

👉 Example: $\int 2x \, e^{x^2} dx$

Here $f(x) = x^2$, $f^′(x)=2x$.  $So \int 2x e^{x^2} dx = e^{x^2} + c.$

#### Rule III: **Logarithmic Rule**

Since $\frac{d}{dx}(\ln|x|) = \frac{1}{x}, \quad (x \neq 0),$ we have  $\int \frac{1}{x} dx = \ln|x| + c$

Examples:

1. $\int \frac{2}{x} dx = 2\ln|x| + c$
2. $\int \frac{1}{3x} dx = \frac{1}{3}\ln|x| + c$

⚠️ Note: This is the **special case** excluded from the power rule (when $n=−1$)

#### Rule IIIa: **Logarithmic with a Function**

$\int \frac{f'(x)}{f(x)} dx = \ln|f(x)| + c$

Example: $\int \frac{3x^2}{x^3 + 1} dx$

- Let $f(x) = x^3 + 1$, so $f'(x) = 3x^2$.
- Answer:  $\ln|x^3 + 1| + c$.

### Rules of Operation

#### Rule IV — Integral of a Sum

**What it says:** To integrate a sum, integrate each part separately and then add the results.

$\int \big(f(x)+g(x)\big)\,dx \;=\; \int f(x)\,dx \;+\; \int g(x)\,dx$

**Why it makes sense:**  Derivatives split over addition, so antiderivatives (integrals) combine over addition too.

#### Example 1

**Find:**  $\int (x^3 + x + 1)\,dx$

**Use Rule IV** (split into parts): $\int x^3\,dx \;+\; \int x\,dx \;+\; \int 1\,dx$

Now integrate each (Power Rule):

- $\int x^3 dx = \frac{x^4}{4}$
- $\int x\,dx = \frac{x^2}{2}$
- $\int 1\,dx = x$

**Answer:**   $\boxed{\frac{x^4}{4} + \frac{x^2}{2} + x + c}$

<aside>
💡

### Note on “+ c”

Every indefinite integral includes **“+ c”** (the constant of integration). If multiple constants appear during steps, you can combine them into one **single** ccc at the end.

</aside>

#### Example 2

**Find:** $\displaystyle \int \left(5e^{x} - \frac{1}{x^2} + \frac{3}{x}\right)\,dx$, $x\neq 0$

Split (Rule IV): $\int 5e^x dx \;-\; \int x^{-2} dx \;+\; \int \frac{3}{x} dx$

Now integrate each term:

- $\displaystyle \int 5e^x dx = 5e^x$
- $\displaystyle \int x^{-2} dx = \frac{x^{-1}}{-1} = -\frac{1}{x}$
    
    So with the minus sign outside: $-\int x^{-2}dx = -\left(-\frac{1}{x}\right)=+\frac{1}{x}$
    
- $\displaystyle \int \frac{3}{x} dx = 3\ln|x|$

**Answer:**   $\boxed{5e^x + \frac{1}{x} + 3\ln|x| + c}$

---

### Rule V — Constant Multiple Rule

**What it says:** A constant can be pulled in front of the integral.

$\int k\,f(x)\,dx \;=\; k \int f(x)\,dx \quad\text{(for constant }k)$

**Important:** You can pull out **constants** only (numbers like 2, −3, π). You **cannot** pull out terms that depend on x.

#### Example 1

**Find:** $\displaystyle \int \left(2e^{2x} + \frac{14x}{7x^2+5}\right)\,dx$

Split (Rule IV): $\int 2e^{2x}\,dx \;+\; \int \frac{14x}{7x^2+5}\,dx$

1. $\displaystyle \int 2e^{2x}\,dx$
    
    Pull out 2 (Rule V), and use $\int e^{ax}dx=\frac{1}{a}e^{ax}$:       ⇒        $2 \cdot \frac{1}{2} e^{2x} \;=\; e^{2x}$
    
2. $\displaystyle \int \frac{14x}{7x^2+5}\,dx$
    
    Let $f(x)=7x^2+5$   so $f'(x)=14x$. This is $\int \frac{f'(x)}{f(x)}dx = \ln|f(x)|+c$:    ⇒     $\ln(7x^2+5)$
    

**Answer:**   $\boxed{e^{2x} + \ln(7x^2+5) + c}$

---

#### Example 2

**Find:** $\displaystyle \int \big(-f(x)\big)\,dx$

Pull out the constant −1 (Rule V):   $\boxed{-\int f(x)\,dx + c}$

---

#### Example 3

**Find:** $\displaystyle \int 2x^2\,dx$

Pull out 2 (Rule V), then Power Rule:  $2\int x^2 dx = 2 \cdot \frac{x^3}{3} = \boxed{\frac{2}{3}x^3 + c}$

---

### Rule VI — **Substitution (change of variable)**

If part of an integrand is the derivative of another part, replace that inner part with a new variable to make the integral easy. It is basically the **reverse of the Chain Rule** of differentiation.

#### **The Idea (Why do we use it?)**

Sometimes you have an integral like:

> **$∫ 2x · (x² + 1)⁵ dx$**
> 

If you expand this, it will take forever. But notice:

- The inner function is **$x² + 1$**
- Its derivative is **$2x$**, which is already sitting outside!

So we substitute:

Let **$u = x² + 1$**

Then **$\frac{du}{dx} = 2x → du = 2x dx$**

Now the integral becomes: **$∫ u⁵ du$**

Which is super easy! That's the whole point.

#### Step-by-Step Process

1. **Identify** an inner function $u$.
2. **Differentiate** it to find $du = u'\,dx$.
3. **Rewrite** the integral in terms of $u$ and $du$.
4. **Integrate** with respect to $u$.
5. **Substitute back** the original variable.


#### Example 1: $\int 2x \cdot (x^2 + 1)^5 \, dx$

**Step 1:** Spot the inner function. Take $u = x^2 + 1$.

**Step 2:** Differentiate. $\frac {du} {dx} = 2x$      ⇒      $du = 2x \, dx$

**Step 3:** Rewrite integral.  $\int (x^2 + 1)^5 \cdot 2x \, dx = \int u^5 \,\cdot du$

**Step 4:** Integrate. $\int u^5 \, du = \frac{u^6}{6} + C$

**Step 5:** Substitute back.  $\frac{(x^2 + 1)^6}{6} + C$

Final Answer:   $\int 2x (x^2+1)^5 dx = \boxed {\frac{(x^2+1)^6}{6} + C}$


#### Example 2: $\int \cos x \cdot \sin^4 x \, dx$

**Step 1:** Inner function → $u = \sin x$.

**Step 2:** $du = \cos x \, dx$.

**Step 3:** Rewrite: $\int \sin^4 x \cdot \cos x \, dx = \int u^4 \, du$

**Step 4:** Integrate: $\frac{u^5}{5} + C$

**Step 5:** Substitute back: $\frac{\sin^5 x}{5} + C$

Final Answer:$\int \cos x \sin^4 x \, dx = \boxed {\frac{\sin^5 x}{5} + C}$


#### **Example 3 (With a fraction)**

Solve **$∫ \frac {(2x)}{(x² + 1)}dx$**

1. **Choose**: Let **$u = x² + 1$** (denominator)
2. **Differentiate**: $\frac {du}{dx} = 2x → du = 2x dx$
3. **Replace**: The integral becomes **$∫ \frac {1}{u} du$**
4. **Integrate**: $= ln|u| + C$
5. **Substitute back**: $= \boxed {ln|x² + 1| + C}$ 
    
    *(Since $x²+1$ is always positive, you can drop the absolute value: $ln(x²+1) + C$)*
    

#### **Example 4 (With a trig function)**

Solve **$∫ sin x · cos² x dx$**

1. **Choose**: Let **$u = cos x$** (because its derivative is -sin x)
2. **Differentiate**: $\frac {du}{dx} = -sin x → –du = sin x dx$
3. **Replace**:
    
    $sin x dx$ becomes **$–du$**
    
    $cos² x$ becomes **$u²$**
    
    So integral $= ∫ u² · (–du) = –∫ u² du$
    
4. **Integrate**: $= \frac {– u³}{3} + C$
5. **Substitute back**: $= \boxed{\frac{-\cos^{3}x}{3}+C}$

### Rule VII — **Integration by parts**

If the integrand is a product of two functions and substitution doesn’t help, try integration by parts. It comes from the product rule of differentiation.

**Formula:** $\int u\,dv = u v - \int v\,du$

**Meaning:**

- $u$ = first function (you will **differentiate** this)
- $dv$ = second function (you will **integrate** this)
- $du$ = derivative of $u$
- $v$ = integral of $dv$

#### **The Most Important Trick: How to Choose ‘u’? (*ILATE Rule*)**

If you choose $u$ wrong, the integral becomes harder. Remember this priority order:

**$I > L > A > T > E$**

- **I** = Inverse trigonometric ($sin⁻¹x, tan⁻¹x$)
- **L** = Logarithmic ($ln x$)
- **A** = Algebraic ($x, x²$, polynomials)
- **T** = Trigonometric ($sin x, cos x$)
- **E** = Exponential ($eˣ$)

*Example:* In $∫ x · eˣ dx$, we have **$x$  (A)** and **$eˣ$ (E)**. Since A comes before E in *ILATE*, we choose **$u = x$** and **$dv = eˣ dx$**.

#### **Step-by-Step Example 1**

Solve $∫ x · eˣ dx$:

1. **Choose**: $u = x$ (Algebraic) and $dv = eˣ dx$ (Exponential).
2. **Differentiate u**: $du = 1 dx$
3. **Integrate dv**: $v = ∫ eˣ dx = eˣ$
4. **Plug into the formula**:
    
    $∫ x eˣ dx = x · eˣ – ∫ eˣ · 1 dx$
    
    $= x eˣ – ∫ eˣ dx$
    
    $= x eˣ – eˣ + C$
    
5. **Final Answer**: **$eˣ(x – 1) + C$**

#### **Example 2 (When there's only one function)**

Solve $∫ ln x dx$ (there's only $ln x$, but we treat **$dv = dx$**):

1. **Choose**: $u = ln x$ (L), $dv = 1 dx$ (A). (L comes before A, so correct)
2. **$du = (\frac {1}{x}) dx$**, **$v = x$**
3. **Formula**:
    
    $∫ ln x dx = (ln x)(x) – ∫ x · \frac {1}{x} dx$
    
    $= x ln x – ∫ 1 dx$
    
    $= x ln x – x + C$