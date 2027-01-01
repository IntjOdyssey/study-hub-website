import type { DiagramConfig, DiagramNodeData } from "./types";

function isNode(value: unknown, depth = 0): value is DiagramNodeData {
  if (!value || typeof value !== "object" || depth > 8) return false;
  const node = value as Record<string, unknown>;
  if (typeof node.id !== "string" || !node.id.trim()) return false;
  if (typeof node.label !== "string" || !node.label.trim()) return false;
  if (node.description !== undefined && typeof node.description !== "string") return false;
  if (node.children === undefined) return true;
  return Array.isArray(node.children) && node.children.every(child => isNode(child, depth + 1));
}

export function validateDiagramConfig(value: unknown): value is DiagramConfig {
  if (!value || typeof value !== "object") return false;
  const config = value as Record<string, unknown>;
  return config.type === "mindmap" && Array.isArray(config.nodes) &&
    config.nodes.length > 0 && config.nodes.every(node => isNode(node));
}
