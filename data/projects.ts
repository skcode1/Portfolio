export type ProjectDomainFilter =
  | "all"
  | "ai-ml"
  | "systems"
  | "fullstack"
  | "archive";

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  detail: string;
  x: number;
  y: number;
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label?: string;
  bidirectional?: boolean;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface FlagshipProject {
  slug: string;
  number: "01" | "02" | "03" | "04" | "05" | "06";
  title: string;
  category: string;
  year: string;
  domainFilter: Exclude<ProjectDomainFilter, "all">;
  emblem: string;
  eyebrowOutcome: string;
  summary: string;
  tags: string[];
  links: ProjectLink[];
  commandSnippet?: string;
  problem: string;
  decision: string;
  tradeoff: string;
  outcome: string;
  hasMeasuredOutcome: boolean;
  source: string;
  architecture: {
    nodes: ArchitectureNode[];
    edges: ArchitectureEdge[];
  };
}

export interface ArchiveProject {
  title: string;
  summary: string;
  domain: string;
  stackTags: string[];
  detail: string;
  href: string;
  source: string;
}

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    slug: "clarify-ai",
    number: "01",
    title: "Clarify-AI",
    category: "AI / Computer Vision",
    year: "2026",
    domainFilter: "ai-ml",
    emblem: "CA",
    eyebrowOutcome: "< 50 MB RUNTIME · < 2 GB PEAK RAM ON 4K",
    summary: "Local-first AI image super-resolution and enhancement.",
    tags: [
      "Python",
      "ONNX Runtime",
      "OpenCV",
      "FastMCP",
      "SPAN",
      "EDSR",
      "GFPGAN",
      "CUDA",
      "CoreML",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/skcode1/Clarify" },
      { label: "PyPI: clarify-ai", href: "https://pypi.org/project/clarify-ai/" },
      {
        label: "PyPI: clarify-ai-mcp",
        href: "https://pypi.org/project/clarify-ai-mcp/",
      },
    ],
    commandSnippet: "pip install clarify-ai",
    problem:
      "AI upscaling normally needs PyTorch or TensorFlow at runtime, which is heavy for local and offline use.",
    decision:
      "Move inference to ONNX Runtime with OpenCV, verify models by SHA-256 and cache them atomically, and run overlap-blended 256 × 256 tiles. A second package, clarify-ai-mcp, adds a model registry (SPAN, SRVGGNet, RealPLSKR), CUDA, CoreML or CPU provider routing, and an async FastMCP stdio server.",
    tradeoff:
      "Training code stays out of the runtime package, so the install is inference-only; tiling adds blending work in exchange for a hard memory ceiling.",
    outcome:
      "Under 50 MB and PyTorch-free; peak RAM under 2 GB on 4K images; 4 tools exposed to AI agents; 2x, 3x and 4x upscaling; PNG, JPEG, WebP and TIFF output.",
    hasMeasuredOutcome: true,
    source: "PyPI clarify-ai & clarify-ai-mcp release specification",
    architecture: {
      nodes: [
        {
          id: "input",
          label: "Image Input",
          sublabel: "PNG · JPEG · WebP · TIFF",
          detail:
            "Decodes local image buffers via OpenCV with color-space preservation before tiling.",
          x: 20,
          y: 26,
        },
        {
          id: "tiler",
          label: "256×256 Overlap Tiler",
          sublabel: "Bounded RAM tiles",
          detail:
            "Splits high-resolution frames into overlapping 256×256 regions to keep peak memory under 2 GB on 4K inputs.",
          x: 190,
          y: 26,
        },
        {
          id: "onnx",
          label: "ONNX Session",
          sublabel: "CUDA / CoreML / CPU",
          detail:
            "Routes inference across CUDA, CoreML, or CPU execution providers without a PyTorch runtime.",
          x: 360,
          y: 26,
        },
        {
          id: "cache",
          label: "SHA-256 Atomic Cache",
          sublabel: "SPAN · EDSR · GFPGAN",
          detail:
            "Verifies downloaded weights with SHA-256 digests and commits model files atomically to local cache.",
          x: 360,
          y: 126,
        },
        {
          id: "blender",
          label: "Overlap Blender",
          sublabel: "Seam suppression",
          detail:
            "Weighted feathering stitches upscaled tiles back together without visible grid boundaries.",
          x: 530,
          y: 26,
        },
        {
          id: "output",
          label: "2x / 3x / 4x Output",
          sublabel: "Local & FastMCP",
          detail:
            "Exports enhanced imagery or returns structured results across 4 FastMCP stdio tools.",
          x: 530,
          y: 126,
        },
      ],
      edges: [
        { from: "input", to: "tiler" },
        { from: "tiler", to: "onnx" },
        { from: "onnx", to: "cache", bidirectional: true, label: "verify" },
        { from: "onnx", to: "blender" },
        { from: "blender", to: "output" },
      ],
    },
  },
  {
    slug: "maritime-oil-spill",
    number: "02",
    title: "Maritime Oil Spill Detection",
    category: "Geospatial AI",
    year: "2026",
    domainFilter: "ai-ml",
    emblem: "MS",
    eyebrowOutcome: "4-STAGE SAR + LAGRANGIAN RK2 + AIS ATTRIBUTION",
    summary:
      "Automated SAR slick segmentation and Lagrangian vessel attribution pipeline.",
    tags: [
      "Python",
      "PyTorch",
      "ResNet-34 U-Net",
      "FastAPI",
      "ERA5 & CMEMS",
      "GeoPandas",
      "Shapely",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/skcode1/Oil-Spill-Detection-Pipeline",
      },
    ],
    problem: "Slicks seen on satellite imagery do not say who caused them.",
    decision:
      "Segment slicks with a ResNet-34 U-Net on Sentinel-1 SAR imagery, vectorize them to GeoJSON, then run a Lagrangian RK2 advection engine on ERA5 winds and Copernicus currents to hindcast the origin and rank vessels from AIS telemetry.",
    tradeoff:
      "A second-order integrator costs more per step than a first-order one, in exchange for a more stable drift path.",
    outcome:
      "An automated pipeline from raw SAR image to a ranked list of suspect vessels.",
    hasMeasuredOutcome: false,
    source: "Maritime Oil Spill Detection & Attribution system design",
    architecture: {
      nodes: [
        {
          id: "sar",
          label: "Sentinel-1 SAR",
          sublabel: "Raw radar backscatter",
          detail:
            "Ingests Sentinel-1 Synthetic Aperture Radar scenes to detect low-backscatter oil slick signatures.",
          x: 20,
          y: 26,
        },
        {
          id: "unet",
          label: "ResNet-34 U-Net",
          sublabel: "PyTorch segmentation",
          detail:
            "Produces pixel-level slick masks separating oil spills from look-alike calm sea areas.",
          x: 190,
          y: 26,
        },
        {
          id: "geojson",
          label: "GeoJSON Vectorizer",
          sublabel: "GeoPandas · Shapely",
          detail:
            "Converts raster masks into georeferenced polygons with spatial centroids and boundaries.",
          x: 360,
          y: 26,
        },
        {
          id: "rk2",
          label: "Lagrangian RK2 Engine",
          sublabel: "ERA5 + CMEMS",
          detail:
            "Integrates ERA5 winds and Copernicus ocean currents backward in time via second-order Runge-Kutta.",
          x: 360,
          y: 126,
        },
        {
          id: "ais",
          label: "AIS Telemetry Matcher",
          sublabel: "Track intersection",
          detail:
            "Scores historical vessel trajectories against hindcasted origin plumes inside FastAPI.",
          x: 190,
          y: 126,
        },
        {
          id: "ranked",
          label: "Ranked Suspect Vessels",
          sublabel: "Attribution output",
          detail:
            "Outputs ordered candidate vessels with spatial-temporal proximity scores.",
          x: 20,
          y: 126,
        },
      ],
      edges: [
        { from: "sar", to: "unet" },
        { from: "unet", to: "geojson" },
        { from: "geojson", to: "rk2" },
        { from: "rk2", to: "ais" },
        { from: "ais", to: "ranked" },
      ],
    },
  },
  {
    slug: "equiscale",
    number: "03",
    title: "EquiScale",
    category: "Actuarial / FinTech",
    year: "2026",
    domainFilter: "systems",
    emblem: "ES",
    eyebrowOutcome: "TOP 100 OF 4,400+ TEAMS · GUIDEWIRE DEVTRAILS",
    summary: "AI-powered parametric insurance for gig workers.",
    tags: [
      "Python",
      "FastAPI",
      "Markov Models",
      "Actuarial Methods",
      "Streamlit",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/skcode1/DevTrails-Hackathon",
      },
    ],
    problem:
      "Gig workers have irregular weekly income that fixed premiums do not fit.",
    decision:
      "Track income disruption with a 4-state Markov chain; price risk with exact PMF Value-at-Risk, Shannon entropy loading and severe-state coinsurance; validate claims with Modified Z-scores and Likelihood Ratios in a zero-computation fraud pipeline.",
    tradeoff:
      "Closed-form pricing is explainable and cheap to run, but is only as good as the four-state model of income.",
    outcome:
      "Top 100 of 4,400+ teams at the Guidewire DevTrails Hackathon.",
    hasMeasuredOutcome: true,
    source: "Guidewire DevTrails Hackathon submission & evaluation",
    architecture: {
      nodes: [
        {
          id: "stream",
          label: "Weekly Earnings Stream",
          sublabel: "Irregular gig income",
          detail:
            "Ingests platform earnings history to classify weekly earning regimes and volatility.",
          x: 20,
          y: 76,
        },
        {
          id: "markov",
          label: "4-State Markov Chain",
          sublabel: "Transition matrix",
          detail:
            "Models state transitions across normal, dip, disruption, and severe income states.",
          x: 185,
          y: 76,
        },
        {
          id: "pricing",
          label: "PMF VaR + Entropy",
          sublabel: "Closed-form actuarial",
          detail:
            "Computes exact PMF Value-at-Risk, Shannon entropy loading, and severe-state coinsurance.",
          x: 350,
          y: 26,
        },
        {
          id: "fraud",
          label: "Z-Score & LR Fraud Check",
          sublabel: "Zero-computation gate",
          detail:
            "Screens incoming claims using Modified Z-scores and Likelihood Ratios before settlement.",
          x: 350,
          y: 126,
        },
        {
          id: "payout",
          label: "Dynamic Policy & Payout",
          sublabel: "FastAPI · Streamlit",
          detail:
            "Issues tailored weekly coverage quotes and triggers parametric payouts on verified disruptions.",
          x: 520,
          y: 76,
        },
      ],
      edges: [
        { from: "stream", to: "markov" },
        { from: "markov", to: "pricing" },
        { from: "markov", to: "fraud" },
        { from: "pricing", to: "payout" },
        { from: "fraud", to: "payout" },
      ],
    },
  },
  {
    slug: "nldb-engine",
    number: "04",
    title: "NLDB Engine",
    category: "LLM Security",
    year: "2026",
    domainFilter: "systems",
    emblem: "NL",
    eyebrowOutcome: "SHA-256 LOCK-FREE HITL · AST + REGEX GUARDRAILS",
    summary: "Cryptographic natural-language database interface.",
    tags: [
      "Python",
      "FastAPI",
      "LLMs",
      "SHA-256",
      "AST",
      "RedisStack",
      "Docker",
    ],
    links: [{ label: "GitHub", href: "https://github.com/skcode1" }],
    problem:
      "LLM-generated SQL can run unsafe operations and needs a human check without locking.",
    decision:
      "A stateless FastAPI orchestration layer with SHA-256 state hashing for lock-free human-in-the-loop concurrency control; AST and regex guardrails that block unsafe operations; Dockerized RedisStack semantic caching.",
    tradeoff:
      "Rule-based guardrails reject some valid queries in return for predictable blocking.",
    outcome:
      "Unsafe operations are blocked before execution and cached results cut latency.",
    hasMeasuredOutcome: false,
    source: "NLDB Engine architecture & safety specification",
    architecture: {
      nodes: [
        {
          id: "prompt",
          label: "NL Prompt",
          sublabel: "Stateless FastAPI",
          detail:
            "Accepts natural-language user intent through a stateless FastAPI orchestration endpoint.",
          x: 20,
          y: 26,
        },
        {
          id: "redis",
          label: "RedisStack Cache",
          sublabel: "Semantic lookup",
          detail:
            "Checks Dockerized RedisStack for semantically equivalent validated queries to cut latency.",
          x: 190,
          y: 26,
        },
        {
          id: "llm",
          label: "LLM SQL Generator",
          sublabel: "Candidate query",
          detail:
            "Translates uncached natural-language prompts into structured SQL candidates.",
          x: 360,
          y: 26,
        },
        {
          id: "guardrails",
          label: "AST & Regex Guardrails",
          sublabel: "Edge blocking",
          detail:
            "Parses SQL into an abstract syntax tree and rejects destructive or disallowed statements.",
          x: 360,
          y: 126,
        },
        {
          id: "hash",
          label: "SHA-256 State Hash",
          sublabel: "Lock-free HITL check",
          detail:
            "Signs query and schema state with SHA-256 for optimistic human-in-the-loop approval without DB locks.",
          x: 190,
          y: 126,
        },
        {
          id: "db",
          label: "Read-Safe Execution",
          sublabel: "Verified query run",
          detail:
            "Executes only verified, guardrail-cleared queries against the target database.",
          x: 20,
          y: 126,
        },
      ],
      edges: [
        { from: "prompt", to: "redis" },
        { from: "redis", to: "llm" },
        { from: "llm", to: "guardrails" },
        { from: "guardrails", to: "hash" },
        { from: "hash", to: "db" },
      ],
    },
  },
  {
    slug: "enterprise-logistics",
    number: "05",
    title: "Enterprise Logistics Platform",
    category: "Full-Stack / Logistics",
    year: "2026",
    domainFilter: "fullstack",
    emblem: "VL",
    eyebrowOutcome: "MONTE CARLO ETA · OSRM + SPRING BOOT CORE",
    summary:
      "Unified supply-chain telemetry, geospatial dispatch, and probabilistic ETA engine.",
    tags: [
      "Java",
      "Spring Boot",
      "React.js",
      "Tailwind CSS",
      "Leaflet",
      "OSRM",
      "MySQL",
    ],
    links: [{ label: "GitHub", href: "https://github.com/skcode1/LMS" }],
    problem:
      "Supply-chain telemetry, order dispatch and multi-category inventory sat in separate views.",
    decision:
      "One full-stack platform on Spring Boot and React, with Leaflet and OSRM geospatial routing and Monte Carlo simulation of ETA distributions.",
    tradeoff:
      "Simulating probabilistic ETAs costs compute, in return for planning against likely delays instead of a single estimate.",
    outcome:
      "A single platform for telemetry, dispatch and inventory ledgers, built to minimize SLA breach risk.",
    hasMeasuredOutcome: false,
    source: "Enterprise Logistics and Telemetry Platform specification",
    architecture: {
      nodes: [
        {
          id: "ledgers",
          label: "Inventory & Order Ledgers",
          sublabel: "MySQL persistence",
          detail:
            "Maintains unified multi-category inventory balances and dispatch order state in MySQL.",
          x: 20,
          y: 76,
        },
        {
          id: "spring",
          label: "Spring Boot Core",
          sublabel: "Java REST services",
          detail:
            "Coordinates dispatch workflows, ledger updates, and telemetry ingestion APIs.",
          x: 185,
          y: 76,
        },
        {
          id: "osrm",
          label: "OSRM Routing Engine",
          sublabel: "Geospatial paths",
          detail:
            "Computes road-network routes, distances, and baseline transit legs for fleet dispatch.",
          x: 350,
          y: 26,
        },
        {
          id: "montecarlo",
          label: "Monte Carlo ETA Sim",
          sublabel: "Delay distributions",
          detail:
            "Samples probabilistic transit variance to surface confidence intervals and SLA breach risk.",
          x: 350,
          y: 126,
        },
        {
          id: "ui",
          label: "React + Leaflet UI",
          sublabel: "Live telemetry view",
          detail:
            "Renders live vehicle routing, inventory status, and probabilistic ETA alerts in one console.",
          x: 520,
          y: 76,
        },
      ],
      edges: [
        { from: "ledgers", to: "spring" },
        { from: "spring", to: "osrm" },
        { from: "spring", to: "montecarlo" },
        { from: "osrm", to: "ui" },
        { from: "montecarlo", to: "ui" },
      ],
    },
  },
  {
    slug: "nxtgen-26",
    number: "06",
    title: "NXTGEN'26 / Archive Lab",
    category: "Event Platform",
    year: "2026",
    domainFilter: "archive",
    emblem: "NX",
    eyebrowOutcome: "18 STRUCTURED SECTIONS · FULL-STACK EVENT PLATFORM",
    summary:
      "Multi-section hackathon event platform engineered for responsive navigation and participant workflows.",
    tags: ["React.js", "TypeScript", "Tailwind CSS", "Vite", "Responsive UI"],
    links: [{ label: "GitHub", href: "https://github.com/skcode1" }],
    problem:
      "Hackathon event portals often fragment schedules, tracks, rules, and registration details across inconsistent pages.",
    decision:
      "Built a unified event platform organized into 18 structured sections with consistent typography, responsive layouts, and clear participant navigation.",
    tradeoff:
      "Shipping 18 structured sections on a single platform requires disciplined component reuse to keep bundle weight and layout shifts controlled.",
    outcome:
      "Delivered a complete 18-section event platform alongside supporting engineering utilities in the archive.",
    hasMeasuredOutcome: false,
    source: "Verified GitHub portfolio index (skcode1)",
    architecture: {
      nodes: [
        {
          id: "shell",
          label: "Responsive App Shell",
          sublabel: "React · TypeScript",
          detail:
            "Coordinates top-level navigation and section anchors across 18 event sections.",
          x: 20,
          y: 76,
        },
        {
          id: "tracks",
          label: "Tracks & Schedule",
          sublabel: "Structured modules",
          detail:
            "Presents hackathon tracks, timelines, and rules in modular Tailwind CSS blocks.",
          x: 195,
          y: 26,
        },
        {
          id: "faq",
          label: "Logistics & FAQs",
          sublabel: "Participant flows",
          detail:
            "Surfaces venue guidelines, team policies, and support channels cleanly.",
          x: 195,
          y: 126,
        },
        {
          id: "build",
          label: "Static Bundle Output",
          sublabel: "Vite · Tailwind CSS",
          detail:
            "Compiles tree-shaken assets for fast participant access across mobile and desktop.",
          x: 380,
          y: 76,
        },
      ],
      edges: [
        { from: "shell", to: "tracks" },
        { from: "shell", to: "faq" },
        { from: "tracks", to: "build" },
        { from: "faq", to: "build" },
      ],
    },
  },
];

