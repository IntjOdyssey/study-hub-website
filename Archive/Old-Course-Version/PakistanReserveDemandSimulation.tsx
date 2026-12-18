
import { useMemo, useState } from "react";
import Plot from "react-plotly.js";
import type { Data, Layout } from "plotly.js";

export default function PakistanReserveDemandSimulation() {
  const [floorRate, setFloorRate] = useState(11);
  const [repoRate, setRepoRate] = useState(15);
  const [floorQuantity, setFloorQuantity] = useState(300);

  const rateMax = floorRate + 7;
  const kinkQuantity = 100 + 7 * 15;
  const atFloor = repoRate <= floorRate + 0.001;

  const quantityDemanded = atFloor
    ? floorQuantity
    : 100 + (rateMax - repoRate) * 15;

  const opportunityCost = Math.max(0, repoRate - floorRate);

  const chartData = useMemo<Data[]>(() => {
    const downwardX: number[] = [];
    const downwardY: number[] = [];

    for (let i = 0; i <= 28; i++) {
      const rate = rateMax - (i / 28) * (rateMax - floorRate);
      const quantity = 100 + (rateMax - rate) * 15;
      downwardX.push(quantity);
      downwardY.push(rate);
    }

    return [
      {
        x: downwardX,
        y: downwardY,
        type: "scatter",
        mode: "lines",
        name: "Demand for Reserves",
        line: { color: "#38bdf8", width: 4 },
        hovertemplate:
          "Quantity: %{x:.1f} Rs bn<br>Repo Rate: %{y:.2f}%<extra>Demand curve</extra>"
      },
      {
        x: [kinkQuantity, 400],
        y: [floorRate, floorRate],
        type: "scatter",
        mode: "lines",
        name: "Horizontal section at SBP floor",
        line: { color: "#f59e0b", width: 4 },
        hovertemplate:
          "Quantity: %{x:.1f} Rs bn<br>SBP Floor Rate: %{y:.2f}%<extra>Floor section</extra>"
      },
      {
        x: [quantityDemanded],
        y: [atFloor ? floorRate : repoRate],
        type: "scatter",
        mode: "markers",
        name: "Selected point",
        marker: {
          color: "#ef4444",
          size: 13,
          line: { color: "#ffffff", width: 1.5 }
        },
        hovertemplate:
          "Selected quantity: %{x:.1f} Rs bn<br>Selected rate: %{y:.2f}%<extra></extra>"
      }
    ];
  }, [
    rateMax,
    floorRate,
    kinkQuantity,
    quantityDemanded,
    repoRate,
    atFloor
  ]);

  const chartLayout: Partial<Layout> = {
    autosize: true,
    paper_bgcolor: "rgba(0,0,0,0)",
    plot_bgcolor: "rgba(0,0,0,0)",
    font: { color: "#94a3b8", size: 12 },
    margin: { l: 65, r: 25, t: 35, b: 65 },
    xaxis: {
      title: { text: "Quantity of Reserves Demanded (Rs billion)" },
      range: [70, 420],
      gridcolor: "rgba(148,163,184,0.16)",
      zeroline: false
    },
    yaxis: {
      title: { text: "Overnight Interbank Repo Rate (%)" },
      range: [floorRate - 1, rateMax + 1],
      gridcolor: "rgba(148,163,184,0.16)",
      zeroline: false,
      ticksuffix: "%"
    },
    showlegend: true,
    legend: { orientation: "h", y: -0.25 },
    shapes: [
      {
        type: "line",
        xref: "paper",
        x0: 0,
        x1: 1,
        y0: floorRate,
        y1: floorRate,
        line: {
          color: "#f59e0b",
          width: 1,
          dash: "dot"
        }
      }
    ],
    annotations: [
      {
        x: 330,
        y: floorRate + 0.18,
        text: "SBP Floor Rate",
        showarrow: false,
        font: { color: "#f59e0b", size: 11 },
        xanchor: "center"
      }
    ]
  };

  const resetSimulation = () => {
    setFloorRate(11);
    setRepoRate(15);
    setFloorQuantity(300);
  };

  return (
    <div className="prds-simulation">
      <div className="prds-intro">
        <span className="prds-eyebrow">INTERACTIVE ECONOMICS SIMULATION</span>
        <h3>Demand for Reserves — Example</h3>
        <p>
          Change the Overnight Interbank Repo Rate and observe how banks
          adjust the quantity of reserves they want to hold.
        </p>
      </div>

      <div className="prds-controls">
        <div className="prds-control">
          <div className="prds-control-heading">
            <label htmlFor="prds-repo-rate">
              Overnight Interbank Repo Rate
            </label>
            <strong>{repoRate.toFixed(2)}%</strong>
          </div>
          <input
            id="prds-repo-rate"
            type="range"
            min={floorRate}
            max={rateMax}
            step={0.25}
            value={Math.max(floorRate, repoRate)}
            onChange={(event) => setRepoRate(Number(event.target.value))}
          />
          <div className="prds-range-labels">
            <span>SBP Floor: {floorRate.toFixed(2)}%</span>
            <span>{rateMax.toFixed(2)}%</span>
          </div>
        </div>

        <div className="prds-control">
          <div className="prds-control-heading">
            <label htmlFor="prds-floor-rate">
              SBP Overnight Repo Floor Rate
            </label>
            <strong>{floorRate.toFixed(2)}%</strong>
          </div>
          <input
            id="prds-floor-rate"
            type="range"
            min="9"
            max="13"
            step="0.25"
            value={floorRate}
            onChange={(event) => {
              const nextFloor = Number(event.target.value);
              setFloorRate(nextFloor);
              setRepoRate((current) => 
                Math.min(Math.max(current, nextFloor), nextFloor + 7)
              );
            }}
          />
          <div className="prds-range-labels">
            <span>9%</span>
            <span>13%</span>
          </div>
          <small>
            Illustrative example value. Change it to see how the floor
            changes the demand curve.
          </small>
        </div>

        {atFloor && (
          <div className="prds-control prds-floor-control">
            <div className="prds-control-heading">
              <label htmlFor="prds-floor-quantity">
                Quantity Demanded at Overnight Repo Rate
              </label>
              <strong>{floorQuantity.toFixed(0)} Rs bn</strong>
            </div>
            <input
              id="prds-floor-quantity"
              type="range"
              min={kinkQuantity}
              max="400"
              step="5"
              value={floorQuantity}
              onChange={(event) =>
                setFloorQuantity(Number(event.target.value))
              }
            />
            <div className="prds-range-labels">
              <span>{kinkQuantity} Rs bn</span>
              <span>400 Rs bn</span>
            </div>
          </div>
        )}
      </div>

      <div className="prds-chart">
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

      <div className="prds-results">
        <div className="prds-result">
          <span>Selected Repo Rate</span>
          <strong>{repoRate.toFixed(2)}%</strong>
        </div>
        <div className="prds-result">
          <span>Quantity of Reserves Demanded</span>
          <strong>{quantityDemanded.toFixed(1)} Rs bn</strong>
        </div>
        <div className="prds-result">
          <span>Opportunity Cost in This Model</span>
          <strong>{opportunityCost.toFixed(2)}%</strong>
        </div>
      </div>

      <div className={`prds-explanation ${atFloor ? "is-floor" : ""}`}>
        {atFloor ? (
          <>
            <strong>The rate has reached the SBP floor.</strong>
            <p>
              In this simplified model, the demand curve is horizontal at
              the floor rate. Move the quantity slider to see different
              quantities along this horizontal section.
            </p>
          </>
        ) : (
          <>
            <strong>Movement along the downward-sloping demand curve.</strong>
            <p>
              If the Overnight Interbank Repo Rate falls, banks are more
              willing to hold reserves. The quantity of reserves demanded
              increases, so the selected point moves down and to the right.
            </p>
          </>
        )}
      </div>

      <button
        type="button"
        className="prds-reset"
        onClick={resetSimulation}
      >
        Reset Simulation
      </button>

      <p className="prds-disclaimer">
        This is a simplified teaching model. The curve's quantities and
        default floor rate are illustrative, not actual SBP market data.
      </p>
    </div>
  );
}
