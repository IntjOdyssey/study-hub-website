import { useEffect, useId, useRef, useState } from "react";
import mermaid from "mermaid";
import "./academic-visuals.css";

type MermaidDiagramProps = { chart: string };

export default function MermaidDiagram({ chart }: MermaidDiagramProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const reactId = useId();
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const renderDiagram = async () => {
      const host = hostRef.current;
      if (!host) return;

      try {
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: document.documentElement.dataset.theme === "dark" ? "dark" : "default",
          flowchart: { htmlLabels: false, curve: "basis" },
          sequence: { useMaxWidth: true },
        });

        const id = `studyhub-mermaid-${reactId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
        const result = await mermaid.render(id, chart.trim());
        if (!active) return;
        host.innerHTML = result.svg;
        host.querySelector("svg")?.setAttribute("role", "img");
        host.querySelector("svg")?.setAttribute("aria-label", "Mermaid diagram");
        setError("");
      } catch {
        if (!active) return;
        host.replaceChildren();
        setError("This Mermaid diagram contains invalid or unsupported syntax. Check the diagram code.");
      }
    };

    void renderDiagram();
    return () => { active = false; };
  }, [chart, reactId]);

  return (
    <figure className="chapter-mermaid">
      <div className="chapter-mermaid-canvas" ref={hostRef} />
      {error && <figcaption className="chapter-visual-error" role="alert">{error}</figcaption>}
    </figure>
  );
}
