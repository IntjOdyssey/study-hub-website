import type { DiagramConfig } from "./types";
import { validateDiagramConfig } from "./validateDiagramConfig";

export type DiagramParseResult =
  | { ok: true; config: DiagramConfig }
  | { ok: false; error: string };

/** Parse and validate a JSON-backed diagram configuration without throwing. */
export function parseDiagramConfig(source: string): DiagramParseResult {
  try {
    const value: unknown = JSON.parse(source);
    if (!validateDiagramConfig(value)) {
      return { ok: false, error: "Unsupported diagram type or invalid node structure." };
    }
    return { ok: true, config: value };
  } catch {
    return { ok: false, error: "Diagram configuration must contain valid JSON." };
  }
}
