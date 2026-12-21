"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  MetricCard,
  SimulationShell,
  ToggleGroup,
  type SimLogEntry,
  type SimNode,
} from "./SimulationShell";

const NODES: SimNode[] = [
  { id: "agent", label: "Agent (stdio)", sublabel: "MCP client", layer: "client" },
  { id: "fastmcp", label: "FastMCP Server", sublabel: "JSON-RPC async", layer: "application" },
  { id: "router", label: "Tool Router", sublabel: "4 typed tools", layer: "application" },
  { id: "schema", label: "Schema Validation", sublabel: "Path/scale/format", layer: "security" },
  { id: "registry", label: "Model Registry", sublabel: "SPAN/SRVGG/PLSKR", layer: "data" },
  { id: "sha", label: "SHA-256 Check", sublabel: "Pinned manifest", layer: "security" },
  { id: "provider", label: "Provider Resolver", sublabel: "Hardware select", layer: "ai" },
  { id: "engine", label: "Clarify-AI Engine", sublabel: "ONNX tiled run", layer: "ai" },
  { id: "result", label: "MCP Result", sublabel: "Structured JSON", layer: "client" },
];

type ToolName = "upscale_image" | "list_models" | "inspect_image" | "batch_enhance";

const TOOL_MODEL_MAP: Record<ToolName, string> = {
  upscale_image: "SPAN (x4)",
  list_models: "Registry Read",
  inspect_image: "SRVGGNet (dry-run)",
  batch_enhance: "RealPLSKR (x4)",
};

export function ClarifyMcpSim() {
  const [tool, setTool] = useState<ToolName>("upscale_image");
  const [provider, setProvider] = useState<"CUDA" | "CoreML" | "CPU">("CoreML");
  const [stepIndex, setStepIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);

  const steps = useMemo<SimLogEntry[]>(() => {
    const modelLabel = TOOL_MODEL_MAP[tool];
    return [
      {
        step: 1,
        label: "Agent (stdio)",
        status: "info",
        detail: `Invoked tool_call("${tool}") over stdio transport.`,
      },
      {
        step: 2,
        label: "FastMCP Server",
        status: "ok",
        detail: "Parsed async JSON-RPC frame cleanly; logs isolated from stdout.",
      },
      {
        step: 3,
        label: "Tool Router",
        status: "ok",
        detail: `Matched "${tool}" against 4 registered MCP tool handlers.`,
      },
      {
        step: 4,
        label: "Schema Validation",
        status: "ok",
        detail: "Validated input path, allowed extension, scale factor, and safety limits.",
      },
      {
        step: 5,
        label: "Model Registry",
        status: "ok",
        detail: `Resolved ${modelLabel} metadata + compatibility entry from registry.`,
      },
      {
        step: 6,
        label: "SHA-256 Check",
        status: "ok",
        detail: "Verified local ONNX artifact checksum matches pinned registry digest.",
      },
      {
        step: 7,
        label: "Provider Resolver",
        status: "ok",
        detail: `Selected ${provider} Execution Provider for host hardware.`,
      },
      {
        step: 8,
        label: "Clarify-AI Engine",
        status: "ok",
        detail: `Executed ${tool === "list_models" ? "catalog query" : "tiled ONNX inference"} inside memory ceiling.`,
      },
      {
        step: 9,
        label: "MCP Result",
        status: "ok",
        detail: `Returned typed JSON envelope { ok: true, tool: "${tool}", provider: "${provider}" }.`,
      },
    ];
  }, [tool, provider]);

  const reset = useCallback(() => {
    setIsPlaying(false);
    setStepIndex(-1);
  }, []);

  const stepForward = useCallback(() => {
    setStepIndex((prev) => {
      if (prev >= steps.length - 1) {
        setIsPlaying(false);
        return prev;
      }
      return prev + 1;
    });
  }, [steps.length]);

  useEffect(() => {
    if (!isPlaying) return;
    if (stepIndex >= steps.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = setTimeout(stepForward, 720);
    return () => clearTimeout(timer);
  }, [isPlaying, stepIndex, steps.length, stepForward]);

  const togglePlay = () => {
    if (stepIndex >= steps.length - 1) {
      setStepIndex(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((p) => !p);
    }
  };

  return (
    <SimulationShell
      title="Clarify-AI MCP Tool Call Simulator"
      subtitle="Select an agent tool and target hardware to trace the full FastMCP stdio lifecycle."
      controls={
        <>
          <ToggleGroup
            label="Tool"
            value={tool}
            onChange={(v) => {
              setTool(v);
              reset();
            }}
            options={[
              { value: "upscale_image", label: "upscale_image" },
              { value: "list_models", label: "list_models" },
              { value: "inspect_image", label: "inspect_image" },
              { value: "batch_enhance", label: "batch_enhance" },
            ]}
          />
          <ToggleGroup
            label="Hardware"
            value={provider}
            onChange={(v) => {
              setProvider(v);
              reset();
            }}
            options={[
              { value: "CUDA", label: "CUDA" },
              { value: "CoreML", label: "CoreML" },
              { value: "CPU", label: "CPU" },
            ]}
          />
        </>
      }
      metrics={
        <>
          <MetricCard label="Transport" value="FastMCP stdio" />
          <MetricCard label="Registry Entry" value={TOOL_MODEL_MAP[tool]} />
          <MetricCard label="Active Provider" value={provider} tone="good" />
          <MetricCard label="Envelope" value="Typed JSON" tone="good" />
        </>
      }
      nodes={NODES}
      activeNodeId={stepIndex >= 0 ? NODES[stepIndex]?.id ?? null : null}
      visitedIds={stepIndex >= 0 ? NODES.slice(0, stepIndex + 1).map((n) => n.id) : []}
      isPlaying={isPlaying}
      onTogglePlay={togglePlay}
      onStep={stepForward}
      onReset={reset}
      canStep={stepIndex < steps.length - 1}
      logs={stepIndex >= 0 ? steps.slice(0, stepIndex + 1) : []}
      stepIndex={stepIndex}
      totalSteps={steps.length}
    />
  );
}
