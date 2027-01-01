## Introduction to Dynamics

### What Does Dynamics Mean in Economics?

The word *dynamics* comes from the Greek word *dynamis*, meaning "force" or "movement."

In economics, **dynamics** refers to the study of how economic variables change over time and how they respond to changes in economic conditions.

To understand dynamics, it is useful to distinguish between three approaches to economic analysis:

::::comparison
:::compare{title="Statics"}

Studies the values of economic variables at a particular point in time or under a given set of conditions.

**Example:** Determining the equilibrium price and quantity where supply equals demand.
:::
:::compare{title="Comparative Statics"}

Compares two equilibrium positions before and after a change in an economic variable.

**Example:** Comparing the initial equilibrium price with the new equilibrium price after an increase in demand.
:::
:::compare{title="Dynamics"}

Studies the entire adjustment process through which economic variables move over time, including whether they converge, oscillate, or diverge.

**Example:** Examining how market prices adjust over several periods following an increase in demand.
:::
::::

:::definition
**Economic Dynamics:** Economic dynamics is the study of the time-dependent behaviour of economic variables, focusing on their rates of change, adjustment processes, and movements over time.
:::

#### Example 1: Market Price Adjustment

Suppose a market initially operates at an equilibrium price $P^*$, where quantity demanded equals quantity supplied.

- **Statics:** We identify the equilibrium price $P^*$.
- **Comparative Statics:** We examine how the equilibrium price changes after an increase in demand.
- **Dynamics:** We investigate how the actual market price adjusts over time until it approaches the new equilibrium.

#### Example 2: Population Growth

Consider a country whose population increases every year.

- **Statics:** We examine the population at a particular point in time.
- **Comparative Statics:** We compare population levels under two different growth conditions.
- **Dynamics:** We study the complete population growth path over time.

:::note
The key distinction is that static analysis focuses on equilibrium values, comparative statics focuses on differences between equilibria, and dynamic analysis focuses on the process of adjustment over time.
:::

### Why Do We Need Dynamics?

Static and comparative static analysis are useful for understanding equilibrium conditions. However, they do not fully explain how an economy moves from one equilibrium position to another.

In reality, economic variables do not necessarily adjust instantaneously. Prices, wages, investment, employment, and production may require time to respond to changing economic conditions.

Dynamic analysis helps economists investigate the actual adjustment process.

The main questions addressed by dynamic analysis include:

1. **Convergence:** Will the economic system move toward equilibrium?
2. **Adjustment Path:** Will the movement toward equilibrium be smooth, oscillatory, or exponential?
3. **Stability:** Will the system remain close to equilibrium after a disturbance?
4. **Adjustment Time:** How long will the system take to approach equilibrium?
5. **Long-Run Behaviour:** What will happen to economic variables over an extended period?

:::important
An equilibrium position does not automatically guarantee that an economic system will reach or maintain that equilibrium. Dynamic analysis is necessary to understand the stability and adjustment behaviour of the system.
:::

#### Example: Adjustment of Market Price

Suppose an increase in consumer demand creates excess demand in a market.

The resulting adjustment may occur through successive changes in market prices.

::::flowchart{layout="zigzag" title="Market Equilibrium Adjustment"}
:::step
**Initial Equilibrium**

Quantity demanded equals quantity supplied.
:::
:::step
**Increase in Demand**

Demand shifts upward, creating excess demand at the original price.
:::
:::step
**Price Adjustment**

Sellers increase prices in response to excess demand.
:::
:::step
**New Equilibrium**

The market gradually approaches a new equilibrium position.
:::
::::
The dynamic approach explains the adjustment process between the initial and new equilibrium positions rather than simply comparing their values.

### Time in Dynamics: Continuous vs. Discrete

Time is an essential element of dynamic economic analysis. Economic variables can change either continuously or at specific intervals.

There are two main approaches to representing time.

::::comparison
:::compare{title="Continuous Time"}

Time is treated as a continuous variable. Economic variables can change at every instant.

**Examples:**
- Continuous compounding of interest.
- Continuous capital accumulation.
- Population growth represented by differential equations.

Mathematical notation:
$$
\frac{dK}{dt}
$$
:::
:::compare{title="Discrete Time"}

Time is divided into separate periods. Economic variables change or are observed at specific intervals.

**Examples:**
- Annual population growth.
- Quarterly national income.
- Interest credited every six months.

Mathematical notation:

