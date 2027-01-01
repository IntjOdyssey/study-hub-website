import type { FlowchartRendererProps } from "../types";

export default function VerticalFlowchartRenderer({ title, subtitle, children }: FlowchartRendererProps) {
  return (
    <section className="chapter-flowchart chapter-flowchart--vertical">
      {(title || subtitle) && (
        <header className="chapter-component-header">
          {title && <h3>{title}</h3>}
          {subtitle && <p>{subtitle}</p>}
        </header>
      )}
      <div className="chapter-flowchart-steps">{children}</div>
    </section>
  );
}
