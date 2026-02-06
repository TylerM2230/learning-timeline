export type ConnectionStyle = "default" | "dashed" | "animated";

export interface Connection {
  id: string;
  canvasId: string;
  sourceCardId: string;
  targetCardId: string;
  sourceHandle?: string;
  targetHandle?: string;
  style?: ConnectionStyle;
  label?: string;
  color?: string;
}
