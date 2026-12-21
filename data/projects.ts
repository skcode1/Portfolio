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
  number: "01" | "02" | "03" | "04" | "05" | "06" | "07" | "08";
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
    summary: "Local-first, PyTorch-free image super-resolution and enhancement runtime.",
    tags: ["Python", "ONNX Runtime", "OpenCV", "SPAN", "EDSR", "GFPGAN", "CUDA", "CoreML"],
    links: [
      { label: "GitHub", href: "https://github.com/skcode1/Clarify" },
      { label: "PyPI: clarify-ai", href: "https://pypi.org/project/clarify-ai/" },
    ],
    commandSnippet: "pip install clarify-ai",
    problem:
      "AI image upscaling typically requires shipping PyTorch or TensorFlow at runtime, producing multi-gigabyte environments unsuitable for lightweight local and offline execution.",
    decision:
      "Decouple training from inference completely: execute exported ONNX graphs via ONNX Runtime + OpenCV, verify model weights with SHA-256 digests into an atomic local cache, and process inputs through overlap-blended 256×256 tiles.",
    tradeoff:
      "Training scripts stay out of the distributable wheel (inference-only), and tiled processing introduces overlap-blending overhead in exchange for a deterministic memory ceiling under 2 GB on 4K images.",
    outcome:
      "Install footprint under 50 MB with zero PyTorch dependency, peak RAM under 2 GB on 4K inputs, 2×/3×/4× upscaling, and PNG, JPEG, WebP, and TIFF support.",
    hasMeasuredOutcome: true,
    source: "PyPI clarify-ai release specification",
    architecture: { nodes: [], edges: [] },
  },
  {
    slug: "clarify-ai-mcp",
    number: "02",
    title: "Clarify-AI MCP",
    category: "Agentic Tooling / MCP",
    year: "2026",
    domainFilter: "ai-ml",
    emblem: "CM",
    eyebrowOutcome: "4 MCP TOOLS · FASTMCP STDIO · REGISTRY",
    summary: "Async FastMCP stdio wrapper exposing Clarify-AI safely to AI agents.",
    tags: ["Python", "FastMCP", "stdio", "ONNX Runtime", "SPAN", "SRVGGNet", "RealPLSKR"],
    links: [
      { label: "PyPI: clarify-ai-mcp", href: "https://pypi.org/project/clarify-ai-mcp/" },
      { label: "GitHub", href: "https://github.com/skcode1/Clarify" },
    ],
    commandSnippet: "pip install clarify-ai-mcp",
    problem:
      "Autonomous coding and multimodal agents cannot safely invoke raw shell commands or manage unvalidated model weights for local image enhancement tasks.",
    decision:
      "Wrap the Clarify-AI inference core behind an asynchronous FastMCP stdio server with strict tool schemas, a declarative model registry (SPAN, SRVGGNet, RealPLSKR), SHA-256 verification, and hardware provider routing.",
    tradeoff:
      "Exposing structured MCP tools adds schema validation and serialization overhead compared to direct Python calls, in exchange for agent interoperability and safe failure envelopes.",
    outcome:
      "4 typed tools exposed over stdio for AI agent hosts with deterministic model selection, hardware routing (CUDA / CoreML / CPU), and structured JSON results.",
    hasMeasuredOutcome: true,
    source: "PyPI clarify-ai-mcp release specification",
    architecture: { nodes: [], edges: [] },
  },
  {
    slug: "virex-logi",
    number: "03",
    title: "VIREX LOGI",
    category: "Full-Stack / Logistics",
    year: "2026",
    domainFilter: "fullstack",
    emblem: "VL",
    eyebrowOutcome: "SPRING BOOT · OSRM · REDIS STREAMS · MONTE CARLO ETA",
    summary: "Unified supply-chain telemetry, geospatial dispatch, and Monte Carlo ETA platform.",
    tags: ["Java", "Spring Boot", "React", "Leaflet", "OSRM", "Redis Streams", "MySQL", "WebSocket / STOMP"],
    links: [{ label: "GitHub", href: "https://github.com/skcode1/LMS" }],
    problem:
      "Supply-chain telemetry, order dispatch, geospatial routing, and multi-category inventory ledgers were fragmented across separate views with brittle single-point ETA estimates.",
    decision:
      "Consolidate dispatch and inventory on Spring Boot + MySQL, isolate live telemetry ingestion over Redis Streams into STOMP WebSockets, route roads via OSRM with circuit-breaker fallback, and simulate ETA percentiles via Monte Carlo sampling.",
    tradeoff:
      "Running probabilistic ETA simulations and stream fan-out adds compute and operational moving parts compared to static distance estimates, in exchange for resilient SLA-risk planning.",
    outcome:
      "Single operational platform uniting shipment lifecycle, real-time fleet positions, inventory reservations, and p50/p85/p95 arrival distributions.",
    hasMeasuredOutcome: false,
    source: "Enterprise Logistics and Telemetry Platform specification",
    architecture: { nodes: [], edges: [] },
  },
  {
    slug: "voxpay",
    number: "04",
    title: "VoxPay",
    category: "FinTech / Payment Security",
    year: "2026",
    domainFilter: "systems",
    emblem: "VP",
    eyebrowOutcome: "PREPARE VS EXECUTE · IDEMPOTENCY · MFA GATE",
    summary: "Voice-assisted finance workflow with explicit non-voice authorization boundaries.",
    tags: ["Voice Parser", "REST API", "PIN/MFA Gate", "Idempotency Keys", "PayPal Sandbox", "Signed Webhooks"],
    links: [{ label: "GitHub", href: "https://github.com/skcode1" }],
    problem:
      "Voice interfaces make initiating financial actions convenient, but speech recognition errors, replay attacks, and ambient speech make voice alone unsafe for authorizing payments.",
    decision:
      "Split every payment into two strict phases — Prepare (voice allowed) and Execute (requires explicit PIN/MFA confirmation) — backed by idempotency keys, mock/sandbox isolation, and signed webhook reconciliation.",
    tradeoff:
      "Requiring an explicit out-of-band confirmation step adds friction compared to one-shot voice checkout, in exchange for preventing unauthorized transfers.",
    outcome:
      "A clear, auditable voice-assisted payment blueprint where voice can draft intents but can never directly settle funds.",
    hasMeasuredOutcome: false,
    source: "VoxPay Payment Security Blueprint",
    architecture: { nodes: [], edges: [] },
  },
  {
    slug: "equiscale",
    number: "05",
    title: "EquiScale / Weekly Income Insurance",
    category: "Actuarial / FinTech",
    year: "2026",
    domainFilter: "systems",
    emblem: "ES",
    eyebrowOutcome: "TOP 100 / 4,400+ · GUIDEWIRE DEVTRAILS",
    summary: "Actuarial parametric pricing and zero-computation fraud gating for gig workers.",
    tags: ["Python", "FastAPI", "Markov Chain", "PMF VaR", "Shannon Entropy", "Modified Z-Score", "Streamlit"],
    links: [{ label: "GitHub", href: "https://github.com/skcode1/DevTrails-Hackathon" }],
    problem:
      "Gig workers experience irregular weekly earnings that fixed flat-rate insurance premiums cannot price fairly or sustainably.",
    decision:
      "Model weekly income regimes as a 4-state Markov chain (s₀–s₃), price risk with exact PMF Value-at-Risk, normalized Shannon entropy loading, and severe-state coinsurance, and screen claims with Modified Z-scores plus Markov likelihood ratios.",
    tradeoff:
      "Closed-form actuarial pricing is transparent and cheap to compute, but its accuracy depends on how faithfully the four discrete states capture real income volatility.",
    outcome:
      "Top 100 out of 4,400+ teams at the Guidewire DevTrails Hackathon with a live FastAPI + Streamlit underwriting and fraud demo.",
    hasMeasuredOutcome: true,
    source: "Guidewire DevTrails Hackathon submission & evaluation",
    architecture: { nodes: [], edges: [] },
  },
  {
    slug: "nldb-engine",
    number: "06",
    title: "NLDB Engine",
    category: "LLM Security / Databases",
    year: "2026",
    domainFilter: "systems",
    emblem: "NL",
    eyebrowOutcome: "SHA-256 OPTIMISTIC HITL · AST + REGEX GUARDRAILS",
    summary: "Natural-language database interface with AST guardrails and SHA-256 lock-free HITL.",
    tags: ["Python", "FastAPI", "LLMs", "SHA-256", "SQL AST", "RedisStack", "Docker"],
    links: [{ label: "GitHub", href: "https://github.com/skcode1" }],
    problem:
      "LLM-generated SQL can emit destructive statements or mutate stale records while waiting for human approval if you hold long-lived database locks.",
    decision:
      "Use a stateless FastAPI layer with dual regex + AST guardrails, semantic caching in RedisStack, and optimistic SHA-256 snapshot hashing for lock-free human-in-the-loop (HITL) concurrency control.",
    tradeoff:
      "Strict AST/regex allowlists reject some exotic valid SQL queries, and optimistic re-hashing forces a retry on concurrent writes, in exchange for predictable safety without DB locks.",
    outcome:
      "Unsafe SQL is blocked before execution, stale approvals are rejected deterministically, and semantic caching lowers repeated query latency.",
    hasMeasuredOutcome: false,
    source: "NLDB Engine architecture & safety specification",
    architecture: { nodes: [], edges: [] },
  },
  {
    slug: "maritime-oil-spill",
    number: "07",
    title: "Maritime Oil Spill Detection & Vessel Attribution",
    category: "Geospatial AI / Physics",
    year: "2026",
    domainFilter: "ai-ml",
    emblem: "MS",
    eyebrowOutcome: "RESNET-34 U-NET · BACKWARD RK2 · AIS RANKING",
    summary: "Sentinel-1 SAR segmentation, backward RK2 drift hindcasting, and AIS candidate ranking.",
    tags: ["Python", "PyTorch", "ResNet-34 U-Net", "FastAPI", "ERA5", "CMEMS", "GeoPandas", "Shapely"],
    links: [{ label: "GitHub", href: "https://github.com/skcode1/Oil-Spill-Detection-Pipeline" }],
    problem:
      "Detecting an oil slick on satellite radar imagery does not reveal where it originated or which vessels passed near its likely source window.",
    decision:
      "Chain a ResNet-34 U-Net segmentation model on Sentinel-1 SAR scenes with GeoJSON vectorization, a backward 2nd-order Runge-Kutta (RK2) Lagrangian advection engine driven by ERA5 winds + CMEMS ocean currents, and spatiotemporal AIS candidate scoring.",
    tradeoff:
      "Second-order RK2 integration costs twice the velocity evaluations per step compared to forward Euler, in exchange for substantially lower trajectory drift error.",
    outcome:
      "Automated end-to-end pipeline transforming raw SAR imagery into a ranked list of candidate vessels for human maritime investigation.",
    hasMeasuredOutcome: false,
    source: "Maritime Oil Spill Detection & Attribution system design",
    architecture: { nodes: [], edges: [] },
  },
  {
    slug: "virex-logi-v2",
    number: "08",
    title: "VIREX LOGI — Hardened Multi-Portal",
    category: "Security / Multi-Tenant Logistics",
    year: "2026",
    domainFilter: "fullstack",
    emblem: "V2",
    eyebrowOutcome: "ZERO-PII TRACKING · TOTP MFA · HMAC AUDIT · @VERSION LOCK",
    summary:
      "Security-first, multi-tenant logistics operations with immutable audit trails, OAuth2 hardening, and zero-PII receiver tracking.",
    tags: [
      "Java 21",
      "Spring Boot 3.2.5",
      "React 19",
      "MySQL 8",
      "Redis 7",
      "Flyway",
      "Resilience4j",
      "OSRM",
      "Prometheus",
      "Grafana",
    ],
    links: [{ label: "GitHub", href: "https://github.com/skcode1/LMS" }],
    problem:
      "Supply-chain telemetry, warehouse reservations, fleet dispatch, and receiver tracking are fragmented—and weak auth or mutable audit logs expose stock reductions, dispatches, and tenant data to tampering or BOLA/IDOR risks.",
    decision:
      "Build a stateless, tenant-scoped (organizationId + ownerUserId) Spring Boot + React platform with 15-min HS256 JWTs, rotating SHA-256 HttpOnly SameSite=Strict refresh cookies, mandatory TOTP MFA for ADMIN/OPERATOR, OperationalAuditHistory HMAC/SHA-256 append-only ledgers, JPA @Version locking, Resilience4j around OSRM, seeded Monte Carlo ETAs, and 128-bit UUID zero-PII public tracking.",
    tradeoff:
      "Enforcing TOTP MFA, strict RBAC/BOLA filtering, optimistic locking, and probabilistic Monte Carlo simulation adds operational overhead and compute cost, but guarantees tamper-evident handoffs and realistic SLA planning windows.",
    outcome:
      "Production-hardened multi-portal logistics platform (ADMIN, OPERATOR, CUSTOMER, PUBLIC_RECEIVER) with CI pipelines, TLS Docker Compose deployment, and full Prometheus/Grafana/Loki/Tempo observability.",
    hasMeasuredOutcome: false,
    source: "VIREX LOGI Hardened Multi-Portal architecture spec",
    architecture: { nodes: [], edges: [] },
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
