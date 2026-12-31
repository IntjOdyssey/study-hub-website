import { useMemo } from "react";
import { compile } from "mathjs";
import InteractiveChart from "../charts/InteractiveChart";
import "./academic-visuals.css";

type MathGraphConfig = {
  expression: string;
  title?: string;
  xMin?: number;
  xMax?: number;
  samples?: number;
  xLabel?: string;
  yLabel?: string;
};

const ALLOWED_FUNCTIONS = new Set([
  "sin", "cos", "tan", "asin", "acos", "atan",
  "sinh", "cosh", "tanh", "exp", "log", "log10",
  "sqrt", "abs", "ceil", "floor", "round",
]);
const ALLOWED_CONSTANTS = new Set(["x", "pi", "e"]);

function buildSeries(expression: string, xMin: number, xMax: number, samples: number) {
  // Restrict expressions to arithmetic, x, approved constants and approved math functions.
  if (!expression || expression.length > 160 ||
      /[^0-9a-zA-Z_+\-*/^().,\s]/.test(expression) ||
      /[=;{}\[\]'"`]/.test(expression)) {
    throw new Error("Unsupported expression");
  }

  const identifiers = expression.match(/[a-zA-Z_][a-zA-Z0-9_]*/g) ?? [];
  for (const identifier of identifiers) {
    if (!ALLOWED_CONSTANTS.has(identifier) && !ALLOWED_FUNCTIONS.has(identifier)) {
      throw new Error("Unsupported identifier");
    }
  }

  const compiled = compile(expression);
  const x: number[] = [];
  const y: number[] = [];
  for (let i = 0; i <= samples; i += 1) {
    const value = xMin + ((xMax - xMin) * i) / samples;
    try {
      const result = compiled.evaluate({ x: value });
      x.push(Number(value.toFixed(5)));
      y.push(typeof result === "number" && Number.isFinite(result) ? result : NaN);
    } catch {
      x.push(Number(value.toFixed(5)));
      y.push(NaN);
    }
  }
  return { x, y };
}

export default function MathGraphRenderer({ config }: { config: MathGraphConfig }) {
  const result = useMemo(() => {
    try {
      const xMin = config.xMin ?? -10;
      const xMax = config.xMax ?? 10;
      const samples = Math.min(1000, Math.max(50, Math.floor(config.samples ?? 300)));
      if (!Number.isFinite(xMin) || !Number.isFinite(xMax) || xMin >= xMax) {
        throw new Error("Invalid graph range");
      }
      return { series: buildSeries(config.expression, xMin, xMax, samples), error: "" };
    } catch {
      return { series: null, error: "Invalid function or graph settings. Use x, arithmetic operators and supported functions such as sin(x), exp(x), log(x) and sqrt(x)." };
    }
  }, [config]);

  if (result.error || !result.series) {
    return <div className="chapter-visual-error" role="alert">{result.error}</div>;
  }

  return (
    <section className="chapter-mathgraph">
      {config.title && <h3 className="chapter-mathgraph-title">{config.title}</h3>}
      <InteractiveChart
        chartTitle={config.title || "mathematical-function"}
        data={[{
          type: "scatter",
          mode: "lines",
          name: `y = ${config.expression}`,
          x: result.series.x,
          y: result.series.y,
          connectgaps: false,
        }]}
        layout={{
          autosize: true,
          height: 420,
          margin: { l: 58, r: 20, t: 35, b: 65 },
          xaxis: { title: { text: config.xLabel || "x" }, zeroline: true },
          yaxis: { title: { text: config.yLabel || "f(x)" }, zeroline: true },
          showlegend: true,
        }}
        config={{ responsive: true, displaylogo: false, scrollZoom: true }}
        style={{ width: "100%", height: "420px" }}
        useResizeHandler
      />
      <p className="chapter-mathgraph-expression">
        Function: <code>f(x) = {config.expression}</code>
      </p>
    </section>
  );
}
