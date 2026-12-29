import { useEffect, useMemo, useState } from "react";
import katex from "katex";
import "katex/dist/katex.min.css";
import "../styles/study-tools-polish.css";
import {
  BookOpen,
  Calculator,
  ChartNoAxesCombined,
  GraduationCap,
  FileText,
  NotebookPen,
  Plus,
  Trash2,
  Search,
  Copy,
  RotateCcw,
  Clock3,
  Hash,
  AlignLeft,
  Save,
  X,
} from "lucide-react";

type ToolTab = "economics" | "research" | "gpa" | "text" | "notes";

type Course = {
  id: number;
  name: string;
  credits: string;
  obtainedMarks: string;
  totalMarks: string;
};

type Semester = {
  semester: number;
  courses: Course[];
};

type Note = {
  id: number;
  title: string;
  content: string;
  updatedAt: string;
};

const STORAGE = {
  courses: "study-hub-gpa-semesters-v2",
  notes: "study-hub-research-notes-v1",
};

function readStored<T,>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;

  try {
    const value = localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

const panelStyle: React.CSSProperties = {
  background: "var(--surface)",
  border: "1px solid var(--border)",
  borderRadius: 15,
  padding: 22,
  minWidth: 0,
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  minWidth: 0,
  boxSizing: "border-box",
  padding: "11px 12px",
  border: "1px solid var(--border)",
  borderRadius: 9,
  background: "var(--surface)",
  color: "var(--text-primary)",
  fontSize: 14,
  outlineColor: "var(--primary)",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  marginBottom: 7,
  color: "var(--text-secondary)",
  fontSize: 12,
  fontWeight: 650,
};

const primaryButton: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 8,
  padding: "11px 15px",
  border: "1px solid var(--primary)",
  borderRadius: 9,
  background: "var(--primary)",
  color: "#fff",
  fontSize: 13,
  fontWeight: 700,
  cursor: "pointer",
};

const secondaryButton: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 7,
  padding: "10px 13px",
  border: "1px solid var(--border)",
  borderRadius: 9,
  background: "var(--surface)",
  color: "var(--text-primary)",
  fontSize: 13,
  cursor: "pointer",
};

function Field({
  label,
  value,
  onChange,
  min = "0",
  step = "any",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  min?: string;
  step?: string;
}) {
  return (
    <label style={{ display: "block", minWidth: 0 }}>
      <span style={labelStyle}>{label}</span>
      <input
        type="number"
        value={value}
        min={min}
        step={step}
        onChange={(e) => onChange(e.target.value)}
        style={inputStyle}
      />
    </label>
  );
}

function SectionIntro({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div style={{ marginBottom: 19 }}>
      <h2 style={{ fontSize: 21, margin: "0 0 7px" }}>{title}</h2>
      <p
        style={{
          color: "var(--text-secondary)",
          fontSize: 13,
          lineHeight: 1.65,
          margin: 0,
        }}
      >
        {description}
      </p>
    </div>
  );
}

function ResultCard({
  label,
  value,
  detail,
}: {
  label: string;
  value: string;
  detail?: string;
}) {
  return (
    <div
      style={{
        padding: "16px 17px",
        border: "1px solid var(--border)",
        borderRadius: 11,
        background: "var(--surface-secondary)",
        minWidth: 0,
      }}
    >
      <div
        style={{
          color: "var(--text-secondary)",
          fontSize: 12,
          marginBottom: 7,
        }}
      >
        {label}
      </div>

      <div
        style={{
          color: "var(--primary)",
          fontSize: 23,
          fontWeight: 750,
          overflowWrap: "anywhere",
        }}
      >
        {value}
      </div>

      {detail && (
        <div
          style={{
            color: "var(--text-secondary)",
            fontSize: 11,
            marginTop: 5,
          }}
        >
          {detail}
        </div>
      )}
    </div>
  );
}

/* =========================================
   1. ECONOMICS CALCULATOR
========================================= */

type EconField = { key: string; label: string; initial: string };
type EconTool = {
  id: string;
  title: string;
  category: string;
  description: string;
  formula: string;
  fields: EconField[];
  calculate: (v: Record<string, number>) => { value: string; detail: string };
};

