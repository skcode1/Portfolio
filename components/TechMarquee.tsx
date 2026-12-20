"use client";

import * as si from "simple-icons";
import {
  BarChart3,
  Brush,
  Code2,
  Cpu,
  Database,
  Palette,
  Terminal,
} from "lucide-react";

type FallbackIcon =
  | "db"
  | "mcp"
  | "javafx"
  | "chart"
  | "vscode"
  | "canva"
  | "photoshop";

type TechItem = {
  label: string;
  icon?: { path: string; title: string };
  fallback?: FallbackIcon;
};

const CORE_TECH_STACK: TechItem[] = [
  // 1. Languages
  { label: "Python", icon: si.siPython },
  { label: "Java", icon: si.siOpenjdk },
  { label: "C", icon: si.siC },
  { label: "C++", icon: si.siCplusplus },
  { label: "JavaScript", icon: si.siJavascript },
  { label: "TypeScript", icon: si.siTypescript },
  { label: "Kotlin", icon: si.siKotlin },
  { label: "SQL", fallback: "db" },
  // 2. Frontend & UI Frameworks
  { label: "React.js", icon: si.siReact },
  { label: "Next.js", icon: si.siNextdotjs },
  { label: "Tailwind CSS", icon: si.siTailwindcss },
  { label: "Vite", icon: si.siVite },
  { label: "JavaFX", fallback: "javafx" },
  { label: "Streamlit", icon: si.siStreamlit },
  { label: "Leaflet", icon: si.siLeaflet },
  // 3. Backend, APIs & Infra
  { label: "FastAPI", icon: si.siFastapi },
  { label: "Spring Boot", icon: si.siSpringboot },
  { label: "Node.js", icon: si.siNodedotjs },
  { label: "Docker", icon: si.siDocker },
  { label: "Maven", icon: si.siApachemaven },
  { label: "GitHub Actions", icon: si.siGithubactions },
  { label: "FastMCP", fallback: "mcp" },
  // 4. AI, ML, Computer Vision & Data
  { label: "PyTorch", icon: si.siPytorch },
  { label: "ONNX Runtime", icon: si.siOnnx },
  { label: "TensorFlow", icon: si.siTensorflow },
  { label: "scikit-learn", icon: si.siScikitlearn },
  { label: "OpenCV", icon: si.siOpencv },
  { label: "NumPy", icon: si.siNumpy },
  { label: "pandas", icon: si.siPandas },
  { label: "Matplotlib", fallback: "chart" },
  // 5. Databases & Caching
  { label: "PostgreSQL", icon: si.siPostgresql },
  { label: "MySQL", icon: si.siMysql },
  { label: "Redis", icon: si.siRedis },
  { label: "SQLite", icon: si.siSqlite },
  { label: "MariaDB", icon: si.siMariadb },
  // 6. Tools, Design & OS
  { label: "Git", icon: si.siGit },
  { label: "GitHub", icon: si.siGithub },
  { label: "Arch Linux", icon: si.siArchlinux },
  { label: "Linux", icon: si.siLinux },
  { label: "VS Code", fallback: "vscode" },
  { label: "Figma", icon: si.siFigma },
  { label: "Canva", fallback: "canva" },
  { label: "Adobe Photoshop", fallback: "photoshop" },
  { label: "Google Colab", icon: si.siGooglecolab },
];

const EXTRA_DATA_TAGS = [
  "XGBoost",
  "GeoPandas",
  "Shapely",
  "xarray",
  "OpenDrift",
] as const;

function FallbackGlyph({ kind }: { kind: FallbackIcon }) {
  const cls = "h-4 w-4 shrink-0 text-[#5A3A22] dark:text-[#C89B74]";
  switch (kind) {
    case "db":
      return <Database className={cls} strokeWidth={1.7} aria-hidden="true" />;
    case "mcp":
      return <Terminal className={cls} strokeWidth={1.7} aria-hidden="true" />;
    case "chart":
      return <BarChart3 className={cls} strokeWidth={1.7} aria-hidden="true" />;
    case "vscode":
      return <Code2 className={cls} strokeWidth={1.7} aria-hidden="true" />;
    case "canva":
      return <Palette className={cls} strokeWidth={1.7} aria-hidden="true" />;
    case "photoshop":
      return <Brush className={cls} strokeWidth={1.7} aria-hidden="true" />;
    default:
      return <Cpu className={cls} strokeWidth={1.7} aria-hidden="true" />;
  }
}

function TechBadge({ item }: { item: TechItem }) {
  return (
    <div className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-[#5A3A22]/25 bg-white/60 px-3.5 py-1.5 backdrop-blur-sm transition-colors hover:border-[#5A3A22]/55 dark:border-[#C89B74]/30 dark:bg-white/[0.04] dark:hover:border-[#C89B74]/60">
      {item.icon ? (
        <svg
          role="img"
          viewBox="0 0 24 24"
          className="h-4 w-4 shrink-0 fill-none stroke-[#5A3A22] stroke-[1.6] dark:stroke-[#C89B74]"
          aria-hidden="true"
        >
          <path d={item.icon.path} />
        </svg>
      ) : (
        <FallbackGlyph kind={item.fallback ?? "javafx"} />
      )}
      <span className="font-mono text-[11px] font-medium tracking-[0.04em] text-[#3A2516] dark:text-[#EDE3D8]">
        {item.label}
      </span>
    </div>
  );
}

export function TechMarquee() {
  return (
    <div className="relative mb-10 flex select-none flex-col gap-3 overflow-hidden">
      {/* Infinite horizontal marquee strip */}
      <div className="group flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max animate-[marquee_42s_linear_infinite] items-center gap-3 pr-3 group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {[...CORE_TECH_STACK, ...CORE_TECH_STACK].map((item, idx) => (
            <TechBadge item={item} key={`${item.label}-${idx}`} />
          ))}
        </div>
      </div>

      {/* Subtle secondary text tags for specialized data/geo libraries */}
      <div className="flex flex-wrap items-center justify-center gap-2 px-2">
        {EXTRA_DATA_TAGS.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-[#5A3A22]/15 bg-transparent px-2.5 py-0.5 font-mono text-[10px] tracking-[0.06em] text-[#5A3A22]/80 dark:border-[#C89B74]/20 dark:text-[#C89B74]/80"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
