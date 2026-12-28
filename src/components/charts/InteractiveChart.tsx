import "./charts.css";
import { lazy, Suspense, useMemo, useState } from "react";
import type { ComponentProps } from "react";
import { Download, BarChart3 } from "lucide-react";

const LazyPlot = lazy(() => import("react-plotly.js"));
type PlotProps = ComponentProps<typeof LazyPlot>;

type InteractiveChartProps = PlotProps & {
  chartTitle?: string;
  showControls?: boolean;
};

export default function InteractiveChart({
  chartTitle = "study-hub-chart",
  showControls = true,
  data,
  layout,
  config,
  ...plotProps
}: InteractiveChartProps) {
  const [chartType, setChartType] = useState<"line" | "bar" | "scatter">(() => {
    const type = (data as any[])?.[0]?.type;
    return type === "bar" || type === "scatter" ? type : "line";
  });
  const [xField, setXField] = useState("x");
  const [yField, setYField] = useState("y");
  const [graphDiv, setGraphDiv] = useState<HTMLElement | null>(null);

  const firstTrace = (data as any[])?.[0] ?? {};
  const fields = useMemo(() => {
    const keys = new Set<string>();
    (data as any[] ?? []).forEach((trace) => {
      Object.entries(trace ?? {}).forEach(([key, value]) => {
        if (Array.isArray(value) && value.length > 0) keys.add(key);
      });
    });
    return [...keys];
  }, [data]);
  const hasXY = fields.includes("x") && fields.includes("y") &&
    Array.isArray(firstTrace.x) && Array.isArray(firstTrace.y);
  const supportedType = ["pie", "box", "histogram", "heatmap"].includes(firstTrace.type);
  const renderedData = useMemo(() => (data as any[] ?? []).map((trace) => {
    if (supportedType) return trace;
    const next = { ...trace, type: chartType };
    if (hasXY) {
      if (xField !== "x" && Array.isArray(trace[xField])) next.x = trace[xField];
      if (yField !== "y" && Array.isArray(trace[yField])) next.y = trace[yField];
    }
    if (chartType === "line") next.mode = "lines+markers";
    if (chartType === "scatter") next.mode = "markers";
    return next;
  }), [data, chartType, xField, yField, hasXY, supportedType]);

  const downloadPng = async () => {
    if (!graphDiv) return;
    const plotly = await import("plotly.js");
    await plotly.downloadImage(graphDiv as any, {
      format: "png",
      filename: chartTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      width: 1400,
      height: 900,
      scale: 2,
    });
  };

  return (
    <section className="sh-chart">
      {showControls && (
        <div className="sh-chart-toolbar" aria-label="Chart controls">
          {!supportedType && (
            <label className="sh-chart-control">
              <span><BarChart3 size={13} /> Chart type</span>
              <select value={chartType} onChange={(e) => setChartType(e.target.value as typeof chartType)}>
                <option value="line">Line</option>
                <option value="bar">Bar</option>
                <option value="scatter">Scatter</option>
              </select>
            </label>
          )}
          {hasXY && fields.length > 2 && (
            <>
              <label className="sh-chart-control">
                <span>X axis</span>
                <select value={xField} onChange={(e) => setXField(e.target.value)}>
                  {fields.filter((field) => field !== yField).map((field) => <option key={field} value={field}>{field}</option>)}
                </select>
              </label>
              <label className="sh-chart-control">
                <span>Y axis</span>
                <select value={yField} onChange={(e) => setYField(e.target.value)}>
                  {fields.filter((field) => field !== xField).map((field) => <option key={field} value={field}>{field}</option>)}
                </select>
              </label>
            </>
          )}
          <button type="button" className="sh-chart-download" onClick={downloadPng} disabled={!graphDiv}>
            <Download size={14} /> PNG
          </button>
        </div>
      )}
      <Suspense fallback={<div className="sh-chart-loading" role="status">Loading chart…</div>}>
        <LazyPlot
          {...plotProps}
          data={renderedData as any}
          layout={{ autosize: true, ...(layout as any) }}
          config={{ responsive: true, displaylogo: false, ...(config as any) }}
          onInitialized={(_figure, div) => setGraphDiv(div as unknown as HTMLElement)}
          onUpdate={(_figure, div) => setGraphDiv(div as unknown as HTMLElement)}
        />
      </Suspense>
    </section>
  );
}
