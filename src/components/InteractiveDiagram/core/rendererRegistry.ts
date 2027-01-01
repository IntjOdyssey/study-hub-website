import type { DiagramRenderer, DiagramType } from "./types";
import MindMapRenderer from "../renderers/MindMapRenderer";

const diagramRenderers: Record<DiagramType, DiagramRenderer> = {
  mindmap: MindMapRenderer,
};

export function getDiagramRenderer(type: string): DiagramRenderer | undefined {
  return Object.prototype.hasOwnProperty.call(diagramRenderers, type)
    ? diagramRenderers[type as DiagramType]
    : undefined;
}