$$
K_t-K_{t-1}
$$
:::
::::

#### Comparison of Continuous and Discrete Time

| Feature | Continuous Time | Discrete Time |
|---|---|---|
| Time | Continuous | Separate intervals |
| Variable | $K(t)$ | $K_t$ |
| Rate of change | Derivative | Difference |
| Main equation | Differential equation | Difference equation |
| Example | Continuous investment | Annual investment |

:::important
Continuous-time models are particularly useful in economic growth theory, capital accumulation, and optimal control. Discrete-time models are widely used in macroeconomic analysis involving annual or quarterly observations.
:::

### From Static to Dynamic Models

A static economic model determines equilibrium values under a given set of conditions. A dynamic economic model, in contrast, explains how economic variables evolve over time.

#### Static Model

Consider a firm that wants to maximize its profit.

$$
\pi(Q)=R(Q)-C(Q)
$$

Where:

- $\pi(Q)$ = Profit
- $R(Q)$ = Total revenue
- $C(Q)$ = Total cost
- $Q$ = Quantity produced

The objective is to determine the quantity $Q^*$ that maximizes profit.

The first-order condition is:

$$
\frac{d\pi}{dQ}=0
$$

This analysis determines the optimal production quantity without examining how production changes over time.

#### Dynamic Model

Now consider a population whose growth rate is known.

Suppose:

$$
\frac{dH}{dt}=g(t)
$$

Where:

- $H(t)$ = Population at time $t$.
- $g(t)$ = Rate of population change.

The objective is to determine the complete population path $H(t)$.

This requires finding the original function from its rate of change, which introduces the concept of integration.

:::definition
**Dynamic Model:** A dynamic model describes how economic variables evolve over time by specifying their relationships with time, their rates of change, and the conditions governing their movement.
:::

### Integration in Dynamics

Differentiation and integration are two closely related mathematical operations.

Differentiation determines the rate of change of a function, whereas integration allows us to recover a function from its known derivative.

For example, consider:

$$
H(t)=2t^{1/2}+100
$$

Differentiating with respect to time:

$$
\frac{dH}{dt}
=2\left(\frac{1}{2}\right)t^{-1/2}
$$

Therefore:

$$
\boxed{\frac{dH}{dt}=t^{-1/2}}
$$

Suppose we know only the rate of change:

$$
\frac{dH}{dt}=t^{-1/2}
$$

We can recover the original function through integration:

$$
H(t)=\int t^{-1/2}\,dt
$$

Using the power rule:

$$
H(t)=2t^{1/2}+C
$$

Thus:

$$
\boxed{H(t)=2\sqrt{t}+C}
$$

:::important
In dynamic economics, the rate of change of a variable is often known, but its actual time path is unknown. Integration helps recover the original function and determine how the variable evolves over time.
:::

### Example: Population Growth

Suppose the rate of change of population is given by:

$$
\frac{dH}{dt}=t^{-1/2}, \qquad t>0
$$

Where $H(t)$ represents population at time $t$.

We want to determine the population function.

#### Step 1: Integrate the Rate of Change

$$
H(t)=\int t^{-1/2}\,dt
$$

Applying the power rule:

$$
H(t)=\frac{t^{-1/2+1}}{-1/2+1}+C
$$

Simplifying:

$$
H(t)=2t^{1/2}+C
$$

Therefore:

$$
\boxed{H(t)=2\sqrt{t}+C}
$$

#### Step 2: Interpret the General Solution

The constant $C$ represents the initial population level when the time origin is $t=0$.

The general solution represents a family of possible population paths.

For example:

$$
H_1(t)=2\sqrt{t}+50
$$

$$
H_2(t)=2\sqrt{t}+100
$$

$$
H_3(t)=2\sqrt{t}+200
$$

All three functions have the same rate of change:

$$
\frac{dH}{dt}=t^{-1/2}
$$

However, they represent different initial population levels.

#### Step 3: Apply the Initial Condition

Suppose the initial population is 100:

$$
H(0)=100
$$

Substituting into the general solution:

$$
100=2\sqrt{0}+C
$$

Therefore:

$$
C=100
$$

The particular solution becomes:

$$
\boxed{H(t)=2\sqrt{t}+100}
$$

#### Step 4: Calculate Population at Different Times

At $t=0$:

$$
H(0)=2\sqrt{0}+100=100
$$

At $t=1$:

