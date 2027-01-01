import type { ComponentType } from "react";
import type { FlowchartRendererProps, FlowchartLayout } from "./types";
import VerticalFlowchartRenderer from "./renderers/VerticalFlowchartRenderer";
import HorizontalFlowchartRenderer from "./renderers/HorizontalFlowchartRenderer";
import ZigzagFlowchartRenderer from "./renderers/ZigzagFlowchartRenderer";
import RadialFlowchartRenderer from "./renderers/RadialFlowchartRenderer";

const renderers: Record<FlowchartLayout, ComponentType<FlowchartRendererProps>> = {
  vertical: VerticalFlowchartRenderer,
  horizontal: HorizontalFlowchartRenderer,
  zigzag: ZigzagFlowchartRenderer,
  radial: RadialFlowchartRenderer,
};

export default function FlowchartRenderer(props: FlowchartRendererProps) {
  const Renderer = renderers[props.layout] ?? renderers.vertical;
  return <Renderer {...props} />;
}
