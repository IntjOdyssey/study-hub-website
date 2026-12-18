
import { useMemo, useState } from "react";
import Plot from "react-plotly.js";
import type { Data, Layout } from "plotly.js";

type Scenario = "no-borrowing" | "borrowing";

const FLOOR_RATE = 11;
const INITIAL_DISCOUNT_RATE = 13;

const Q_AT_CEILING = 160;
const Q_AT_FLOOR = 340;
const DEMAND_SLOPE =
  (Q_AT_FLOOR - Q_AT_CEILING) /
  (INITIAL_DISCOUNT_RATE - FLOOR_RATE);

const INITIAL_NBR_NO_BORROWING = 200;
const INITIAL_NBR_BORROWING = 100;

function demandAtRate(rate: number) {
  if (rate <= FLOOR_RATE) return Q_AT_FLOOR;

  if (rate >= INITIAL_DISCOUNT_RATE) {
    return Q_AT_CEILING;
  }

  return (
    Q_AT_CEILING +
    DEMAND_SLOPE * (INITIAL_DISCOUNT_RATE - rate)
  );
}

function rateAtReserves(reserves: number) {
  return (
    INITIAL_DISCOUNT_RATE -
    (reserves - Q_AT_CEILING) / DEMAND_SLOPE
  );
}