$$
H(1)=2\sqrt{1}+100=102
$$

At $t=4$:

$$
H(4)=2\sqrt{4}+100=104
$$

| Time $t$ | Population $H(t)$ |
|---:|---:|
| 0 | 100 |
| 1 | 102 |
| 4 | 104 |

:::note
The population increases over time, but its growth rate decreases because $t^{-1/2}$ becomes smaller as $t$ increases.
:::

### Why the Derivative Alone Isn't Enough

A derivative describes the rate of change of a variable, not its actual value.

For example, knowing that a population increases at a particular rate does not tell us the total population unless we also know its initial value.

Consider:

$$
\frac{dH}{dt}=t^{-1/2}
$$

This equation tells us how rapidly the population changes over time. However, it does not independently identify the population level.

To determine the actual population path, we must integrate:

$$
H(t)=2\sqrt{t}+C
$$

We then use an initial condition to determine $C$.

::::comparison
:::compare{title="Derivative"}

$$
\frac{dH}{dt}
$$

Describes the rate at which population changes.
:::
:::compare{title="Integral"}

$$
H(t)=\int\frac{dH}{dt}\,dt
$$

Recovers the population function and its time path.
:::
::::

:::important
Dynamic economic analysis generally requires the complete path of a variable rather than merely its rate of change. Initial or boundary conditions are therefore essential for identifying a unique solution.
:::

### Another Example: Investment Dynamics

Capital accumulation is an important application of dynamic analysis in economics.

The change in capital stock depends on investment and depreciation.

The general capital accumulation equation is:

$$
\frac{dK}{dt}=I-\delta K
$$

Where:

- $K$ = Capital stock.
- $I$ = Investment per unit of time.
- $\delta$ = Depreciation rate.
- $\delta K$ = Depreciation of existing capital.

Suppose:

$$
I=50,\qquad \delta=0.1
$$

The equation becomes:

$$
\frac{dK}{dt}=50-0.1K
$$

Rearranging:

$$
\frac{dK}{50-0.1K}=dt
$$

Integrating both sides:

$$
\int\frac{dK}{50-0.1K}=\int dt
$$

Therefore:

$$
-10\ln|50-0.1K|=t+C
$$

Rearranging and simplifying:

$$
50-0.1K=Ae^{-0.1t}
$$

Hence:

$$
K(t)=500+Be^{-0.1t}
$$

Applying the initial condition $K(0)=K_0$:

$$
K_0=500+B
$$

Thus:

$$
B=K_0-500
$$

The final solution is:

$$
\boxed{K(t)=500+(K_0-500)e^{-0.1t}}
$$

#### Economic Interpretation

**1. Long-run Capital Stock**

As time approaches infinity:

$$
\lim_{t\to\infty}e^{-0.1t}=0
$$

Therefore:

$$
\boxed{\lim_{t\to\infty}K(t)=500}
$$

The long-run equilibrium capital stock is 500.

**2. Speed of Adjustment**

The exponential term $e^{-0.1t}$ determines how quickly capital stock approaches its equilibrium.

A higher depreciation rate, holding investment constant, produces faster adjustment toward the steady state.

**3. Stability**

If initial capital stock is above 500, it gradually decreases toward 500. If it is below 500, it increases toward 500.

:::important
The equilibrium capital stock is determined by setting the rate of change equal to zero:

$$
50-0.1K^*=0
$$

$$
\boxed{K^*=500}
$$

This equilibrium is stable because deviations from it gradually disappear over time.
:::

#### Summary of Introduction to Dynamics

| Concept | Main Idea |
|---|---|
| Statics | Studies equilibrium values |
| Comparative statics | Compares equilibrium positions |
| Dynamics | Studies changes over time |
| Differentiation | Determines rates of change |
| Integration | Recovers the original function |
| Initial condition | Determines the integration constant |
| Differential equation | Describes relationships involving rates of change |

:::note
**Central Idea:** Dynamic economics studies how economic variables evolve over time. Differentiation describes their rates of change, while integration helps recover their complete time paths.
:::

## The Nature and Rules of Integration

### Integration as the Reverse of Differentiation

Integration is a mathematical operation that reverses differentiation. It is used to recover an original function when its derivative is known.

Suppose:

$$
F(x)=x^3+5
$$

Differentiating:

$$
\frac{dF(x)}{dx}=3x^2
$$

Integration reverses this operation:

$$
\int 3x^2\,dx=x^3+C
$$

