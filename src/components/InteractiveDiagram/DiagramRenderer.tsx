import { getDiagramRenderer } from "./core";
import type { BaseDiagramProps } from "./core";

interface DiagramRendererProps extends BaseDiagramProps {
  type: string;
}

export default function DiagramRenderer({ type, ...props }: DiagramRendererProps) {
  const Renderer = getDiagramRenderer(type);
  if (!Renderer) return null;
  return <Renderer {...props} />;
}
