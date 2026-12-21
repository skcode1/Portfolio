"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { MetricCard, ToggleGroup } from "./SimulationShell";
import {
  IsoPacketTrack,
  IsoSlab,
  IsometricStage,
  type InspectorItem,
  type IsoLogEntry,
  type SimSpeed,
} from "./IsometricStage";

type ToolName = "upscale_image" | "list_models" | "inspect_image" | "batch_enhance";

export function ClarifyMcpSim() {
  const [tool, setTool] = useState<ToolName>("upscale_image");
  const [provider, setProvider] = useState<"CUDA" | "CoreML" | "CPU">("CoreML");
  const [stepIndex, setStepIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState<SimSpeed>(1);
  const [selectedId, setSelectedId] = useState<string>("bridge");

  const modelName =
    tool === "upscale_image"
      ? "SPAN (x4)"
      : tool === "batch_enhance"
        ? "RealPLSKR (x4)"
        : "SRVGGNet / Registry";

  const inspectorMap = useMemo<Record<string, InspectorItem>>(
    () => ({
      agent: {
        id: "agent",
        label: "AI Agent Host Tower",
        layer: "client",
        payload: `{"jsonrpc":"2.0","method":"tools/call","params":{"name":"${tool}"}}`,
        latency: "1 ms",
        stateChange: "Emitted async stdio request",
        invariant: "No raw shell execution granted to agent",
      },
      bridge: {
        id: "bridge",
        label: "MCP stdio JSON-RPC Bridge",
        layer: "application",
        payload: `{ transport: "stdio", framing: "content-length", logIsolation: true }`,
        latency: "3 ms",
        stateChange: "Dispatched without blocking event loop",
        invariant: "Logs route to stderr only; stdout stays valid JSON-RPC",
      },
      server: {
        id: "server",
        label: "FastMCP Server + Model Registry",
        layer: "data",
        payload: `{ tool: "${tool}", model: "${modelName}", sha256: "verified" }`,
        latency: "9 ms",
        stateChange: "Schema validated & manifest matched",
        invariant: "Strict typed schema rejects invalid paths/scales",
      },
      engine: {
        id: "engine",
        label: `Clarify-AI Tiled Plane (${provider})`,
        layer: "ai",
        payload: `{ provider: "${provider}", peakRam: "< 2 GB", status: "ok" }`,
        latency: provider === "CUDA" ? "1.4s" : provider === "CoreML" ? "2.1s" : "6.8s",
        stateChange: "Returned structured MCP JSON envelope",
        invariant: "Hardware provider surfaced explicitly to agent",
      },
    }),
    [tool, modelName, provider]
  );

  const logs = useMemo<IsoLogEntry[]>(
    () => [
      {
        step: 1,
        label: "AI Agent",
        layer: "client",
        status: "info",
        detail: `Sent JSON-RPC tools/call("${tool}") over stdio bridge.`,
      },
      {
        step: 2,
        label: "FastMCP Server",
        layer: "application",
        status: "ok",
        detail: "Validated schema and routed request asynchronously across 4 registered tools.",
      },
      {
        step: 3,
        label: "Registry + SHA-256",
        layer: "security",
        status: "ok",
        detail: `Resolved ${modelName} and verified pinned SHA-256 digest.`,
      },
      {
        step: 4,
        label: `Clarify-AI (${provider})`,
        layer: "ai",
        status: "ok",
        detail: `Completed execution on ${provider}; returned structured JSON envelope over stdio.`,
      },
    ],
    [tool, modelName, provider]
  );

  const reset = useCallback(() => {
    setIsPlaying(false);
    setStepIndex(-1);
  }, []);

  const stepForward = useCallback(() => {
    setStepIndex((prev) => {
      if (prev >= logs.length - 1) {
        setIsPlaying(false);
        return prev;
      }
      return prev + 1;
    });
  }, [logs.length]);

  useEffect(() => {
    if (!isPlaying) return;
    if (stepIndex >= logs.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = setTimeout(stepForward, Math.round(980 / speed));
    return () => clearTimeout(timer);
  }, [isPlaying, stepIndex, logs.length, speed, stepForward]);

  const togglePlay = () => {
    if (stepIndex >= logs.length - 1) {
      setStepIndex(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((p) => !p);
    }
  };

  const activeKey =
    stepIndex === 0
      ? "agent"
      : stepIndex === 1
        ? "bridge"
        : stepIndex === 2
          ? "server"
          : stepIndex === 3
            ? "engine"
            : selectedId;

  return (
    <IsometricStage
      title="02 · Clarify-AI MCP — Dual-Tower stdio Bridge"
      subtitle="AI Agent tower exchanging typed JSON-RPC packets with FastMCP, Model Registry, and Clarify-AI."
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
          <MetricCard label="Bridge" value="stdio JSON-RPC" />
          <MetricCard label="Active Tool" value={tool} />
          <MetricCard label="Model" value={modelName} />
          <MetricCard label="Provider" value={provider} tone="good" />
        </>
      }
      stepIndex={stepIndex}
      totalSteps={logs.length}
      isPlaying={isPlaying}
      speed={speed}
      onSpeedChange={setSpeed}
      onTogglePlay={togglePlay}
      onStep={stepForward}
      onReset={reset}
      canStep={stepIndex < logs.length - 1}
      inspectedItem={inspectorMap[activeKey] ?? inspectorMap.bridge}
      logs={stepIndex >= 0 ? logs.slice(0, stepIndex + 1) : []}
    >
      {({ zOffset, reducedMotion }) => (
        <div
          className="grid grid-cols-1 items-center gap-4 md:grid-cols-[1fr_110px_1.3fr]"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Left Tower: AI Agent */}
          <div className="flex flex-col gap-3" style={{ transformStyle: "preserve-3d" }}>
            <IsoSlab
              label="AI Agent Host"
              sublabel="MCP Client"
              layer="client"
              z={zOffset(46)}
              active={stepIndex === 0}
              onInspect={() => setSelectedId("agent")}
            >
              <div className="mt-1.5 font-mono text-[9.5px] text-[var(--muted)]">
                calls: {tool}()
              </div>
            </IsoSlab>
            <IsoSlab
              label="Structured Response"
              sublabel={stepIndex === 3 ? "RECEIVED" : "IDLE"}
              layer="client"
              z={zOffset(14)}
              active={stepIndex === 3}
              tone={stepIndex === 3 ? "ok" : undefined}
              onInspect={() => setSelectedId("agent")}
            />
          </div>

          {/* Center Bridge: stdio JSON-RPC */}
          <div
            className="flex flex-col items-center justify-center gap-1"
            onClick={() => setSelectedId("bridge")}
          >
            <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#5A3A22] dark:text-[#C89B74]">
              stdio bridge
            </span>
            <IsoPacketTrack
              path="M 4 20 C 38 6, 72 6, 106 20"
              active={stepIndex >= 0}
              tone={stepIndex === 3 ? "teal" : "violet"}
              width={110}
              height={40}
              reducedMotion={reducedMotion}
            />
            <IsoPacketTrack
              path="M 106 20 C 72 34, 38 34, 4 20"
              active={stepIndex === 3}
              tone="teal"
              width={110}
              height={40}
              reducedMotion={reducedMotion}
            />
          </div>

          {/* Right Tower: FastMCP + Registry + Hardware Router */}
          <div className="flex flex-col gap-2.5" style={{ transformStyle: "preserve-3d" }}>
            <IsoSlab
              label="FastMCP Server & Schema Gate"
              sublabel="4 tools"
              layer="application"
              z={zOffset(48)}
              active={stepIndex === 1}
              onInspect={() => setSelectedId("bridge")}
            />
            <IsoSlab
              label="Model Registry + SHA-256"
              sublabel={modelName}
              layer="data"
              z={zOffset(28)}
              active={stepIndex === 2}
              onInspect={() => setSelectedId("server")}
            />
            <IsoSlab
              label={`Clarify-AI Shared Engine · ${provider}`}
              sublabel="ONNX tiled"
              layer="ai"
              z={zOffset(8)}
              active={stepIndex === 3}
              tone={stepIndex === 3 ? "ok" : undefined}
              onInspect={() => setSelectedId("engine")}
            />
          </div>
        </div>
      )}
    </IsometricStage>
  );
}
