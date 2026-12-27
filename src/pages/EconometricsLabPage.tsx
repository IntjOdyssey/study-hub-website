import { useEffect, useMemo, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import katex from "katex";
import "katex/dist/katex.min.css";
import Plot from "react-plotly.js";
import {
  Activity, BookOpen, Calculator, ChartNoAxesCombined, ChevronRight,
  CircleHelp, Download, FileSpreadsheet, Plus, RotateCcw, Trash2,
  Upload, WandSparkles,
} from "lucide-react";
import "./econometrics-lab.css";

type Dataset = { columns: string[]; rows: string[][] };
type AnalysisTab = "overview" | "descriptive" | "correlation" | "regression" | "diagnostics" | "timeseries";
type Stat = { key: string; label: string; value: number | null; explanation: string };

const STORAGE_KEY = "study-hub-econometrics-lab-v1";
const initialDataset: Dataset = {
  columns: ["Year", "GDP_Growth", "Inflation", "Investment"],
  rows: [
    ["2019", "3.1", "6.8", "15.2"],
    ["2020", "-0.9", "9.7", "14.1"],
    ["2021", "5.7", "8.9", "16.4"],
    ["2022", "6.2", "19.9", "17.8"],
    ["2023", "2.5", "29.2", "16.1"],
    ["2024", "2.7", "23.4", "17.2"],
  ],
};

const tabs: { id: AnalysisTab; label: string; description: string }[] = [
  { id: "overview", label: "Overview", description: "Dataset summary and learning path" },
  { id: "descriptive", label: "Descriptive", description: "Understand distributions and summary measures" },
  { id: "correlation", label: "Correlation", description: "Measure association between two variables" },
  { id: "regression", label: "Regression", description: "Explore the ordinary least squares model" },
  { id: "diagnostics", label: "Diagnostics", description: "Learn what can go wrong with a model" },
  { id: "timeseries", label: "Time Series", description: "Study observations ordered over time" },
];

const fmt = (value: number | null, digits = 4) =>
  value === null || !Number.isFinite(value) ? "—" : value.toLocaleString(undefined, { maximumFractionDigits: digits });

function getNumeric(dataset: Dataset, columnIndex: number): number[] {
  return dataset.rows.filter((row) => (row[columnIndex] ?? "").trim() !== "").map((row) => Number(row[columnIndex])).filter((value) => Number.isFinite(value));
}

function mean(values: number[]): number | null {
  return values.length ? values.reduce((a, b) => a + b, 0) / values.length : null;
}

function median(values: number[]): number | null {
  if (!values.length) return null;
  const s = [...values].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

function quantile(values: number[], q: number): number | null {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const position = (sorted.length - 1) * q;
  const lower = Math.floor(position);
  const fraction = position - lower;
  return sorted[lower + 1] === undefined
    ? sorted[lower]
    : sorted[lower] + fraction * (sorted[lower + 1] - sorted[lower]);
}

function calculateStats(values: number[]): Stat[] {
  const n = values.length;
  const avg = mean(values);
  const sorted = [...values].sort((a, b) => a - b);
  const sum = values.reduce((a, b) => a + b, 0);
  const variance = n > 1 && avg !== null
    ? values.reduce((acc, value) => acc + (value - avg) ** 2, 0) / (n - 1)
    : null;
  const sd = variance === null ? null : Math.sqrt(variance);
  const q1 = quantile(values, 0.25);
  const q3 = quantile(values, 0.75);
  const centered = avg === null ? [] : values.map((v) => v - avg);
  const skew = n > 2 && sd && sd > 0
    ? (n / ((n - 1) * (n - 2))) * centered.reduce((a, v) => a + (v / sd) ** 3, 0)
    : null;
  const kurtosis = n > 3 && sd && sd > 0
    ? (n * (n + 1) / ((n - 1) * (n - 2) * (n - 3))) * centered.reduce((a, v) => a + (v / sd) ** 4, 0)
      - (3 * (n - 1) ** 2 / ((n - 2) * (n - 3)))
    : null;
  const modes = new Map<number, number>();
  values.forEach((v) => modes.set(v, (modes.get(v) ?? 0) + 1));
  const maxFrequency = Math.max(0, ...modes.values());
  const modeValues = [...modes.entries()].filter(([, count]) => count === maxFrequency && count > 1).map(([v]) => v);
  return [
    { key: "n", label: "Observations (N)", value: n, explanation: "Number of valid numeric observations included in this calculation." },
    { key: "mean", label: "Mean", value: avg, explanation: "Add every observation, then divide the sum by N. The mean is the arithmetic centre of the data." },
    { key: "median", label: "Median", value: median(values), explanation: "Sort observations. The median is the middle value, or the average of the two middle values." },
    { key: "mode", label: "Mode", value: modeValues.length === 1 ? modeValues[0] : null, explanation: modeValues.length > 1 ? `Multiple modes: ${modeValues.join(", ")}.` : "The most frequently occurring observation. No repeated value means no mode is reported." },
    { key: "sum", label: "Sum", value: sum, explanation: "The total obtained by adding all valid observations." },
    { key: "min", label: "Minimum", value: n ? sorted[0] : null, explanation: "The smallest observation in the dataset." },
    { key: "max", label: "Maximum", value: n ? sorted[n - 1] : null, explanation: "The largest observation in the dataset." },
    { key: "range", label: "Range", value: n ? sorted[n - 1] - sorted[0] : null, explanation: "Maximum minus minimum; a simple measure of total spread." },
    { key: "variance", label: "Sample variance (s²)", value: variance, explanation: "Sum squared deviations from the mean divided by N − 1. This is the sample variance." },
    { key: "sd", label: "Sample SD (s)", value: sd, explanation: "Square root of sample variance. It measures spread in the original unit of the variable." },
    { key: "se", label: "Standard error", value: sd !== null ? sd / Math.sqrt(n) : null, explanation: "Sample standard deviation divided by √N; estimates the sampling variability of the mean." },
    { key: "q1", label: "First quartile (Q1)", value: q1, explanation: "The 25th percentile: approximately one quarter of observations lie at or below this value." },
    { key: "q3", label: "Third quartile (Q3)", value: q3, explanation: "The 75th percentile: approximately three quarters of observations lie at or below this value." },
    { key: "iqr", label: "Interquartile range", value: q1 !== null && q3 !== null ? q3 - q1 : null, explanation: "Q3 − Q1; the spread of the middle 50% of observations." },
    { key: "skew", label: "Skewness", value: skew, explanation: "Positive values indicate a longer right tail; negative values indicate a longer left tail. Small samples can make this unstable." },
    { key: "kurtosis", label: "Excess kurtosis", value: kurtosis, explanation: "Compares tail weight with a normal distribution; zero is the normal-reference value under this convention." },
    { key: "cv", label: "Coefficient of variation (%)", value: avg !== null && avg !== 0 && sd !== null ? (sd / Math.abs(avg)) * 100 : null, explanation: "Sample SD divided by the absolute mean, multiplied by 100. Interpret cautiously when the mean is near zero." },
  ];
}

function pearson(x: number[], y: number[]): number | null {
  const n = Math.min(x.length, y.length);
  if (n < 2) return null;
  const xx = x.slice(0, n);
  const yy = y.slice(0, n);
  const mx = mean(xx)!;
  const my = mean(yy)!;
  const numerator = xx.reduce((s, v, i) => s + (v - mx) * (yy[i] - my), 0);
  const dx = Math.sqrt(xx.reduce((s, v) => s + (v - mx) ** 2, 0));
  const dy = Math.sqrt(yy.reduce((s, v) => s + (v - my) ** 2, 0));
  return dx && dy ? numerator / (dx * dy) : null;
}

function rank(values: number[]): number[] {
  const sorted = values.map((value, index) => ({ value, index })).sort((a, b) => a.value - b.value);
  const ranks = new Array(values.length);
  let i = 0;
  while (i < sorted.length) {
    let j = i + 1;
    while (j < sorted.length && sorted[j].value === sorted[i].value) j++;
    const averageRank = (i + 1 + j) / 2;
    for (let k = i; k < j; k++) ranks[sorted[k].index] = averageRank;
    i = j;
  }
  return ranks;
}

function parseCsv(text: string): Dataset {
  const lines = text.replace(/^\uFEFF/, "").trim().split(/\r?\n/).filter(Boolean);
  if (lines.length < 2) throw new Error("CSV needs a header row and at least one data row.");
  const parseLine = (line: string) => {
    const cells: string[] = [];
    let current = "";
    let quoted = false;
    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      if (char === '"' && line[i + 1] === '"' && quoted) { current += '"'; i++; }
      else if (char === '"') quoted = !quoted;
      else if (char === "," && !quoted) { cells.push(current.trim()); current = ""; }
      else current += char;
    }
    cells.push(current.trim());
    return cells;
  };
  const columns = parseLine(lines[0]).map((v, i) => v || `Variable_${i + 1}`);
  const rows = lines.slice(1).map(parseLine).map((row) => columns.map((_, i) => row[i] ?? ""));
  return { columns, rows };
}


function Formula({ tex, display = true }: { tex: string; display?: boolean }) {
  const html = useMemo(() => katex.renderToString(tex, { throwOnError: false, displayMode: display }), [tex, display]);
  return <div className={display ? "econ-math-display" : "econ-math-inline"} dangerouslySetInnerHTML={{ __html: html }} />;
}

type OLSResult = {
  n: number; xbar: number; ybar: number; sxx: number; sxy: number;
  slope: number; intercept: number; fitted: number[]; residuals: number[];
  sse: number; sst: number; ssr: number; r2: number; adjR2: number | null;
  mse: number | null; seSlope: number | null; seIntercept: number | null;
  tSlope: number | null; fStatistic: number | null;
};


function logGamma(z: number): number {
  const p = [676.5203681218851,-1259.1392167224028,771.3234287776531,-176.6150291621406,12.507343278686905,-0.13857109526572012,9.984369578019572e-6,1.5056327351493116e-7];
  if (z < 0.5) return Math.log(Math.PI) - Math.log(Math.sin(Math.PI*z)) - logGamma(1-z);
  z -= 1;
  let x = 0.9999999999998099;
  p.forEach((v,i) => { x += v/(z+i+1); });
  const t = z + p.length - 0.5;
  return 0.5*Math.log(2*Math.PI)+(z+0.5)*Math.log(t)-t+Math.log(x);
}
function betaFraction(a:number,b:number,x:number):number {
  const qab=a+b,qap=a+1,qam=a-1; let c=1,d=1-qab*x/qap;
  if(Math.abs(d)<1e-30)d=1e-30; d=1/d; let h=d;
  for(let m=1;m<=200;m++){
    const m2=2*m;
    let aa=m*(b-m)*x/((qam+m2)*(a+m2));
    d=1+aa*d;if(Math.abs(d)<1e-30)d=1e-30;c=1+aa/c;if(Math.abs(c)<1e-30)c=1e-30;d=1/d;h*=d*c;
    aa=-(a+m)*(qab+m)*x/((a+m2)*(qap+m2));
    d=1+aa*d;if(Math.abs(d)<1e-30)d=1e-30;c=1+aa/c;if(Math.abs(c)<1e-30)c=1e-30;d=1/d;
    const del=d*c;h*=del;if(Math.abs(del-1)<3e-14)break;
  }
  return h;
}
function regularizedBeta(x:number,a:number,b:number):number {
  if(x<=0)return 0;if(x>=1)return 1;
  const bt=Math.exp(logGamma(a+b)-logGamma(a)-logGamma(b)+a*Math.log(x)+b*Math.log1p(-x));
  return x<(a+1)/(a+b+2)?bt*betaFraction(a,b,x)/a:1-bt*betaFraction(b,a,1-x)/b;
}
function twoSidedTP(t:number,df:number):number {
  if(df<=0||!Number.isFinite(t))return NaN;
  return regularizedBeta(df/(df+t*t),df/2,0.5);
}
function invertMatrix(matrix:number[][]):number[][]|null {
  const n=matrix.length, a=matrix.map((r,i)=>[...r,...r.map((_,j)=>i===j?1:0)]);
  for(let i=0;i<n;i++){
    let pivot=i;for(let r=i+1;r<n;r++)if(Math.abs(a[r][i])>Math.abs(a[pivot][i]))pivot=r;
    if(Math.abs(a[pivot][i])<1e-12)return null;
    [a[i],a[pivot]]=[a[pivot],a[i]];
    const d=a[i][i];for(let j=0;j<2*n;j++)a[i][j]/=d;
    for(let r=0;r<n;r++){if(r===i)continue;const f=a[r][i];for(let j=0;j<2*n;j++)a[r][j]-=f*a[i][j];}
  }
  return a.map(r=>r.slice(n));
}
type MultiOLS = {n:number;k:number;names:string[];beta:number[];se:number[];t:number[];p:number[];lower:number[];upper:number[];fitted:number[];residuals:number[];r2:number;adjR2:number;sse:number;sst:number;mse:number;f:number;fP:number;df:number};
function estimateMultipleOLS(rows:{y:number;xs:number[]}[],names:string[]):MultiOLS|null{
  const n=rows.length,k=names.length+1,df=n-k;if(n<=k)return null;
  const X=rows.map(r=>[1,...r.xs]), y=rows.map(r=>r.y);
  const xtx=Array.from({length:k},(_,i)=>Array.from({length:k},(_,j)=>X.reduce((s,r)=>s+r[i]*r[j],0)));
  const inv=invertMatrix(xtx);if(!inv)return null;
  const xty=Array.from({length:k},(_,j)=>X.reduce((s,r,i)=>s+r[j]*y[i],0));
  const beta=inv.map(r=>r.reduce((s,v,j)=>s+v*xty[j],0));
  const fitted=X.map(r=>r.reduce((s,v,j)=>s+v*beta[j],0)),residuals=y.map((v,i)=>v-fitted[i]);
  const ybar=mean(y)!;const sse=residuals.reduce((s,v)=>s+v*v,0),sst=y.reduce((s,v)=>s+(v-ybar)**2,0);
  const r2=sst>0?1-sse/sst:0,mse=sse/df, se=inv.map((r,i)=>Math.sqrt(Math.max(0,mse*r[i])));
  const t=beta.map((b,i)=>se[i]>0?b/se[i]:NaN),p=t.map(v=>twoSidedTP(v,df));
  // 95% CI uses the accurate t critical value by numerical inversion.
  let lo=0,hi=20;for(let i=0;i<70;i++){const mid=(lo+hi)/2;if(twoSidedTP(mid,df)>0.05)lo=mid;else hi=mid;}const critical=(lo+hi)/2;
  const ssr=Math.max(0,sst-sse),f=(k>1&&mse>0)?(ssr/(k-1))/mse:NaN;
  const fP=Number.isFinite(f)?regularizedBeta(df/(df+(k-1)*f),df/2,(k-1)/2):NaN;
  return {n,k,names,beta,se,t,p,lower:beta.map((b,i)=>b-critical*se[i]),upper:beta.map((b,i)=>b+critical*se[i]),fitted,residuals,r2,adjR2:1-(1-r2)*(n-1)/df,sse,sst,mse,f,fP,df};
}

function estimateSimpleOLS(pairs: { x: number; y: number }[]): OLSResult | null {
  const n = pairs.length;
  if (n < 3) return null;
  const xs = pairs.map(p => p.x), ys = pairs.map(p => p.y);
  const xbar = mean(xs)!, ybar = mean(ys)!;
  const sxx = xs.reduce((a, x) => a + (x - xbar) ** 2, 0);
  const sxy = pairs.reduce((a, p) => a + (p.x - xbar) * (p.y - ybar), 0);
  if (sxx === 0) return null;
  const slope = sxy / sxx;
  const intercept = ybar - slope * xbar;
  const fitted = xs.map(x => intercept + slope * x);
  const residuals = ys.map((y, i) => y - fitted[i]);
  const sse = residuals.reduce((a, e) => a + e * e, 0);
  const sst = ys.reduce((a, y) => a + (y - ybar) ** 2, 0);
  const ssr = fitted.reduce((a, yhat) => a + (yhat - ybar) ** 2, 0);
  const r2 = sst > 0 ? 1 - sse / sst : 0;
  const mse = sse / (n - 2);
  const seSlope = Math.sqrt(mse / sxx);
  const seIntercept = Math.sqrt(mse * (1 / n + (xbar * xbar) / sxx));
  const tSlope = seSlope > 0 ? slope / seSlope : null;
  const fStatistic = mse > 0 ? ssr / mse : null;
  return { n, xbar, ybar, sxx, sxy, slope, intercept, fitted, residuals, sse, sst, ssr, r2, adjR2: 1 - (1-r2)*(n-1)/(n-2), mse, seSlope, seIntercept, tSlope, fStatistic };
}

export default function EconometricsLabPage() {
  const [dataset, setDataset] = useState<Dataset>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) as Dataset : initialDataset;
    } catch { return initialDataset; }
  });
  const [activeTab, setActiveTab] = useState<AnalysisTab>("overview");
  const [selectedVariable, setSelectedVariable] = useState(1);
  const [xVariable, setXVariable] = useState(1);
  const [yVariable, setYVariable] = useState(2);
  const [xVariables, setXVariables] = useState<number[]>([1, 3]);
  const [showSteps, setShowSteps] = useState(true);
  const [notice, setNotice] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(dataset)); } catch { /* storage unavailable */ }
  }, [dataset]);

  const numericColumns = useMemo(() => dataset.columns.map((name, index) => ({ name, index, values: getNumeric(dataset, index) })).filter((col) => col.values.length > 0), [dataset]);
  const currentColumn = numericColumns.find((col) => col.index === selectedVariable) ?? numericColumns[0];
  const values = currentColumn?.values ?? [];
  const stats = useMemo(() => calculateStats(values), [values]);
  const avg = mean(values);
  const sum = values.reduce((a, b) => a + b, 0);
  const paired = dataset.rows.filter((row) => (row[xVariable] ?? "").trim() !== "" && (row[yVariable] ?? "").trim() !== "").map((row) => ({ x: Number(row[xVariable]), y: Number(row[yVariable]) })).filter((p) => Number.isFinite(p.x) && Number.isFinite(p.y));
  const corr = pearson(paired.map((p) => p.x), paired.map((p) => p.y));
  const ols = estimateSimpleOLS(paired);
  const activeXVariables = xVariables.filter(i=>i!==yVariable);
  const multiRows = dataset.rows.filter(row => (row[yVariable] ?? "").trim() !== "" && activeXVariables.every(i => (row[i] ?? "").trim() !== ""))
    .map(row => ({ y:Number(row[yVariable]), xs:activeXVariables.map(i=>Number(row[i])) }))
    .filter(r=>Number.isFinite(r.y)&&r.xs.length>0&&r.xs.every(Number.isFinite));
  const multiOls = estimateMultipleOLS(multiRows, activeXVariables.map(i=>dataset.columns[i]));
  const spearman = pearson(rank(paired.map((p) => p.x)), rank(paired.map((p) => p.y)));
  const timeSeriesPoints = dataset.rows.filter((row) => (row[selectedVariable] ?? "").trim() !== "").map((row, index) => ({ x: row[xVariable] || String(index + 1), y: Number(row[selectedVariable]) })).filter((point) => Number.isFinite(point.y));

  const updateCell = (rowIndex: number, colIndex: number, value: string) => {
    setDataset((current) => ({ ...current, rows: current.rows.map((row, ri) => ri === rowIndex ? row.map((cell, ci) => ci === colIndex ? value : cell) : row) }));
  };
  const renameColumn = (index: number, value: string) => setDataset((current) => ({ ...current, columns: current.columns.map((name, i) => i === index ? value : name) }));
  const addRow = () => setDataset((current) => ({ ...current, rows: [...current.rows, current.columns.map(() => "")] }));
  const addColumn = () => setDataset((current) => ({ columns: [...current.columns, `Variable_${current.columns.length + 1}`], rows: current.rows.map((row) => [...row, ""]) }));
  const removeColumn = (index: number) => {
    if (dataset.columns.length <= 1) return;
    setDataset((current) => ({ columns: current.columns.filter((_, i) => i !== index), rows: current.rows.map((row) => row.filter((_, i) => i !== index)) }));
    if (selectedVariable === index) setSelectedVariable(0);
  };
  const resetDataset = () => { setDataset(initialDataset); setNotice("Example dataset restored."); };
  const importFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = parseCsv(text);
      setDataset(parsed);
      setSelectedVariable(Math.min(1, parsed.columns.length - 1));
      setNotice(`Imported ${parsed.rows.length} observations from ${file.name}.`);
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Could not import this file.");
    }
    event.target.value = "";
  };
  const exportCsv = () => {
    const escape = (value: string) => `"${value.replace(/"/g, '""')}"`;
    const csv = [dataset.columns, ...dataset.rows].map((row) => row.map(escape).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const anchor = document.createElement("a"); anchor.href = url; anchor.download = "econometrics-dataset.csv"; anchor.click(); URL.revokeObjectURL(url);
  };

  const nav = tabs.map((tab) => (
    <button key={tab.id} className={`econ-tab ${activeTab === tab.id ? "active" : ""}`} onClick={() => setActiveTab(tab.id)} type="button">
      {tab.label}<ChevronRight size={14} />
    </button>
  ));

  return (
    <div className="econ-lab-page">
      <div className="econ-lab-hero">
        <div className="econ-kicker"><Activity size={15} /> STUDY HUB · INTERACTIVE LEARNING</div>
        <div className="econ-hero-content">
          <div>
            <h1>Econometrics Learning Lab</h1>
            <p>Learn the reasoning behind every statistic. Explore your dataset, follow the formulas, and see how results are built step by step.</p>
          </div>
          <div className="econ-hero-mark"><ChartNoAxesCombined size={34} /></div>
        </div>
        <div className="econ-hero-stats">
          <span><strong>{dataset.rows.length}</strong> observations</span>
          <span><strong>{dataset.columns.length}</strong> variables</span>
          <span><strong>{numericColumns.length}</strong> numeric variables</span>
          <span className="econ-local-save">Saved in this browser</span>
        </div>
      </div>

      <div className="econ-workspace-layout">
        <aside className="econ-sidebar">
          <div className="econ-sidebar-title"><BookOpen size={17} /> Learning modules</div>
          {nav}
          <div className="econ-sidebar-note"><CircleHelp size={16} /><span>Each module explains the concept, formula, numerical steps and interpretation.</span></div>
        </aside>

        <main className="econ-main-workspace">
          <section className="econ-dataset-panel">
            <div className="econ-section-heading">
              <div><span className="econ-eyebrow">WORKSPACE</span><h2><FileSpreadsheet size={19} /> Dataset editor</h2><p>Edit cells directly or import a CSV file. Calculations update automatically.</p></div>
              <div className="econ-toolbar">
                <input ref={fileRef} type="file" accept=".csv,text/csv" hidden onChange={importFile} />
                <button type="button" className="econ-btn secondary" onClick={() => fileRef.current?.click()}><Upload size={15} /> Import CSV</button>
                <button type="button" className="econ-btn secondary" onClick={exportCsv}><Download size={15} /> Export CSV</button>
                <button type="button" className="econ-btn icon-only" title="Restore example data" onClick={resetDataset}><RotateCcw size={15} /></button>
              </div>
            </div>
            {notice && <div className="econ-notice" role="status">{notice}<button type="button" onClick={() => setNotice("")}>Dismiss</button></div>}
            <div className="econ-table-wrap">
              <table className="econ-data-table">
                <thead><tr><th className="econ-row-index">#</th>{dataset.columns.map((column, ci) => <th key={`${ci}-${column}`}><input aria-label={`Variable ${ci + 1} name`} value={column} onChange={(e) => renameColumn(ci, e.target.value)} /><button type="button" title={`Delete ${column}`} onClick={() => removeColumn(ci)} disabled={dataset.columns.length <= 1}><Trash2 size={13} /></button></th>)}</tr></thead>
                <tbody>{dataset.rows.map((row, ri) => <tr key={ri}><td className="econ-row-index">{ri + 1}</td>{dataset.columns.map((_, ci) => <td key={ci}><input aria-label={`Row ${ri + 1}, column ${ci + 1}`} value={row[ci] ?? ""} onChange={(e) => updateCell(ri, ci, e.target.value)} /></td>)}</tr>)}</tbody>
              </table>
            </div>
            <div className="econ-table-actions"><button type="button" className="econ-btn secondary" onClick={addRow}><Plus size={15} /> Add observation</button><button type="button" className="econ-btn secondary" onClick={addColumn}><Plus size={15} /> Add variable</button><span>Blank and non-numeric cells are excluded from numeric calculations.</span></div>
          </section>

          <section className="econ-analysis-panel">
            <div className="econ-section-heading analysis-heading"><div><span className="econ-eyebrow">LEARNING WORKSPACE</span><h2><WandSparkles size={19} /> {tabs.find((tab) => tab.id === activeTab)?.label}</h2><p>{tabs.find((tab) => tab.id === activeTab)?.description}</p></div></div>

            {activeTab === "overview" && <div className="econ-overview-grid">
              <article className="econ-learning-card featured"><span className="econ-card-icon"><BookOpen size={19} /></span><h3>Learn the method, not just the answer</h3><p>Start with descriptive statistics, then study how variables move together. Regression and diagnostics modules are structured for the next learning stages.</p><button type="button" className="econ-text-link" onClick={() => setActiveTab("descriptive")}>Start with descriptive statistics <ChevronRight size={15} /></button></article>
              <article className="econ-learning-card"><span className="econ-card-icon"><Calculator size={19} /></span><h3>Use your own data</h3><p>Change any cell in the dataset. Summary measures and visualizations recalculate immediately.</p></article>
              <article className="econ-learning-card"><span className="econ-card-icon"><ChartNoAxesCombined size={19} /></span><h3>Connect formulas to visuals</h3><p>Compare the numerical output with distributions, scatter plots and variable relationships.</p></article>
              <article className="econ-learning-card"><span className="econ-card-icon"><FileSpreadsheet size={19} /></span><h3>Keep your dataset</h3><p>Your working dataset is saved in this browser. Export it as CSV to keep a separate copy.</p></article>
            </div>}

            {activeTab === "descriptive" && <div className="econ-module-content">
              <div className="econ-control-row"><label>Choose variable<select value={currentColumn?.index ?? ""} onChange={(e) => setSelectedVariable(Number(e.target.value))}>{numericColumns.map((col) => <option key={col.index} value={col.index}>{col.name}</option>)}</select></label><label className="econ-step-toggle"><input type="checkbox" checked={showSteps} onChange={(e) => setShowSteps(e.target.checked)} /> Show calculation steps</label></div>
              {!currentColumn ? <p className="econ-empty">Add at least one numeric variable to calculate statistics.</p> : <>
                <div className="econ-stat-grid">{stats.map((stat) => <article className="econ-stat-card" key={stat.key}><span>{stat.label}</span><strong>{fmt(stat.value)}</strong></article>)}</div>
                <div className="econ-visual-grid"><article className="econ-chart-card"><h3>Distribution of {currentColumn.name}</h3><p>Histogram groups observations into intervals (bins) to show the shape of the distribution.</p><Plot data={[{ x: values, type: "histogram", nbinsx: Math.min(12, Math.max(5, Math.ceil(Math.sqrt(values.length)))), marker: { color: "#6478ed" }, opacity: 0.88 }]} layout={{ autosize: true, height: 300, margin: { l: 42, r: 14, t: 12, b: 42 }, paper_bgcolor: "transparent", plot_bgcolor: "transparent", font: { color: "#aebbd0", size: 11 }, xaxis: { title: { text: currentColumn.name }, gridcolor: "rgba(148,163,184,.12)" }, yaxis: { title: { text: "Frequency" }, gridcolor: "rgba(148,163,184,.12)" } }} config={{ responsive: true, displaylogo: false }} useResizeHandler style={{ width: "100%" }} /></article>
                  <article className="econ-chart-card"><h3>Box plot</h3><p>Shows the median, quartiles, spread and potential outlying observations.</p><Plot data={[{ y: values, type: "box", name: currentColumn.name, boxpoints: "outliers", marker: { color: "#8c9af7" }, line: { color: "#6478ed" }, fillcolor: "rgba(100,120,237,.18)" }]} layout={{ autosize: true, height: 300, margin: { l: 42, r: 14, t: 12, b: 42 }, paper_bgcolor: "transparent", plot_bgcolor: "transparent", font: { color: "#aebbd0", size: 11 }, yaxis: { title: { text: currentColumn.name }, gridcolor: "rgba(148,163,184,.12)" } }} config={{ responsive: true, displaylogo: false }} useResizeHandler style={{ width: "100%" }} /></article></div>
                {showSteps && (
                  <article className="econ-steps-card">
                    <div className="econ-steps-heading">
                      <span className="econ-step-number">01</span>
                      <div>
                        <h3>Mean: step-by-step calculation</h3>
                        <p>
                          The mean is the sum of all valid observations divided by their count.
                        </p>
                      </div>
                    </div>

                    <Formula
                      tex={String.raw`\bar{x}=\frac{\sum_{i=1}^{N}x_i}{N}`}
                      display
                    />

                    <ol className="econ-step-list">
                      <li>
                        <span>List the valid observations</span>
                        <strong>{values.map((v) => fmt(v, 3)).join(" + ")}</strong>
                      </li>

                      <li>
                        <span>Add all observations</span>
                        <strong>Σxᵢ = {fmt(sum)}</strong>
                      </li>

                      <li>
                        <span>Count observations</span>
                        <strong>N = {values.length}</strong>
                      </li>

                      <li>
                        <span>Divide sum by count</span>
                        <strong>
                          {fmt(sum)} ÷ {values.length} = {fmt(avg)}
                        </strong>
                      </li>
                    </ol>

                    <div className="econ-interpretation">
                      <strong>Interpretation</strong>
                      <p>
                        The average value of <b>{currentColumn.name}</b> in the selected
                        dataset is <b>{fmt(avg)}</b>. It represents the arithmetic centre,
                        but can be influenced by unusually large or small values.
                      </p>
                    </div>
                  </article>
                )}
                <div className="econ-explain-grid">{stats.filter((s) => ["variance", "sd", "se", "iqr", "skew", "kurtosis"].includes(s.key)).map((stat) => <article key={stat.key} className="econ-explain-card"><h4>{stat.label}</h4><p>{stat.explanation}</p><strong>{fmt(stat.value)}</strong></article>)}</div>
              </>}
            </div>}

            {activeTab === "correlation" && <div className="econ-module-content"><div className="econ-control-row"><label>X variable<select value={xVariable} onChange={(e) => setXVariable(Number(e.target.value))}>{numericColumns.map((col) => <option key={col.index} value={col.index}>{col.name}</option>)}</select></label><label>Y variable<select value={yVariable} onChange={(e) => setYVariable(Number(e.target.value))}>{numericColumns.map((col) => <option key={col.index} value={col.index}>{col.name}</option>)}</select></label></div><div className="econ-stat-grid two"><article className="econ-stat-card"><span>Pearson correlation (r)</span><strong>{fmt(corr)}</strong></article><article className="econ-stat-card"><span>Spearman rank correlation (ρ)</span><strong>{fmt(spearman)}</strong></article></div><article className="econ-chart-card"><h3>{dataset.columns[xVariable]} and {dataset.columns[yVariable]}</h3><p>Each point represents one row with valid values for both selected variables.</p><Plot data={[{ x: paired.map((p) => p.x), y: paired.map((p) => p.y), type: "scatter", mode: "markers", marker: { color: "#8190f5", size: 10, opacity: 0.85 } }]} layout={{ autosize: true, height: 340, margin: { l: 52, r: 18, t: 12, b: 52 }, paper_bgcolor: "transparent", plot_bgcolor: "transparent", font: { color: "#aebbd0", size: 11 }, xaxis: { title: { text: dataset.columns[xVariable] }, gridcolor: "rgba(148,163,184,.12)" }, yaxis: { title: { text: dataset.columns[yVariable] }, gridcolor: "rgba(148,163,184,.12)" } }} config={{ responsive: true, displaylogo: false }} useResizeHandler style={{ width: "100%" }} /></article><article className="econ-steps-card"><h3>How Pearson's r is constructed</h3><Formula tex={String.raw`r=\frac{\sum_{i=1}^{N}(x_i-\bar{x})(y_i-\bar{y})}{\sqrt{\left[\sum_{i=1}^{N}(x_i-\bar{x})^2\right]\left[\sum_{i=1}^{N}(y_i-\bar{y})^2\right]}}`} display /><p className="econ-body-copy">Pearson correlation standardizes the covariance between X and Y. It ranges from −1 to +1. A positive value indicates that the variables tend to move in the same direction; a negative value indicates opposite movement. Correlation does not establish causation.</p><div className="econ-interpretation"><strong>Current result</strong><p>For {paired.length} paired observations, Pearson's r is <b>{fmt(corr)}</b>. Spearman's ρ is <b>{fmt(spearman)}</b>, based on ranked values.</p></div></article></div>}

            {activeTab === "regression" && <div className="econ-module-content">
              <div className="econ-control-row">
                <label>Dependent variable (Y)<select value={yVariable} onChange={(e) => setYVariable(Number(e.target.value))}>{numericColumns.map((col) => <option key={col.index} value={col.index}>{col.name}</option>)}</select></label>
                <label>Independent variable (X)<select value={xVariable} onChange={(e) => setXVariable(Number(e.target.value))}>{numericColumns.map((col) => <option key={col.index} value={col.index}>{col.name}</option>)}</select></label>
                <label className="econ-step-toggle"><input type="checkbox" checked={showSteps} onChange={(e) => setShowSteps(e.target.checked)} /> Show derivation</label>
              </div>
              <article className="econ-steps-card">
                <h3>1. Model specification</h3>
                <p>Simple Ordinary Least Squares (OLS) estimates the linear association between one dependent variable and one explanatory variable.</p>
                <Formula tex={`Y_i = \\beta_0 + \\beta_1 X_i + \\varepsilon_i`} />
                <p className="econ-body-copy"><b>Y</b> = {dataset.columns[yVariable]}; <b>X</b> = {dataset.columns[xVariable]}; β₀ is the intercept, β₁ is the slope and εᵢ is the unobserved error term.</p>
              </article>
              {!ols ? <div className="econ-coming-soon compact"><h3>Not enough usable variation</h3><p>OLS needs at least three complete paired observations and variation in the selected X variable. Check missing values and selected variables.</p></div> : <>
                <div className="econ-stat-grid">
                  <article className="econ-stat-card"><span>Observations (N)</span><strong>{ols.n}</strong></article>
                  <article className="econ-stat-card"><span>Intercept (β₀)</span><strong>{fmt(ols.intercept)}</strong></article>
                  <article className="econ-stat-card"><span>Slope (β₁)</span><strong>{fmt(ols.slope)}</strong></article>
                  <article className="econ-stat-card"><span>R-squared</span><strong>{fmt(ols.r2)}</strong></article>
                  <article className="econ-stat-card"><span>Adjusted R²</span><strong>{fmt(ols.adjR2)}</strong></article>
                  <article className="econ-stat-card"><span>Residual standard error</span><strong>{fmt(ols.mse === null ? null : Math.sqrt(ols.mse))}</strong></article>
                  <article className="econ-stat-card"><span>SE of slope</span><strong>{fmt(ols.seSlope)}</strong></article>
                  <article className="econ-stat-card"><span>t statistic (slope)</span><strong>{fmt(ols.tSlope)}</strong></article>
                </div>
                <article className="econ-chart-card"><h3>OLS fitted line</h3><p>Dots are observed values; the line shows the estimated conditional mean.</p><Plot data={[{x:paired.map(p=>p.x),y:paired.map(p=>p.y),type:"scatter",mode:"markers",name:"Observed",marker:{color:"#8190f5",size:9}},{x:[Math.min(...paired.map(p=>p.x)),Math.max(...paired.map(p=>p.x))],y:[Math.min(...paired.map(p=>p.x))*ols.slope+ols.intercept,Math.max(...paired.map(p=>p.x))*ols.slope+ols.intercept],type:"scatter",mode:"lines",name:"OLS fitted",line:{color:"#e6a84b",width:3}}]} layout={{autosize:true,height:330,margin:{l:52,r:16,t:12,b:50},paper_bgcolor:"transparent",plot_bgcolor:"transparent",font:{color:"#aebbd0",size:11},xaxis:{title:{text:dataset.columns[xVariable]},gridcolor:"rgba(148,163,184,.12)"},yaxis:{title:{text:dataset.columns[yVariable]},gridcolor:"rgba(148,163,184,.12)"},legend:{orientation:"h",y:-0.2}}} config={{responsive:true,displaylogo:false}} useResizeHandler style={{width:"100%"}} /></article>
                {showSteps && <article className="econ-steps-card"><h3>2. Estimate the slope and intercept</h3><p>OLS chooses coefficients that minimize the sum of squared residuals.</p><Formula tex={`\\min_{\\beta_0,\\beta_1} \\sum_{i=1}^{n}(Y_i-\\beta_0-\\beta_1X_i)^2`} />
                  <h4>Step A — Calculate sample means</h4><Formula tex={`\\bar X = \\frac{\\sum X_i}{n} = ${ols.xbar.toFixed(4)}, \\qquad \\bar Y = \\frac{\\sum Y_i}{n} = ${ols.ybar.toFixed(4)}`} />
                  <h4>Step B — Calculate slope</h4><Formula tex={`\\hat\\beta_1 = \\frac{\\sum (X_i-\\bar X)(Y_i-\\bar Y)}{\\sum (X_i-\\bar X)^2} = \\frac{${ols.sxy.toFixed(4)}}{${ols.sxx.toFixed(4)}} = ${ols.slope.toFixed(6)}`} />
                  <h4>Step C — Calculate intercept</h4><Formula tex={`\\hat\\beta_0 = \\bar Y - \\hat\\beta_1\\bar X = ${ols.ybar.toFixed(4)} - (${ols.slope.toFixed(6)} \\times ${ols.xbar.toFixed(4)}) = ${ols.intercept.toFixed(6)}`} />
                  <h4>Estimated regression equation</h4><Formula tex={`\\widehat{${dataset.columns[yVariable].replace(/[^a-zA-Z0-9]/g,'\\_')}} = ${ols.intercept.toFixed(4)} ${ols.slope < 0 ? '-' : '+'} ${Math.abs(ols.slope).toFixed(4)}X`} />
                </article>}
                <article className="econ-steps-card"><h3>3. Fitted values and residuals</h3><Formula tex={`\\hat Y_i = \\hat\\beta_0 + \\hat\\beta_1 X_i, \\qquad e_i = Y_i - \\hat Y_i`} /><div className="econ-table-wrap"><table className="econ-data-table"><thead><tr><th>Obs.</th><th>X</th><th>Actual Y</th><th>Fitted Ŷ</th><th>Residual e</th></tr></thead><tbody>{paired.map((p,i)=><tr key={i}><td>{i+1}</td><td>{fmt(p.x,3)}</td><td>{fmt(p.y,3)}</td><td>{fmt(ols.fitted[i],4)}</td><td>{fmt(ols.residuals[i],4)}</td></tr>)}</tbody></table></div></article>
                {showSteps && <article className="econ-steps-card"><h3>4. Goodness of fit</h3><Formula tex={`R^2 = 1 - \\frac{SSE}{SST} = 1 - \\frac{${ols.sse.toFixed(4)}}{${ols.sst.toFixed(4)}} = ${ols.r2.toFixed(5)}`} /><Formula tex={`Adj.\\ R^2 = 1 - (1-R^2)\\frac{n-1}{n-k-1} = ${ols.adjR2 !== null ? ols.adjR2.toFixed(4) : "N/A"}`} /><p className="econ-body-copy">SSE is the sum of squared residuals; SST is the total sum of squares. R² describes the share of sample variation in Y accounted for by the fitted linear relationship. It does not prove causality.</p><div className="econ-interpretation"><strong>Interpretation</strong><p>A one-unit increase in <b>{dataset.columns[xVariable]}</b> is associated with an estimated <b>{fmt(ols.slope)}</b> unit change in <b>{dataset.columns[yVariable]}</b>, on average. R² = <b>{fmt(ols.r2)}</b>. This is an association, not automatically a causal effect.</p></div></article>}
              </>}
              <article className="econ-steps-card econ-multi-regression">
                <h3>5. Multiple Linear Regression and statistical inference</h3>
                <p>Select two or more explanatory variables. The model uses complete observations only; avoid selecting the dependent variable as an X variable.</p>
                <div className="econ-control-row">
                  <label>Dependent variable (Y)
                    <select value={yVariable} onChange={e=>setYVariable(Number(e.target.value))}>{numericColumns.map(c=><option key={c.index} value={c.index}>{c.name}</option>)}</select>
                  </label>
                </div>
                <div className="econ-x-checks">{numericColumns.filter(c=>c.index!==yVariable).map(c=><label key={c.index}><input type="checkbox" checked={xVariables.includes(c.index)} onChange={e=>setXVariables(old=>e.target.checked?[...old,c.index]:old.filter(i=>i!==c.index))}/>{c.name}</label>)}</div>
                {!multiOls ? <p className="econ-empty">Select at least one explanatory variable and provide more complete observations than estimated coefficients. The design matrix must have full rank (no perfect multicollinearity).</p> : <>
                  <Formula tex={`Y_i=\\beta_0+${multiOls.names.map((_,i)=>`\\beta_{${i+1}}X_{${i+1},i}`).join('+')}+\\varepsilon_i`}/>
                  <div className="econ-stat-grid">
                    <article className="econ-stat-card"><span>Complete observations</span><strong>{multiOls.n}</strong></article>
                    <article className="econ-stat-card"><span>R-squared</span><strong>{fmt(multiOls.r2)}</strong></article>
                    <article className="econ-stat-card"><span>Adjusted R²</span><strong>{fmt(multiOls.adjR2)}</strong></article>
                    <article className="econ-stat-card"><span>Residual df</span><strong>{multiOls.df}</strong></article>
                    <article className="econ-stat-card"><span>Overall F statistic</span><strong>{fmt(multiOls.f)}</strong></article>
                    <article className="econ-stat-card"><span>F-test p-value</span><strong>{fmt(multiOls.fP,6)}</strong></article>
                  </div>
                  <h4>Coefficient estimates, standard errors and 95% confidence intervals</h4>
                  <div className="econ-table-wrap"><table className="econ-data-table"><thead><tr><th>Term</th><th>Coefficient</th><th>Std. Error</th><th>t statistic</th><th>p-value</th><th>95% CI lower</th><th>95% CI upper</th></tr></thead><tbody>{["Intercept",...multiOls.names].map((name,i)=><tr key={name}><td>{name}</td><td>{fmt(multiOls.beta[i],5)}</td><td>{fmt(multiOls.se[i],5)}</td><td>{fmt(multiOls.t[i],5)}</td><td>{fmt(multiOls.p[i],6)}</td><td>{fmt(multiOls.lower[i],5)}</td><td>{fmt(multiOls.upper[i],5)}</td></tr>)}</tbody></table></div>
                  <h4>Inference formulas</h4>
                  <Formula tex={`t_j=\\frac{\\hat\\beta_j}{SE(\\hat\\beta_j)},\\qquad CI_{95\\%}=\\hat\\beta_j\\pm t_{0.975,\\,${multiOls.df}}SE(\\hat\\beta_j)`}/>
                  <Formula tex={`F=\\frac{(SST-SSE)/${multiOls.k-1}}{SSE/${multiOls.df}},\\qquad H_0:\\beta_1=\\cdots=\\beta_k=0`}/>
                  <div className="econ-interpretation"><strong>How to read the tests</strong><p>Each coefficient p-value tests H₀: βⱼ = 0 conditional on the other included regressors. The overall F-test tests whether all slope coefficients are jointly zero. At the 5% level, p below 0.05 is evidence against the relevant null hypothesis. Statistical significance does not establish causality or practical importance.</p></div>
                </>}
              </article>
            </div>}
            {activeTab === "diagnostics" && <div className="econ-coming-soon"><span><CircleHelp size={22} /></span><h3>Model diagnostics learning module</h3><p>We will add multicollinearity, heteroskedasticity, autocorrelation, residual normality and specification tests, including hypotheses, test statistics, decision rules and interpretation.</p><small>Diagnostics require an estimated model. They will be enabled after OLS estimation is implemented.</small></div>}
            {activeTab === "timeseries" && <div className="econ-module-content"><div className="econ-control-row"><label>Time / observation variable<select value={xVariable} onChange={(e) => setXVariable(Number(e.target.value))}>{dataset.columns.map((name, i) => <option key={i} value={i}>{name}</option>)}</select></label><label>Series variable<select value={selectedVariable} onChange={(e) => setSelectedVariable(Number(e.target.value))}>{numericColumns.map((col) => <option key={col.index} value={col.index}>{col.name}</option>)}</select></label></div>{currentColumn && <article className="econ-chart-card"><h3>{currentColumn.name} over observations</h3><p>Rows are plotted in their current order. For meaningful time-series analysis, sort the dataset chronologically first.</p><Plot data={[{ x: timeSeriesPoints.map((point) => point.x), y: timeSeriesPoints.map((point) => point.y), type: "scatter", mode: "lines+markers", line: { color: "#8190f5", width: 2 }, marker: { size: 7 } }]} layout={{ autosize: true, height: 320, margin: { l: 48, r: 16, t: 12, b: 48 }, paper_bgcolor: "transparent", plot_bgcolor: "transparent", font: { color: "#aebbd0", size: 11 }, xaxis: { title: { text: dataset.columns[xVariable] }, gridcolor: "rgba(148,163,184,.12)" }, yaxis: { title: { text: currentColumn.name }, gridcolor: "rgba(148,163,184,.12)" } }} config={{ responsive: true, displaylogo: false }} useResizeHandler style={{ width: "100%" }} /></article>}<div className="econ-coming-soon compact"><h3>Next: lags, differences, growth rates, ACF / PACF, ADF and KPSS</h3><p>These methods will include the transformation of each observation and a clear explanation of the assumptions behind each test.</p></div></div>}
          </section>
        </main>
      </div>
    </div>
  );
}
