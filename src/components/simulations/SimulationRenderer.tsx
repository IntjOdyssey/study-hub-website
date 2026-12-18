
import { simulationRegistry } from "./simulationRegistry";

interface SimulationRendererProps {
  id: string;
}

export default function SimulationRenderer({
  id
}: SimulationRendererProps) {
  const simulation = simulationRegistry[id];

  if (!simulation) {
    return (
      <div className="simulation-not-found">
        <strong>Simulation not available</strong>
        <p>
          The simulation "{id}" has not been registered yet.
        </p>
      </div>
    );
  }

  const SimulationComponent = simulation.component;

  return (
    <section className="simulation-container">
      <header className="simulation-header">
        <span>INTERACTIVE ECONOMICS SIMULATION</span>
        <h2>{simulation.title}</h2>
        <p>{simulation.description}</p>
      </header>

      <div className="simulation-content">
        <SimulationComponent />
      </div>
    </section>
  );
}
