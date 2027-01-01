import type { ComponentType, ReactNode } from "react";

export type DiagramType = "mindmap";

export interface BaseDiagramProps {
  title?: string;
  subtitle?: string;
  children: ReactNode;
}

export type DiagramRenderer = ComponentType<BaseDiagramProps>;

export interface DiagramNodeData {
  id: string;
  label: string;
  description?: string;
  children?: DiagramNodeData[];
}

export interface DiagramConfig {
  type: DiagramType;
  title?: string;
  subtitle?: string;
  nodes: DiagramNodeData[];
}
