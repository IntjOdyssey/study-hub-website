
import { useMemo, useState } from "react";
import Plot from "react-plotly.js";
import type { Data, Layout } from "plotly.js";

export default function PakistanReserveSupplySimulation() {
  const [ceilingRate, setCeilingRate] = useState(13);
  const [marketRate, setMarketRate] = useState(11);
  const [nonBorrowedReserves, setNonBorrowedReserves] = useState(200);
  const [borrowedReserves, setBorrowedReserves] = useState(100);

  const minimumRate = ceilingRate - 4;
  const atCeiling = marketRate >= ceilingRate - 0.001;
  const selectedQuantity = atCeiling
    ? nonBorrowedReserves + borrowedReserves
    : nonBorrowedReserves;

  const chartData = useMemo<Data[]>(() => [
    {
      x: [
        nonBorrowedReserves,
        nonBorrowedReserves
      ],
      y: [minimumRate, ceilingRate],
      type: "scatter",
      mode: "lines",
      name: "Non-Borrowed Reserves",
      line: { color: "#38bdf8", width: 4 },
      hovertemplate:
        "Quantity: %{x:.0f} Rs bn<br>Rate: %{y:.2f}%<extra>NBR</extra>"
    },
    {
      x: [
        nonBorrowedReserves,
        nonBorrowedReserves + 200
      ],
      y: [ceilingRate, ceilingRate],
      type: "scatter",
      mode: "lines",
      name: "Supply including SBP borrowing",
      line: { color: "#f59e0b", width: 4 },
      hovertemplate:
        "Quantity: %{x:.0f} Rs bn<br>Ceiling Rate: %{y:.2f}%<extra>SBP ceiling</extra>"
    },
    {
      x: [selectedQuantity],
      y: [marketRate],
      type: "scatter",
      mode: "markers",
      name: "Selected point",
      marker: {
        color: "#ef4444",
        size: 13,
        line: { color: "#ffffff", width: 1.5 }
      },
      hovertemplate:
        "Quantity: %{x:.0f} Rs bn<br>Rate: %{y:.2f}%<extra>Selected point</extra>"
    }
  ], [
    nonBorrowedReserves,
    minimumRate,
    ceilingRate,
    selectedQuantity,
    marketRate
  ]);

  const chartLayout: Partial<Layout> = {
    autosize: true,
    paper_bgcolor: "rgba(0,0,0,0)",
    plot_bgcolor: "rgba(0,0,0,0)",
    font: { color: "#94a3b8", size: 12 },
    margin: { l: 65, r: 25, t: 30, b: 65 },
    xaxis: {
      title: { text: "Quantity of Reserves Supplied (Rs billion)" },
      range: [0, 500],
      gridcolor: "rgba(148,163,184,0.16)",
      zeroline: false
    },
    yaxis: {
      title: { text: "Overnight Interbank Repo Rate (%)" },
      range: [minimumRate - 0.5, ceilingRate + 0.8],
      gridcolor: "rgba(148,163,184,0.16)",
      zeroline: false,
      ticksuffix: "%"
    },
    showlegend: true,
    legend: { orientation: "h", y: -0.25 },
    annotations: [
      {
        x: nonBorrowedReserves,
        y: minimumRate + 0.35,
        text: "NBR",
        showarrow: false,
        xshift: 15,
        font: { color: "#38bdf8" }
      },
      {
        x: nonBorrowedReserves + 120,
        y: ceilingRate + 0.18,
        text: "SBP Ceiling Rate",
        showarrow: false,
        font: { color: "#f59e0b" }
      }
    ]
  };

  const resetSimulation = () => {
    setCeilingRate(13);
    setMarketRate(11);
    setNonBorrowedReserves(200);
    setBorrowedReserves(100);
  };

  return (
    <div className="prss-simulation">
      

      <div className="prss-controls">
        <div className="prss-control">
          <div className="prss-control-heading">
            <label htmlFor="prss-market-rate">
              Overnight Interbank Repo Rate
            </label>
            <strong>{marketRate.toFixed(2)}%</strong>
          </div>
          <input
            id="prss-market-rate"
            type="range"
            min={minimumRate}
            max={ceilingRate}
            step="0.25"
            value={marketRate}
            onChange={(event) =>
              setMarketRate(Number(event.target.value))
            }
          />
          <div className="prss-range-labels">
            <span>{minimumRate.toFixed(2)}%</span>
            <span>Ceiling: {ceilingRate.toFixed(2)}%</span>
          </div>
        </div>

        <div className="prss-control">
          <div className="prss-control-heading">
            <label htmlFor="prss-ceiling-rate">
              SBP Overnight Reverse Repo Ceiling Rate
            </label>
            <strong>{ceilingRate.toFixed(2)}%</strong>
          </div>
          <input
            id="prss-ceiling-rate"
            type="range"
            min="11"
            max="15"
            step="0.25"
            value={ceilingRate}
            onChange={(event) => {
              const next = Number(event.target.value);
              setCeilingRate(next);
              setMarketRate((current) => Math.min(current, next));
            }}
          />
          <div className="prss-range-labels">
            <span>11%</span>
            <span>15%</span>
          </div>
          <small>
            Illustrative example value, not a live SBP rate.
          </small>
        </div>

        <div className="prss-control">
          <div className="prss-control-heading">
            <label htmlFor="prss-nbr">
              Non-Borrowed Reserves (NBR)
            </label>
            <strong>{nonBorrowedReserves} Rs bn</strong>
          </div>
          <input
            id="prss-nbr"
            type="range"
            min="50"
            max="350"
            step="10"
            value={nonBorrowedReserves}
            onChange={(event) =>
              setNonBorrowedReserves(Number(event.target.value))
            }
          />
          <div className="prss-range-labels">
            <span>50 Rs bn</span>
            <span>350 Rs bn</span>
          </div>
        </div>

        {atCeiling && (
          <div className="prss-control prss-ceiling-control">
            <div className="prss-control-heading">
              <label htmlFor="prss-borrowed">
                Additional Reserves Borrowed from SBP
              </label>
              <strong>{borrowedReserves} Rs bn</strong>
            </div>
            <input
              id="prss-borrowed"
              type="range"
              min="0"
              max="200"
              step="10"
              value={borrowedReserves}
              onChange={(event) =>
                setBorrowedReserves(Number(event.target.value))
              }
            />
            <div className="prss-range-labels">
              <span>0 Rs bn</span>
              <span>200 Rs bn</span>
            </div>
          </div>
        )}
      </div>

      <div className="prss-chart">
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

      <div className="prss-results">
        <div className="prss-result">
          <span>Non-Borrowed Reserves</span>
          <strong>{nonBorrowedReserves} Rs bn</strong>
        </div>
        <div className="prss-result">
          <span>Additional SBP Borrowing</span>
          <strong>{atCeiling ? borrowedReserves : 0} Rs bn</strong>
        </div>
        <div className="prss-result">
          <span>Total Reserves Supplied</span>
          <strong>{selectedQuantity} Rs bn</strong>
        </div>
      </div>

      <div className={`prss-explanation ${atCeiling ? "is-ceiling" : ""}`}>
        {atCeiling ? (
          <>
            <strong>The market rate has reached the SBP ceiling.</strong>
            <p>
              Eligible banks can obtain additional overnight funds
              through the SBP Overnight Reverse Repo Facility, subject
              to facility rules and eligible collateral. The horizontal
              section represents this additional supply in the simplified
              model.
            </p>
          </>
        ) : (
          <>
            <strong>Supply is at the Non-Borrowed Reserves level.</strong>
            <p>
              The market rate is below the SBP ceiling. In this simplified
              model, banks have little incentive to use the more expensive
              SBP ceiling facility. Therefore, supply remains at the NBR
              level.
            </p>
          </>
        )}
      </div>

      <button
        type="button"
        className="prss-reset"
        onClick={resetSimulation}
      >
        Reset Simulation
      </button>

      <p className="prss-disclaimer">
        This is a simplified example model. Reserve quantities and
        default rates are illustrative, not actual SBP market data.
      </p>
    </div>
  );
}