export const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    title: "SymphonyForge",
    summary: "Applied AI",
    domain: "Applied AI",
    stackTags: ["Python", "Applied AI"],
    detail:
      "Applied AI exploration project focused on structured orchestration and deterministic workflow execution.",
    href: "https://github.com/skcode1",
    source: "Verified GitHub portfolio index (skcode1)",
  },
  {
    title: "Utility-Belt",
    summary: "Python automation utilities",
    domain: "Automation",
    stackTags: ["Python", "CLI", "Scripting"],
    detail:
      "Reusable Python automation scripts built to remove repetitive local developer tasks.",
    href: "https://github.com/skcode1",
    source: "Verified GitHub portfolio index (skcode1)",
  },
  {
    title: "Logistics-Management",
    summary: "DBMS schema design",
    domain: "Databases",
    stackTags: ["MySQL", "MariaDB", "DBMS"],
    detail:
      "Normalized relational schema and transaction design for multi-category inventory and shipment tracking.",
    href: "https://github.com/skcode1",
    source: "Verified GitHub portfolio index (skcode1)",
  },
  {
    title: "JavaFX setup guide",
    summary: "JDK 24 and OpenJFX",
    domain: "Systems & Tooling",
    stackTags: ["Java", "JDK 24", "OpenJFX", "Maven"],
    detail:
      "Reproducible setup documentation for configuring JDK 24 alongside OpenJFX desktop toolchains.",
    href: "https://github.com/skcode1",
    source: "Verified GitHub portfolio index (skcode1)",
  },
  {
    title: "Plagiarism Checker",
    summary: "Longest Common Subsequence (LCS)",
    domain: "Algorithms",
    stackTags: ["Algorithms", "LCS", "Dynamic Programming"],
    detail:
      "Text similarity analyzer implemented using Longest Common Subsequence (LCS) dynamic programming.",
    href: "https://github.com/skcode1",
    source: "Verified GitHub portfolio index (skcode1)",
  },
];