const economicsTools: EconTool[] = [
  {
    id: "inflation", title: "Inflation Rate", category: "Macroeconomics",
    description: "Measure the percentage change in the price index between two periods.",
    formula: "\\text{Inflation Rate} = \\frac{\\text{Current CPI} - \\text{Previous CPI}}{\\text{Previous CPI}} \\times 100",
    fields: [{key:"previous",label:"Previous CPI",initial:"100"},{key:"current",label:"Current CPI",initial:"115"}],
    calculate:v=>({value:`${((v.current-v.previous)/v.previous*100).toFixed(4)}%`,detail:"Prices increased or decreased by this percentage relative to the previous period."})
  },
  {
    id: "gdp", title: "GDP Growth Rate", category: "Macroeconomics",
    description: "Calculate the percentage change in GDP between two periods.",
    formula: "\\text{GDP Growth} = \\frac{\\text{Current GDP} - \\text{Previous GDP}}{\\text{Previous GDP}} \\times 100",
    fields: [{key:"previous",label:"Previous GDP",initial:"250"},{key:"current",label:"Current GDP",initial:"275"}],
    calculate:v=>({value:`${((v.current-v.previous)/v.previous*100).toFixed(4)}%`,detail:"Positive growth indicates an increase in measured output; negative growth indicates a contraction."})
  },
  {
    id: "realgdp", title: "Real GDP", category: "Macroeconomics",
    description: "Convert nominal GDP into real GDP using the GDP deflator.",
    formula: "\\text{Real GDP} = \\frac{\\text{Nominal GDP}}{\\text{GDP Deflator}/100}",
    fields: [{key:"nominal",label:"Nominal GDP",initial:"500"},{key:"deflator",label:"GDP Deflator",initial:"125"}],
    calculate:v=>({value:v.nominal/(v.deflator/100)+"",detail:"Real GDP is expressed at the prices of the deflator's base year."})
  },
  {
    id: "unemployment", title: "Unemployment Rate", category: "Macroeconomics",
    description: "Calculate unemployed people as a share of the labour force.",
    formula: "\\text{Unemployment Rate} = \\frac{\\text{Unemployed}}{\\text{Labour Force}} \\times 100",
    fields: [{key:"unemployed",label:"Number unemployed",initial:"5"},{key:"labour",label:"Labour force",initial:"100"}],
    calculate:v=>({value:`${v.unemployed/v.labour*100}%`,detail:"Share of the labour force that is unemployed."})
  },
  {
    id: "demand", title: "Price Elasticity of Demand", category: "Microeconomics",
    description: "Use the midpoint method to estimate quantity responsiveness to a price change.",
    formula: "E_d = \\frac{\\%\\Delta Q_d\\;(\\text{midpoint})}{\\%\\Delta P\\;(\\text{midpoint})}",
    fields: [{key:"q1",label:"Original quantity",initial:"100"},{key:"q2",label:"New quantity",initial:"80"},{key:"p1",label:"Original price",initial:"10"},{key:"p2",label:"New price",initial:"12"}],
    calculate:v=>{const e=((v.q2-v.q1)/((v.q2+v.q1)/2))/((v.p2-v.p1)/((v.p2+v.p1)/2));return {value:e.toFixed(4),detail:`Absolute elasticity: ${Math.abs(e).toFixed(4)} — ${Math.abs(e)>1?"elastic":Math.abs(e)<1?"inelastic":"unit elastic"} demand.`}}
  },
  {
    id: "supply", title: "Price Elasticity of Supply", category: "Microeconomics",
    description: "Measure the responsiveness of quantity supplied to a price change.",
    formula: "E_s = \\frac{\\%\\Delta Q_s\\;(\\text{midpoint})}{\\%\\Delta P\\;(\\text{midpoint})}",
    fields: [{key:"q1",label:"Original quantity supplied",initial:"50"},{key:"q2",label:"New quantity supplied",initial:"70"},{key:"p1",label:"Original price",initial:"10"},{key:"p2",label:"New price",initial:"12"}],
    calculate:v=>{const e=((v.q2-v.q1)/((v.q2+v.q1)/2))/((v.p2-v.p1)/((v.p2+v.p1)/2));return {value:e.toFixed(4),detail:`Supply is ${e>1?"elastic":e<1?"inelastic":"unit elastic"} over the measured range.`}}
  },
  {
    id: "income", title: "Income Elasticity of Demand", category: "Microeconomics",
    description: "Estimate how quantity demanded responds to a change in consumer income.",
    formula: "E_y = \\frac{\\%\\Delta Q_d\\;(\\text{midpoint})}{\\%\\Delta Y\\;(\\text{midpoint})}",
    fields: [{key:"q1",label:"Original quantity",initial:"100"},{key:"q2",label:"New quantity",initial:"120"},{key:"y1",label:"Original income",initial:"1000"},{key:"y2",label:"New income",initial:"1200"}],
    calculate:v=>{const e=((v.q2-v.q1)/((v.q2+v.q1)/2))/((v.y2-v.y1)/((v.y2+v.y1)/2));return {value:e.toFixed(4),detail:e<0?"Inferior good (negative income elasticity).":e>1?"Normal luxury good (elastic to income).":e>0?"Normal necessity (positive income elasticity).":"Zero income responsiveness."}}
  },
  {
    id: "cross", title: "Cross Elasticity of Demand", category: "Microeconomics",
    description: "Measure how demand for one good responds to a price change in another good.",
    formula: "E_{xy} = \\frac{\\%\\Delta Q_x\\;(\\text{midpoint})}{\\%\\Delta P_y\\;(\\text{midpoint})}",
    fields: [{key:"q1",label:"Original quantity of Good X",initial:"100"},{key:"q2",label:"New quantity of Good X",initial:"120"},{key:"p1",label:"Original price of Good Y",initial:"10"},{key:"p2",label:"New price of Good Y",initial:"12"}],
    calculate:v=>{const e=((v.q2-v.q1)/((v.q2+v.q1)/2))/((v.p2-v.p1)/((v.p2+v.p1)/2));return {value:e.toFixed(4),detail:e>0?"Positive: goods are substitutes.":e<0?"Negative: goods are complements.":"Zero cross-price responsiveness."}}
  },
  {
    id: "cost", title: "Marginal Cost & Average Cost", category: "Production & Cost",
    description: "Calculate marginal cost between two output levels and average cost at the current output.",
    formula: "MC = \\frac{\\Delta TC}{\\Delta Q},\\qquad AC = \\frac{TC}{Q}",
    fields: [{key:"tc1",label:"Previous total cost",initial:"500"},{key:"tc2",label:"Current total cost",initial:"650"},{key:"q1",label:"Previous output",initial:"10"},{key:"q2",label:"Current output",initial:"15"}],
    calculate:v=>({value:`MC: ${((v.tc2-v.tc1)/(v.q2-v.q1)).toFixed(4)}  |  AC: ${(v.tc2/v.q2).toFixed(4)}`,detail:"Marginal cost is the additional cost per additional unit; average cost is total cost per current unit."})
  },
  {
    id: "profit", title: "Profit & Break-even Analysis", category: "Production & Cost",
    description: "Calculate total profit and break-even output using constant unit price and variable cost.",
    formula: "\\pi = (P-AVC)Q-FC,\\qquad Q_{BE}=\\frac{FC}{P-AVC}",
    fields: [{key:"price",label:"Selling price per unit",initial:"50"},{key:"variable",label:"Variable cost per unit",initial:"30"},{key:"fixed",label:"Total fixed cost",initial:"1000"},{key:"quantity",label:"Units sold",initial:"80"}],
    calculate:v=>({value:`Profit: ${((v.price-v.variable)*v.quantity-v.fixed).toFixed(2)}  |  Break-even: ${(v.fixed/(v.price-v.variable)).toFixed(2)} units`,detail:"Assumes constant selling price and variable cost per unit, with no capacity constraints."})
  },
  {
    id: "cobb", title: "Cobb-Douglas Production Function", category: "Production & Cost",
    description: "Estimate output from a Cobb-Douglas production function.",
    formula: "Q = A K^{\\alpha}L^{\\beta}",
    fields: [{key:"a",label:"Technology parameter (A)",initial:"1"},{key:"k",label:"Capital (K)",initial:"100"},{key:"l",label:"Labour (L)",initial:"50"},{key:"alpha",label:"Capital elasticity (α)",initial:"0.3"},{key:"beta",label:"Labour elasticity (β)",initial:"0.7"}],
    calculate:v=>{const q=v.a*Math.pow(v.k,v.alpha)*Math.pow(v.l,v.beta);const r=v.alpha+v.beta;return {value:q.toFixed(4),detail:`Returns to scale: ${Math.abs(r-1)<1e-8?"constant":r>1?"increasing":"decreasing"} (α + β = ${r.toFixed(4)}).`}}
  },
  {
    id: "multiplier", title: "Keynesian Multiplier", category: "Macroeconomics",
    description: "Calculate the simple expenditure multiplier from the marginal propensity to consume.",
    formula: "k = \\frac{1}{1-MPC}",
    fields: [{key:"mpc",label:"Marginal propensity to consume (0 to 1)",initial:"0.8"}],
    calculate:v=>({value:(1/(1-v.mpc)).toFixed(4),detail:"A one-unit autonomous spending change produces this multiple change in equilibrium income in the simple model."})
  },
  {
    id: "consumption", title: "Consumption & Saving Function", category: "Macroeconomics",
    description: "Calculate consumption and saving from autonomous consumption, MPC and disposable income.",
    formula: "C = a + MPC\\cdot Y_d,\\qquad S=Y_d-C",
    fields: [{key:"a",label:"Autonomous consumption (a)",initial:"100"},{key:"mpc",label:"MPC (0 to 1)",initial:"0.8"},{key:"yd",label:"Disposable income (Yd)",initial:"1000"}],
    calculate:v=>{const c=v.a+v.mpc*v.yd;return {value:`Consumption: ${c.toFixed(2)}  |  Saving: ${(v.yd-c).toFixed(2)}`,detail:"Saving is disposable income minus consumption; it may be negative if consumption exceeds income."}}
  },
  {
    id: "percapita", title: "GDP per Capita", category: "Macroeconomics",
    description: "Calculate average GDP per person.",
    formula: "\\text{GDP per capita}=\\frac{GDP}{\\text{Population}}",
    fields: [{key:"gdp",label:"GDP",initial:"1000000"},{key:"population",label:"Population",initial:"50000"}],
    calculate:v=>({value:(v.gdp/v.population).toFixed(4),detail:"An average output measure; it does not show how income is distributed."})
  },
  {
    id: "national", title: "National Income (NNP at Factor Cost)", category: "Macroeconomics",
    description: "Estimate national income from GDP using net factor income, depreciation and net indirect taxes.",
    formula: "NNP_{FC}=GDP+NFIA- D-NIT",
    fields: [{key:"gdp",label:"GDP at market prices",initial:"10000"},{key:"nfia",label:"Net factor income from abroad (NFIA)",initial:"200"},{key:"dep",label:"Depreciation",initial:"500"},{key:"nit",label:"Net indirect taxes",initial:"300"}],
    calculate:v=>({value:(v.gdp+v.nfia-v.dep-v.nit).toFixed(4),detail:"Net indirect taxes = indirect taxes minus subsidies. Check that all inputs use the same currency and period."})
  },
  {
    id: "tot", title: "Terms of Trade", category: "International Economics",
    description: "Calculate the net barter terms of trade from export and import price indices.",
    formula: "ToT=\\frac{\\text{Export Price Index}}{\\text{Import Price Index}}\\times 100",
    fields: [{key:"export",label:"Export price index",initial:"120"},{key:"import",label:"Import price index",initial:"100"}],
    calculate:v=>({value:`${(v.export/v.import*100).toFixed(4)}`,detail:"Above 100 means export prices have risen relative to import prices compared with the index base."})
  },
  {
    id: "comparative", title: "Comparative Advantage", category: "International Economics",
    description: "Compare opportunity costs using output per worker-hour for two goods in two countries.",
    formula: "OC_X=\\frac{\\text{Productivity of }Y}{\\text{Productivity of }X}",
    fields: [{key:"ax",label:"Country A: units of Good X per hour",initial:"10"},{key:"ay",label:"Country A: units of Good Y per hour",initial:"20"},{key:"bx",label:"Country B: units of Good X per hour",initial:"6"},{key:"by",label:"Country B: units of Good Y per hour",initial:"18"}],
    calculate:v=>{const a=v.ay/v.ax,b=v.by/v.bx;return {value:`Good X: ${a<b?"Country A":"Country B"}  |  Good Y: ${a<b?"Country B":"Country A"}`,detail:`Opportunity cost of X: Country A ${a.toFixed(4)} Y; Country B ${b.toFixed(4)} Y per unit of X.`}}
  },
];