Thus, integration allows us to recover a function from its derivative.

:::definition
**Integration:** Integration is the mathematical process of finding an antiderivative of a given function. It reverses differentiation and is used to recover the original function from its rate of change.
:::

#### Basic Terminology

Consider the expression:

$$
\int f(x)\,dx=F(x)+C
$$

Each part has a specific meaning:

| Symbol | Name | Meaning |
|---|---|---|
| $\int$ | Integral sign | Indicates integration |
| $f(x)$ | Integrand | Function being integrated |
| $dx$ | Differential | Indicates integration with respect to $x$ |
| $F(x)$ | Antiderivative | Function whose derivative is $f(x)$ |
| $C$ | Integration constant | Arbitrary constant added to the result |

:::note
An antiderivative is not necessarily unique. If the derivative of two functions is identical, their difference is a constant. This is why every indefinite integral includes an arbitrary constant of integration.
:::

#### Integration as the Reverse Process

::::flowchart
:::step
**Original Function**

$$
F(x)
$$
:::
:::step
**Differentiation**

$$
\frac{dF(x)}{dx}=f(x)
$$
:::
:::step
**Integration**

$$
\int f(x)\,dx
$$
:::
:::step
**Recovered Function**

$$
F(x)+C
$$
:::
::::

### Notation: Indefinite Integration

The standard mathematical notation for indefinite integration is:

$$
\boxed{\int f(x)\,dx=F(x)+C}
$$

The integral sign $\int$ is an elongated form of the letter S, representing the idea of summation.

The notation indicates that we want to find an antiderivative of $f(x)$ with respect to $x$.

For example:

$$
\int 4x^3\,dx=x^4+C
$$

The result is verified by differentiation:

$$
\frac{d}{dx}(x^4+C)=4x^3
$$

Therefore, the integration is correct.

### Indefinite vs. Definite Integrals

Integration is commonly divided into two main categories: indefinite integration and definite integration.

::::comparison
:::compare{title="Indefinite Integral"}

An indefinite integral produces a general function containing an arbitrary constant.

$$
\int f(x)\,dx=F(x)+C
$$

**Example:**

$$
\int 2x\,dx=x^2+C
$$
:::
:::compare{title="Definite Integral"}

A definite integral produces a numerical value over a specified interval.

$$
\int_a^b f(x)\,dx
$$

**Example:**

$$
\int_0^2 2x\,dx=4
$$
:::
::::

The main differences are:

| Feature | Indefinite Integral | Definite Integral |
|---|---|---|
| Output | Function | Numerical value |
| Limits | No fixed limits | Upper and lower limits |
| Constant $C$ | Included | Not included separately |
| Interpretation | Antiderivative | Accumulated quantity |
| Geometrical meaning | General antiderivative | Signed area under a curve |

:::note
Definite integration will be studied separately where the evaluation of accumulated quantities, areas, and economic applications will be considered.
:::

### Basic Rules of Integration

Integration rules are closely related to differentiation rules. They provide systematic methods for finding antiderivatives without repeatedly applying the definition of integration.

The following rules form the foundation of indefinite integration.

#### Rule I: The Power Rule

The power rule is one of the most frequently used integration rules. It is applied when the integrand contains a variable raised to a constant power.

:::definition
**Power Rule of Integration:** To integrate a power of $x$, increase its exponent by one and divide the expression by the new exponent, provided the original exponent is not equal to $-1$.
:::

The formula is:

$$
\boxed{
\int x^n\,dx=
\frac{x^{n+1}}{n+1}+C
}
$$

Where:

$$
n\neq -1
$$

##### Examples

**Example 1:**

Evaluate:

$$
\int x^3\,dx
$$

Applying the power rule:

$$
=\frac{x^{3+1}}{3+1}+C
$$

$$
\boxed{=\frac{x^4}{4}+C}
$$

**Example 2:**

Evaluate:

$$
\int x\,dx
$$

Since $x=x^1$:

$$
=\frac{x^{1+1}}{1+1}+C
$$

$$
\boxed{=\frac{x^2}{2}+C}
$$

**Example 3:**

Evaluate:

$$
\int 1\,dx
$$

Since $1=x^0$:

$$
=\frac{x^{0+1}}{0+1}+C
$$

$$
\boxed{=x+C}
$$

**Example 4:**

Evaluate:

$$
\int\sqrt{x^3}\,dx
$$

