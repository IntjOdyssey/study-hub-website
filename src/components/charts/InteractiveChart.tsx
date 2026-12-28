import "./charts.css";
import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from "react";
import type { ComponentProps } from "react";
import { Download, RotateCcw, BarChart3 } from "lucide-react";

const LazyPlot = lazy(() => import("react-plotly.js"));
type PlotProps = ComponentProps<typeof LazyPlot>;
type ChartType = "line" | "bar" | "scatter" | "area" | "pie" | "histogram" | "box";

type InteractiveChartProps = PlotProps & {
  chartTitle?: string;
  showControls?: boolean;
};

const getInitialType = (data: PlotProps["data"]): ChartType => {
  const type = (data as any[])?.[0]?.type;
  return (["line", "bar", "scatter", "area", "pie", "histogram", "box"].includes(type)
    ? type
    : type === "scatter" ? "scatter" : "line") as ChartType;
};

export default function InteractiveChart({
  chartTitle = "study-hub-chart",
  showControls = true,
  data,
  layout,
  config,
  ...plotProps
}: InteractiveChartProps) {
  const originalType = useMemo(() => getInitialType(data), [data]);
  const [chartType, setChartType] = useState<ChartType>(originalType);
  const [xField, setXField] = useState("x");
  const [yField, setYField] = useState("y");
  const [graphDiv, setGraphDiv] = useState<HTMLElement | null>(null);
  const [theme, setTheme] = useState({ text: "#475569", muted: "#64748b", grid: "rgba(100,116,139,.18)" });

  useEffect(() => {
    const readTheme = () => {
      const styles = getComputedStyle(document.documentElement);
      const bodyStyles = getComputedStyle(document.body);
      const read = (name: string, fallback: string) =>
        styles.getPropertyValue(name).trim() || bodyStyles.getPropertyValue(name).trim() || fallback;
      setTheme({
        text: read("--text-primary", "#475569"),
        muted: read("--text-secondary", "#64748b"),
        grid: read("--border", "rgba(100,116,139,.18)"),
      });
    };
    readTheme();
    const observer = new MutationObserver(readTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme", "style"] });
    observer.observe(document.body, { attributes: true, attributeFilter: ["class", "data-theme", "style"] });
    return () => observer.disconnect();
  }, []);

  const fields = useMemo(() => {
    const keys = new Set<string>();
    (data as any[] ?? []).forEach((trace) => {
      Object.entries(trace ?? {}).forEach(([key, value]) => {
        if (Array.isArray(value) && value.length > 0) keys.add(key);
      });
    });
    return [...keys];
  }, [data]);

  const xOptions = fields.filter((field) => field !== yField);
  const yOptions = fields.filter((field) => field !== xField);
  const canChooseAxes = fields.length > 2;
  const hasXY = fields.includes(xField) && fields.includes(yField);

  const renderedData = useMemo(() => (data as any[] ?? []).map((trace) => {
    const next: any = { ...trace };
    const sourceX = Array.isArray(trace[xField]) ? trace[xField] : trace.x;
    const sourceY = Array.isArray(trace[yField]) ? trace[yField] : trace.y;

    if (chartType === "pie") {
      next.type = "pie";
      next.labels = sourceX ?? sourceY;
      next.values = sourceY ?? sourceX;
      delete next.x;
      delete next.y;
      delete next.mode;
      return next;
    }
    if (chartType === "histogram") {
      next.type = "histogram";
      next.x = sourceX ?? sourceY;
      delete next.y;
      delete next.mode;
      return next;
    }
    if (chartType === "box") {
      next.type = "box";
      next.y = sourceY ?? sourceX;
      delete next.x;
      delete next.mode;
      return next;
    }

    next.type = chartType === "area" ? "scatter" : chartType;
    if (Array.isArray(sourceX)) next.x = sourceX;
    if (Array.isArray(sourceY)) next.y = sourceY;
    if (chartType === "line") next.mode = "lines+markers";
    if (chartType === "scatter") next.mode = "markers";
    if (chartType === "area") {
      next.mode = "lines";
      next.fill = "tozeroy";
    }
    return next;
  }), [data, chartType, xField, yField]);

  const resetControls = useCallback(() => {
    setChartType(originalType);
    setXField("x");
    setYField("y");
  }, [originalType]);

  const downloadPng = async () => {
    if (!graphDiv) return;
    const plotly = await import("plotly.js");
    await plotly.downloadImage(graphDiv as any, {
      format: "png",
      filename: chartTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      width: 1800,
      height: 1100,
      scale: 2,
    });
  };

  return (
    <section className="sh-chart">
      {showControls && (
        <div className="sh-chart-toolbar" aria-label="Chart controls">
          <label className="sh-chart-control">
            <span><BarChart3 size={13} /> Chart type</span>
            <select value={chartType} onChange={(e) => setChartType(e.target.value as ChartType)}>
              <option value="line">Line</option>
              <option value="bar">Bar</option>
              <option value="scatter">Scatter</option>
              <option value="area">Area</option>
              <option value="pie">Pie</option>
              <option value="histogram">Histogram</option>
              <option value="box">Box plot</option>
            </select>
          </label>
          {canChooseAxes && chartType !== "pie" && chartType !== "histogram" && chartType !== "box" && (
            <>
              <label className="sh-chart-control">
                <span>X axis</span>
                <select value={xField} onChange={(e) => setXField(e.target.value)}>
                  {xOptions.map((field) => <option key={field} value={field}>{field}</option>)}
                </select>
              </label>
              <label className="sh-chart-control">
                <span>Y axis</span>
                <select value={yField} onChange={(e) => setYField(e.target.value)}>
                  {yOptions.map((field) => <option key={field} value={field}>{field}</option>)}
                </select>
              </label>
            </>
          )}
          <button type="button" className="sh-chart-reset" onClick={resetControls} title="Reset chart controls">
            <RotateCcw size={14} /> Reset
          </button>
          <button type="button" className="sh-chart-download" onClick={downloadPng} disabled={!graphDiv}>
            <Download size={14} /> Download PNG
          </button>
        </div>
      )}
      <Suspense fallback={<div className="sh-chart-loading" role="status">Loading chart…</div>}>
        <LazyPlot
          {...plotProps}
          data={renderedData as any}
          layout={{
            autosize: true,
            font: { ...(layout as any)?.font, color: theme.text },
            paper_bgcolor: "transparent",
            plot_bgcolor: "transparent",
            ...(layout as any),
            xaxis: { ...(layout as any)?.xaxis, tickfont: { ...(layout as any)?.xaxis?.tickfont, color: theme.muted }, gridcolor: theme.grid },
            yaxis: { ...(layout as any)?.yaxis, tickfont: { ...(layout as any)?.yaxis?.tickfont, color: theme.muted }, gridcolor: theme.grid },
          }}
          config={{ responsive: true, displaylogo: false, ...(config as any) }}
          onInitialized={(_figure, div) => setGraphDiv(div as unknown as HTMLElement)}
          onUpdate={(_figure, div) => setGraphDiv(div as unknown as HTMLElement)}
        />
      </Suspense>
    </section>
  );
}