function EconomicsCalculator() {
  const [mode, setMode] = useState("inflation");
  const active = economicsTools.find((tool) => tool.id === mode) ?? economicsTools[0];
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(economicsTools.flatMap((tool) => tool.fields.map((field) => [field.key, field.initial])))
  );
  const update = (key: string, value: string) => setValues((current) => ({ ...current, [key]: value }));
  const numbers = Object.fromEntries(active.fields.map((field) => [field.key, Number(values[field.key])])) as Record<string, number>;
  const empty = active.fields.some((field) => values[field.key]?.trim() === "");
  const invalid = active.fields.some((field) => !Number.isFinite(numbers[field.key]));
  const invalidDomain =
    (["inflation","gdp"].includes(mode) && numbers.previous <= 0) ||
    (mode === "realgdp" && numbers.deflator <= 0) ||
    (mode === "unemployment" && (numbers.labour <= 0 || numbers.unemployed < 0 || numbers.unemployed > numbers.labour)) ||
    (["demand","supply","income","cross"].includes(mode) && (numbers.q1 + numbers.q2 <= 0 || numbers.p1 + numbers.p2 <= 0 || numbers.p1 === numbers.p2 || (mode === "income" && numbers.y1 + numbers.y2 <= 0) || (mode === "demand" && numbers.q1 + numbers.q2 <= 0))) ||
    (mode === "cost" && (numbers.q2 <= numbers.q1 || numbers.q2 <= 0)) ||
    (mode === "profit" && (numbers.price <= numbers.variable || numbers.fixed < 0 || numbers.quantity < 0)) ||
    (mode === "cobb" && (numbers.a <= 0 || numbers.k <= 0 || numbers.l <= 0 || numbers.alpha < 0 || numbers.beta < 0)) ||
    (["multiplier","consumption"].includes(mode) && (numbers.mpc < 0 || numbers.mpc >= 1)) ||
    (mode === "percapita" && numbers.population <= 0) ||
    (mode === "tot" && (numbers.import <= 0 || numbers.export < 0)) ||
    (mode === "comparative" && Object.values(numbers).some((value) => value <= 0));
  let result: { value: string; detail: string } | null = null;
  let error = "";
  if (!empty && !invalid && !invalidDomain) {
    try { result = active.calculate(numbers); } catch { error = "These values could not be calculated. Check the inputs."; }
  } else if (invalidDomain) {
    error = "Please check the input constraints: denominators and quantities must be valid, and MPC must be between 0 and 1.";
  } else if (invalid) {
    error = "Enter valid numeric values in all fields.";
  }

  const categories = [...new Set(economicsTools.map((tool) => tool.category))];
  return (
    <section>
      <SectionIntro
        title="Economics Calculator"
        description="A collection of economics formulas for macroeconomics, microeconomics, production, and international trade. Select a tool to see its inputs, formula, and worked result."
      />
      <div style={panelStyle}>
        <label style={{ display: "block", maxWidth: 520, marginBottom: 20 }}>
          <span style={labelStyle}>Select calculator</span>
          <select value={mode} onChange={(e) => setMode(e.target.value)} style={inputStyle}>
            {categories.map((category) => (
              <optgroup key={category} label={category}>
                {economicsTools.filter((tool) => tool.category === category).map((tool) => (
                  <option key={tool.id} value={tool.id}>{tool.title}</option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>
        <div style={{ color: "var(--text-secondary)", fontSize: 12, lineHeight: 1.6, marginBottom: 16 }}>
          {active.description}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 210px), 1fr))", gap: 14 }}>
          {active.fields.map((field) => (
            <Field key={`${mode}-${field.key}`} label={field.label} value={values[field.key] ?? field.initial} onChange={(value) => update(field.key, value)} />
          ))}
        </div>
        <div style={{ marginTop: 22, padding: 15, borderRadius: 10, background: "var(--surface-secondary)" }}>
          <div style={{ fontSize: 11, color: "var(--text-secondary)", fontWeight: 700, marginBottom: 6 }}>FORMULA</div>
          <div
            className="economics-formula-display"
            dangerouslySetInnerHTML={{
              __html: katex.renderToString(active.formula, {
                throwOnError: false,
                displayMode: true,
                strict: "ignore",
              }),
            }}
          />
        </div>
        <div style={{ marginTop: 16 }}>
          {result ? <ResultCard label={active.title} value={result.value} detail={result.detail} /> : <p style={{ color: "#d97706", fontSize: 13 }}>{error || "Enter values to calculate the result."}</p>}
        </div>
        <button type="button" onClick={() => setValues((current) => ({ ...current, ...Object.fromEntries(active.fields.map((field) => [field.key, field.initial])) }))} style={{ ...secondaryButton, marginTop: 14 }}>
          <RotateCcw size={14} /> Reset inputs
        </button>
      </div>
    </section>
  );
}

/* =========================================
   2. RESEARCH CALCULATOR
========================================= */

function ResearchCalculator() {
  const [raw, setRaw] = useState("12, 15, 18, 20, 25, 30");
  const [sample, setSample] = useState(true);

  const numbers = useMemo(
    () =>
      raw
        .split(/[\s,;]+/)
        .map((item) => item.trim())
        .filter(Boolean)
        .map(Number)
        .filter(Number.isFinite),
    [raw]
  );

  const sorted = [...numbers].sort((a, b) => a - b);
  const count = numbers.length;
  const sum = numbers.reduce((total, value) => total + value, 0);
  const mean = count ? sum / count : 0;

  const median = count
    ? count % 2
      ? sorted[Math.floor(count / 2)]
      : (sorted[count / 2 - 1] + sorted[count / 2]) / 2
    : 0;

  const variance =
    count > (sample ? 1 : 0)
      ? numbers.reduce(
          (total, value) => total + (value - mean) ** 2,
          0
        ) / (count - (sample ? 1 : 0))
      : 0;

  const sd = Math.sqrt(variance);

  const invalidTokens = raw
    .split(/[\s,;]+/)
    .map((item) => item.trim())
    .filter(Boolean)
    .filter((item) => !Number.isFinite(Number(item)));

  return (
    <section>
      <SectionIntro
        title="Research Calculator"
        description="Enter a numeric dataset to calculate descriptive statistics. Separate values with commas, spaces, semicolons or new lines."
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
          gap: 16,
        }}
      >
        <div style={panelStyle}>
          <label>
            <span style={labelStyle}>Dataset</span>

            <textarea
              value={raw}
              onChange={(e) => setRaw(e.target.value)}
              rows={7}
              placeholder="e.g. 12, 15, 18, 20"
              style={{
                ...inputStyle,
                resize: "vertical",
                lineHeight: 1.6,
              }}
            />
          </label>

          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: 9,
              marginTop: 15,
              fontSize: 13,
              color: "var(--text-secondary)",
            }}
          >
            <input
              type="checkbox"
              checked={sample}
              onChange={(e) => setSample(e.target.checked)}
            />
            Use sample standard deviation (n − 1)
          </label>

          {invalidTokens.length > 0 && (
            <p style={{ color: "#d97706", fontSize: 12 }}>
              Ignored non-numeric entries: {invalidTokens.join(", ")}
            </p>
          )}

          <button
            type="button"
            onClick={() => setRaw("")}
            style={{ ...secondaryButton, marginTop: 15 }}
          >
            <RotateCcw size={15} /> Clear dataset
          </button>
        </div>

        <div
          style={{
            ...panelStyle,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              color: "var(--text-secondary)",
              fontSize: 12,
              marginBottom: 8,
            }}
          >
            Dataset preview
          </div>

          <div
            style={{
              fontSize: 28,
              fontWeight: 750,
              color: "var(--primary)",
            }}
          >
            {count}{" "}
            <span
              style={{
                fontSize: 13,
                fontWeight: 500,
                color: "var(--text-secondary)",
              }}
            >
              valid values
            </span>
          </div>

          <p
            style={{
              fontSize: 12,
              color: "var(--text-secondary)",
              lineHeight: 1.6,
            }}
          >
            Non-numeric entries are excluded from calculations.
          </p>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(100%, 150px), 1fr))",
          gap: 12,
          marginTop: 16,
        }}
      >
        <ResultCard label="Mean" value={count ? mean.toFixed(3) : "—"} />
        <ResultCard label="Median" value={count ? median.toFixed(3) : "—"} />
        <ResultCard
          label="Standard Deviation"
          value={count > (sample ? 1 : 0) ? sd.toFixed(3) : "—"}
          detail={sample ? "Sample" : "Population"}
        />
        <ResultCard
          label="Variance"
          value={count > (sample ? 1 : 0) ? variance.toFixed(3) : "—"}
        />
        <ResultCard label="Sum" value={count ? sum.toLocaleString() : "—"} />
        <ResultCard label="Minimum" value={count ? String(sorted[0]) : "—"} />
        <ResultCard label="Maximum" value={count ? String(sorted[count - 1]) : "—"} />
        <ResultCard
          label="Range"
          value={count ? String(sorted[count - 1] - sorted[0]) : "—"}
        />
      </div>

      <p
        style={{
          color: "var(--text-secondary)",
          fontSize: 11,
          lineHeight: 1.6,
          marginTop: 13,
        }}
      >
        Standard deviation and variance use the selected sample or population
        denominator.
      </p>
    </section>
  );
}



