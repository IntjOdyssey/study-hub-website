
import { useMemo, useState } from "react";
import Plot from "react-plotly.js";
import type { Data, Layout } from "plotly.js";

export default function PakistanReserveEquilibriumSimulation() {
  const [floorRate, setFloorRate] = useState(11);
  const [ceilingRate, setCeilingRate] = useState(13);
  const [nonBorrowedReserves, setNonBorrowedReserves] = useState(200);
  const [demandShift, setDemandShift] = useState(0);
  const [marketRate, setMarketRate] = useState(12);

  const qAtCeiling = 160 + demandShift;
  const qAtFloor = 340 + demandShift;

  const demandAtRate = (rate: number) => {
    if (rate <= floorRate) return qAtFloor;
    if (rate >= ceilingRate) return qAtCeiling;

    return (
      qAtCeiling +
      ((ceilingRate - rate) / (ceilingRate - floorRate)) *
        (qAtFloor - qAtCeiling)
    );
  };

  let equilibriumRate: number;
  let equilibriumQuantity: number;

  if (nonBorrowedReserves < qAtCeiling) {
    equilibriumRate = ceilingRate;
    equilibriumQuantity = qAtCeiling;
  } else if (nonBorrowedReserves > qAtFloor) {
    equilibriumRate = floorRate;
    equilibriumQuantity = nonBorrowedReserves;
  } else {
    equilibriumRate =
      ceilingRate -
      ((nonBorrowedReserves - qAtCeiling) /
        (qAtFloor - qAtCeiling)) *
        (ceilingRate - floorRate);

    equilibriumQuantity = nonBorrowedReserves;
  }

  const currentDemand = demandAtRate(marketRate);
  const currentSupply =
    marketRate >= ceilingRate - 0.001
      ? Math.max(nonBorrowedReserves, currentDemand)
      : nonBorrowedReserves;

  const gap = Math.abs(currentDemand - currentSupply);
  const atEquilibrium = Math.abs(marketRate - equilibriumRate) < 0.02;

  const marketCondition = atEquilibrium
    ? "equilibrium"
    : marketRate > equilibriumRate
      ? "excess-supply"
      : "excess-demand";

  const chartData = useMemo<Data[]>(() => {
    const demandX: number[] = [];
    const demandY: number[] = [];

    for (let i = 0; i <= 30; i++) {
      const rate =
        ceilingRate - (i / 30) * (ceilingRate - floorRate);

      const quantity =
        qAtCeiling +
        ((ceilingRate - rate) / (ceilingRate - floorRate)) *
          (qAtFloor - qAtCeiling);

      demandX.push(quantity);
      demandY.push(rate);
    }

    demandX.push(470);
    demandY.push(floorRate);

    return [
      {
        x: demandX,
        y: demandY,
        type: "scatter",
        mode: "lines",
        name: "Demand for Reserves (Rd)",
        line: { color: "#38bdf8", width: 4 }
      },
      {
        x: [nonBorrowedReserves, nonBorrowedReserves],
        y: [floorRate, ceilingRate],
        type: "scatter",
        mode: "lines",
        name: "Non-Borrowed Reserves (NBR)",
        line: { color: "#f59e0b", width: 4 }
      },
      {
        x: [nonBorrowedReserves, 470],
        y: [ceilingRate, ceilingRate],
        type: "scatter",
        mode: "lines",
        name: "Supply through SBP Ceiling Facility",
        line: { color: "#f59e0b", width: 4 }
      },
      {
        x: [equilibriumQuantity],
        y: [equilibriumRate],
        type: "scatter",
        mode: "markers",
        name: "Market Equilibrium",
        marker: {
          color: "#22c55e",
          size: 15,
          symbol: "diamond",
          line: { color: "#ffffff", width: 1.5 }
        },
        hovertemplate:
          "Equilibrium quantity: %{x:.1f} Rs bn<br>Equilibrium rate: %{y:.2f}%<extra></extra>"
      },
      {
        x: [currentDemand, currentSupply],
        y: [marketRate, marketRate],
        type: "scatter",
        mode: "markers",
        name: "At Selected Market Rate",
        marker: {
          color: "#ef4444",
          size: 11,
          symbol: "circle"
        },
        hovertemplate:
          "Quantity: %{x:.1f} Rs bn<br>Rate: %{y:.2f}%<extra></extra>"
      }
    ];
  }, [
    floorRate,
    ceilingRate,
    qAtCeiling,
    qAtFloor,
    nonBorrowedReserves,
    equilibriumQuantity,
    equilibriumRate,
    currentDemand,
    currentSupply,
    marketRate
  ]);

  const chartLayout: Partial<Layout> = {
    autosize: true,
    paper_bgcolor: "rgba(0,0,0,0)",
    plot_bgcolor: "rgba(0,0,0,0)",
    font: { color: "#94a3b8", size: 12 },
    margin: { l: 65, r: 25, t: 30, b: 70 },
    xaxis: {
      title: { text: "Quantity of Reserves (Rs billion)" },
      range: [0, 480],
      gridcolor: "rgba(148,163,184,0.16)",
      zeroline: false
    },
    yaxis: {
      title: { text: "Overnight Interbank Repo Rate (%)" },
      range: [floorRate - 0.5, ceilingRate + 0.5],
      gridcolor: "rgba(148,163,184,0.16)",
      zeroline: false,
      ticksuffix: "%"
    },
    legend: { orientation: "h", y: -0.28 },
    shapes: [
      {
        type: "line",
        xref: "paper",
        x0: 0,
        x1: 1,
        y0: marketRate,
        y1: marketRate,
        line: {
          color: "#ef4444",
          width: 1.5,
          dash: "dot"
        }
      }
    ],
    annotations: [
      {
        x: equilibriumQuantity,
        y: equilibriumRate,
        text: "Equilibrium",
        showarrow: true,
        arrowhead: 2,
        ax: 35,
        ay: -35,
        font: { color: "#22c55e" }
      }
    ]
  };

  const resetSimulation = () => {
    setFloorRate(11);
    setCeilingRate(13);
    setNonBorrowedReserves(200);
    setDemandShift(0);
    setMarketRate(12);
  };

  return (
    <div className="pre-simulation">
      

      <div className="pre-controls">
        <div className="pre-control">
          <div className="pre-control-heading">
            <label htmlFor="pre-market-rate">
              Overnight Interbank Repo Rate
            </label>
            <strong>{marketRate.toFixed(2)}%</strong>
          </div>
          <input
            id="pre-market-rate"
            type="range"
            min={floorRate}
            max={ceilingRate}
            step="0.05"
            value={marketRate}
            onChange={(event) =>
              setMarketRate(Number(event.target.value))
            }
          />
          <div className="pre-range-labels">
            <span>Floor: {floorRate.toFixed(2)}%</span>
            <span>Ceiling: {ceilingRate.toFixed(2)}%</span>
          </div>
        </div>

        <div className="pre-control">
          <div className="pre-control-heading">
            <label htmlFor="pre-nbr">
              Non-Borrowed Reserves (NBR)
            </label>
            <strong>{nonBorrowedReserves} Rs bn</strong>
          </div>
          <input
            id="pre-nbr"
            type="range"
            min="100"
            max="400"
            step="10"
            value={nonBorrowedReserves}
            onChange={(event) =>
              setNonBorrowedReserves(Number(event.target.value))
            }
          />
          <div className="pre-range-labels">
            <span>100 Rs bn</span>
            <span>400 Rs bn</span>
          </div>
        </div>

        <div className="pre-control">
          <div className="pre-control-heading">
            <label htmlFor="pre-demand">
              Banks' Demand for Reserves
            </label>
            <strong>
              {demandShift > 0 ? "+" : ""}
              {demandShift}%
            </strong>
          </div>
          <input
            id="pre-demand"
            type="range"
            min="-60"
            max="60"
            step="10"
            value={demandShift}
            onChange={(event) =>
              setDemandShift(Number(event.target.value))
            }
          />
          <div className="pre-range-labels">
            <span>Lower demand</span>
            <span>Higher demand</span>
          </div>
        </div>
      </div>

      <div className="pre-chart">
        <Plot
          data={chartData}
          layout={chartLayout}
          config={{
            responsive: true,
            displayModeBar: true,
            displaylogo: false
          }}
          style={{ width: "100%", height: "100%" }}
          useResizeHandler
        />
      </div>

      <div className="pre-results">
        <div className="pre-result">
          <span>Equilibrium Repo Rate</span>
          <strong>{equilibriumRate.toFixed(2)}%</strong>
        </div>
        <div className="pre-result">
          <span>Equilibrium Reserves</span>
          <strong>{equilibriumQuantity.toFixed(1)} Rs bn</strong>
        </div>
        <div className="pre-result">
          <span>Current Market Rate</span>
          <strong>{marketRate.toFixed(2)}%</strong>
        </div>
      </div>

      <div className={`pre-explanation ${marketCondition}`}>
        {marketCondition === "equilibrium" ? (
          <>
            <strong>Market is in equilibrium.</strong>
            <p>
              The quantity of reserves demanded equals the quantity
              supplied. There is no excess demand or excess supply,
              so there is no pressure for the market rate to change.
            </p>
          </>
        ) : marketCondition === "excess-supply" ? (
          <>
            <strong>Excess Supply of Reserves</strong>
            <p>
              The selected market rate is above equilibrium. Banks
              want to hold fewer reserves than are available. Banks
              compete to lend their surplus funds, putting downward
              pressure on the Overnight Interbank Repo Rate.
            </p>
          </>
        ) : (
          <>
            <strong>Excess Demand for Reserves</strong>
            <p>
              The selected market rate is below equilibrium. Banks
              want to hold more reserves than are available. Banks
              compete to obtain funds, putting upward pressure on
              the Overnight Interbank Repo Rate.
            </p>
          </>
        )}
      </div>

      <div className="pre-gap">
        <span>
          {marketCondition === "excess-supply"
            ? "Excess supply"
            : marketCondition === "excess-demand"
              ? "Excess demand"
              : "Market imbalance"}
        </span>
        <strong>
          {atEquilibrium ? "0.0" : gap.toFixed(1)} Rs billion
        </strong>
      </div>

      <button
        type="button"
        className="pre-reset"
        onClick={resetSimulation}
      >
        Reset Simulation
      </button>

      <p className="pre-disclaimer">
        Simplified example model. Rates and reserve quantities are
        illustrative, not live SBP market data. Actual SBP facilities
        operate subject to eligibility and collateral requirements.
      </p>
    </div>
  );
}
