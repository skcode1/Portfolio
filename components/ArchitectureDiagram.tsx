"use client";

import { useState } from "react";
import type { ArchitectureEdge, ArchitectureNode } from "@/data/projects";

interface ArchitectureDiagramProps {
  projectTitle: string;
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
}

const NODE_W = 136;
const NODE_H = 52;

function getBoxEdgePoint(
  cx: number,
  cy: number,
  tx: number,
  ty: number,
): { x: number; y: number } {
  const dx = tx - cx;
  const dy = ty - cy;
  if (dx === 0 && dy === 0) return { x: cx, y: cy };
  const halfW = NODE_W / 2;
  const halfH = NODE_H / 2;
  const scaleX = dx !== 0 ? halfW / Math.abs(dx) : Number.POSITIVE_INFINITY;
  const scaleY = dy !== 0 ? halfH / Math.abs(dy) : Number.POSITIVE_INFINITY;
  const t = Math.min(scaleX, scaleY);
  return {
    x: Math.round((cx + dx * t) * 10) / 10,
    y: Math.round((cy + dy * t) * 10) / 10,
  };
}

export function ArchitectureDiagram({
  projectTitle,
  nodes,
  edges,
}: ArchitectureDiagramProps) {
  const [selectedId, setSelectedId] = useState<string>(nodes[0]?.id ?? "");

  const nodeMap = new Map(nodes.map((node) => [node.id, node]));
  const selectedNode = nodeMap.get(selectedId) ?? nodes[0];
  const slugKey = projectTitle.toLowerCase().replace(/[^a-z0-9]/g, "");
  const markerId = `arrow-${slugKey}`;
  const activeMarkerId = `arrow-active-${slugKey}`;

  return (
    <div className="space-y-3">
      <div className="overflow-x-auto rounded-[10px] border border-line bg-surface-2 p-3">
        <svg
          viewBox="0 0 686 204"
          className="h-auto w-full min-w-[540px]"
          role="group"
          aria-label={`${projectTitle} system architecture pipeline`}
        >
          <defs>
            <marker
              id={markerId}
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--muted)" />
            </marker>
            <marker
              id={activeMarkerId}
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--accent)" />
            </marker>
          </defs>

          {edges.map((edge) => {
            const fromNode = nodeMap.get(edge.from);
            const toNode = nodeMap.get(edge.to);
            if (!fromNode || !toNode) return null;

            const fromCx = fromNode.x + NODE_W / 2;
            const fromCy = fromNode.y + NODE_H / 2;
            const toCx = toNode.x + NODE_W / 2;
            const toCy = toNode.y + NODE_H / 2;

            const start = getBoxEdgePoint(fromCx, fromCy, toCx, toCy);
            const end = getBoxEdgePoint(toCx, toCy, fromCx, fromCy);
            const isActive = selectedId === edge.from || selectedId === edge.to;
            const currentMarker = isActive ? activeMarkerId : markerId;

            return (
              <g key={`${edge.from}-${edge.to}`}>
                <line
                  x1={start.x}
                  y1={start.y}
                  x2={end.x}
                  y2={end.y}
                  stroke={isActive ? "var(--accent)" : "var(--line-strong)"}
                  strokeWidth={isActive ? 1.5 : 1.25}
                  markerEnd={`url(#${currentMarker})`}
                  markerStart={
                    edge.bidirectional ? `url(#${currentMarker})` : undefined
                  }
                />
                {edge.label && (
                  <text
                    x={(start.x + end.x) / 2 + 6}
                    y={(start.y + end.y) / 2 + 3}
                    fill={isActive ? "var(--accent)" : "var(--muted)"}
                    fontSize="9"
                    fontFamily="var(--font-mono), monospace"
                  >
                    {edge.label}
                  </text>
                )}
              </g>
            );
          })}

          {nodes.map((node) => {
            const selected = node.id === selectedNode?.id;
            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-pressed={selected}
                aria-label={`${node.label}: ${node.detail}`}
                onClick={() => setSelectedId(node.id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedId(node.id);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                <rect
                  x={node.x}
                  y={node.y}
                  width={NODE_W}
                  height={NODE_H}
                  rx={8}
                  fill="var(--surface)"
                  stroke={selected ? "var(--accent)" : "var(--line-strong)"}
                  strokeWidth={selected ? 1.75 : 1}
                />
                <text
                  x={node.x + 10}
                  y={node.y + 22}
                  fill={selected ? "var(--accent)" : "var(--fg)"}
                  fontSize="10.5"
                  fontWeight="600"
                  fontFamily="var(--font-sans), sans-serif"
                >
                  {node.label}
                </text>
                <text
                  x={node.x + 10}
                  y={node.y + 39}
                  fill="var(--muted)"
                  fontSize="9"
                  fontFamily="var(--font-mono), monospace"
                >
                  {node.sublabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {selectedNode && (
        <div
          aria-live="polite"
          className="flex flex-col gap-1 rounded-tag border border-line bg-surface-2 px-3.5 py-2.5 text-sm sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
        >
          <p className="text-fg">
            <span className="font-mono text-xs font-medium text-accent">
              {selectedNode.label}:
            </span>{" "}
            <span className="text-muted">{selectedNode.detail}</span>
          </p>
          <span className="shrink-0 font-mono text-[11px] text-muted">
            Click or Tab+Enter nodes
          </span>
        </div>
      )}
    </div>
  );
}