/* =========================================
   GPA / CGPA CALCULATOR
   8 SEMESTERS | FIXED 4.00 SCALE
========================================= */

function GpaCalculator() {
  const createSemesters = (): Semester[] =>
    Array.from({ length: 8 }, (_, index) => ({
      semester: index + 1,
      courses: [],
    }));

  const [semesters, setSemesters] = useState<Semester[]>(() => {
    const saved = readStored<Semester[]>(
      STORAGE.courses,
      createSemesters()
    );

    return Array.from({ length: 8 }, (_, index) => {
      const existing = saved.find(
        (item) => item.semester === index + 1
      );

      return existing || {
        semester: index + 1,
        courses: [],
      };
    });
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE.courses,
        JSON.stringify(semesters)
      );
    } catch {
      // Local storage unavailable
    }
  }, [semesters]);

  // Percentage to Grade Point
  const calculateGP = (
    obtained: number,
    total: number
  ): number => {
    if (
      !Number.isFinite(obtained) ||
      !Number.isFinite(total) ||
      total <= 0 ||
      obtained < 0 ||
      obtained > total
    ) {
      return 0;
    }

    const percentage = (obtained / total) * 100;

    if (percentage < 50) return 0;

    return Math.min(
      4,
      1 + (percentage - 50) * 0.1
    );
  };

  // Validate subject marks and calculate GP
  const getCourseGP = (course: Course): number | null => {
    if (
      course.obtainedMarks.trim() === "" ||
      course.totalMarks.trim() === ""
    ) {
      return null;
    }

    const obtained = Number(course.obtainedMarks);
    const total = Number(course.totalMarks);

    if (
      !Number.isFinite(obtained) ||
      !Number.isFinite(total) ||
      total <= 0 ||
      obtained < 0 ||
      obtained > total
    ) {
      return null;
    }

    return calculateGP(obtained, total);
  };

  // Validate marks independently of credit hours
  const isValidMarkCourse = (course: Course): boolean => {
    if (
      course.obtainedMarks.trim() === "" ||
      course.totalMarks.trim() === ""
    ) {
      return false;
    }

    const obtained = Number(course.obtainedMarks);
    const total = Number(course.totalMarks);

    return (
      Number.isFinite(obtained) &&
      Number.isFinite(total) &&
      total > 0 &&
      obtained >= 0 &&
      obtained <= total
    );
  };

  // Update subject
  const updateCourse = (
    semesterNumber: number,
    courseId: number,
    key: keyof Omit<Course, "id">,
    value: string
  ) => {
    setSemesters((current) =>
      current.map((semester) =>
        semester.semester === semesterNumber
          ? {
              ...semester,
              courses: semester.courses.map((course) =>
                course.id === courseId
                  ? { ...course, [key]: value }
                  : course
              ),
            }
          : semester
      )
    );
  };

  // Add subject
  const addCourse = (semesterNumber: number) => {
    setSemesters((current) =>
      current.map((semester) =>
        semester.semester === semesterNumber
          ? {
              ...semester,
              courses: [
                ...semester.courses,
                {
                  id: Date.now() + Math.random(),
                  name: "",
                  credits: "3",
                  obtainedMarks: "",
                  totalMarks: "60",
                },
              ],
            }
          : semester
      )
    );
  };

  // Delete subject
  const deleteCourse = (
    semesterNumber: number,
    courseId: number
  ) => {
    setSemesters((current) =>
      current.map((semester) =>
        semester.semester === semesterNumber
          ? {
              ...semester,
              courses: semester.courses.filter(
                (course) => course.id !== courseId
              ),
            }
          : semester
      )
    );
  };

  // Calculate semester GPA
  const getSemesterStats = (courses: Course[]) => {
    const validCourses = courses.filter((course) => {
      const credits = Number(course.credits);
      const gp = getCourseGP(course);

      return (
        Number.isFinite(credits) &&
        credits > 0 &&
        gp !== null
      );
    });

    const totalCredits = validCourses.reduce(
      (sum, course) => sum + Number(course.credits),
      0
    );

    const qualityPoints = validCourses.reduce(
      (sum, course) =>
        sum +
        Number(course.credits) * (getCourseGP(course) ?? 0),
      0
    );

    return {
      totalCredits,
      qualityPoints,
      gpa:
        totalCredits > 0
          ? qualityPoints / totalCredits
          : null,
    };
  };

  // Cumulative calculations
  let cumulativeCredits = 0;
  let cumulativeQualityPoints = 0;
  let cumulativeObtainedMarks = 0;
  let cumulativeTotalMarks = 0;

  return (
    <section>
      <SectionIntro
        title="GPA / CGPA Calculator"
        description="Calculate your GPA and cumulative CGPA across all 8 semesters using obtained marks, total marks and credit hours."
      />

      {/* GRADING POLICY */}
      <div
        style={{
          ...panelStyle,
          marginBottom: 18,
        }}
      >
        <h3 style={{ fontSize: 15, margin: "0 0 12px" }}>
          Fixed Grading Policy
        </h3>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(110px, 1fr))",
            gap: 9,
          }}
        >
          {[
            ["Below 50%", "0.00"],
            ["50%", "1.00"],
            ["60%", "2.00"],
            ["70%", "3.00"],
            ["80% and above", "4.00"],
          ].map(([percentage, gp]) => (
            <div
              key={gp}
              style={{
                background: "var(--surface-secondary)",
                border: "1px solid var(--border)",
                borderRadius: 9,
                padding: 12,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  color: "var(--text-secondary)",
                  fontSize: 11,
                  marginBottom: 5,
                }}
              >
                {percentage}
              </div>

              <div
                style={{
                  color: "var(--primary)",
                  fontSize: 19,
                  fontWeight: 750,
                }}
              >
                {gp}
              </div>
            </div>
          ))}
        </div>

        <p
          style={{
            fontSize: 11,
            color: "var(--text-secondary)",
            margin: "12px 0 0",
          }}
        >
          Every 1% increase above 50% adds 0.10 grade points.
          Maximum GP: 4.00.
        </p>
      </div>

      {/* ALL 8 SEMESTERS */}
      {semesters.map((semester) => {
        const stats = getSemesterStats(semester.courses);

        // Semester marks
        const validMarkCourses = semester.courses.filter(
          isValidMarkCourse
        );

        const semesterObtainedMarks = validMarkCourses.reduce(
          (sum, course) => sum + Number(course.obtainedMarks),
          0
        );

        const semesterTotalMarks = validMarkCourses.reduce(
          (sum, course) => sum + Number(course.totalMarks),
          0
        );

        // Cumulative marks
        cumulativeObtainedMarks += semesterObtainedMarks;
        cumulativeTotalMarks += semesterTotalMarks;

        const cumulativePercentage =
          cumulativeTotalMarks > 0
            ? (cumulativeObtainedMarks / cumulativeTotalMarks) * 100
            : null;

        // Cumulative CGPA
        cumulativeCredits += stats.totalCredits;
        cumulativeQualityPoints += stats.qualityPoints;

        const cgpa =
          cumulativeCredits > 0
            ? cumulativeQualityPoints / cumulativeCredits
            : null;

        return (
          <div
            key={semester.semester}
            style={{
              ...panelStyle,
              marginBottom: 18,
            }}
          >
            {/* SEMESTER HEADER */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 12,
                marginBottom: 20,
              }}
            >
              <div>
                <h3
                  style={{
                    fontSize: 18,
                    margin: "0 0 5px",
                  }}
                >
                  Semester {semester.semester}
                </h3>

                <span
                  style={{
                    fontSize: 11,
                    color: "var(--text-secondary)",
                  }}
                >
                  {semester.courses.length} subjects added
                </span>
              </div>

              <button
                type="button"
                onClick={() => addCourse(semester.semester)}
                style={primaryButton}
              >
                <Plus size={16} />
                Add Subject
              </button>
            </div>

            {/* SUBJECT LIST */}
            {semester.courses.length > 0 && (
              <div style={{ display: "grid", gap: 12 }}>
                {semester.courses.map((course, index) => {
                  const gp = getCourseGP(course);

                  const obtained = Number(course.obtainedMarks);
                  const total = Number(course.totalMarks);

                  const validMarks = isValidMarkCourse(course);

                  const percentage = validMarks
                    ? (obtained / total) * 100
                    : null;

                  const hasInvalidMarks =
                    course.obtainedMarks.trim() !== "" &&
                    course.totalMarks.trim() !== "" &&
                    Number.isFinite(obtained) &&
                    Number.isFinite(total) &&
                    (total <= 0 || obtained < 0 || obtained > total);

                  return (
                    <div
                      key={course.id}
                      style={{
                        padding: 15,
                        border: "1px solid var(--border)",
                        borderRadius: 12,
                        background: "var(--surface-secondary)",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: 10,
                          marginBottom: 13,
                        }}
                      >
                        <span
                          style={{
                            fontSize: 12,
                            fontWeight: 700,
                            color: "var(--text-secondary)",
                            letterSpacing: 0.5,
                          }}
                        >
                          SUBJECT {index + 1}
                        </span>

                        <button
                          type="button"
                          aria-label="Delete subject"
                          onClick={() =>
                            deleteCourse(
                              semester.semester,
                              course.id
                            )
                          }
                          style={{
                            ...secondaryButton,
                            padding: 7,
                            color: "#dc6b6b",
                          }}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                      {/* INPUT FIELDS */}
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns:
                            "repeat(auto-fit, minmax(min(100%, 150px), 1fr))",
                          gap: 12,
                        }}
                      >
                        <label>
                          <span style={labelStyle}>
                            Subject Name
                          </span>

                          <input
                            value={course.name}
                            onChange={(e) =>
                              updateCourse(
                                semester.semester,
                                course.id,
                                "name",
                                e.target.value
                              )
                            }
                            placeholder="Subject name"
                            style={inputStyle}
                          />
                        </label>

                        <label>
                          <span style={labelStyle}>
                            Credit Hours
                          </span>

                          <input
                            type="number"
                            min="0.5"
                            step="0.5"
                            value={course.credits}
                            onChange={(e) =>
                              updateCourse(
                                semester.semester,
                                course.id,
                                "credits",
                                e.target.value
                              )
                            }
                            style={inputStyle}
                          />
                        </label>

                        <label>
                          <span style={labelStyle}>
                            Obtained Marks
                          </span>

                          <input
                            type="number"
                            min="0"
                            value={course.obtainedMarks}
                            onChange={(e) =>
                              updateCourse(
                                semester.semester,
                                course.id,
                                "obtainedMarks",
                                e.target.value
                              )
                            }
                            placeholder="e.g. 45"
                            style={inputStyle}
                          />
                        </label>

                        <label>
                          <span style={labelStyle}>
                            Total Marks
                          </span>

                          <input
                            type="number"
                            min="1"
                            value={course.totalMarks}
                            onChange={(e) =>
                              updateCourse(
                                semester.semester,
                                course.id,
                                "totalMarks",
                                e.target.value
                              )
                            }
                            placeholder="e.g. 60"
                            style={inputStyle}
                          />
                        </label>
                      </div>

                      
                      {/* SUBJECT RESULT - COMPACT SINGLE LINE */}
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          flexWrap: "nowrap",
                          gap: 8,
                          marginTop: 11,
                          paddingTop: 10,
                          borderTop: "1px solid var(--border)",
                          fontSize: 11,
                          overflowX: "auto",
                          whiteSpace: "nowrap",
                        }}
                      >
                        <span>
                          <span style={{ color: "var(--text-secondary)" }}>
                            Percentage:{" "}
                          </span>
                          <strong>
                            {percentage === null
                              ? "—"
                              : `${percentage.toFixed(2)}%`}
                          </strong>
                        </span>

                        <span>
                          <span style={{ color: "var(--text-secondary)" }}>
                            Marks:{" "}
                          </span>
                          <strong>
                            {validMarks ? `${obtained}/${total}` : "—"}
                          </strong>
                        </span>

                        <span>
                          <span style={{ color: "var(--text-secondary)" }}>
                            Grade Point:{" "}
                          </span>
                          <strong style={{ color: "var(--primary)" }}>
                            {gp === null ? "—" : gp.toFixed(2)}
                          </strong>
                        </span>
                      </div>


                      {hasInvalidMarks && (
                        <p
                          style={{
                            color: "#d97706",
                            fontSize: 11,
                            margin: "9px 0 0",
                          }}
                        >
                          Enter valid marks. Obtained marks must be between
                          zero and total marks, and total marks must be greater
                          than zero.
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {semester.courses.length === 0 && (
              <div
                style={{
                  padding: 23,
                  textAlign: "center",
                  border: "1px dashed var(--border)",
                  borderRadius: 10,
                  color: "var(--text-secondary)",
                  fontSize: 13,
                }}
              >
                No subjects added to this semester.
              </div>
            )}

            {/* RESULTS DASHBOARD */}
            <div className="gpa-results-grid">
              <ResultCard
                label={`Semester ${semester.semester} GPA`}
                value={
                  stats.gpa === null
                    ? "—"
                    : stats.gpa.toFixed(2)
                }
                detail="Out of 4.00"
              />

              <ResultCard
                label={`Cumulative CGPA after Semester ${semester.semester}`}
                value={
                  cgpa === null
                    ? "—"
                    : cgpa.toFixed(2)
                }
                detail="Out of 4.00"
              />

              <ResultCard
                label="Semester Credit Hours"
                value={stats.totalCredits.toFixed(1).replace(/\.0$/, "")}
              />

              <ResultCard
                label="Semester Obtained Marks"
                value={String(semesterObtainedMarks)}
                detail="This semester"
              />

              <ResultCard
                label="Semester Total Marks"
                value={String(semesterTotalMarks)}
                detail="This semester"
              />

              <ResultCard
                label="Cumulative Obtained Marks"
                value={String(cumulativeObtainedMarks)}
                detail={`Through Semester ${semester.semester}`}
              />

              <ResultCard
                label="Cumulative Total Marks"
                value={String(cumulativeTotalMarks)}
                detail={`Through Semester ${semester.semester}`}
              />

              <ResultCard
                label="Cumulative Percentage"
                value={
                  cumulativePercentage === null
                    ? "—"
                    : `${cumulativePercentage.toFixed(2)}%`
                }
                detail="Overall marks percentage"
              />
            </div>
          </div>
        );
      })}

      {/* CALCULATION INFORMATION */}
      <p
        style={{
          color: "var(--text-secondary)",
          fontSize: 11,
          lineHeight: 1.8,
          marginTop: 12,
        }}
      >
        GPA = Σ (Grade Point × Credit Hours) ÷ Total Credit Hours.
        CGPA includes all valid courses from Semester 1 up to the
        current semester. Cumulative marks are calculated by adding
        obtained and total marks across semesters. Your entries are
        automatically saved in this browser.
      </p>
    </section>
  );
}



/* =========================================
   4. TEXT ANALYZER
========================================= */

function TextAnalyzer() {
  const [text, setText] = useState("");

  const trimmed = text.trim();
  const words = trimmed
    ? trimmed.split(/\s+/).filter(Boolean)
    : [];

  const sentences = trimmed
    ? (
        trimmed.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || []
      ).filter((s) => s.trim()).length
    : 0;

  const paragraphs = trimmed
    ? trimmed.split(/\n\s*\n/).filter((p) => p.trim()).length
    : 0;

  const stats = [
    ["Words", words.length, Hash],
    ["Characters", text.length, AlignLeft],
    ["Characters (no spaces)", text.replace(/\s/g, "").length, FileText],
    ["Sentences", sentences, FileText],
    ["Paragraphs", paragraphs, AlignLeft],
    ["Reading time", `${Math.max(1, Math.ceil(words.length / 200))} min`, Clock3],
  ] as const;

  const copyText = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard access may be unavailable.
    }
  };

  return (
    <section>
      <SectionIntro
        title="Text Analyzer"
        description="Analyze word count, characters, sentences, paragraphs and estimated reading time for academic writing."
      />

      <div style={panelStyle}>
        <label>
          <span style={labelStyle}>Paste or type your text</span>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={11}
            placeholder="Start typing or paste your research text here..."
            style={{
              ...inputStyle,
              resize: "vertical",
              lineHeight: 1.7,
            }}
          />
        </label>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 9,
            marginTop: 13,
          }}
        >
          <button
            type="button"
            onClick={() => setText("")}
            style={secondaryButton}
          >
            <RotateCcw size={15} /> Clear text
          </button>

          <button
            type="button"
            onClick={copyText}
            disabled={!text}
            style={{
              ...secondaryButton,
              opacity: text ? 1 : 0.5,
            }}
          >
            <Copy size={15} /> Copy text
          </button>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(100%, 155px), 1fr))",
          gap: 12,
          marginTop: 15,
        }}
      >
        {stats.map(([label, value, Icon]) => (
          <div key={label} style={panelStyle}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                color: "var(--text-secondary)",
                fontSize: 12,
                marginBottom: 12,
              }}
            >
              <Icon size={16} /> {label}
            </div>

            <div
              style={{
                color: "var(--primary)",
                fontSize: 25,
                fontWeight: 750,
              }}
            >
              {value}
            </div>
          </div>
        ))}
      </div>

      <p
        style={{
          color: "var(--text-secondary)",
          fontSize: 11,
          lineHeight: 1.6,
          marginTop: 12,
        }}
      >
        Reading time is estimated at 200 words per minute.
      </p>
    </section>
  );
}

