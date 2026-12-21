"use client";

import * as si from "simple-icons";
import {
  Activity,
  Cpu,
  Database,
  Lock,
  Network,
  ShieldCheck,
  Terminal,
  Waves,
} from "lucide-react";

type SimpleIconData = {
  path: string;
  hex: string;
  title: string;
};

const ICON_MAP: Record<string, SimpleIconData | undefined> = {
  python: si.siPython,
  "onnx runtime": si.siOnnx,
  opencv: si.siOpencv,
  pytorch: si.siPytorch,
  fastapi: si.siFastapi,
  streamlit: si.siStreamlit,
  java: si.siOpenjdk,
  "java 21": si.siOpenjdk,
  "spring boot": si.siSpringboot,
  "spring boot 3.2.5": si.siSpringboot,
  react: si.siReact,
  "react 19": si.siReact,
  vite: si.siVite,
  "vite 7": si.siVite,
  "tailwind css": si.siTailwindcss,
  "tailwind css 4": si.siTailwindcss,
  mysql: si.siMysql,
  "mysql 8": si.siMysql,
  redis: si.siRedis,
  "redis 7": si.siRedis,
  "redis streams": si.siRedis,
  redisstack: si.siRedis,
  docker: si.siDocker,
  sqlite: si.siSqlite,
  postgresql: si.siPostgresql,
  leaflet: si.siLeaflet,
  prometheus: si.siPrometheus,
  grafana: si.siGrafana,
  "paypal sandbox": si.siPaypal,
  flyway: si.siFlyway,
  loki: si.siGrafana,
  tempo: si.siGrafana,
};

function getFallbackIcon(label: string) {
  const lower = label.toLowerCase();
  if (lower.includes("sha-256") || lower.includes("mfa") || lower.includes("pin") || lower.includes("idempotency")) {
    return ShieldCheck;
  }
  if (lower.includes("ast") || lower.includes("webhook")) {
    return Lock;
  }
  if (lower.includes("stdio") || lower.includes("fastmcp") || lower.includes("rest") || lower.includes("stomp") || lower.includes("websocket")) {
    return Terminal;
  }
  if (lower.includes("osrm") || lower.includes("resilience4j")) {
    return Network;
  }
  if (lower.includes("era5") || lower.includes("cmems") || lower.includes("markov") || lower.includes("var") || lower.includes("entropy") || lower.includes("z-score")) {
    return Activity;
  }
  if (lower.includes("geopandas") || lower.includes("shapely")) {
    return Waves;
  }
  if (lower.includes("span") || lower.includes("edsr") || lower.includes("gfpgan") || lower.includes("srvggnet") || lower.includes("realplskr") || lower.includes("u-net") || lower.includes("llm") || lower.includes("voice")) {
    return Cpu;
  }
  return Database;
}

export function TechLogoBadge({ label }: { label: string }) {
  const key = label.trim().toLowerCase();
  const icon = ICON_MAP[key];
  const Fallback = getFallbackIcon(label);

  return (
    <div className="inline-flex items-center gap-2 rounded-[8px] border border-[#5A3A22]/15 bg-[var(--bg)] px-3 py-2 transition-colors hover:border-[#5A3A22]/35 dark:border-white/10 dark:hover:border-white/25">
      {icon ? (
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 shrink-0"
          fill={`#${icon.hex}`}
          aria-hidden="true"
        >
          <path d={icon.path} />
        </svg>
      ) : (
        <Fallback
          className="h-4 w-4 shrink-0 text-[#5A3A22] dark:text-[#C89B74]"
          aria-hidden="true"
        />
      )}
      <span className="font-mono text-[11.5px] font-medium text-[var(--fg)]">
        {label}
      </span>
    </div>
  );
}
