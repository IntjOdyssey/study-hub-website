
import { useMemo, useState } from "react";
import Plot from "react-plotly.js";

export default function FlexibleExchangeRateSimulation() {
  const [demandShift, setDemandShift] = useState(0);
  const [supplyShift, setSupplyShift] = useState(0);

  // Illustrative initial market:
  // Demand: P = 460 - 4Q
  // Supply: P = 100 + 4Q
  //
  // Positive demandShift moves demand to the right/up.
  // Positive supplyShift moves supply to the right/down.

  const equilibrium = useMemo(() => {
    const quantity = (360 + demandShift + supplyShift) / 8;
    const exchangeRate = 280 + (demandShift - supplyShift) / 2;

    return {
      quantity,
      exchangeRate
    };
  }, [demandShift, supplyShift]);

  const demandCurve = useMemo(() => {
    const quantities = Array.from(
      { length: 91 },
      (_, index) => index
    );

    return {
      x: quantities,
      y: quantities.map(
        (quantity) => 460 + demandShift - 4 * quantity
      )
    };
  }, [demandShift]);

  const supplyCurve = useMemo(() => {
    const quantities = Array.from(
      { length: 91 },
      (_, index) => index
    );

    return {
      x: quantities,
      y: quantities.map(
        (quantity) => 100 - supplyShift + 4 * quantity
      )
    };
  }, [supplyShift]);

  const status = useMemo(() => {
    if (equilibrium.exchangeRate > 280.5) {
      return {
        title: "Pakistani Rupee Depreciates",
        description:
          "More Pakistani rupees are now required to purchase one US dollar.",
        color: "#dc6464"
      };
    }

    if (equilibrium.exchangeRate < 279.5) {
      return {
        title: "Pakistani Rupee Appreciates",
        description:
          "Fewer Pakistani rupees are now required to purchase one US dollar.",
        color: "#22a45a"
      };
    }

    return {
      title: "Exchange Rate Remains Approximately Stable",
      description:
        "The changes in dollar demand and supply have not significantly changed the equilibrium exchange rate.",
      color: "#64748b"
    };
  }, [equilibrium.exchangeRate]);

  const resetSimulation = () => {
    setDemandShift(0);
    setSupplyShift(0);
  };

  return (
    <section className="flexible-fx-simulation">
      <div className="flexible-fx-header">
        

        <button
          type="button"
          className="flexible-fx-reset"
          onClick={resetSimulation}
        >
          Reset
        </button>
      </div>

      <div className="flexible-fx-controls">
        <div className="flexible-fx-control">
          <div className="flexible-fx-control-heading">
            <label htmlFor="fx-demand-slider">
              Demand for US Dollars
            </label>

            <strong>
              {demandShift > 0
                ? `+${demandShift}`
                : demandShift}
            </strong>
          </div>

          <input
            id="fx-demand-slider"
            type="range"
            min="-60"
            max="60"
            step="5"
            value={demandShift}
            onChange={(event) =>
              setDemandShift(Number(event.target.value))
            }
          />

          <div className="flexible-fx-slider-labels">
            <span>Decrease</span>
            <span>No change</span>
            <span>Increase</span>
          </div>

          <p>
            Increasing dollar demand shifts the demand curve to
            the right and creates upward pressure on the dollar's
            price.
          </p>
        </div>

        <div className="flexible-fx-control">
          <div className="flexible-fx-control-heading">
            <label htmlFor="fx-supply-slider">
              Supply of US Dollars
            </label>

            <strong>
              {supplyShift > 0
                ? `+${supplyShift}`
                : supplyShift}
            </strong>
          </div>

          <input
            id="fx-supply-slider"
            type="range"
            min="-60"
            max="60"
            step="5"
            value={supplyShift}
            onChange={(event) =>
              setSupplyShift(Number(event.target.value))
            }
          />

          <div className="flexible-fx-slider-labels">
            <span>Decrease</span>
            <span>No change</span>
            <span>Increase</span>
          </div>

          <p>
            Increasing dollar supply shifts the supply curve to
            the right and creates downward pressure on the dollar's
            price.
          </p>
        </div>
      </div>

      <div className="flexible-fx-chart">
        <Plot
          data={[
            {
              x: demandCurve.x,
              y: demandCurve.y,
              type: "scatter",
              mode: "lines",
              name: "Demand for USD",
              line: {
                color: "#dc6464",
                width: 3
              },
              hovertemplate:
                "Quantity: %{x:.1f}<br>Exchange rate: Rs. %{y:.1f}<extra>Demand</extra>"
            },
            {
              x: supplyCurve.x,
              y: supplyCurve.y,
              type: "scatter",
              mode: "lines",
              name: "Supply of USD",
              line: {
                color: "#299d72",
                width: 3
              },
              hovertemplate:
                "Quantity: %{x:.1f}<br>Exchange rate: Rs. %{y:.1f}<extra>Supply</extra>"
            },
            {
              x: [equilibrium.quantity],
              y: [equilibrium.exchangeRate],
              type: "scatter",
              mode: "markers",
              name: "Market Equilibrium",
              marker: {
                color: "#3976d2",
                size: 13,
                line: {
                  color: "#ffffff",
                  width: 2
                }
              },
              hovertemplate:
                "Equilibrium quantity: %{x:.2f}<br>Exchange rate: Rs. %{y:.2f}<extra>Equilibrium</extra>"
            }
          ]}
          layout={{
            autosize: true,
            height: 430,
            margin: {
              l: 75,
              r: 25,
              t: 25,
              b: 75
            },
            paper_bgcolor: "rgba(0,0,0,0)",
            plot_bgcolor: "rgba(0,0,0,0)",
            font: {
              color: "currentColor",
              family: "inherit"
            },
            xaxis: {
              title: {
                text: "Quantity of US Dollars"
              },
              range: [0, 90],
              gridcolor: "rgba(128,128,128,0.18)",
              zerolinecolor: "rgba(128,128,128,0.3)"
            },
            yaxis: {
              title: {
                text: "Exchange Rate (PKR per USD)"
              },
              range: [80, 470],
              gridcolor: "rgba(128,128,128,0.18)",
              zerolinecolor: "rgba(128,128,128,0.3)"
            },
            legend: {
              orientation: "h",
              y: -0.24
            },
            showlegend: true
          }}
          config={{
            responsive: true,
            displaylogo: false,
            modeBarButtonsToRemove: [
              "lasso2d",
              "select2d"
            ]
          }}
          useResizeHandler
          style={{
            width: "100%",
            height: "100%"
          }}
        />
      </div>

      <div className="flexible-fx-equilibrium">
        <div className="flexible-fx-result">
          <span>Equilibrium Exchange Rate</span>
          <strong>
            Rs. {equilibrium.exchangeRate.toFixed(2)} / USD
          </strong>
        </div>

        <div className="flexible-fx-result">
          <span>Equilibrium Quantity</span>
          <strong>
            {equilibrium.quantity.toFixed(2)} units
          </strong>
        </div>
      </div>

      <div
        className="flexible-fx-outcome"
        style={{
          borderLeftColor: status.color
        }}
      >
        <strong style={{ color: status.color }}>
          {status.title}
        </strong>

        <p>{status.description}</p>
      </div>

      <div className="flexible-fx-explanation">
        <h4>How to interpret the graph</h4>

        <ul>
          <li>
            <strong>Demand increases:</strong> The demand curve
            shifts right, raising the equilibrium price of the
            US dollar. The Pakistani rupee depreciates.
          </li>

          <li>
            <strong>Demand decreases:</strong> The demand curve
            shifts left, lowering the equilibrium price of the
            US dollar. The Pakistani rupee appreciates.
          </li>

          <li>
            <strong>Supply increases:</strong> The supply curve
            shifts right, lowering the equilibrium price of the
            US dollar. The Pakistani rupee appreciates.
          </li>

          <li>
            <strong>Supply decreases:</strong> The supply curve
            shifts left, raising the equilibrium price of the
            US dollar. The Pakistani rupee depreciates.
          </li>
        </ul>
      </div>

      <p className="flexible-fx-note">
        Note: This is an illustrative economic model. The curves
        and numerical values are simplified and do not represent
        actual market data from Pakistan.
      </p>
    </section>
  );
}
