
import { useMemo, useState } from "react";
import Plot from "react-plotly.js";
import type { Data, Layout } from "plotly.js";

const FLOOR_RATE = 11;
const CEILING_RATE = 13;

const Q_AT_CEILING = 160;
const Q_AT_FLOOR = 340;

const INITIAL_NBR = 200;

function demandQuantityAtRate(rate: number, shift: number) {
  if (rate <= FLOOR_RATE) {
    return Q_AT_FLOOR + shift;
  }

  if (rate >= CEILING_RATE) {
    return Q_AT_CEILING + shift;
  }

  return (
    Q_AT_CEILING +
    ((CEILING_RATE - rate) / (CEILING_RATE - FLOOR_RATE)) *
      (Q_AT_FLOOR - Q_AT_CEILING) +
    shift
  );
}

function calculateEquilibrium(demandShift: number) {
  const qAtCeiling = Q_AT_CEILING + demandShift;
  const qAtFloor = Q_AT_FLOOR + demandShift;

  if (INITIAL_NBR <= qAtCeiling) {
    return {
      rate: CEILING_RATE,
      quantity: qAtCeiling,
      position: "ceiling" as const,
    };
  }

  if (INITIAL_NBR >= qAtFloor) {
    return {
      rate: FLOOR_RATE,
      quantity: INITIAL_NBR,
      position: "floor" as const,
    };
  }

  const rate =
    CEILING_RATE -
    ((INITIAL_NBR - qAtCeiling) / (qAtFloor - qAtCeiling)) *
      (CEILING_RATE - FLOOR_RATE);

  return {
    rate,
    quantity: INITIAL_NBR,
    position: "downward" as const,
  };
}

