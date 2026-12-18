
import { useMemo, useState } from "react";
import Plot from "react-plotly.js";

type Scenario = "demand" | "cost";

const BASE_AD_INTERCEPT = 140;
const BASE_SRAS_INTERCEPT = 15;
const AD_SLOPE = 0.45;
const SRAS_SLOPE = 0.45;

const OUTPUT_MIN = 0;
const OUTPUT_MAX = 200;

function getEquilibrium(
  scenario: Scenario,
  shock: number
) {
  const adIntercept =
    BASE_AD_INTERCEPT +
    (scenario === "demand" ? shock : 0);

  const srasIntercept =
    BASE_SRAS_INTERCEPT +
    (scenario === "cost" ? shock : 0);

  const output =
    (adIntercept - srasIntercept) /
    (AD_SLOPE + SRAS_SLOPE);

  const price =
    srasIntercept + SRAS_SLOPE * output;

  return { output, price };
}

export default function PakistanInflationTypesSimulation() {
  const [scenario, setScenario] = useState<Scenario>("demand");
  const [shock, setShock] = useState(15);

  const initial = getEquilibrium("demand", 0);
  const current = getEquilibrium(scenario, shock);

  const chartData = useMemo(() => {
    const outputValues = Array.from(
      { length: 101 },
      (_, i) => i * 2
    );

    const baseAD = outputValues.map(
      (output) =>
        BASE_AD_INTERCEPT - AD_SLOPE * output
    );

    const shiftedAD = outputValues.map(
      (output) =>
        BASE_AD_INTERCEPT +
        (scenario === "demand" ? shock : 0) -
        AD_SLOPE * output
    );

    const baseSRAS = outputValues.map(
      (output) =>
        BASE_SRAS_INTERCEPT + SRAS_SLOPE * output
    );

    const shiftedSRAS = outputValues.map(
      (output) =>
        BASE_SRAS_INTERCEPT +
        (scenario === "cost" ? shock : 0) +
        SRAS_SLOPE * output
    );

    const traces: any[] = [
      {
        x: outputValues,
        y: baseAD,
        type: "scatter",
        mode: "lines",
        name: "Initial AD",
        line: { color: "#64748b", dash: "dash", width: 2 },
      },
      {
        x: outputValues,
        y: baseSRAS,
        type: "scatter",
        mode: "lines",
        name: "Initial SRAS",
        line: { color: "#64748b", dash: "dash", width: 2 },
      },
    ];

    if (scenario === "demand") {
      traces.push({
        x: outputValues,
        y: shiftedAD,
        type: "scatter",
        mode: "lines",
        name: "New AD",
        line: { color: "#2563eb", width: 3 },
      });
      traces.push({
        x: outputValues,
        y: baseSRAS,
        type: "scatter",
        mode: "lines",
        name: "SRAS",
        showlegend: false,
        line: { color: "#16a34a", width: 3 },
      });
    } else {
      traces.push({
        x: outputValues,
        y: baseAD,
        type: "scatter",
        mode: "lines",
        name: "AD",
        showlegend: false,
        line: { color: "#2563eb", width: 3 },
      });
      traces.push({
        x: outputValues,
        y: shiftedSRAS,
        type: "scatter",
        mode: "lines",
        name: "New SRAS",
        line: { color: "#dc2626", width: 3 },
      });
    }

    traces.push(
      {
        x: [initial.output],
        y: [initial.price],
        type: "scatter",
        mode: "markers+text",
        name: "Initial equilibrium",
        text: ["E1"],
        textposition: "bottom left",
        marker: { size: 12, color: "#64748b" },
      },
      {
        x: [current.output],
        y: [current.price],
        type: "scatter",
        mode: "markers+text",
        name: "New equilibrium",
        text: ["E2"],
        textposition: "top right",
        marker: {
          size: 13,
          color: scenario === "demand" ? "#2563eb" : "#dc2626",
        },
      }
    );

    return traces;
  }, [scenario, shock, initial.output, initial.price, current.output, current.price]);

  const outputChange = current.output - initial.output;
  const priceChange = current.price - initial.price;

  const isDemand = scenario === "demand";

  return (
    <div className="pits-simulation">
      

      <div className="pits-controls">
        <div className="pits-control-group">
          <label>Choose inflation mechanism</label>
          <div className="pits-scenario-buttons">
            <button
              type="button"
              className={isDemand ? "active demand" : ""}
              onClick={() => setScenario("demand")}
            >
              Demand-Pull
            </button>
            <button
              type="button"
              className={!isDemand ? "active cost" : ""}
              onClick={() => setScenario("cost")}
            >
              Cost-Push
            </button>
          </div>
        </div>

        <div className="pits-control-group">
          <div className="pits-slider-heading">
            <label>Size of economic shock</label>
            <strong>{shock} points</strong>
          </div>
          <input
            type="range"
            min="0"
            max="30"
            step="1"
            value={shock}
            onChange={(event) => setShock(Number(event.target.value))}
          />
          <div className="pits-range-labels">
            <span>No shock</span>
            <span>Large shock</span>
          </div>
        </div>
      </div>

      <div className="pits-chart">
        <Plot
          data={chartData}
          layout={{
            autosize: true,
            height: 390,
            margin: { l: 58, r: 20, t: 25, b: 58 },
            paper_bgcolor: "rgba(0,0,0,0)",
            plot_bgcolor: "rgba(0,0,0,0)",
            font: { color: "inherit" },
            xaxis: {
              title: { text: "Real Output (Y)" },
              range: [OUTPUT_MIN, OUTPUT_MAX],
              gridcolor: "rgba(128,128,128,0.18)",
              zeroline: false,
            },
            yaxis: {
              title: { text: "Price Level (P)" },
              range: [0, 155],
              gridcolor: "rgba(128,128,128,0.18)",
              zeroline: false,
            },
            legend: {
              orientation: "h",
              y: -0.25,
            },
            showlegend: true,
          }}
          config={{
            responsive: true,
            displayModeBar: false,
          }}
          style={{ width: "100%" }}
          useResizeHandler
        />
      </div>

      <div className="pits-results">
        <div className="pits-result-card">
          <span>Initial price level</span>
          <strong>{initial.price.toFixed(1)}</strong>
        </div>
        <div className="pits-result-card">
          <span>New price level</span>
          <strong>{current.price.toFixed(1)}</strong>
        </div>
        <div className="pits-result-card">
          <span>Initial real output</span>
          <strong>{initial.output.toFixed(1)}</strong>
        </div>
        <div className="pits-result-card">
          <span>New real output</span>
          <strong>{current.output.toFixed(1)}</strong>
        </div>
      </div>

      <div className="pits-explanation">
        <h4>
          {isDemand
            ? "Demand-Pull Inflation: What is happening?"
            : "Cost-Push Inflation: What is happening?"}
        </h4>

        {isDemand ? (
          <>
            <p>
              Aggregate Demand shifts to the right from AD1 to AD2.
              The new equilibrium moves to a higher price level and
              higher real output.
            </p>
            <p>
              <strong>Pakistan-related channels:</strong> An increase
              in government spending, household consumption or
              credit-supported spending can raise aggregate demand.
              If domestic production cannot respond sufficiently,
              prices may increase.
            </p>
            <p className="pits-outcome">
              Result: Price level increases by {priceChange.toFixed(1)}
              {" "}points and real output changes by{" "}
              {outputChange.toFixed(1)} points.
            </p>
          </>
        ) : (
          <>
            <p>
              Short-Run Aggregate Supply shifts to the left from
              SRAS1 to SRAS2. The new equilibrium has a higher price
              level but lower real output.
            </p>
            <p>
              <strong>Pakistan-related channels:</strong> Higher
              petroleum prices, electricity and gas tariffs,
              rupee depreciation and imported raw material costs
              can increase businesses' production costs.
            </p>
            <p className="pits-outcome">
              Result: Price level increases by {priceChange.toFixed(1)}
              {" "}points and real output changes by{" "}
              {outputChange.toFixed(1)} points.
            </p>
          </>
        )}
      </div>

      <div className="pits-note">
        <strong>Academic note:</strong> This is a simplified AD-AS
        teaching model. The numerical values are illustrative index
        points, not actual Pakistan CPI, GDP or SBP observations.
        The model holds other factors constant.
      </div>

      <button
        type="button"
        className="pits-reset"
        onClick={() => {
          setScenario("demand");
          setShock(15);
        }}
      >
        Reset simulation
      </button>
    </div>
  );
}
