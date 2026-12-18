
import { useMemo, useState } from "react";
import Plot from "react-plotly.js";
import type { Data, Layout } from "plotly.js";

const FLOOR_RATE = 11;
const CEILING_RATE = 13;

// Same demand curve parameters as the existing equilibrium simulation
const Q_AT_CEILING = 160;
const Q_AT_FLOOR = 340;

// Initial non-borrowed reserves before OMO
const INITIAL_NBR = 200;

function calculateEquilibrium(reserves: number) {
  if (reserves <= Q_AT_CEILING) {
    return {
      rate: CEILING_RATE,
      quantity: Q_AT_CEILING,
      position: "ceiling" as const,
    };
  }

  if (reserves >= Q_AT_FLOOR) {
    return {
      rate: FLOOR_RATE,
      quantity: reserves,
      position: "floor" as const,
    };
  }

  const rate =
    CEILING_RATE -
    ((reserves - Q_AT_CEILING) /
      (Q_AT_FLOOR - Q_AT_CEILING)) *
      (CEILING_RATE - FLOOR_RATE);

  return {
    rate,
    quantity: reserves,
    position: "downward" as const,
  };
}

export default function PakistanOMOSimulation() {
  // Positive values = OMO purchase / liquidity injection
  // Negative values = OMO sale / liquidity absorption
  const [omoAmount, setOmoAmount] = useState(0);

  const initialNBR = INITIAL_NBR;
  const newNBR = INITIAL_NBR + omoAmount;

  const initialEquilibrium = calculateEquilibrium(initialNBR);
  const newEquilibrium = calculateEquilibrium(newNBR);

  const rateChange =
    newEquilibrium.rate - initialEquilibrium.rate;

  const isPurchase = omoAmount > 0;
  const isSale = omoAmount < 0;
  const isFloorCase = newEquilibrium.position === "floor";
  const isCeilingCase = newEquilibrium.position === "ceiling";

  const chartData = useMemo<Data[]>(() => {
    const demandX: number[] = [];
    const demandY: number[] = [];

    // Downward-sloping demand segment
    for (let i = 0; i <= 40; i++) {
      const rate =
        CEILING_RATE -
        (i / 40) * (CEILING_RATE - FLOOR_RATE);

      const quantity =
        Q_AT_CEILING +
        ((CEILING_RATE - rate) /
          (CEILING_RATE - FLOOR_RATE)) *
          (Q_AT_FLOOR - Q_AT_CEILING);

      demandX.push(quantity);
      demandY.push(rate);
    }

    // Horizontal demand segment at the floor rate
    demandX.push(470);
    demandY.push(FLOOR_RATE);

    return [
      // Reserve demand curve remains unchanged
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

      // Initial reserve supply curve Rs1
      {
        x: [initialNBR, initialNBR, 470],
        y: [FLOOR_RATE, CEILING_RATE, CEILING_RATE],
        type: "scatter",
        mode: "lines",
        name: "Initial Supply (Rs₁)",
        line: {
          color: "#0ea5e9",
          width: 3,
          dash: "dash",
        },
        hoverinfo: "skip",
      },

      // New reserve supply curve Rs2 after OMO
      {
        x: [newNBR, newNBR, 470],
        y: [FLOOR_RATE, CEILING_RATE, CEILING_RATE],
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
    initialNBR,
    newNBR,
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
      range: [0, 480],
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

  let explanationTitle = "No Change in Reserve Supply";

  let explanationText =
    "No OMO operation has taken place. Reserve supply remains at Rs₁, so the initial and new equilibrium points overlap.";

  if (isPurchase && isFloorCase) {
    explanationTitle =
      "Step 1. OMO Purchase Shifts Reserve Supply to the Right";

    explanationText =
      "Step 2. The new supply curve intersects the horizontal floor segment of reserve demand. The quantity of reserves increases, but the Overnight Interbank Repo Rate cannot fall below the SBP floor rate in this simplified model. Therefore, the repo rate remains unchanged.";
  } else if (isPurchase) {
    explanationTitle =
      "Step 1. OMO Purchase Shifts Reserve Supply to the Right";

    explanationText =
      "Step 2. The new supply curve intersects the downward-sloping segment of reserve demand at point 2. The equilibrium quantity of reserves increases and the Overnight Interbank Repo Rate falls from its initial level at point 1.";
  } else if (isSale && isCeilingCase) {
    explanationTitle =
      "Step 1. OMO Sale Shifts Reserve Supply to the Left";

    explanationText =
      "Step 2. The new equilibrium reaches the illustrative ceiling of this model. Further liquidity absorption cannot raise the repo rate above this ceiling in the simplified corridor framework.";
  } else if (isSale) {
    explanationTitle =
      "Step 1. OMO Sale Shifts Reserve Supply to the Left";

    explanationText =
      "Step 2. The new supply curve intersects the downward-sloping segment of reserve demand at point 2. The equilibrium quantity of reserves decreases and the Overnight Interbank Repo Rate rises from its initial level at point 1.";
  }

  const resetSimulation = () => setOmoAmount(0);

  return (
    <div className="omo-simulation">
      <div className="omo-intro">
        <h3>Open Market Operations (OMO)</h3>
        <p>
          Adjust the OMO operation to see how a change in reserve
          supply affects the Overnight Interbank Repo Rate.
        </p>
      </div>

      <div className="omo-control">
        <div className="omo-control-heading">
          <label htmlFor="omo-amount">
            OMO Liquidity Operation
          </label>
          <strong>
            {omoAmount > 0 ? "+" : ""}
            {omoAmount} Rs bn
          </strong>
        </div>

        <input
          id="omo-amount"
          type="range"
          min="-100"
          max="160"
          step="10"
          value={omoAmount}
          onChange={(event) =>
            setOmoAmount(Number(event.target.value))
          }
        />

        <div className="omo-range-labels">
          <span>OMO Sale (Absorption)</span>
          <span>No Operation</span>
          <span>OMO Purchase (Injection)</span>
        </div>
      </div>

      <div className="omo-operation">
        <strong>Selected operation: </strong>
        {isPurchase
          ? "OMO Purchase — SBP injects liquidity"
          : isSale
            ? "OMO Sale — SBP absorbs liquidity"
            : "No OMO operation"}
      </div>

      <div className="omo-chart">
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

      <div className="omo-results">
        <div className="omo-result">
          <span>Initial Repo Rate (1)</span>
          <strong>
            {initialEquilibrium.rate.toFixed(2)}%
          </strong>
        </div>

        <div className="omo-result">
          <span>New Repo Rate (2)</span>
          <strong>
            {newEquilibrium.rate.toFixed(2)}%
          </strong>
        </div>

        <div className="omo-result">
          <span>Change in Repo Rate</span>
          <strong>
            {rateChange > 0 ? "+" : ""}
            {rateChange.toFixed(2)} pp
          </strong>
        </div>

        <div className="omo-result">
          <span>New Reserve Supply (NBR₂)</span>
          <strong>{newNBR} Rs bn</strong>
        </div>
      </div>

      <div
        className={`omo-explanation ${
          isPurchase && isFloorCase
            ? "floor-case"
            : "normal-case"
        }`}
      >
        <strong>{explanationTitle}</strong>
        <p>{explanationText}</p>
      </div>

      <div className="omo-reserve-comparison">
        <span>Initial reserves (NBR₁)</span>
        <strong>{initialNBR} Rs bn</strong>
        <span>Reserves after OMO (NBR₂)</span>
        <strong>{newNBR} Rs bn</strong>
      </div>

      <button
        type="button"
        className="omo-reset"
        onClick={resetSimulation}
      >
        Reset OMO Simulation
      </button>

      <p className="omo-disclaimer">
        Simplified example model. Rates and reserve quantities are
        illustrative, not live SBP data. The reserve demand curve
        remains unchanged; only reserve supply shifts with OMO.
      </p>
    </div>
  );
}