export default function PakistanDiscountLendingSimulation() {
  const [scenario, setScenario] =
    useState<Scenario>("no-borrowing");

  const [discountRate, setDiscountRate] =
    useState(INITIAL_DISCOUNT_RATE);

  const initialNBR =
    scenario === "no-borrowing"
      ? INITIAL_NBR_NO_BORROWING
      : INITIAL_NBR_BORROWING;

  const initialDemandQuantity =
    demandAtRate(INITIAL_DISCOUNT_RATE);

  const newDemandQuantity = demandAtRate(discountRate);

  const initialEquilibriumRate =
    scenario === "no-borrowing"
      ? rateAtReserves(initialNBR)
      : INITIAL_DISCOUNT_RATE;

  const newEquilibriumRate =
    scenario === "no-borrowing"
      ? rateAtReserves(initialNBR)
      : discountRate;

  const initialEquilibriumQuantity =
    scenario === "no-borrowing"
      ? initialNBR
      : initialDemandQuantity;

  const newEquilibriumQuantity =
    scenario === "no-borrowing"
      ? initialNBR
      : newDemandQuantity;

  const initialBorrowedReserves =
    scenario === "borrowing"
      ? Math.max(0, initialDemandQuantity - initialNBR)
      : 0;

  const newBorrowedReserves =
    scenario === "borrowing"
      ? Math.max(0, newDemandQuantity - initialNBR)
      : 0;

  const borrowedChange =
    newBorrowedReserves - initialBorrowedReserves;

  const chartData = useMemo<Data[]>(() => {
    const demandX: number[] = [];
    const demandY: number[] = [];

    // Existing Pakistan reserve demand curve
    for (let i = 0; i <= 40; i++) {
      const rate =
        INITIAL_DISCOUNT_RATE -
        (i / 40) *
          (INITIAL_DISCOUNT_RATE - FLOOR_RATE);

      const quantity = demandAtRate(rate);

      demandX.push(quantity);
      demandY.push(rate);
    }

    // Horizontal demand segment at the floor rate
    demandX.push(470);
    demandY.push(FLOOR_RATE);

    const oldRate = INITIAL_DISCOUNT_RATE;
    const newRate = discountRate;

    return [
      {
        x: demandX,
        y: demandY,
        type: "scatter",
        mode: "lines",
        name: "Demand for Reserves (Rd)",
        line: { color: "#0ea5e9", width: 4 },
        hovertemplate:
          "Reserves: %{x:.1f} Rs bn<br>Repo rate: %{y:.2f}%<extra>Rd</extra>",
      },

      // Initial supply curve Rs1
      {
        x: [initialNBR, initialNBR, 470],
        y: [FLOOR_RATE, oldRate, oldRate],
        type: "scatter",
        mode: "lines",
        name: "Initial Supply (Rs₁)",
        line: {
          color: "#f59e0b",
          width: 3,
          dash: "dash",
        },
        hoverinfo: "skip",
      },

      // New supply curve Rs2 after discount-rate change
      {
        x: [initialNBR, initialNBR, 470],
        y: [FLOOR_RATE, newRate, newRate],
        type: "scatter",
        mode: "lines",
        name: "New Supply (Rs₂)",
        line: {
          color: "#dc2626",
          width: 4,
        },
        hoverinfo: "skip",
      },

      // Initial equilibrium point 1
      {
        x: [initialEquilibriumQuantity],
        y: [initialEquilibriumRate],
        type: "scatter",
        mode: "markers",
        name: "Initial Equilibrium (1)",
        marker: {
          color: "#0ea5e9",
          size: 13,
          symbol: "circle",
          line: { color: "#ffffff", width: 1.5 },
        },
        hovertemplate:
          "Point 1<br>Initial rate: %{y:.2f}%<br>Reserves: %{x:.1f} Rs bn<extra></extra>",
      },

      // New equilibrium point 2
      {
        x: [newEquilibriumQuantity],
        y: [newEquilibriumRate],
        type: "scatter",
        mode: "markers",
        name: "New Equilibrium (2)",
        marker: {
          color: "#dc2626",
          size: 14,
          symbol: "diamond",
          line: { color: "#ffffff", width: 1.5 },
        },
        hovertemplate:
          "Point 2<br>New rate: %{y:.2f}%<br>Reserves: %{x:.1f} Rs bn<extra></extra>",
      },
    ];
  }, [
    scenario,
    discountRate,
    initialNBR,
    initialEquilibriumQuantity,
    initialEquilibriumRate,
    newEquilibriumQuantity,
    newEquilibriumRate,
  ]);

  const chartLayout: Partial<Layout> = {
    autosize: true,
    paper_bgcolor: "rgba(0,0,0,0)",
    plot_bgcolor: "rgba(0,0,0,0)",
    font: { color: "#94a3b8", size: 12 },
    margin: { l: 65, r: 25, t: 35, b: 75 },
    xaxis: {
      title: { text: "Quantity of Reserves (Rs billion)" },
      range: [0, 480],
      gridcolor: "rgba(148,163,184,0.16)",
      zeroline: false,
    },
    yaxis: {
      title: { text: "Overnight Interbank Repo Rate (%)" },
      range: [FLOOR_RATE - 0.5, 14.5],
      dtick: 0.5,
      ticksuffix: "%",
      gridcolor: "rgba(148,163,184,0.16)",
      zeroline: false,
    },
    legend: {
      orientation: "h",
      y: -0.28,
      x: 0,
    },
    annotations: [
      {
        x: initialEquilibriumQuantity,
        y: initialEquilibriumRate,
        text: "1",
        showarrow: false,
        xshift: -12,
        yshift: 14,
        font: { color: "#0ea5e9", size: 15 },
      },
      {
        x: newEquilibriumQuantity,
        y: newEquilibriumRate,
        text: "2",
        showarrow: false,
        xshift: 12,
        yshift: 14,
        font: { color: "#dc2626", size: 15 },
      },
      {
        x: 465,
        y: FLOOR_RATE,
        text: "SBP Floor Rate",
        showarrow: false,
        xanchor: "right",
        yshift: -14,
        font: { color: "#0ea5e9" },
      },
      {
        x: initialNBR,
        y: 11.1,
        text: "NBR",
        showarrow: false,
        yshift: -14,
        font: { color: "#f59e0b" },
      },
    ],
  };

  const resetSimulation = () => {
    setDiscountRate(INITIAL_DISCOUNT_RATE);
  };

  const handleScenarioChange = (value: Scenario) => {
    setScenario(value);
    setDiscountRate(INITIAL_DISCOUNT_RATE);
  };

  const isDiscountRateLower =
    discountRate < INITIAL_DISCOUNT_RATE;

  const explanation =
    scenario === "no-borrowing"
      ? {
          title: "Panel (a): No Discount Lending (BR = 0)",
          text: isDiscountRateLower
            ? "Step 1. SBP lowers the discount rate. The horizontal part of the reserve supply curve shifts downward from Rs₁ to Rs₂. Step 2. Banks were not borrowing from SBP because the market equilibrium was already below the discount rate. The equilibrium remains at the intersection of reserve demand and the vertical supply segment. Therefore, the Overnight Interbank Repo Rate does not change."
            : "Banks are not borrowing from SBP. The market equilibrium lies on the vertical part of reserve supply. Lowering the discount rate will move the horizontal part of supply downward, but it will not change the equilibrium repo rate.",
        }
      : {
          title: "Panel (b): Discount Lending (BR > 0)",
          text: isDiscountRateLower
            ? "Step 1. SBP lowers the discount rate from its initial level. The horizontal part of reserve supply shifts downward from Rs₁ to Rs₂. Step 2. Banks are already borrowing from SBP, so the equilibrium repo rate falls with the discount rate. At the lower rate, banks demand more reserves. Borrowed reserves increase from BR₁ to BR₂."
            : "Banks are borrowing from SBP because non-borrowed reserves are below the quantity of reserves demanded at the discount rate. The equilibrium Overnight Interbank Repo Rate equals the discount rate. Lowering the discount rate will reduce the equilibrium repo rate and increase borrowed reserves.",
        };

  return (
    <div className="pdl-simulation">
      

      <div className="pdl-control">
        <label htmlFor="pdl-scenario">Select the case</label>
        <select
          id="pdl-scenario"
          value={scenario}
          onChange={(event) =>
            handleScenarioChange(event.target.value as Scenario)
          }
        >
          <option value="no-borrowing">
            Panel (a): No discount lending (BR = 0)
          </option>
          <option value="borrowing">
            Panel (b): Banks are borrowing (BR greater than 0)
          </option>
        </select>
      </div>

      <div className="pdl-control">
        <div className="pdl-control-heading">
          <label htmlFor="pdl-discount-rate">
            SBP Discount Rate (id)
          </label>
          <strong>{discountRate.toFixed(2)}%</strong>
        </div>

        <input
          id="pdl-discount-rate"
          type="range"
          min={scenario === "no-borrowing" ? 12.6 : 11}
          max="13"
          step="0.1"
          value={discountRate}
          onChange={(event) =>
            setDiscountRate(Number(event.target.value))
          }
        />

        <div className="pdl-range-labels">
          <span>
            {scenario === "no-borrowing" ? "12.6%" : "11.0%"}
          </span>
          <span>13.0%</span>
        </div>
      </div>

      <div className="pdl-chart">
        <Plot
          data={chartData}
          layout={chartLayout}
          config={{
            responsive: true,
            displayModeBar: true,
            displaylogo: false,
          }}
          style={{ width: "100%", height: "100%" }}
          useResizeHandler
        />
      </div>

      <div className="pdl-results">
        <div className="pdl-result">
          <span>Initial Discount Rate</span>
          <strong>{INITIAL_DISCOUNT_RATE.toFixed(2)}%</strong>
        </div>

        <div className="pdl-result">
          <span>New Discount Rate</span>
          <strong>{discountRate.toFixed(2)}%</strong>
        </div>

        <div className="pdl-result">
          <span>Initial Repo Rate (1)</span>
          <strong>{initialEquilibriumRate.toFixed(2)}%</strong>
        </div>

        <div className="pdl-result">
          <span>New Repo Rate (2)</span>
          <strong>{newEquilibriumRate.toFixed(2)}%</strong>
        </div>

        {scenario === "borrowing" && (
          <>
            <div className="pdl-result">
              <span>Initial Borrowed Reserves (BR₁)</span>
              <strong>
                {initialBorrowedReserves.toFixed(1)} Rs bn
              </strong>
            </div>

            <div className="pdl-result">
              <span>New Borrowed Reserves (BR₂)</span>
              <strong>
                {newBorrowedReserves.toFixed(1)} Rs bn
              </strong>
            </div>

            <div className="pdl-result">
              <span>Change in Borrowed Reserves</span>
              <strong>
                +{borrowedChange.toFixed(1)} Rs bn
              </strong>
            </div>
          </>
        )}
      </div>

      <div className="pdl-explanation">
        <strong>{explanation.title}</strong>
        <p>{explanation.text}</p>
      </div>

      <button
        type="button"
        className="pdl-reset"
        onClick={resetSimulation}
      >
        Reset Simulation
      </button>

      <p className="pdl-disclaimer">
        Simplified example model. Rates and reserve quantities
        are illustrative, not live SBP data. The discount lending
        facility is represented as a simplified ceiling facility.
      </p>
    </div>
  );
}