/* =========================================
   5. RESEARCH NOTES
========================================= */

function ResearchNotes() {
  const [notes, setNotes] = useState<Note[]>(() =>
    readStored<Note[]>(STORAGE.notes, [])
  );

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE.notes, JSON.stringify(notes));
    } catch {
      // Local storage may be unavailable.
    }
  }, [notes]);

  const filtered = useMemo(
    () =>
      notes.filter((note) =>
        `${note.title} ${note.content}`
          .toLowerCase()
          .includes(search.toLowerCase())
      ),
    [notes, search]
  );

  const saveNote = () => {
    if (!title.trim() && !content.trim()) return;

    const now = new Date().toISOString();

    if (editingId !== null) {
      setNotes((current) =>
        current.map((note) =>
          note.id === editingId
            ? {
                ...note,
                title: title.trim() || "Untitled note",
                content,
                updatedAt: now,
              }
            : note
        )
      );
    } else {
      setNotes((current) => [
        {
          id: Date.now(),
          title: title.trim() || "Untitled note",
          content,
          updatedAt: now,
        },
        ...current,
      ]);
    }

    setTitle("");
    setContent("");
    setEditingId(null);
  };

  const editNote = (note: Note) => {
    setEditingId(note.id);
    setTitle(note.title);
    setContent(note.content);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setTitle("");
    setContent("");
  };

  return (
    <section>
      <SectionIntro
        title="Research Notes"
        description="Create, edit, search and save research notes in this browser. Notes remain on this device through local storage."
      />

      <div style={{ ...panelStyle, marginBottom: 16 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 10,
            marginBottom: 15,
          }}
        >
          <h3 style={{ fontSize: 16, margin: 0 }}>
            {editingId !== null ? "Edit note" : "Create a note"}
          </h3>

          {editingId !== null && (
            <button
              type="button"
              onClick={cancelEdit}
              style={secondaryButton}
            >
              <X size={14} /> Cancel edit
            </button>
          )}
        </div>

        <label style={{ display: "block", marginBottom: 13 }}>
          <span style={labelStyle}>Note title</span>

          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Literature review — key findings"
            style={inputStyle}
          />
        </label>

        <label style={{ display: "block" }}>
          <span style={labelStyle}>Note content</span>

          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={6}
            placeholder="Write your research ideas, references, observations or key points..."
            style={{
              ...inputStyle,
              resize: "vertical",
              lineHeight: 1.65,
            }}
          />
        </label>

        <button
          type="button"
          onClick={saveNote}
          disabled={!title.trim() && !content.trim()}
          style={{
            ...primaryButton,
            marginTop: 14,
            opacity: title.trim() || content.trim() ? 1 : 0.5,
          }}
        >
          <Save size={15} />
          {editingId !== null ? "Update note" : "Save note"}
        </button>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 9,
          marginBottom: 13,
        }}
      >
        <Search size={17} color="var(--text-secondary)" />

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search your notes..."
          style={inputStyle}
        />
      </div>

      {filtered.length ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
            gap: 13,
          }}
        >
          {filtered.map((note) => (
            <article
              key={note.id}
              style={{
                ...panelStyle,
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "start",
                  gap: 10,
                }}
              >
                <h3
                  style={{
                    fontSize: 15,
                    lineHeight: 1.45,
                    margin: "0 0 8px",
                    overflowWrap: "anywhere",
                  }}
                >
                  {note.title}
                </h3>

                <button
                  type="button"
                  aria-label="Delete note"
                  onClick={() => {
                    setNotes((current) =>
                      current.filter((item) => item.id !== note.id)
                    );

                    if (editingId === note.id) cancelEdit();
                  }}
                  style={{
                    ...secondaryButton,
                    padding: 7,
                    color: "#dc6b6b",
                  }}
                >
                  <Trash2 size={14} />
                </button>
              </div>

              <p
                style={{
                  color: "var(--text-secondary)",
                  fontSize: 13,
                  lineHeight: 1.65,
                  whiteSpace: "pre-wrap",
                  overflowWrap: "anywhere",
                  flex: 1,
                  margin: "0 0 15px",
                }}
              >
                {note.content || "No content"}
              </p>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 8,
                  borderTop: "1px solid var(--border)",
                  paddingTop: 12,
                }}
              >
                <span
                  style={{
                    color: "var(--text-secondary)",
                    fontSize: 10,
                  }}
                >
                  {new Date(note.updatedAt).toLocaleString()}
                </span>

                <button
                  type="button"
                  onClick={() => editNote(note)}
                  style={secondaryButton}
                >
                  Edit note
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div
          style={{
            ...panelStyle,
            textAlign: "center",
            color: "var(--text-secondary)",
            fontSize: 13,
            padding: 32,
          }}
        >
          {notes.length
            ? "No notes match your search."
            : "No research notes yet. Create your first note above."}
        </div>
      )}
    </section>
  );
}

