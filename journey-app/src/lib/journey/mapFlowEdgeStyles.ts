import type { CSSProperties } from "react";

export const MAP_FLOW_EDGE_DASH = "8 6";

export type MapFlowEdgeVisual = "primary" | "alternate" | "muted";

export type MapColorScheme = "light" | "dark";

const EDGE_PALETTE: Record<
  MapColorScheme,
  Record<MapFlowEdgeVisual, { stroke: string; width: number }>
> = {
  light: {
    primary: { stroke: "#0014dc", width: 1.75 },
    alternate: { stroke: "#5a6472", width: 1.55 },
    muted: { stroke: "#4d5968", width: 1.45 },
  },
  dark: {
    primary: { stroke: "#b4c6ff", width: 2.35 },
    alternate: { stroke: "#c5d1e3", width: 2.1 },
    muted: { stroke: "#b0bdd2", width: 2.05 },
  },
};

export function mapFlowEdgeStyle(
  visual: MapFlowEdgeVisual,
  colorScheme: MapColorScheme = "light",
): CSSProperties {
  const { stroke, width } = EDGE_PALETTE[colorScheme][visual];
  if (visual === "alternate") {
    return {
      stroke,
      strokeWidth: width,
      strokeDasharray: MAP_FLOW_EDGE_DASH,
      strokeLinecap: "round",
    };
  }
  if (visual === "muted") {
    return {
      stroke,
      strokeWidth: width,
      strokeDasharray: "6 5",
      strokeLinecap: "round",
    };
  }
  return {
    stroke,
    strokeWidth: width,
    strokeDasharray: MAP_FLOW_EDGE_DASH,
    strokeLinecap: "round",
  };
}