import type { ReactNode } from "react";

export type FlowchartLayout = "vertical" | "horizontal" | "zigzag" | "radial";

export interface FlowchartRendererProps {
  layout: FlowchartLayout;
  title?: string;
  subtitle?: string;
  children: ReactNode;
}
