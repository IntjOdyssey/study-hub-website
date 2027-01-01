import type { FlowchartRendererProps } from "../types";

export default function RadialFlowchartRenderer({ title, subtitle, children }: FlowchartRendererProps) {
  return (
    <section className="chapter-flowchart chapter-flowchart--radial">
      <div className="chapter-flowchart-radial-scroll">
        <div className="chapter-flowchart-radial-layout">
          <div className="chapter-flowchart-radial-center">
            <div className="chapter-flowchart-radial-center-inner">
              {title && <h3>{title}</h3>}
              {subtitle && <p>{subtitle}</p>}
            </div>
          </div>
          <div className="chapter-flowchart-steps">{children}</div>
        </div>
      </div>
    </section>
  );
}