First, express the radical as an exponent:

$$
=\int x^{3/2}\,dx
$$

Applying the power rule:

$$
=\frac{x^{3/2+1}}{3/2+1}+C
$$

$$
=\frac{x^{5/2}}{5/2}+C
$$

Therefore:

$$
\boxed{=\frac{2}{5}x^{5/2}+C}
$$

**Example 5:**

Evaluate:

$$
\int\frac{1}{x^4}\,dx
$$

Rewrite using a negative exponent:

$$
=\int x^{-4}\,dx
$$

Applying the power rule:

$$
=\frac{x^{-3}}{-3}+C
$$

Therefore:

$$
\boxed{=-\frac{1}{3x^3}+C}
$$

:::important
The power rule cannot be applied when $n=-1$, because division by zero would occur. This special case is handled by the logarithmic integration rule.
:::

#### Rule II: Exponential Rule

The exponential rule is used when the integrand contains the exponential function $e^x$.

Since:

$$
\frac{d}{dx}(e^x)=e^x
$$

Its integral is:

$$
\boxed{\int e^x\,dx=e^x+C}
$$

##### Example

Evaluate:

$$
\int 5e^x\,dx
$$

The constant multiple rule allows us to keep 5 outside the integral:

$$
=5\int e^x\,dx
$$

Therefore:

$$
\boxed{=5e^x+C}
$$

#### Rule IIa: Exponential with a Function

When the exponent contains a function of $x$, the integral can be evaluated directly if the derivative of the exponent is also present in the integrand.

The general formula is:

$$
\boxed{
\int f'(x)e^{f(x)}\,dx=e^{f(x)}+C
}
$$

##### Example

Evaluate:

$$
\int 2xe^{x^2}\,dx
$$

Identify the inner function:

$$
f(x)=x^2
$$

Its derivative is:

$$
f'(x)=2x
$$

Since the derivative of the exponent is already present:

$$
\int 2xe^{x^2}\,dx=e^{x^2}+C
$$

Therefore:

$$
\boxed{e^{x^2}+C}
$$

#### Rule III: Logarithmic Rule

The logarithmic rule is used when the integrand contains the reciprocal of the variable.

Since:

$$
\frac{d}{dx}\ln|x|=\frac{1}{x},
\qquad x\neq0
$$

The corresponding integration formula is:

$$
\boxed{
\int\frac{1}{x}\,dx=\ln|x|+C
}
$$

This rule is a special case excluded from the power rule when $n=-1$.

##### Examples

**Example 1:**

Evaluate:

$$
\int\frac{2}{x}\,dx
$$

Taking the constant outside:

$$
=2\int\frac{1}{x}\,dx
$$

Therefore:

$$
\boxed{=2\ln|x|+C}
$$

**Example 2:**

Evaluate:

$$
\int\frac{1}{3x}\,dx
$$

Taking the constant outside:

$$
=\frac{1}{3}\int\frac{1}{x}\,dx
$$

Therefore:

$$
\boxed{=\frac{1}{3}\ln|x|+C}
$$

#### Rule IIIa: Logarithmic with a Function

When the numerator is the derivative of the denominator, the logarithmic rule can be applied directly.

The general formula is:

