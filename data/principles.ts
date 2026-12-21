export type PrincipleCard = {
  index: string;
  title: string;
  description: string;
  badge: string;
  project: string;
};

export const PRINCIPLE_SETS: { project: string; cards: PrincipleCard[] }[] = [
  {
    project: "Clarify-AI & NLDB",
    cards: [
      {
        index: "01",
        title: "Keep the runtime small.",
        description: "clarify-ai ships under 50 MB without PyTorch.",
        badge: "< 50 MB PyPI footprint · PyTorch-free",
        project: "Clarify-AI",
      },
      {
        index: "02",
        title: "Bound the resources.",
        description: "Tiled inference caps peak RAM under 2 GB on 4K images.",
        badge: "256×256 overlap tiles · < 2 GB peak RAM on 4K",
        project: "Clarify-AI",
      },
      {
        index: "03",
        title: "Verify before trusting.",
        description: "SHA-256 on models and on query state.",
        badge: "Atomic model cache & lock-free HITL hashing",
        project: "Clarify-AI",
      },
      {
        index: "04",
        title: "Block unsafe actions at the edge.",
        description: "AST and regex guardrails in NLDB Engine.",
        badge: "Pre-execution SQL AST validation + RedisStack cache",
        project: "NLDB Engine",
      },
    ],
  },
  {
    project: "MariScope & Geospatial AI",
    cards: [
      {
        index: "01",
        title: "Tile the ocean, not the GPU.",
        description:
          "Windowed SAR rasters keep xarray and GeoPandas memory flat.",
        badge: "Chunked NetCDF & SAR tile streaming",
        project: "MariScope",
      },
      {
        index: "02",
        title: "Ground predictions in physics.",
        description:
          "Pair ML oil-slick masks with OpenDrift Lagrangian trajectories.",
        badge: "OpenDrift advection · MetOcean vector overlay",
        project: "MariScope",
      },
      {
        index: "03",
        title: "Stream tracks without jank.",
        description:
          "Leaflet canvas rendering handles dense AIS vessel feeds smoothly.",
        badge: "AIS + OSRM routing · Next.js + FastAPI",
        project: "MariScope",
      },
      {
        index: "04",
        title: "Validate every polygon.",
        description:
          "Shapely geometry checks catch self-intersections before export.",
        badge: "Automated GeoJSON/WKT topology sanitization",
        project: "MariScope",
      },
    ],
  },
  {
    project: "EquiScale, VIREX & Forensics",
    cards: [
      {
        index: "01",
        title: "Deterministic scoring first.",
        description:
          "Reproducible normalization pipelines in EquiScale eliminate drift.",
        badge: "Seeded XGBoost & scikit-learn evaluation",
        project: "EquiScale",
      },
      {
        index: "02",
        title: "Native speed, zero web bloat.",
        description:
          "VIREX_kotlin runs lean on-device workflows without heavy runtimes.",
        badge: "Kotlin native architecture · low overhead",
        project: "VIREX_kotlin",
      },
      {
        index: "03",
        title: "Explain every flag.",
        description:
          "Desktop forensic Plagiarism Checker highlights exact token overlaps.",
        badge: "JavaFX & OpenJDK · side-by-side span diffing",
        project: "Plagiarism Checker",
      },
      {
        index: "04",
        title: "Keep secrets strictly server-side.",
        description:
          "Scoped tokens live in gitignored .env.local with chmod 600.",
        badge: "Least-privilege GraphQL & strict .gitignore",
        project: "Portfolio",
      },
    ],
  },
];
