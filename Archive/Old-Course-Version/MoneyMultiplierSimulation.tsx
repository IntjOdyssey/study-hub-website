
import { useMemo, useState } from "react";
import Plot from "react-plotly.js";

export default function MoneyMultiplierSimulation() {
  const [rr, setRr] = useState(10);
  const [currency, setCurrency] = useState(1200);
  const [deposits, setDeposits] = useState(1600);
  const [excessReserves, setExcessReserves] = useState(2500);
  const [baseChange, setBaseChange] = useState(100);

  const results = useMemo(() => {
    if (deposits <= 0) return null;

    const c = currency / deposits;
    const e = excessReserves / deposits;
    const requiredReserveRatio = rr / 100;
    const denominator = requiredReserveRatio + e + c;

    if (denominator <= 0) return null;

    const multiplier = (1 + c) / denominator;

    return {
      c,
      e,
      multiplier,
      moneySupplyChange: multiplier * baseChange
    };
  }, [rr, currency, deposits, excessReserves, baseChange]);

  const graphData = useMemo(() => {
    const ratios = Array.from(
      { length: 21 },
      (_, index) => index * 2
    );

    const values = ratios.map((rate) => {
      const c = currency / deposits;
      const e = excessReserves / deposits;

      return (1 + c) / (rate / 100 + e + c);
    });

    return { ratios, values };
  }, [currency, deposits, excessReserves]);

  const reset = () => {
    setRr(10);
    setCurrency(1200);
    setDeposits(1600);
    setExcessReserves(2500);
    setBaseChange(100);
  };

  const formatNumber = (value: number) =>
    value.toLocaleString("en-US", {
      maximumFractionDigits: 4
    });

  return (
    <div className="money-multiplier-simulation">
      <div className="mm-intro">
        <h3>Money Multiplier Simulator</h3>
        <p>
          Change the monetary ratios and observe how the
          money multiplier responds.
        </p>
      </div>

      <div className="mm-controls">
        <div className="mm-control">
          <label htmlFor="mm-rr">
            Required Reserve Ratio (rr)
          </label>
          <strong>{rr}%</strong>
          <input
            id="mm-rr"
            type="range"
            min="0"
            max="50"
            step="0.5"
            value={rr}
            onChange={(event) => setRr(Number(event.target.value))}
          />
        </div>

        <div className="mm-control">
          <label htmlFor="mm-currency">
            Currency (C) — Rs. billions
          </label>
          <strong>{currency.toLocaleString("en-US")}</strong>
          <input
            id="mm-currency"
            type="range"
            min="100"
            max="5000"
            step="50"
            value={currency}
            onChange={(event) =>
              setCurrency(Number(event.target.value))
            }
          />
        </div>

        <div className="mm-control">
          <label htmlFor="mm-deposits">
            Deposits (D) — Rs. billions
          </label>
          <strong>{deposits.toLocaleString("en-US")}</strong>
          <input
            id="mm-deposits"
            type="range"
            min="100"
            max="5000"
            step="50"
            value={deposits}
            onChange={(event) =>
              setDeposits(Number(event.target.value))
            }
          />
        </div>

        <div className="mm-control">
          <label htmlFor="mm-excess">
            Excess Reserves (ER) — Rs. billions
          </label>
          <strong>{excessReserves.toLocaleString("en-US")}</strong>
          <input
            id="mm-excess"
            type="range"
            min="0"
            max="5000"
            step="50"
            value={excessReserves}
            onChange={(event) =>
              setExcessReserves(Number(event.target.value))
            }
          />
        </div>
      </div>

      {results && (
        <>
          <div className="mm-results">
            <div className="mm-result-card">
              <span>Currency Ratio (c)</span>
              <strong>{formatNumber(results.c)}</strong>
            </div>

            <div className="mm-result-card">
              <span>Excess Reserve Ratio (e)</span>
              <strong>{formatNumber(results.e)}</strong>
            </div>

            <div className="mm-result-card mm-main-result">
              <span>Money Multiplier (m)</span>
              <strong>{formatNumber(results.multiplier)}</strong>
            </div>
          </div>

          <div className="mm-formula">
            <h4>Calculation</h4>
            <p>
              c = C / D = {currency} / {deposits}
              {" = "}{formatNumber(results.c)}
            </p>
            <p>
              e = ER / D = {excessReserves} / {deposits}
              {" = "}{formatNumber(results.e)}
            </p>
            <p>
              rr = {rr}% = {formatNumber(rr / 100)}
            </p>
            <p>
              m = (1 + c) / (rr + e + c)
            </p>
            <strong>
              m = {formatNumber(results.multiplier)}
            </strong>
          </div>

          <div className="mm-base-control">
            <label htmlFor="mm-base-change">
              Change in Monetary Base (Rs. billions)
            </label>
            <input
              id="mm-base-change"
              type="number"
              min="0"
              value={baseChange}
              onChange={(event) =>
                setBaseChange(Math.max(0, Number(event.target.value)))
              }
            />
          </div>

          <div className="mm-impact">
            <span>
              Estimated Change in Money Supply
            </span>
            <strong>
              Rs. {formatNumber(results.moneySupplyChange)} billion
            </strong>
            <p>
              Money multiplier × Change in monetary base
            </p>
          </div>

          <div className="mm-chart">
            <h4>Effect of Required Reserve Ratio</h4>
            <Plot
              data={[
                {
                  x: graphData.ratios,
                  y: graphData.values,
                  type: "scatter",
                  mode: "lines",
                  name: "Money Multiplier",
                  line: { width: 3 }
                },
                {
                  x: [rr],
                  y: [results.multiplier],
                  type: "scatter",
                  mode: "markers",
                  name: "Selected Ratio",
                  marker: { size: 11 }
                }
              ]}
              layout={{
                autosize: true,
                height: 340,
                margin: { l: 65, r: 20, t: 20, b: 65 },
                xaxis: {
                  title: { text: "Required Reserve Ratio (%)" },
                  rangemode: "tozero"
                },
                yaxis: {
                  title: { text: "Money Multiplier" },
                  rangemode: "tozero"
                },
                paper_bgcolor: "rgba(0,0,0,0)",
                plot_bgcolor: "rgba(0,0,0,0)",
                font: { color: "currentColor" },
                legend: { orientation: "h", y: -0.25 }
              }}
              config={{
                responsive: true,
                displaylogo: false
              }}
              style={{ width: "100%" }}
              useResizeHandler
            />
          </div>

          <div className="mm-interpretation">
            <h4>Economic Interpretation</h4>
            <p>
              With the selected values, the money multiplier is
              {` ${formatNumber(results.multiplier)} `}.
              If the monetary base increases by Rs. {baseChange}
              billion and all ratios remain constant, the estimated
              money supply change is Rs.{" "}
              {formatNumber(results.moneySupplyChange)} billion.
            </p>
          </div>
        </>
      )}

      {!results && (
        <p className="mm-error">
          Please enter a positive deposit value.
        </p>
      )}

      <button
        type="button"
        className="mm-reset"
        onClick={reset}
      >
        Reset to Original Example
      </button>
    </div>
  );
}