$$
\boxed{
\int\frac{f'(x)}{f(x)}\,dx
=\ln|f(x)|+C
}
$$

##### Example

Evaluate:

$$
\int\frac{3x^2}{x^3+1}\,dx
$$

**Step 1: Identify the inner function.**

$$
f(x)=x^3+1
$$

**Step 2: Differentiate it.**

$$
f'(x)=3x^2
$$

**Step 3: Apply the logarithmic rule.**

$$
\int\frac{3x^2}{x^3+1}\,dx
=\ln|x^3+1|+C
$$

Therefore:

$$
\boxed{\ln|x^3+1|+C}
$$

### Rules of Operation

In addition to the basic integration rules, several operational properties make integration easier. These properties allow us to separate expressions, extract constants, and transform complicated integrals into simpler forms.

#### Rule IV: Integral of a Sum

The integral of a sum is equal to the sum of the individual integrals.

The formula is:

$$
\boxed{
\int[f(x)+g(x)]\,dx
=
\int f(x)\,dx+\int g(x)\,dx
}
$$

Similarly, subtraction can also be separated:

$$
\int[f(x)-g(x)]\,dx
=
\int f(x)\,dx-\int g(x)\,dx
$$

:::note
This property follows from the linearity of differentiation. Since differentiation distributes over addition and subtraction, integration also allows us to integrate each term separately.
:::

##### Example 1

Evaluate:

$$
\int(x^3+x+1)\,dx
$$

**Step 1: Separate the terms.**

$$
=\int x^3\,dx+\int x\,dx+\int1\,dx
$$

**Step 2: Apply the power rule.**

$$
=\frac{x^4}{4}+\frac{x^2}{2}+x+C
$$

Therefore:

$$
\boxed{
\frac{x^4}{4}+\frac{x^2}{2}+x+C
}
$$

:::important
Every indefinite integral requires one arbitrary constant. If several constants appear during intermediate steps, they can be combined into a single constant $C$ at the end.
:::

##### Example 2

Evaluate:

$$
\int\left(5e^x-\frac{1}{x^2}+\frac{3}{x}\right)\,dx
$$

Where $x\neq0$.

**Step 1: Separate the terms.**

$$
=\int5e^x\,dx-\int x^{-2}\,dx
+\int\frac{3}{x}\,dx
$$

**Step 2: Integrate each term.**

First term:

$$
\int5e^x\,dx=5e^x
$$

Second term:

$$
\int x^{-2}\,dx
=\frac{x^{-1}}{-1}
=-\frac{1}{x}
$$

Therefore:

$$
-\int x^{-2}\,dx=+\frac{1}{x}
$$

Third term:

$$
\int\frac{3}{x}\,dx=3\ln|x|
$$

**Step 3: Combine the results.**

$$
\boxed{
5e^x+\frac{1}{x}+3\ln|x|+C
}
$$

#### Rule V: Constant Multiple Rule

The constant multiple rule states that a constant multiplier can be taken outside the integral.

The formula is:

$$
\boxed{
\int kf(x)\,dx
=
k\int f(x)\,dx
}
$$

Where $k$ is a constant.

For example, numerical values such as 2, $-3$, and $\pi$ can be taken outside the integral.

However, an expression containing the variable $x$ cannot be treated as a constant.

##### Example 1

Evaluate:

$$
\int\left(2e^{2x}+
\frac{14x}{7x^2+5}\right)\,dx
$$

**Step 1: Separate the terms.**

$$
=\int2e^{2x}\,dx
+\int\frac{14x}{7x^2+5}\,dx
$$

**Step 2: Integrate the first term.**

Using the exponential integration formula:

$$
\int e^{ax}\,dx=\frac{1}{a}e^{ax}+C
$$

Therefore:

$$
\int2e^{2x}\,dx
=2\left(\frac{1}{2}e^{2x}\right)
$$

$$
=e^{2x}
$$

**Step 3: Integrate the second term.**

Let:

$$
f(x)=7x^2+5
$$

Then:

$$
f'(x)=14x
$$

Applying the logarithmic rule:

$$
\int\frac{14x}{7x^2+5}\,dx
=\ln|7x^2+5|
$$

Since $7x^2+5$ is always positive:

$$
=\ln(7x^2+5)
$$

**Final Answer:**

$$
\boxed{
e^{2x}+\ln(7x^2+5)+C
}
$$

##### Example 2

Evaluate:

$$
\int[-f(x)]\,dx
$$

Taking the constant $-1$ outside:

$$
=-\int f(x)\,dx
$$

Therefore:

$$
\boxed{-F(x)+C}
$$

Where $F'(x)=f(x)$.

##### Example 3

Evaluate:

$$
\int2x^2\,dx
$$

Taking the constant outside:

$$
=2\int x^2\,dx
$$

Applying the power rule:

$$
=2\left(\frac{x^3}{3}\right)+C
$$

Therefore:

$$
\boxed{\frac{2}{3}x^3+C}
$$

#### Rule VI: Substitution (Change of Variable)

Substitution is a technique used to simplify complicated integrals by replacing an expression inside the integrand with a new variable.

It is particularly useful when the derivative of an inner function appears elsewhere in the integrand.

:::definition
**Substitution Method:** Substitution is an integration technique in which a complicated expression is replaced by a new variable to simplify the integral. It is essentially the reverse of the chain rule of differentiation.
:::

##### The Idea Behind Substitution

Consider:

$$
\int2x(x^2+1)^5\,dx
$$

Expanding the expression would be lengthy. However, we can observe that:

- The inner function is $x^2+1$.
- Its derivative is $2x$.
- The derivative $2x$ is already present in the integral.

Therefore, let:

$$
u=x^2+1
$$

Differentiating:

$$
\frac{du}{dx}=2x
$$

Thus:

$$
du=2x\,dx
$$

The original integral becomes:

$$
\int u^5\,du
$$

This is a simple power-rule integral.

##### Step-by-Step Process

::::flowchart
:::step
**Identify the Inner Function**

Choose a suitable expression and assign it to $u$.
:::
:::step
**Differentiate**

Find its derivative and express it in differential form:

$$
du=u'(x)\,dx
$$
:::
:::step
**Rewrite the Integral**

Replace the original expression with $u$ and $du$.
:::
:::step
**Integrate**

Apply the appropriate integration rule.
:::
:::step
**Substitute Back**

Replace $u$ with the original expression in terms of $x$.
:::
::::

##### Example 1: Polynomial Expression

Evaluate:

$$
\int2x(x^2+1)^5\,dx
$$

**Step 1: Choose the substitution.**

$$
u=x^2+1
$$

**Step 2: Differentiate.**

$$
\frac{du}{dx}=2x
$$

$$
du=2x\,dx
$$

**Step 3: Rewrite the integral.**

$$
\int2x(x^2+1)^5\,dx
=\int u^5\,du
$$

**Step 4: Integrate.**

$$
=\frac{u^6}{6}+C
$$

**Step 5: Substitute back.**

$$
=\frac{(x^2+1)^6}{6}+C
$$

**Final Answer:**

$$
\boxed{
\frac{(x^2+1)^6}{6}+C
}
$$

##### Example 2: Trigonometric Expression

Evaluate:

$$
\int\cos x\sin^4x\,dx
$$

**Step 1: Choose the substitution.**

$$
u=\sin x
$$

**Step 2: Differentiate.**

$$
du=\cos x\,dx
$$

**Step 3: Rewrite the integral.**

$$
=\int u^4\,du
$$

**Step 4: Integrate.**

$$
=\frac{u^5}{5}+C
$$

**Step 5: Substitute back.**

$$
\boxed{
\frac{\sin^5x}{5}+C
}
$$

##### Example 3: Fraction

Evaluate:

$$
\int\frac{2x}{x^2+1}\,dx
$$

**Step 1: Choose the substitution.**

$$
u=x^2+1
$$

**Step 2: Differentiate.**

$$
du=2x\,dx
$$

**Step 3: Rewrite the integral.**

$$
=\int\frac{1}{u}\,du
$$

**Step 4: Apply the logarithmic rule.**

$$
=\ln|u|+C
$$

**Step 5: Substitute back.**

$$
=\ln|x^2+1|+C
$$

Since $x^2+1>0$ for all real $x$:

$$
\boxed{\ln(x^2+1)+C}
$$

##### Example 4: Trigonometric Expression with a Negative Sign

Evaluate:

$$
\int\sin x\cos^2x\,dx
$$

**Step 1: Choose the substitution.**

$$
u=\cos x
$$

**Step 2: Differentiate.**

$$
du=-\sin x\,dx
$$

Therefore:

$$
\sin x\,dx=-du
$$

**Step 3: Rewrite the integral.**

$$
=-\int u^2\,du
$$

**Step 4: Integrate.**

$$
=-\frac{u^3}{3}+C
$$

**Step 5: Substitute back.**

$$
\boxed{-\frac{\cos^3x}{3}+C}
$$

:::warning
Always account for the negative sign when differentiating trigonometric functions. For example, the derivative of $\cos x$ is $-\sin x$, not $+\sin x$.
:::

#### Rule VII: Integration by Parts

Integration by parts is a technique used to integrate the product of two functions. It is particularly useful when direct integration or substitution does not simplify the expression.

The method is derived from the product rule of differentiation.

The product rule states:

$$
\frac{d}{dx}(uv)
=u\frac{dv}{dx}+v\frac{du}{dx}
$$

Rearranging and integrating:

$$
\boxed{
\int u\,dv=uv-\int v\,du
}
$$

Where:

| Symbol | Meaning |
|---|---|
| $u$ | Function selected for differentiation |
| $dv$ | Function selected for integration |
| $du$ | Derivative of $u$ |
| $v$ | Integral of $dv$ |

##### Choosing $u$: The ILATE Rule

Selecting the correct function as $u$ is important because a suitable choice makes the remaining integral easier to solve.

The ILATE rule provides a general priority order for selecting $u$.

$$
\boxed{I>L>A>T>E}
$$

| Letter | Function Type | Examples |
|---|---|---|
| I | Inverse Trigonometric | $\sin^{-1}x,\tan^{-1}x$ |
| L | Logarithmic | $\ln x,\log x$ |
| A | Algebraic | $x,x^2,x^3$ |
| T | Trigonometric | $\sin x,\cos x$ |
| E | Exponential | $e^x,2^x$ |

:::note
ILATE is a useful selection guideline rather than an absolute mathematical law. The best choice of $u$ is the one that makes the remaining integral simpler.
:::

##### Example: Choosing $u$

Consider:

$$
\int xe^x\,dx
$$

The integrand contains two functions:

- $x$: Algebraic (A).
- $e^x$: Exponential (E).

According to ILATE:

$$
A>E
$$

Therefore, choose:

$$
u=x,\qquad dv=e^x\,dx
$$

##### Example 1: Algebraic and Exponential Functions

Evaluate:

$$
\int xe^x\,dx
$$

**Step 1: Choose $u$ and $dv$.**

$$
u=x,\qquad dv=e^x\,dx
$$

**Step 2: Differentiate $u$.**

$$
du=dx
$$

**Step 3: Integrate $dv$.**

$$
v=\int e^x\,dx=e^x
$$

**Step 4: Apply the integration-by-parts formula.**

$$
\int u\,dv=uv-\int v\,du
$$

Substituting:

$$
=xe^x-\int e^x\,dx
$$

$$
=xe^x-e^x+C
$$

**Final Answer:**

$$
\boxed{e^x(x-1)+C}
$$

##### Example 2: Logarithmic Function

Evaluate:

$$
\int\ln x\,dx
$$

Although the integral contains only one function, it can be treated as the product:

$$
\int(\ln x)(1)\,dx
$$

**Step 1: Choose $u$ and $dv$.**

$$
u=\ln x,\qquad dv=dx
$$

**Step 2: Differentiate $u$.**

$$
du=\frac{1}{x}\,dx
$$

**Step 3: Integrate $dv$.**

$$
v=x
$$

**Step 4: Apply the formula.**

$$
\int\ln x\,dx
=x\ln x-\int x\left(\frac{1}{x}\right)\,dx
$$

Simplifying:

$$
=x\ln x-\int1\,dx
$$

Therefore:

$$
\boxed{x\ln x-x+C}
$$

For real-valued integration, the formula is valid on intervals where $x>0$.

### Verification of Integration Results

One of the most effective ways to check an indefinite integral is to differentiate the answer.

If:

$$
\int f(x)\,dx=F(x)+C
$$

Then the result must satisfy:

$$
\boxed{F'(x)=f(x)}
$$

For example, consider:

$$
\int xe^x\,dx=e^x(x-1)+C
$$

Differentiating the right-hand side:

$$
\frac{d}{dx}[e^x(x-1)]
$$

Applying the product rule:

$$
=e^x(x-1)+e^x
$$

Simplifying:

$$
=xe^x
$$

This matches the original integrand. Therefore, the result is correct.

:::important
Always verify integration results by differentiation whenever possible. This helps identify errors involving exponents, signs, coefficients, and constants.
:::

### Summary: Nature and Rules of Integration

| Rule | Name | Main Formula |
|---|---|---|
| I | Power Rule | $\int x^n dx=\frac{x^{n+1}}{n+1}+C$ |
| II | Exponential Rule | $\int e^x dx=e^x+C$ |
| IIa | Exponential with a Function | $\int f'e^f dx=e^f+C$ |
| III | Logarithmic Rule | $\int\frac{1}{x}dx=\ln|x|+C$ |
| IIIa | Logarithmic with a Function | $\int\frac{f'}{f}dx=\ln|f|+C$ |
| IV | Integral of a Sum | $\int(f+g)dx=\int fdx+\int gdx$ |
| V | Constant Multiple Rule | $\int kf(x)dx=k\int f(x)dx$ |
| VI | Substitution | Reverse of the chain rule |
| VII | Integration by Parts | $\int u\,dv=uv-\int v\,du$ |

:::note
**Central Idea:** Integration is the reverse of differentiation. Its basic rules provide methods for recovering original functions, simplifying mathematical expressions, and solving problems involving economic variables and their rates of change.
:::