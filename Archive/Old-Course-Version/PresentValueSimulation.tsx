
import { useMemo, useState } from "react";
import Plot from "react-plotly.js";

export default function PresentValueSimulation() {
  const [cashFlow, setCashFlow] = useState(110);
  const [interestRate, setInterestRate] = useState(10);
  const [years, setYears] = useState(1);

  const presentValue = useMemo(() => {
    return cashFlow / Math.pow(1 + interestRate / 100, years);
  }, [cashFlow, interestRate, years]);

  const graphRates = Array.from(
    { length: 21 },
    (_, index) => index
  );

  const graphValues = graphRates.map((rate) =>
    cashFlow / Math.pow(1 + rate / 100, years)
  );

  const formatMoney = (value: number) =>
    value.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });

  const resetSimulation = () => {
    setCashFlow(110);
    setInterestRate(10);
    setYears(1);
  };

  return (
    <div className="pv-simulation">

      <div className="pv-simulation-intro">
        <h3>Present Value Calculator</h3>
        <p>
          Change the values below to see how the present value
          of a future payment changes.
        </p>
      </div>

      <div className="pv-controls">

        <div className="pv-control">
          <label htmlFor="pv-cash-flow">
            Future Cash Flow (CF)
          </label>

          <div className="pv-control-value">
            {formatMoney(cashFlow)}
          </div>

          <input
            id="pv-cash-flow"
            type="range"
            min="10"
            max="1000"
            step="10"
            value={cashFlow}
            onChange={(event) =>
              setCashFlow(Number(event.target.value))
            }
          />
        </div>

        <div className="pv-control">
          <label htmlFor="pv-interest-rate">
            Interest Rate (i)
          </label>

          <div className="pv-control-value">
            {interestRate}%
          </div>

          <input
            id="pv-interest-rate"
            type="range"
            min="0"
            max="20"
            step="0.5"
            value={interestRate}
            onChange={(event) =>
              setInterestRate(Number(event.target.value))
            }
          />
        </div>

        <div className="pv-control">
          <label htmlFor="pv-years">
            Number of Years (n)
          </label>

          <div className="pv-control-value">
            {years} {years === 1 ? "Year" : "Years"}
          </div>

          <input
            id="pv-years"
            type="range"
            min="1"
            max="30"
            step="1"
            value={years}
            onChange={(event) =>
              setYears(Number(event.target.value))
            }
          />
        </div>

      </div>

      <div className="pv-result">
        <span>Calculated Present Value</span>
        <strong>{formatMoney(presentValue)}</strong>
      </div>

      <div className="pv-formula">
        <p>Present Value Formula</p>

        <div className="pv-formula-equation">
          PV = CF / (1 + i)<sup>n</sup>
        </div>

        <p>
          PV = {cashFlow} / (1 + {interestRate / 100})<sup>
            {years}
          </sup>
          {" = "}
          <strong>{formatMoney(presentValue)}</strong>
        </p>
      </div>

      <div className="pv-chart">
        <h4>How Interest Rates Affect Present Value</h4>

        <Plot
          data={[
            {
              x: graphRates,
              y: graphValues,
              type: "scatter",
              mode: "lines",
              name: "Present Value",
              line: {
                width: 3
              }
            },
            {
              x: [interestRate],
              y: [presentValue],
              type: "scatter",
              mode: "markers",
              name: "Your Selected Rate",
              marker: {
                size: 11
              }
            }
          ]}
          layout={{
            autosize: true,
            height: 340,
            margin: {
              l: 65,
              r: 25,
              t: 20,
              b: 60
            },
            xaxis: {
              title: {
                text: "Interest Rate (%)"
              },
              rangemode: "tozero"
            },
            yaxis: {
              title: {
                text: "Present Value ($)"
              },
              rangemode: "tozero"
            },
            legend: {
              orientation: "h",
              y: -0.25
            },
            paper_bgcolor: "rgba(0,0,0,0)",
            plot_bgcolor: "rgba(0,0,0,0)"
          }}
          config={{
            responsive: true,
            displaylogo: false,
            displayModeBar: false
          }}
          style={{
            width: "100%"
          }}
          useResizeHandler
        />
      </div>

      <div className="pv-interpretation">
        <h4>Economic Interpretation</h4>

        {interestRate === 0 ? (
          <p>
            With a zero interest rate, the present value equals
            the future cash flow.
          </p>
        ) : (
          <p>
            At an interest rate of {interestRate}% over {years}
            {" "}years, the future payment of {formatMoney(cashFlow)}
            {" "}is worth {formatMoney(presentValue)} today.
          </p>
        )}

        <p>
          When the interest rate or the time period increases,
          the present value of a fixed future payment decreases.
        </p>
      </div>

      <button
        type="button"
        className="pv-reset-button"
        onClick={resetSimulation}
      >
        Reset Simulation
      </button>

    </div>
  );
}
