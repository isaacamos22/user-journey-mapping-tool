"use client";

import { BaseEdge, getBezierPath, Position, type EdgeProps } from "reactflow";
import type { MapFlowEdgeRoute } from "@/lib/journey/mapFlowEdgeGeometry";

/** Gentle cubic-bezier links (React Flow default edge style). */
function bezierCurvature(
  route: MapFlowEdgeRoute,
  bundleIndex: number,
  bundleCount: number
): number {
  const base =
    route === "phase" ? 0.22 : route === "crossPhase" || route === "crossLane" ? 0.26 : 0.2;
  if (bundleCount <= 1) return base;
  const spread = (bundleIndex - (bundleCount - 1) / 2) * 0.055;
  return Math.min(0.38, Math.max(0.14, base + spread));
}

export type JourneyMapFlowEdgeData = {
  route?: MapFlowEdgeRoute;
  bundleIndex?: number;
  bundleCount?: number;
  mergeJoinX?: number;
  gapX?: number;
  gutterX?: number;
  sourcePosition?: Position;
  targetPosition?: Position;
};

export function JourneyMapFlowEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
  style,
  markerEnd,
  interactionWidth,
}: EdgeProps<JourneyMapFlowEdgeData>) {
  const route = data?.route ?? "flow";
  const bundleIndex = data?.bundleIndex ?? 0;
  const bundleCount = data?.bundleCount ?? 1;
  const srcPos = data?.sourcePosition ?? sourcePosition ?? Position.Right;
  const tgtPos = data?.targetPosition ?? targetPosition ?? Position.Left;

  const isNest = route === "nest";
  const sourcePositionFinal = isNest ? Position.Bottom : srcPos;
  const targetPositionFinal = isNest ? Position.Top : tgtPos;

  const [path] = getBezierPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition: sourcePositionFinal,
    targetPosition: targetPositionFinal,
    curvature: bezierCurvature(route, bundleIndex, bundleCount),
  });

  return (
    <BaseEdge
      id={id}
      path={path}
      style={style}
      markerEnd={markerEnd}
      interactionWidth={interactionWidth ?? 14}
    />
  );
}