/* =========================================
   MAIN STUDY TOOLS PAGE
========================================= */

export default function StudyToolsPage() {
  const [activeTab, setActiveTab] =
    useState<ToolTab>("economics");

  const tabs = [
    {
      id: "gpa" as const,
      label: "GPA / CGPA",
      icon: GraduationCap,
    },
    {
      id: "economics" as const,
      label: "Economics Calculator",
      icon: Calculator,
    },
    {
      id: "research" as const,
      label: "Research Calculator",
      icon: ChartNoAxesCombined,
    },
    {
      id: "text" as const,
      label: "Text Analyzer",
      icon: FileText,
    },
    {
      id: "notes" as const,
      label: "Research Notes",
      icon: NotebookPen,
    },
  ];

  return (
    <main
      className="study-tools-page"
      style={{
        width: "100%",
        maxWidth: 1200,
        boxSizing: "border-box",
        margin: "0 auto",
        padding: "clamp(22px, 4vw, 38px) clamp(14px, 3vw, 22px) 64px",
        color: "var(--text-primary)",
      }}
    >
      <header style={{ marginBottom: 25 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 9,
            color: "var(--primary)",
            marginBottom: 10,
          }}
        >
          <BookOpen size={21} />

          <span
            style={{
              fontSize: 12,
              fontWeight: 750,
              letterSpacing: 1,
            }}
          >
            STUDY HUB TOOLS
          </span>
        </div>

        <h1
          style={{
            fontSize: "clamp(28px, 5vw, 38px)",
            lineHeight: 1.2,
            margin: "0 0 10px",
            letterSpacing: "-0.8px",
          }}
        >
          Study Tools
        </h1>

        <p
          style={{
            maxWidth: 700,
            color: "var(--text-secondary)",
            lineHeight: 1.7,
            margin: 0,
            fontSize: 14,
          }}
        >
          Practical calculators and writing utilities for economics,
          academic research and study work.
        </p>
      </header>

      <nav
        aria-label="Study tools"
        style={{
          display: "flex",
          gap: 8,
          overflowX: "auto",
          padding: "2px 1px 14px",
          marginBottom: 23,
          borderBottom: "1px solid var(--border)",
          scrollbarWidth: "thin",
        }}
      >
        {tabs.map(({ id, label, icon: Icon }) => {
          const active = activeTab === id;

          return (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              aria-current={active ? "page" : undefined}
              style={{
                display: "inline-flex",
                flex: "0 0 auto",
                alignItems: "center",
                gap: 8,
                padding: "10px 13px",
                border: `1px solid ${
                  active ? "var(--primary)" : "var(--border)"
                }`,
                borderRadius: 9,
                background: active
                  ? "var(--surface-secondary)"
                  : "var(--surface)",
                color: active
                  ? "var(--primary)"
                  : "var(--text-secondary)",
                fontSize: 12,
                fontWeight: active ? 750 : 550,
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              <Icon size={16} />
              {label}
            </button>
          );
        })}
      </nav>

      <div aria-live="polite" style={{ minWidth: 0 }}>
        {activeTab === "economics" && <EconomicsCalculator />}
        {activeTab === "research" && <ResearchCalculator />}
        {activeTab === "gpa" && <GpaCalculator />}
        {activeTab === "text" && <TextAnalyzer />}
        {activeTab === "notes" && <ResearchNotes />}
      </div>
    </main>
  );
}