export default function PakistanReserveRequirementsSimulation() {
  const [reserveDemandShift, setReserveDemandShift] = useState(0);

  const initialEquilibrium = calculateEquilibrium(0);
  const newEquilibrium = calculateEquilibrium(reserveDemandShift);

  const rateChange =
    newEquilibrium.rate - initialEquilibrium.rate;

  const chartData = useMemo<Data[]>(() => {
    const initialDemandX: number[] = [];
    const initialDemandY: number[] = [];

    const newDemandX: number[] = [];
    const newDemandY: number[] = [];

    // Original demand curve Rd1
    for (let i = 0; i <= 40; i++) {
      const rate =
        CEILING_RATE -
        (i / 40) * (CEILING_RATE - FLOOR_RATE);

      initialDemandX.push(
        demandQuantityAtRate(rate, 0)
      );
      initialDemandY.push(rate);

      newDemandX.push(
        demandQuantityAtRate(rate, reserveDemandShift)
      );
      newDemandY.push(rate);
    }

    // Horizontal floor segment of both demand curves
    initialDemandX.push(470);
    initialDemandY.push(FLOOR_RATE);

    newDemandX.push(470 + reserveDemandShift);
    newDemandY.push(FLOOR_RATE);

    return [
      // Original reserve demand Rd1
      {
        x: initialDemandX,
        y: initialDemandY,
        type: "scatter",
        mode: "lines",
        name: "Initial Demand (Rd₁)",
        line: {
          color: "#0ea5e9",
          width: 3,
          dash: "dash",
        },
        hovertemplate:
          "Initial demand<br>Reserves: %{x:.1f} Rs bn<br>Rate: %{y:.2f}%<extra></extra>",
      },

      // New reserve demand Rd2
      {
        x: newDemandX,
        y: newDemandY,
        type: "scatter",
        mode: "lines",
        name: "New Demand (Rd₂)",
        line: {
          color: "#dc2626",
          width: 4,
        },
        hovertemplate:
          "New demand<br>Reserves: %{x:.1f} Rs bn<br>Rate: %{y:.2f}%<extra></extra>",
      },

      // Reserve supply remains unchanged
      {
        x: [INITIAL_NBR, INITIAL_NBR, 470],
        y: [FLOOR_RATE, CEILING_RATE, CEILING_RATE],
        type: "scatter",
        mode: "lines",
        name: "Reserve Supply (Rs)",
        line: {
          color: "#f59e0b",
          width: 4,
        },
        hoverinfo: "skip",
      },

      // Initial equilibrium point 1
      {
        x: [initialEquilibrium.quantity],
        y: [initialEquilibrium.rate],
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
        x: [newEquilibrium.quantity],
        y: [newEquilibrium.rate],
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
    reserveDemandShift,
    initialEquilibrium.quantity,
    initialEquilibrium.rate,
    newEquilibrium.quantity,
    newEquilibrium.rate,
  ]);

  const chartLayout: Partial<Layout> = {
    autosize: true,
    paper_bgcolor: "rgba(0,0,0,0)",
    plot_bgcolor: "rgba(0,0,0,0)",
    font: {
      color: "#94a3b8",
      size: 12,
    },
    margin: { l: 65, r: 25, t: 35, b: 75 },
    xaxis: {
      title: { text: "Quantity of Reserves (Rs billion)" },
      range: [0, 500],
      gridcolor: "rgba(148,163,184,0.16)",
      zeroline: false,
    },
    yaxis: {
      title: { text: "Overnight Interbank Repo Rate (%)" },
      range: [FLOOR_RATE - 0.5, CEILING_RATE + 0.5],
      dtick: 0.25,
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
        x: initialEquilibrium.quantity,
        y: initialEquilibrium.rate,
        text: "1",
        showarrow: false,
        xshift: -12,
        yshift: 14,
        font: { color: "#0ea5e9", size: 15 },
      },
      {
        x: newEquilibrium.quantity,
        y: newEquilibrium.rate,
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
    ],
  };

  const resetSimulation = () => {
    setReserveDemandShift(0);
  };

  let explanationTitle = "No Change in Reserve Requirements";

  let explanationText =
    "The required reserve ratio has not changed. Reserve demand remains at Rd₁, so the initial and new equilibrium points overlap.";

  if (reserveDemandShift > 0) {
    explanationTitle =
      "Step 1. Higher Reserve Requirements Shift Demand to the Right";

    explanationText =
      "Banks must hold more reserves to meet the higher required reserve ratio. This increases their demand for reserves, shifting the demand curve right from Rd₁ to Rd₂. " +
      "Step 2. Reserve supply remains unchanged. The new demand curve intersects the existing supply curve at point 2. The equilibrium Overnight Interbank Repo Rate rises.";
  }

  return (
    <div className="prr-simulation">

      <div className="prr-control">
        <div className="prr-control-heading">
          <label htmlFor="prr-demand-shift">
            Increase in Required Reserves
          </label>
          <strong>+{reserveDemandShift} Rs bn</strong>
        </div>

        <input
          id="prr-demand-shift"
          type="range"
          min="0"
          max="80"
          step="10"
          value={reserveDemandShift}
          onChange={(event) =>
            setReserveDemandShift(Number(event.target.value))
          }
        />

        <div className="prr-range-labels">
          <span>No increase</span>
          <span>Higher reserve requirement</span>
        </div>
      </div>

      <div className="prr-operation">
        <strong>Selected change: </strong>
        {reserveDemandShift === 0
          ? "No change in required reserves"
          : `Reserve demand increases by ${reserveDemandShift} Rs bn`}
      </div>

      <div className="prr-chart">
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

      <div className="prr-results">
        <div className="prr-result">
          <span>Initial Repo Rate (1)</span>
          <strong>{initialEquilibrium.rate.toFixed(2)}%</strong>
        </div>

        <div className="prr-result">
          <span>New Repo Rate (2)</span>
          <strong>{newEquilibrium.rate.toFixed(2)}%</strong>
        </div>

        <div className="prr-result">
          <span>Change in Repo Rate</span>
          <strong>
            {rateChange > 0 ? "+" : ""}
            {rateChange.toFixed(2)} pp
          </strong>
        </div>

        <div className="prr-result">
          <span>Reserve Supply</span>
          <strong>{INITIAL_NBR} Rs bn</strong>
        </div>
      </div>

      <div className="prr-explanation">
        <strong>{explanationTitle}</strong>
        <p>{explanationText}</p>
      </div>

      <button
        type="button"
        className="prr-reset"
        onClick={resetSimulation}
      >
        Reset Simulation
      </button>

      <p className="prr-disclaimer">
        Simplified example model. Reserve quantities and rates are
        illustrative, not live SBP data. Reserve supply remains
        unchanged; only reserve demand shifts.
      </p>
    </div>
  );
}
