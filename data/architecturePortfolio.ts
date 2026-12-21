export type ArchitectureLayerId =
  | "client"
  | "application"
  | "ai"
  | "data"
  | "security"
  | "external";

export interface ArchitectureLayerToken {
  id: ArchitectureLayerId;
  label: string;
  shortLabel: string;
  description: string;
  light: string;
  dark: string;
  lightBg: string;
  darkBg: string;
}

export const ARCHITECTURE_LAYERS: ArchitectureLayerToken[] = [
  {
    id: "client",
    label: "Client / Interface",
    shortLabel: "Client",
    description: "CLI, UI, voice input, agent hosts, and API consumers",
    light: "#2563EB",
    dark: "#60A5FA",
    lightBg: "rgba(37, 99, 235, 0.10)",
    darkBg: "rgba(96, 165, 250, 0.14)",
  },
  {
    id: "application",
    label: "Application / Orchestration",
    shortLabel: "Orchestration",
    description: "Services, routers, workers, queues, and workflow coordinators",
    light: "#7C3AED",
    dark: "#A78BFA",
    lightBg: "rgba(124, 58, 237, 0.10)",
    darkBg: "rgba(167, 139, 250, 0.14)",
  },
  {
    id: "ai",
    label: "AI / Decision Engine",
    shortLabel: "AI / Engine",
    description: "Inference runtimes, segmentation models, actuarial & physics engines",
    light: "#0D9488",
    dark: "#2DD4BF",
    lightBg: "rgba(13, 148, 136, 0.10)",
    darkBg: "rgba(45, 212, 191, 0.14)",
  },
  {
    id: "data",
    label: "Data / Persistence",
    shortLabel: "Data",
    description: "Caches, relational stores, streams, model registries, and ledgers",
    light: "#D97706",
    dark: "#FBBF24",
    lightBg: "rgba(217, 119, 6, 0.10)",
    darkBg: "rgba(251, 191, 36, 0.14)",
  },
  {
    id: "security",
    label: "Security / Validation Boundary",
    shortLabel: "Security",
    description: "SHA-256 verification, AST/regex guardrails, MFA gates, webhook signatures",
    light: "#DC2626",
    dark: "#F87171",
    lightBg: "rgba(220, 38, 38, 0.10)",
    darkBg: "rgba(248, 113, 113, 0.14)",
  },
  {
    id: "external",
    label: "External Provider",
    shortLabel: "External",
    description: "Third-party APIs, satellites, reanalysis datasets, and payment sandboxes",
    light: "#52525B",
    dark: "#A1A1AA",
    lightBg: "rgba(82, 82, 91, 0.10)",
    darkBg: "rgba(161, 161, 170, 0.14)",
  },
];

export const LAYER_MAP: Record<ArchitectureLayerId, ArchitectureLayerToken> =
  ARCHITECTURE_LAYERS.reduce(
    (acc, layer) => {
      acc[layer.id] = layer;
      return acc;
    },
    {} as Record<ArchitectureLayerId, ArchitectureLayerToken>
  );

export interface MermaidDiagramSpec {
  id: string;
  title: string;
  caption: string;
  kind: "flowchart" | "sequenceDiagram" | "erDiagram";
  code: string;
}

export interface ProjectCallout {
  tone: "info" | "warning" | "boundary" | "correctness";
  title: string;
  body: string;
}

export interface ProjectComparisonTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface ProjectEquation {
  label: string;
  formula: string;
  note: string;
}

export interface ProjectDetailSection {
  title: string;
  items: { heading: string; detail: string; layer?: ArchitectureLayerId }[];
}

export interface ArchitectureProject {
  id:
    | "clarify-ai"
    | "clarify-ai-mcp"
    | "virex-logi"
    | "voxpay"
    | "equiscale"
    | "nldb-engine"
    | "maritime-oil-spill"
    | "virex-logi-v2";
  number: "01" | "02" | "03" | "04" | "05" | "06" | "07" | "08";
  title: string;
  shortTitle: string;
  subtitle: string;
  category: string;
  badge: string;
  stack: string[];
  links: { label: string; href: string }[];
  problem: string;
  decision: string;
  tradeoff: string;
  outcome: string;
  diagrams: MermaidDiagramSpec[];
  keyDetails?: ProjectDetailSection;
  secondaryDetails?: ProjectDetailSection;
  callouts?: ProjectCallout[];
  comparisonTable?: ProjectComparisonTable;
  equations?: ProjectEquation[];
  commandDomains?: { domain: string; endpoints: string; notes: string }[];
}

export const ARCHITECTURE_PROJECTS: ArchitectureProject[] = [
  {
    id: "clarify-ai",
    number: "01",
    title: "Clarify-AI",
    shortTitle: "Clarify-AI",
    subtitle: "Local-first, PyTorch-free image super-resolution & enhancement runtime",
    category: "AI / Computer Vision",
    badge: "< 50 MB RUNTIME · < 2 GB PEAK RAM ON 4K",
    stack: ["Python", "ONNX Runtime", "OpenCV", "SPAN", "EDSR", "GFPGAN", "CUDA", "CoreML"],
    links: [
      { label: "GitHub", href: "https://github.com/skcode1/Clarify" },
      { label: "PyPI: clarify-ai", href: "https://pypi.org/project/clarify-ai/" },
    ],
    problem:
      "AI image upscaling typically requires shipping PyTorch or TensorFlow at runtime, producing multi-gigabyte environments unsuitable for lightweight local and offline execution.",
    decision:
      "Decouple training from inference completely: execute exported ONNX graphs via ONNX Runtime + OpenCV, verify model weights with SHA-256 digests into an atomic local cache, and process inputs through overlap-blended 256×256 tiles.",
    tradeoff:
      "Training scripts stay out of the distributable wheel (inference-only), and tiled processing introduces overlap-blending overhead in exchange for a deterministic memory ceiling under 2 GB on 4K images.",
    outcome:
      "Install footprint under 50 MB with zero PyTorch dependency, peak RAM under 2 GB on 4K inputs, 2×/3×/4× upscaling, and PNG, JPEG, WebP, and TIFF support.",
    diagrams: [
      {
        id: "clarify-sys",
        title: "System Architecture",
        caption: "End-to-end local inference runtime with SHA-256 verified atomic caching and tiled ONNX execution.",
        kind: "flowchart",
        code: `flowchart LR
  subgraph Client["Client / Interface"]
    CLI["CLI / Python API<br/>(PNG · JPEG · WebP · TIFF)"]
  end

  subgraph App["Application / Orchestration"]
    VAL["Input Decoder & Validator<br/>(OpenCV Color Space)"]
    TILE["256x256 Tile Splitter<br/>(Overlap Margin)"]
    BLEND["Weighted Overlap Blender<br/>(Seam Suppression)"]
  end

  subgraph Sec["Security / Validation Boundary"]
    HASH["SHA-256 Digest Verifier<br/>(Integrity Check)"]
  end

  subgraph Data["Data / Persistence"]
    CACHE["Atomic Local Model Cache<br/>(Temp Write + Rename)"]
    OUT["Encoded Output Buffer<br/>(2x / 3x / 4x)"]
  end

  subgraph AI["AI / Decision Engine"]
    PROV["Execution Provider Resolver<br/>(CUDA / CoreML / CPU)"]
    ORT["ONNX Runtime Session<br/>(SPAN · EDSR · GFPGAN)"]
  end

  subgraph Ext["External Provider"]
    REG["Remote Model Mirror<br/>(On Cache Miss Only)"]
  end

  CLI --> VAL --> TILE --> ORT
  VAL --> PROV --> ORT
  ORT --> CACHE
  CACHE -. "miss" .-> REG
  REG --> HASH --> CACHE
  CACHE --> HASH --> ORT
  ORT --> BLEND --> OUT --> CLI

  classDef client fill:#2563EB20,stroke:#2563EB,stroke-width:1.5px;
  classDef app fill:#7C3AED20,stroke:#7C3AED,stroke-width:1.5px;
  classDef ai fill:#0D948820,stroke:#0D9488,stroke-width:1.5px;
  classDef data fill:#D9770620,stroke:#D97706,stroke-width:1.5px;
  classDef sec fill:#DC262620,stroke:#DC2626,stroke-width:1.5px;
  classDef ext fill:#52525B20,stroke:#52525B,stroke-width:1.5px;

  class CLI client;
  class VAL,TILE,BLEND app;
  class PROV,ORT ai;
  class CACHE,OUT data;
  class HASH sec;
  class REG ext;`,
      },
      {
        id: "clarify-flow",
        title: "Inference Flow (Cache Miss vs Hit)",
        caption: "Sequence diagram detailing integrity verification, atomic promotion, and bounded-memory tile loop.",
        kind: "sequenceDiagram",
        code: `sequenceDiagram
  autonumber
  actor User as Caller (CLI / API)
  participant App as Clarify-AI Pipeline
  participant Sec as SHA-256 Verifier
  participant Cache as Atomic Cache
  participant Mirror as Model Mirror
  participant ORT as ONNX Runtime

  User->>App: enhance(image, scale=4x, model="span")
  App->>App: Decode & validate dimensions / channels
  App->>Cache: Lookup model weights
  alt Cache Hit
    Cache-->>App: Local .onnx path
    App->>Sec: Re-verify SHA-256 checksum
    Sec-->>App: Digest valid
  else Cache Miss
    Cache-->>App: Not found
    App->>Mirror: Download weights to .tmp file
    Mirror-->>App: Stream complete
    App->>Sec: Compute SHA-256 digest
    Sec-->>App: Digest matches manifest
    App->>Cache: Atomic rename (.tmp -> final)
  end
  App->>ORT: Resolve provider (CUDA / CoreML / CPU)
  loop For each 256x256 overlapping tile
    App->>ORT: Run tensor inference
    ORT-->>App: Upscaled tile
  end
  App->>App: Feather-blend overlapping seams
  App-->>User: Write output (PNG / JPEG / WebP / TIFF)`,
      },
    ],
    keyDetails: {
      title: "5 Key Engineering Details",
      items: [
        {
          heading: "1. Zero-PyTorch Distribution",
          detail: "Runtime ships only ONNX Runtime and OpenCV, keeping install footprint under 50 MB for rapid CLI and embedded deployment.",
          layer: "ai",
        },
        {
          heading: "2. SHA-256 Verified Weights",
          detail: "Every downloaded and cached model artifact is verified against pinned cryptographic digests before session creation.",
          layer: "security",
        },
        {
          heading: "3. Atomic Cache Commits",
          detail: "Weights stream to a temporary file and commit via atomic rename, preventing partial or corrupted model files after interrupted downloads.",
          layer: "data",
        },
        {
          heading: "4. Overlap-Blended 256×256 Tiling",
          detail: "Images are partitioned into 256×256 overlapping windows and stitched with weighted feathering to eliminate seam artifacts and cap 4K peak RAM under 2 GB.",
          layer: "application",
        },
        {
          heading: "5. Hardware Provider Resolution",
          detail: "Automatically selects CUDA, CoreML, or CPU execution providers depending on host capabilities with predictable fallback behavior.",
          layer: "ai",
        },
      ],
    },
    callouts: [
      {
        tone: "info",
        title: "Inference-Only Runtime Boundary",
        body: "Training pipelines, dataset loaders, and optimizer states stay outside the runtime package so offline execution remains compact and deterministic.",
      },
      {
        tone: "warning",
        title: "Tiling Latency vs Memory Ceiling",
        body: "Overlap regions execute slightly more pixels than a single-pass tensor run; this is an intentional trade-off to enforce the < 2 GB RAM ceiling on 4K inputs.",
      },
    ],
  },
  {
    id: "clarify-ai-mcp",
    number: "02",
    title: "Clarify-AI MCP",
    shortTitle: "Clarify-AI MCP",
    subtitle: "Async FastMCP stdio wrapper exposing Clarify-AI safely to AI agents",
    category: "Agentic Tooling / MCP",
    badge: "4 MCP TOOLS · FASTMCP STDIO · REGISTRY",
    stack: ["Python", "FastMCP", "stdio", "ONNX Runtime", "SPAN", "SRVGGNet", "RealPLSKR"],
    links: [
      { label: "PyPI: clarify-ai-mcp", href: "https://pypi.org/project/clarify-ai-mcp/" },
      { label: "GitHub", href: "https://github.com/skcode1/Clarify" },
    ],
    problem:
      "Autonomous coding and multimodal agents cannot safely invoke raw shell commands or manage unvalidated model weights for local image enhancement tasks.",
    decision:
      "Wrap the Clarify-AI inference core behind an asynchronous FastMCP stdio server with strict tool schemas, a declarative model registry (SPAN, SRVGGNet, RealPLSKR), SHA-256 verification, and hardware provider routing.",
    tradeoff:
      "Exposing structured MCP tools adds schema validation and serialization overhead compared to direct Python calls, in exchange for agent interoperability and safe failure envelopes.",
    outcome:
      "4 typed tools exposed over stdio for AI agent hosts with deterministic model selection, hardware routing (CUDA / CoreML / CPU), and structured JSON results.",
    diagrams: [
      {
        id: "mcp-sys",
        title: "System Architecture",
        caption: "Layered FastMCP server separating agent protocol transport from validated model execution.",
        kind: "flowchart",
        code: `flowchart LR
  subgraph Client["Client / Interface"]
    AGENT["AI Agent Host<br/>(MCP Client via stdio)"]
  end

  subgraph App["Application / Orchestration"]
    MCP["Async FastMCP Server<br/>(JSON-RPC stdio)"]
    ROUTER["Tool Router<br/>(4 Registered Tools)"]
  end

  subgraph Sec["Security / Validation Boundary"]
    SCHEMA["Input Schema Validator<br/>(Paths · Scales · Formats)"]
    SHA["SHA-256 Integrity Check<br/>(Pinned Manifest)"]
  end

  subgraph Data["Data / Persistence"]
    REG["Model Registry<br/>(SPAN · SRVGGNet · RealPLSKR)"]
  end

  subgraph AI["AI / Decision Engine"]
    PROV["Provider Resolver<br/>(CUDA / CoreML / CPU)"]
    CORE["Clarify-AI Engine<br/>(ONNX Tiled Inference)"]
  end

  AGENT <--> |"stdio"| MCP
  MCP --> ROUTER --> SCHEMA --> REG
  REG --> SHA --> PROV --> CORE
  CORE --> MCP

  classDef client fill:#2563EB20,stroke:#2563EB,stroke-width:1.5px;
  classDef app fill:#7C3AED20,stroke:#7C3AED,stroke-width:1.5px;
  classDef ai fill:#0D948820,stroke:#0D9488,stroke-width:1.5px;
  classDef data fill:#D9770620,stroke:#D97706,stroke-width:1.5px;
  classDef sec fill:#DC262620,stroke:#DC2626,stroke-width:1.5px;

  class AGENT client;
  class MCP,ROUTER app;
  class SCHEMA,SHA sec;
  class REG data;
  class PROV,CORE ai;`,
      },
      {
        id: "mcp-seq",
        title: "Agent Tool Call Lifecycle",
        caption: "Strict request lifecycle from stdio JSON-RPC call to structured MCP result envelope.",
        kind: "sequenceDiagram",
        code: `sequenceDiagram
  autonumber
  participant Agent as AI Agent Host
  participant Server as FastMCP Server (stdio)
  participant Val as Schema Validation
  participant Reg as Model Registry
  participant Sec as SHA-256 Check
  participant Engine as Clarify-AI Core

  Agent->>Server: tool_call("upscale_image", args)
  Server->>Val: Validate path, scale, model_id, format
  alt Invalid arguments
    Val-->>Server: Validation error
    Server-->>Agent: Structured MCP error envelope
  else Valid arguments
    Val-->>Server: Typed request payload
    Server->>Reg: Resolve model (SPAN / SRVGGNet / RealPLSKR)
    Reg-->>Server: Model metadata + expected hash
    Server->>Sec: Verify local weight digest
    Sec-->>Server: Integrity confirmed
    Server->>Engine: Dispatch with resolved provider (CUDA/CoreML/CPU)
    Engine-->>Server: Output path, dimensions, provider, timing
    Server-->>Agent: Structured MCP result payload
  end`,
      },
    ],
    keyDetails: {
      title: "Design Notes",
      items: [
        {
          heading: "Strict Stdio Isolation",
          detail: "Logs route away from stdout so MCP JSON-RPC framing stays corruption-free across agent clients.",
          layer: "application",
        },
        {
          heading: "Declarative Model Registry",
          detail: "Exposes SPAN, SRVGGNet, and RealPLSKR models with pinned SHA-256 checksums, supported scales, and provider compatibility.",
          layer: "data",
        },
        {
          heading: "Typed Error Envelopes",
          detail: "Missing weights, invalid paths, or unsupported scale factors return structured errors rather than crashing the agent loop.",
          layer: "security",
        },
        {
          heading: "Hardware-Aware Dispatch",
          detail: "Resolves CUDA, CoreML, or CPU providers dynamically per host and surfaces the active provider in the tool response.",
          layer: "ai",
        },
      ],
    },
    comparisonTable: {
      title: "Clarify-AI vs Clarify-AI MCP",
      headers: ["Dimension", "Clarify-AI (Core)", "Clarify-AI MCP (Agent Layer)"],
      rows: [
        ["Primary Consumer", "Human developers, CLI scripts, Python apps", "AI agent hosts via MCP stdio protocol"],
        ["Transport", "Direct Python API / CLI process", "Async FastMCP JSON-RPC over stdio"],
        ["Model Selection", "Explicit model flag / default profile", "Declarative registry (SPAN, SRVGGNet, RealPLSKR)"],
        ["Validation", "Input image & SHA-256 model check", "Strict tool schema + path + SHA-256 verification"],
        ["Output Contract", "File written to disk / array buffer", "Structured MCP result envelope with metadata"],
        ["Hardware Routing", "CUDA / CoreML / CPU resolution", "CUDA / CoreML / CPU resolution reported to agent"],
      ],
    },
  },
  {
    id: "virex-logi",
    number: "03",
    title: "VIREX LOGI",
    shortTitle: "VIREX LOGI",
    subtitle: "Unified supply-chain telemetry, geospatial dispatch & Monte Carlo ETA platform",
    category: "Full-Stack / Logistics",
    badge: "SPRING BOOT · OSRM · REDIS STREAMS · MONTE CARLO ETA",
    stack: ["Java", "Spring Boot", "React", "Leaflet", "OSRM", "Redis Streams", "MySQL", "WebSocket / STOMP"],
    links: [{ label: "GitHub", href: "https://github.com/skcode1/LMS" }],
    problem:
      "Supply-chain telemetry, order dispatch, geospatial routing, and multi-category inventory ledgers were fragmented across separate views with brittle single-point ETA estimates.",
    decision:
      "Consolidate dispatch and inventory on Spring Boot + MySQL, isolate live telemetry ingestion over Redis Streams into STOMP WebSockets, route roads via OSRM with circuit-breaker fallback, and simulate ETA percentiles via Monte Carlo sampling.",
    tradeoff:
      "Running probabilistic ETA simulations and stream fan-out adds compute and operational moving parts compared to static distance estimates, in exchange for resilient SLA-risk planning.",
    outcome:
      "Single operational platform uniting shipment lifecycle, real-time fleet positions, inventory reservations, and p50/p85/p95 arrival distributions.",
    diagrams: [
      {
        id: "virex-high",
        title: "High-Level Architecture",
        caption: "Spring Boot orchestration connecting MySQL ledgers, Redis Streams telemetry, OSRM routing, and React/Leaflet.",
        kind: "flowchart",
        code: `flowchart LR
  subgraph Client["Client / Interface"]
    UI["React + Leaflet Console<br/>(Live Map & SLA Dashboards)"]
    FLEET["Fleet GPS / Telemetry<br/>(Device Updates)"]
  end

  subgraph Sec["Security / Validation Boundary"]
    AUTH["Auth & Request Validation<br/>(Order / Inventory Rules)"]
    CB["Circuit Breaker<br/>(OSRM Fallback Guard)"]
  end

  subgraph App["Application / Orchestration"]
    API["Spring Boot Core API<br/>(Dispatch & Ledger Services)"]
    ING["Telemetry Consumer<br/>(Stream Worker)"]
    WS["STOMP WebSocket Broker<br/>(Live Push Fan-Out)"]
  end

  subgraph AI["AI / Decision Engine"]
    MC["Monte Carlo ETA Engine<br/>(p50 / p85 / p95 Percentiles)"]
  end

  subgraph Data["Data / Persistence"]
    MYSQL[("MySQL Ledger<br/>(Orders · Inventory · Trips)")]
    STREAMS[("Redis Streams<br/>(Event Backbone)")]
  end

  subgraph Ext["External Provider"]
    OSRM["OSRM Routing Engine<br/>(Road Graph & Legs)"]
  end

  UI <--> |"REST"| AUTH --> API
  WS --> UI
  FLEET --> STREAMS
  STREAMS --> ING --> MYSQL
  ING --> WS
  API --> MYSQL
  API --> CB --> OSRM
  CB --> MC --> API
  OSRM --> MC

  classDef client fill:#2563EB20,stroke:#2563EB,stroke-width:1.5px;
  classDef app fill:#7C3AED20,stroke:#7C3AED,stroke-width:1.5px;
  classDef ai fill:#0D948820,stroke:#0D9488,stroke-width:1.5px;
  classDef data fill:#D9770620,stroke:#D97706,stroke-width:1.5px;
  classDef sec fill:#DC262620,stroke:#DC2626,stroke-width:1.5px;
  classDef ext fill:#52525B20,stroke:#52525B,stroke-width:1.5px;

  class UI,FLEET client;
  class AUTH,CB sec;
  class API,ING,WS app;
  class MC ai;
  class MYSQL,STREAMS data;
  class OSRM ext;`,
      },
      {
        id: "virex-life",
        title: "Shipment Lifecycle",
        caption: "Order creation, inventory reservation, routing, probabilistic ETA estimation, and dispatch.",
        kind: "sequenceDiagram",
        code: `sequenceDiagram
  autonumber
  actor Ops as Dispatcher
  participant API as Spring Boot API
  participant DB as MySQL Ledger
  participant CB as OSRM Circuit Breaker
  participant OSRM as OSRM Engine
  participant MC as Monte Carlo ETA

  Ops->>API: POST /orders (items, destination)
  API->>DB: Validate & reserve stock (tx)
  alt Insufficient stock
    DB-->>API: Backorder state
    API-->>Ops: 202 BACKORDER queued
  else Stock reserved
    DB-->>API: Reservation committed
    API->>CB: Request road route
    alt OSRM Healthy
      CB->>OSRM: /route/v1/driving
      OSRM-->>CB: Distance + baseline duration
    else Circuit Breaker Open
      CB-->>API: Fallback haversine + historical speed
    end
    API->>MC: Sample transit variance (N runs)
    MC-->>API: ETA p50 / p85 / p95
    API->>DB: Persist shipment & SLA window
    API-->>Ops: 201 DISPATCHED with ETA band
  end`,
      },
      {
        id: "virex-tel",
        title: "Telemetry Event Path",
        caption: "Asynchronous fleet telemetry decoupled through Redis Streams before persistence and WebSocket push.",
        kind: "flowchart",
        code: `flowchart LR
  DEV["GPS Telemetry Ping"] --> VAL["Payload Sanity Check"]
  VAL --> RS["Redis Streams (XADD)"]
  RS --> WORK["Consumer Group Worker"]
  WORK --> DB["MySQL Position History"]
  WORK --> STOMP["STOMP Broker (/topic/fleet)"]
  STOMP --> MAP["React + Leaflet Marker Update"]

  classDef client fill:#2563EB20,stroke:#2563EB,stroke-width:1.5px;
  classDef app fill:#7C3AED20,stroke:#7C3AED,stroke-width:1.5px;
  classDef data fill:#D9770620,stroke:#D97706,stroke-width:1.5px;
  classDef sec fill:#DC262620,stroke:#DC2626,stroke-width:1.5px;

  class DEV,MAP client;
  class VAL sec;
  class RS,DB data;
  class WORK,STOMP app;`,
      },
      {
        id: "virex-er",
        title: "Domain Model (ER Diagram)",
        caption: "Core relational entities spanning inventory, orders, shipments, routes, and telemetry pings.",
        kind: "erDiagram",
        code: `erDiagram
  INVENTORY_ITEM ||--o{ ORDER_LINE : reserves
  ORDER ||--|{ ORDER_LINE : contains
  ORDER ||--o| SHIPMENT : fulfills
  SHIPMENT ||--|| ROUTE_PLAN : follows
  SHIPMENT ||--o{ TELEMETRY_EVENT : emits
  SHIPMENT ||--o{ ETA_ESTIMATE : predicts

  INVENTORY_ITEM {
    uuid id PK
    string sku
    string category
    int available_qty
    int reserved_qty
  }
  ORDER {
    uuid id PK
    string status
    datetime created_at
    string destination_geo
  }
  ORDER_LINE {
    uuid id PK
    uuid order_id FK
    uuid item_id FK
    int quantity
  }
  SHIPMENT {
    uuid id PK
    uuid order_id FK
    string vehicle_id
    string state
  }
  ROUTE_PLAN {
    uuid id PK
    uuid shipment_id FK
    float distance_km
    float baseline_mins
    string source
  }
  ETA_ESTIMATE {
    uuid id PK
    uuid shipment_id FK
    int p50_mins
    int p85_mins
    int p95_mins
  }
  TELEMETRY_EVENT {
    uuid id PK
    uuid shipment_id FK
    float lat
    float lng
    datetime recorded_at
  }`,
      },
    ],
    keyDetails: {
      title: "Security & Reliability",
      items: [
        {
          heading: "Transactional Stock Reservation",
          detail: "Inventory decrements and order creation execute atomically inside MySQL transactions to prevent overselling under concurrent dispatch.",
          layer: "data",
        },
        {
          heading: "OSRM Circuit Breaker",
          detail: "Detects routing timeouts or outages and degrades cleanly to fallback distance/speed priors without halting dispatch.",
          layer: "security",
        },
        {
          heading: "Buffered Stream Ingestion",
          detail: "Redis Streams absorbs bursty GPS telemetry spikes before workers persist records and broadcast updates over STOMP.",
          layer: "application",
        },
        {
          heading: "Probabilistic SLA Framing",
          detail: "Exposes p50, p85, and p95 ETA percentiles so operations plan around tail delays rather than optimistic averages.",
          layer: "ai",
        },
      ],
    },
  },
  {
    id: "voxpay",
    number: "04",
    title: "VoxPay",
    shortTitle: "VoxPay",
    subtitle: "Voice-assisted finance workflow with explicit non-voice authorization boundaries",
    category: "FinTech / Payment Security",
    badge: "PREPARE VS EXECUTE · IDEMPOTENCY · MFA GATE",
    stack: ["Voice Parser", "REST API", "PIN/MFA Gate", "Idempotency Keys", "PayPal Sandbox", "Signed Webhooks"],
    links: [{ label: "GitHub", href: "https://github.com/skcode1" }],
    problem:
      "Voice interfaces make initiating financial actions convenient, but speech recognition errors, replay attacks, and ambient speech make voice alone unsafe for authorizing payments.",
    decision:
      "Split every payment into two strict phases — Prepare (voice allowed) and Execute (requires explicit PIN/MFA confirmation) — backed by idempotency keys, mock/sandbox isolation, and signed webhook reconciliation.",
    tradeoff:
      "Requiring an explicit out-of-band confirmation step adds friction compared to one-shot voice checkout, in exchange for preventing unauthorized transfers.",
    outcome:
      "A clear, auditable voice-assisted payment blueprint where voice can draft intents but can never directly settle funds.",
    diagrams: [
      {
        id: "vox-sys",
        title: "System Architecture",
        caption: "Explicit trust boundary separating voice intent parsing from execution, idempotency, and provider webhooks.",
        kind: "flowchart",
        code: `flowchart LR
  subgraph Client["Client / Interface"]
    VOICE["Voice Input Client<br/>(Intent Capture Only)"]
    MFA["Trusted Device UI<br/>(PIN / MFA Confirm)"]
  end

  subgraph App["Application / Orchestration"]
    PREP["Prepare Service<br/>(Draft Payment Intent)"]
    EXEC["Execute Service<br/>(Settlement Orchestrator)"]
    REC["Webhook Reconciler<br/>(State Finalizer)"]
  end

  subgraph AI["AI / Decision Engine"]
    NLU["Command Parser<br/>(Amount · Payee · Currency)"]
  end

  subgraph Sec["Security / Validation Boundary"]
    GATE["MFA / PIN Auth Gate<br/>(Voice Alone Blocked)"]
    IDEM["Idempotency Guard<br/>(Unique Request Key)"]
    SIG["Webhook Signature Verifier<br/>(HMAC / Cert Check)"]
  end

  subgraph Data["Data / Persistence"]
    LEDGER[("Payment Ledger<br/>(Intent · Status · Audit)")]
  end

  subgraph Ext["External Provider"]
    MODE["Mode Switch<br/>(Mock / PayPal Sandbox)"]
  end

  VOICE --> NLU --> PREP --> LEDGER
  MFA --> GATE --> EXEC
  PREP -. "intent_id" .-> GATE
  EXEC --> IDEM --> MODE
  MODE --> SIG --> REC --> LEDGER

  classDef client fill:#2563EB20,stroke:#2563EB,stroke-width:1.5px;
  classDef app fill:#7C3AED20,stroke:#7C3AED,stroke-width:1.5px;
  classDef ai fill:#0D948820,stroke:#0D9488,stroke-width:1.5px;
  classDef data fill:#D9770620,stroke:#D97706,stroke-width:1.5px;
  classDef sec fill:#DC262620,stroke:#DC2626,stroke-width:1.5px;
  classDef ext fill:#52525B20,stroke:#52525B,stroke-width:1.5px;

  class VOICE,MFA client;
  class PREP,EXEC,REC app;
  class NLU ai;
  class GATE,IDEM,SIG sec;
  class LEDGER data;
  class MODE ext;`,
      },
      {
        id: "vox-seq",
        title: "Safe Payment Flow",
        caption: "Two-phase Prepare → Confirm → Execute flow blocking voice-only execution attempts.",
        kind: "sequenceDiagram",
        code: `sequenceDiagram
  autonumber
  actor User
  participant Voice as Voice Client
  participant API as VoxPay API
  participant Gate as PIN/MFA Gate
  participant DB as Ledger + Idempotency
  participant Provider as Mock / PayPal Sandbox

  User->>Voice: "Send 25 USD to Alex"
  Voice->>API: POST /payments/prepare
  API->>DB: Store DRAFT intent (expires soon)
  API-->>User: Readback summary + intent_id
  alt Voice-only execute attempt
    Voice->>API: POST /payments/execute (no MFA token)
    API->>Gate: Verify authorization factor
    Gate-->>API: DENIED (voice alone blocked)
    API-->>Voice: 403 AUTH_FACTOR_REQUIRED
  else PIN / MFA confirmed
    User->>Gate: Submit PIN / MFA challenge
    Gate-->>API: Signed step-up token
    API->>DB: Check & record idempotency key
    API->>Provider: Execute transfer (mock or sandbox)
    Provider-->>API: Accepted (pending)
    Provider->>API: Signed Webhook (PAYMENT.COMPLETED)
    API->>API: Verify webhook signature
    API->>DB: Reconcile status -> SETTLED
    API-->>User: Confirmed receipt
  end`,
      },
    ],
    callouts: [
      {
        tone: "boundary",
        title: "Scope Boundary Callout",
        body: "VoxPay operates strictly in Mock Mode or PayPal Sandbox for architecture demonstration. Voice alone is structurally prohibited from triggering execution.",
      },
    ],
    commandDomains: [
      {
        domain: "Intent Capture",
        endpoints: "POST /voice/parse · GET /payments/:id",
        notes: "Extracts payee, amount, and currency into a non-executable draft.",
      },
      {
        domain: "Prepare Phase",
        endpoints: "POST /payments/prepare",
        notes: "Validates limits, recipient match, and issues expiring intent_id.",
      },
      {
        domain: "Step-Up Authorization",
        endpoints: "POST /auth/step-up",
        notes: "Issues short-lived execution token only after PIN or MFA proof.",
      },
      {
        domain: "Execute Phase",
        endpoints: "POST /payments/execute",
        notes: "Requires step-up token + Idempotency-Key header before calling provider.",
      },
      {
        domain: "Reconciliation",
        endpoints: "POST /webhooks/paypal",
        notes: "Verifies provider signature before transitioning ledger to terminal state.",
      },
    ],
    keyDetails: {
      title: "6 Security Checkpoints",
      items: [
        {
          heading: "1. Voice-Only Block",
          detail: "Execution endpoints reject requests lacking an explicit non-voice PIN/MFA step-up token.",
          layer: "security",
        },
        {
          heading: "2. Prepare vs Execute Split",
          detail: "Draft intents expire quickly and cannot mutate balances until explicitly promoted.",
          layer: "application",
        },
        {
          heading: "3. Idempotency Keys",
          detail: "Every execute request stores a unique idempotency key so retries never double-charge.",
          layer: "data",
        },
        {
          heading: "4. Mock / Sandbox Isolation",
          detail: "Explicit environment flag switches between local mock ledger and PayPal Sandbox.",
          layer: "external",
        },
        {
          heading: "5. Signed Webhook Verification",
          detail: "Incoming settlement callbacks are cryptographically verified before updating ledger status.",
          layer: "security",
        },
        {
          heading: "6. Immutable Audit Trail",
          detail: "Every transition from draft to confirmed, denied, or settled is logged with timestamp and factor.",
          layer: "data",
        },
      ],
    },
  },
  {
    id: "equiscale",
    number: "05",
    title: "EquiScale / Weekly Income Insurance",
    shortTitle: "EquiScale",
    subtitle: "Actuarial parametric pricing & zero-computation fraud gating for gig workers",
    category: "Actuarial / FinTech",
    badge: "TOP 100 / 4,400+ · GUIDEWIRE DEVTRAILS",
    stack: ["Python", "FastAPI", "Markov Chain", "PMF VaR", "Shannon Entropy", "Modified Z-Score", "Streamlit"],
    links: [{ label: "GitHub", href: "https://github.com/skcode1/DevTrails-Hackathon" }],
    problem:
      "Gig workers experience irregular weekly earnings that fixed flat-rate insurance premiums cannot price fairly or sustainably.",
    decision:
      "Model weekly income regimes as a 4-state Markov chain (s₀–s₃), price risk with exact PMF Value-at-Risk, normalized Shannon entropy loading, and severe-state coinsurance, and screen claims with Modified Z-scores (with zero-MAD fallback) plus Markov likelihood ratios.",
    tradeoff:
      "Closed-form actuarial pricing is transparent and cheap to compute, but its accuracy depends on how faithfully the four discrete states capture real income volatility.",
    outcome:
      "Top 100 out of 4,400+ teams at the Guidewire DevTrails Hackathon with a live FastAPI + Streamlit underwriting & fraud demo.",
    diagrams: [
      {
        id: "eq-model",
        title: "Model Architecture",
        caption: "Dual pipeline: actuarial premium pricing and claim fraud likelihood gating over a 4-state Markov model.",
        kind: "flowchart",
        code: `flowchart LR
  subgraph Client["Client / Interface"]
    UI["Streamlit Dashboard<br/>(Rider Quote & Claim Form)"]
  end

  subgraph Data["Data / Persistence"]
    HIST[("Weekly Earnings History<br/>(mu_hat_i, sigma_hat_i)")]
    PMF[("4-State Markov Chain<br/>(s0 · s1 · s2 · s3)")]
  end

  subgraph AI["AI / Decision Engine"]
    VAR["Exact PMF VaR + Loss L<br/>(Deductible & Co-insurance)"]
    ENT["Normalized Shannon Entropy<br/>(eta Uncertainty Loading)"]
    FRAUD["Fraud Gate<br/>(Modified Z_tilde + Markov Lambda_k)"]
  end

  subgraph Sec["Security / Validation Boundary"]
    MAD["Zero-MAD Fallback Guard<br/>(Explicit Warning Flag)"]
  end

  subgraph App["Application / Orchestration"]
    API["FastAPI Policy Engine<br/>(Premium & Decision Output)"]
  end

  UI --> API
  HIST --> PMF
  PMF --> VAR --> API
  PMF --> ENT --> API
  UI --> FRAUD
  HIST --> FRAUD
  FRAUD --> MAD --> API
  PMF --> FRAUD

  classDef client fill:#2563EB20,stroke:#2563EB,stroke-width:1.5px;
  classDef app fill:#7C3AED20,stroke:#7C3AED,stroke-width:1.5px;
  classDef ai fill:#0D948820,stroke:#0D9488,stroke-width:1.5px;
  classDef data fill:#D9770620,stroke:#D97706,stroke-width:1.5px;
  classDef sec fill:#DC262620,stroke:#DC2626,stroke-width:1.5px;

  class UI client;
  class HIST,PMF data;
  class VAR,ENT,FRAUD ai;
  class MAD sec;
  class API app;`,
      },
      {
        id: "eq-prem",
        title: "Premium Calculation Flow",
        caption: "Closed-form weekly premium derivation from baseline earnings, deductible/coinsurance, VaR, and entropy.",
        kind: "flowchart",
        code: `flowchart LR
  IN["Rider Profile (mu_hat_i, sigma_hat_i)"] --> STATES["Map Income Regimes (s0..s3)"]
  STATES --> LOSS["Compute Claimable Loss L_k^ins"]
  LOSS --> VAR["Exact PMF VaR_alpha"]
  STATES --> ENT["Normalized Shannon Entropy eta"]
  VAR --> PREM["Weekly Premium = E[L] + Risk + Entropy Load"]
  ENT --> PREM

  classDef client fill:#2563EB20,stroke:#2563EB,stroke-width:1.5px;
  classDef ai fill:#0D948820,stroke:#0D9488,stroke-width:1.5px;
  classDef app fill:#7C3AED20,stroke:#7C3AED,stroke-width:1.5px;

  class IN client;
  class STATES,LOSS,VAR,ENT ai;
  class PREM app;`,
      },
      {
        id: "eq-fraud",
        title: "Claim Fraud Decision Flow",
        caption: "Modified Z-score anomaly check combined with Markov transition likelihood ratio.",
        kind: "flowchart",
        code: `flowchart TD
  CLAIM["Incoming Claim (C_i, claimed state s_k)"] --> MADCHECK{"MAD == 0?"}
  MADCHECK -- "Yes" --> FALLBACK["Trigger Zero-MAD Fallback<br/>(Use sigma_hat / epsilon guard)"]
  MADCHECK -- "No" --> ZCALC["Compute Modified Z_tilde"]
  FALLBACK --> ZCALC
  ZCALC --> LAMBDA["Compute Markov Likelihood Ratio Lambda_k"]
  LAMBDA --> GATE{"Risk Threshold"}
  GATE -- "Low Risk" --> APPROVE["APPROVE · Auto-Payout"]
  GATE -- "Borderline" --> REVIEW["REVIEW · Request Trip / Earnings Log"]
  GATE -- "High Risk" --> FLAG["FLAG · Hold & Manual Audit"]

  classDef client fill:#2563EB20,stroke:#2563EB,stroke-width:1.5px;
  classDef sec fill:#DC262620,stroke:#DC2626,stroke-width:1.5px;
  classDef ai fill:#0D948820,stroke:#0D9488,stroke-width:1.5px;
  classDef app fill:#7C3AED20,stroke:#7C3AED,stroke-width:1.5px;

  class CLAIM client;
  class MADCHECK,FALLBACK,GATE sec;
  class ZCALC,LAMBDA ai;
  class APPROVE,REVIEW,FLAG app;`,
      },
    ],
    equations: [
      {
        label: "Income Loss & Insured Payout",
        formula: "L = max(0, μ̂ᵢ − Eᵢ),  Lₖⁱⁿˢ = cₖ · max(0, L − d)",
        note: "Deductible d filters minor noise; co-insurance factor cₖ caps severe-state moral hazard.",
      },
      {
        label: "Normalized Shannon Entropy",
        formula: "η = −(∑ pₖ ln pₖ) / ln(4)  ∈ [0, 1]",
        note: "Measures income-regime uncertainty across the 4 Markov states (s₀–s₃).",
      },
      {
        label: "Exact PMF Value-at-Risk",
        formula: "VaR_α = min { l : F_L(l) ≥ α }",
        note: "Exact tail quantile computed directly over the discrete 4-state loss distribution.",
      },
      {
        label: "Modified Z-Score (with Zero-MAD Guard)",
        formula: "Z̃ = 0.6745 · (Cᵢ − median(C)) / max(MAD, ε_fallback)",
        note: "Explicit fallback activates when MAD = 0 (e.g., identical historical payouts) to prevent division by zero.",
      },
      {
        label: "Markov Likelihood Ratio",
        formula: "Λₖ = P(sₜ = k | sₜ₋₁, fraud) / P(sₜ = k | sₜ₋₁, benign)",
        note: "Flags implausible jumps straight to severe disruption states without supporting evidence.",
      },
    ],
    keyDetails: {
      title: "Design Notes & Caveats",
      items: [
        {
          heading: "4 Discrete States (s₀–s₃)",
          detail: "s₀ Normal · s₁ Mild Dip · s₂ Disruption · s₃ Severe Shock. Keeps underwriting explainable to riders.",
          layer: "data",
        },
        {
          heading: "Zero-MAD Fallback Warning",
          detail: "Flat earnings histories yield MAD = 0. The pipeline explicitly surfaces a fallback warning rather than emitting NaN or Infinity.",
          layer: "security",
        },
        {
          heading: "Evidence-Driven Escalation",
          detail: "Review and Flag outcomes attach the exact evidence artifact required (trip log, platform outage notice, or bank ledger).",
          layer: "application",
        },
      ],
    },
  },
  {
    id: "nldb-engine",
    number: "06",
    title: "NLDB Engine",
    shortTitle: "NLDB Engine",
    subtitle: "Natural-language database interface with AST guardrails & SHA-256 lock-free HITL",
    category: "LLM Security / Databases",
    badge: "SHA-256 OPTIMISTIC HITL · AST + REGEX GUARDRAILS",
    stack: ["Python", "FastAPI", "LLMs", "SHA-256", "SQL AST", "RedisStack", "Docker"],
    links: [{ label: "GitHub", href: "https://github.com/skcode1" }],
    problem:
      "LLM-generated SQL can emit destructive statements or mutate stale records while waiting for human approval if you hold long-lived database locks.",
    decision:
      "Use a stateless FastAPI layer with dual regex + AST guardrails, semantic caching in RedisStack, and optimistic SHA-256 snapshot hashing for lock-free human-in-the-loop (HITL) concurrency control.",
    tradeoff:
      "Strict AST/regex allowlists reject some exotic valid SQL queries, and optimistic re-hashing forces a retry on concurrent writes, in exchange for predictable safety without DB locks.",
    outcome:
      "Unsafe SQL is blocked before execution, stale approvals are rejected deterministically, and semantic caching lowers repeated query latency.",
    diagrams: [
      {
        id: "nldb-sys",
        title: "System Architecture",
        caption: "Stateless FastAPI orchestration enforcing semantic caching, AST validation, and SHA-256 HITL checks.",
        kind: "flowchart",
        code: `flowchart LR
  subgraph Client["Client / Interface"]
    USER["User / Analyst<br/>(NL Prompt & Approval)"]
  end

  subgraph App["Application / Orchestration"]
    API["Stateless FastAPI<br/>(Orchestrator)"]
  end

  subgraph AI["AI / Decision Engine"]
    LLM["LLM SQL Generator<br/>(Candidate Query)"]
  end

  subgraph Sec["Security / Validation Boundary"]
    REGEX["Regex Guardrail<br/>(Block DROP / TRUNCATE)"]
    AST["SQL AST Validator<br/>(Structural Allowlist)"]
    SHA["SHA-256 Snapshot Hash<br/>(Optimistic HITL Check)"]
  end

  subgraph Data["Data / Persistence"]
    REDIS[("RedisStack<br/>(Semantic Cache)")]
    DB[("Target Database<br/>(Read/Write Store)")]
  end

  USER --> API
  API <--> REDIS
  API --> LLM --> REGEX --> AST --> SHA
  SHA --> DB
  SHA -. "approval prompt" .-> USER
  USER -. "approve + hash" .-> SHA

  classDef client fill:#2563EB20,stroke:#2563EB,stroke-width:1.5px;
  classDef app fill:#7C3AED20,stroke:#7C3AED,stroke-width:1.5px;
  classDef ai fill:#0D948820,stroke:#0D9488,stroke-width:1.5px;
  classDef data fill:#D9770620,stroke:#D97706,stroke-width:1.5px;
  classDef sec fill:#DC262620,stroke:#DC2626,stroke-width:1.5px;

  class USER client;
  class API app;
  class LLM ai;
  class REGEX,AST,SHA sec;
  class REDIS,DB data;`,
      },
      {
        id: "nldb-hitl",
        title: "HITL Concurrency-Control Flow",
        caption: "Lock-free optimistic verification showing clean approval vs stale hash rejection.",
        kind: "sequenceDiagram",
        code: `sequenceDiagram
  autonumber
  actor Human as Reviewer
  participant API as FastAPI Layer
  participant Sec as Guardrails + SHA-256
  participant DB as Target DB

  Human->>API: Natural language query / change
  API->>Sec: Regex + AST validation
  Sec-->>API: Safe query candidate
  API->>DB: Read affected snapshot (no DB lock)
  DB-->>API: Row snapshot v1
  API->>Sec: hash_v1 = SHA-256(snapshot v1)
  API-->>Human: Show diff + hash_v1 for approval
  Note over DB: Concurrent writer may update row here!
  Human->>API: Approve execution (hash_v1)
  API->>DB: Re-read snapshot before commit
  DB-->>API: Current snapshot v2
  API->>Sec: hash_v2 = SHA-256(snapshot v2)
  alt hash_v1 == hash_v2
    API->>DB: Execute approved SQL
    DB-->>API: Committed
    API-->>Human: 200 OK
  else Hash Mismatch (Stale!)
    API-->>Human: 409 STALE_SNAPSHOT (abort & re-review)
  end`,
      },
      {
        id: "nldb-val",
        title: "Validation Pipeline",
        caption: "Layered defense stopping destructive SQL prior to database interaction.",
        kind: "flowchart",
        code: `flowchart LR
  RAW["Raw LLM Output"] --> R["1. Regex Filter<br/>(Deny Keywords)"]
  R --> P["2. SQL Parser -> AST"]
  P --> A["3. Structural Policy<br/>(Allowed Statements & Tables)"]
  A --> H["4. Snapshot + SHA-256"]
  H --> EX["5. Approved Execution"]

  classDef ai fill:#0D948820,stroke:#0D9488,stroke-width:1.5px;
  classDef sec fill:#DC262620,stroke:#DC2626,stroke-width:1.5px;
  classDef data fill:#D9770620,stroke:#D97706,stroke-width:1.5px;

  class RAW ai;
  class R,P,A,H sec;
  class EX data;`,
      },
    ],
    callouts: [
      {
        tone: "correctness",
        title: "Important Correctness Note (TOCTOU Window)",
        body: "Application-layer re-read + re-hash closes the human think-time window without holding long DB locks, but a tiny Time-Of-Check-To-Time-Of-Use (TOCTOU) window still exists between the final re-read and write unless the final write also checks a row version/CAS predicate inside a short database transaction.",
      },
    ],
    keyDetails: {
      title: "Trust Boundaries",
      items: [
        {
          heading: "Untrusted LLM Output",
          detail: "All generated SQL is treated as untrusted user input and must clear regex and AST checks.",
          layer: "security",
        },
        {
          heading: "Stateless Approval Tokens",
          detail: "No open database transactions sit idle while a human reviews a proposed change.",
          layer: "application",
        },
        {
          heading: "RedisStack Semantic Cache",
          detail: "Caches validated query templates to cut repeat LLM calls and reduce latency.",
          layer: "data",
        },
      ],
    },
    secondaryDetails: {
      title: "Planned Extensions",
      items: [
        {
          heading: "Atomic CAS Write Predicates",
          detail: "Pair SHA-256 snapshot checks with short transactional WHERE version = :v predicates to close the micro-TOCTOU window.",
          layer: "data",
        },
        {
          heading: "Role-Scoped Table Allowlists",
          detail: "Inject tenant/RBAC metadata directly into AST validation before approval generation.",
          layer: "security",
        },
      ],
    },
  },
  {
    id: "maritime-oil-spill",
    number: "07",
    title: "Maritime Oil Spill Detection & Vessel Attribution",
    shortTitle: "Maritime SAR",
    subtitle: "Sentinel-1 SAR segmentation, backward RK2 drift hindcasting & AIS candidate ranking",
    category: "Geospatial AI / Physics",
    badge: "RESNET-34 U-NET · BACKWARD RK2 · AIS RANKING",
    stack: ["Python", "PyTorch", "ResNet-34 U-Net", "FastAPI", "ERA5", "CMEMS", "GeoPandas", "Shapely"],
    links: [{ label: "GitHub", href: "https://github.com/skcode1/Oil-Spill-Detection-Pipeline" }],
    problem:
      "Detecting an oil slick on satellite radar imagery does not reveal where it originated or which vessels passed near its likely source window.",
    decision:
      "Chain a ResNet-34 U-Net segmentation model on Sentinel-1 SAR scenes with GeoJSON vectorization, a backward 2nd-order Runge-Kutta (RK2) Lagrangian advection engine driven by ERA5 winds + CMEMS ocean currents, and spatiotemporal AIS candidate scoring.",
    tradeoff:
      "Second-order RK2 integration costs twice the velocity evaluations per step compared to forward Euler, in exchange for substantially lower trajectory drift error.",
    outcome:
      "Automated end-to-end pipeline transforming raw SAR imagery into a ranked list of candidate vessels for human maritime investigation.",
    diagrams: [
      {
        id: "mar-e2e",
        title: "End-to-End Architecture",
        caption: "From external Sentinel-1, ERA5, CMEMS, and AIS feeds to ranked vessel candidates.",
        kind: "flowchart",
        code: `flowchart LR
  subgraph Ext["External Provider"]
    SAR["Sentinel-1 SAR<br/>(Radar Backscatter)"]
    ERA5["ERA5 Reanalysis<br/>(10m Wind Fields)"]
    CMEMS["CMEMS Currents<br/>(Surface Ocean Velocity)"]
    AIS["AIS Telemetry<br/>(Vessel Tracks)"]
  end

  subgraph AI["AI / Decision Engine"]
    UNET["ResNet-34 U-Net<br/>(PyTorch Segmentation)"]
    RK2["Backward RK2 Advection<br/>(Lagrangian Hindcast)"]
    RANK["Spatiotemporal Matcher<br/>(Candidate Scoring)"]
  end

  subgraph App["Application / Orchestration"]
    VEC["GeoJSON Vectorizer<br/>(GeoPandas · Shapely)"]
    API["FastAPI Orchestrator<br/>(Attribution Pipeline)"]
  end

  subgraph Data["Data / Persistence"]
    WIN[("Origin Window Polygon<br/>(Hindcast Zone + Time)")]
  end

  subgraph Client["Client / Interface"]
    OUT["Ranked Vessel Candidates<br/>(Investigation Report)"]
  end

  SAR --> UNET --> VEC --> RK2
  ERA5 --> RK2
  CMEMS --> RK2
  RK2 --> WIN --> RANK
  AIS --> RANK --> API --> OUT

  classDef client fill:#2563EB20,stroke:#2563EB,stroke-width:1.5px;
  classDef app fill:#7C3AED20,stroke:#7C3AED,stroke-width:1.5px;
  classDef ai fill:#0D948820,stroke:#0D9488,stroke-width:1.5px;
  classDef data fill:#D9770620,stroke:#D97706,stroke-width:1.5px;
  classDef ext fill:#52525B20,stroke:#52525B,stroke-width:1.5px;

  class SAR,ERA5,CMEMS,AIS ext;
  class UNET,RK2,RANK ai;
  class VEC,API app;
  class WIN data;
  class OUT client;`,
      },
      {
        id: "mar-seq",
        title: "Attribution Workflow",
        caption: "Step-by-step hindcast and spatiotemporal ranking emphasizing evidentiary framing.",
        kind: "sequenceDiagram",
        code: `sequenceDiagram
  autonumber
  participant SAR as Sentinel-1 SAR
  participant Seg as ResNet-34 U-Net
  participant Geo as GeoPandas / Shapely
  participant Drift as Backward RK2 Engine
  participant AIS as AIS Matcher
  actor Analyst as Maritime Analyst

  SAR->>Seg: Radar backscatter scene
  Seg-->>Geo: Binary slick mask
  Geo-->>Drift: Georeferenced GeoJSON polygon
  loop Backward time steps (ERA5 + CMEMS)
    Drift->>Drift: Evaluate midpoint slope k1, k2 (RK2)
  end
  Drift-->>AIS: Estimated origin window (space + time)
  AIS->>AIS: Score vessels intersecting origin corridor
  AIS-->>Analyst: Ranked vessel candidates (not definitive proof)`,
      },
    ],
    callouts: [
      {
        tone: "warning",
        title: "Evidentiary Framing",
        body: "Ranked outputs represent probabilistic vessel candidates derived from SAR, wind/current reanalysis, and AIS coverage — never definitive legal proof of culpability. Dark vessels with disabled transponders remain invisible to AIS.",
      },
    ],
    keyDetails: {
      title: "Engineering Considerations",
      items: [
        {
          heading: "Look-Alike Filtering",
          detail: "Calm wind zones and biogenic films mimic oil on SAR backscatter; segmentation masks should be cross-checked with wind magnitude.",
          layer: "ai",
        },
        {
          heading: "RK2 Numerical Stability",
          detail: "Midpoint Runge-Kutta stepping reduces curvature error during backward advection relative to first-order Euler.",
          layer: "ai",
        },
        {
          heading: "AIS Coverage Gaps",
          detail: "Sparse satellite AIS or intentionally disabled transponders reduce candidate recall and must be flagged in analyst reports.",
          layer: "external",
        },
        {
          heading: "CRS Consistency",
          detail: "All GeoJSON polygons, reanalysis grids, and AIS tracks must be projected consistently before distance-to-origin scoring.",
          layer: "application",
        },
      ],
    },
  },
  {
    id: "virex-logi-v2",
    number: "08",
    title: "VIREX LOGI — Hardened Multi-Portal",
    shortTitle: "VIREX LOGI (Hardened)",
    subtitle: "Security-first, multi-tenant logistics operations with immutable audit trails, OAuth2 hardening, and zero-PII receiver tracking",
    category: "Security / Multi-Tenant Logistics",
    badge: "ZERO-PII TRACKING · TOTP MFA · HMAC AUDIT · @VERSION LOCK",
    stack: [
      "Java 21",
      "Spring Boot 3.2.5",
      "React 19",
      "Vite 7",
      "Tailwind CSS 4",
      "MySQL 8",
      "Redis 7",
      "Flyway",
      "Resilience4j",
      "OSRM",
      "Leaflet",
      "STOMP",
      "Prometheus",
      "Grafana",
      "Loki",
      "Tempo",
    ],
    links: [{ label: "GitHub", href: "https://github.com/skcode1/LMS" }],
    problem:
      "Supply-chain telemetry, warehouse reservations, fleet dispatch, and receiver tracking are fragmented—and weak auth or mutable audit logs expose stock reductions, dispatches, and tenant data to tampering or BOLA/IDOR risks.",
    decision:
      "Build a stateless, tenant-scoped (organizationId + ownerUserId) Spring Boot + React platform with 15-min HS256 JWTs (kid, jti, tokenVersion), rotating SHA-256 HttpOnly SameSite=Strict refresh cookies, mandatory TOTP MFA for ADMIN/OPERATOR, OperationalAuditHistory HMAC/SHA-256 append-only ledgers, JPA @Version optimistic locking, Resilience4j around OSRM, deterministic seeded Monte Carlo ETAs, and 128-bit UUID zero-PII public tracking (/track/:trackingToken).",
    tradeoff:
      "Enforcing TOTP MFA, strict RBAC/BOLA filtering, optimistic locking, and probabilistic Monte Carlo simulation adds operational overhead and compute cost, but guarantees tamper-evident handoffs and realistic SLA planning windows.",
    outcome:
      "Production-hardened multi-portal logistics platform (ADMIN, OPERATOR, CUSTOMER, PUBLIC_RECEIVER) with CI pipelines, TLS Docker Compose deployment, and full Prometheus/Grafana/Loki/Tempo observability.",
    diagrams: [
      {
        id: "vl2-high",
        title: "High-Level Multi-Portal Architecture",
        caption: "Four-portal architecture with hardened JWT/MFA boundary, Resilience4j routing, immutable HMAC audits, and full observability.",
        kind: "flowchart",
        code: `flowchart TB
    subgraph CLIENT["Presentation layer — Multi-Portal"]
      ADM["ADMIN Portal: Provisioning · Master Data · Audits"]
      OPR["OPERATOR Portal: Inventory · Dispatch · POD · RTO"]
      CUS["CUSTOMER Portal: Catalog · Orders · Receipt Confirm"]
      PUB["PUBLIC_RECEIVER: /track/:trackingToken zero-PII"]
    end
    subgraph SEC["Security & Auth Boundary"]
      JWT["15-min HS256 JWT + kid + jti + tokenVersion"]
      REF["SHA-256 HttpOnly SameSite=Strict Refresh Rotation"]
      OAUTH["Google OAuth2: CUSTOMER only · email_verified"]
      MFA["TOTP MFA + Recovery Codes · RBAC / BOLA / CSRF"]
    end
    subgraph APP["Spring Boot 3.2.5 Application"]
      GW["REST API + STOMP over SockJS"]
      DOM["Orders · Shipments · Inventory · @Version Lock"]
      RTE["OSRM Routing + Resilience4j Circuit Breaker"]
      ETA["Seeded Monte Carlo ETA: p50 / p85 / p95"]
      TEL["Telemetry Ingestion & Fan-out"]
      AUD["Immutable OperationalAuditHistory HMAC/SHA-256"]
    end
    subgraph DATA["Data & Infrastructure"]
      DB[("MySQL 8 prod / H2 dev · Flyway")]
      RED[("Redis 7 Streams / Pub-Sub / OAuth2 JSON")]
    end
    OSRM["External OSRM Provider"]
    OBS["Prometheus · Grafana · Loki · Tempo"]
    ADM & OPR & CUS --> SEC --> GW
    PUB --> GW
    GW --> DOM & RTE & TEL & AUD
    RTE --> OSRM
    RTE --> ETA --> DOM
    TEL --> RED --> GW
    DOM & AUD --> DB
    GW --> OBS

    classDef client fill:#2563EB20,stroke:#2563EB,stroke-width:1.5px;
    classDef sec fill:#DC262620,stroke:#DC2626,stroke-width:1.5px;
    classDef app fill:#7C3AED20,stroke:#7C3AED,stroke-width:1.5px;
    classDef ai fill:#0D948820,stroke:#0D9488,stroke-width:1.5px;
    classDef data fill:#D9770620,stroke:#D97706,stroke-width:1.5px;
    classDef ext fill:#52525B20,stroke:#52525B,stroke-width:1.5px;

    class ADM,OPR,CUS,PUB client;
    class JWT,REF,OAUTH,MFA sec;
    class GW,DOM,RTE,TEL,AUD app;
    class ETA ai;
    class DB,RED data;
    class OSRM,OBS ext;`,
      },
      {
        id: "vl2-fsm",
        title: "Verified Dispatch & RTO State Machine",
        caption: "Optimistically locked fulfillment states from stock reservation through POD delivery or post-dispatch RTO reconciliation.",
        kind: "flowchart",
        code: `flowchart LR
    P["PENDING"] -->|"Reserve Stock @Version"| IT["IN_TRANSIT"]
    IT -->|"Hub Handoff"| OFD["OUT_FOR_DELIVERY"]
    OFD -->|"Customer Confirm / Operator POD"| DEL["DELIVERED"]
    P -->|"Pre-dispatch Cancel"| CAN["CANCELLED"]
    IT & OFD -->|"Post-dispatch Request"| RTOR["RTO_REQUESTED"]
    RTOR -->|"Warehouse Stock Reconciliation"| RTOC["RTO_COMPLETED"]

    classDef client fill:#2563EB20,stroke:#2563EB,stroke-width:1.5px;
    classDef app fill:#7C3AED20,stroke:#7C3AED,stroke-width:1.5px;
    classDef ai fill:#0D948820,stroke:#0D9488,stroke-width:1.5px;
    classDef sec fill:#DC262620,stroke:#DC2626,stroke-width:1.5px;
    classDef data fill:#D9770620,stroke:#D97706,stroke-width:1.5px;

    class P client;
    class IT,OFD app;
    class DEL ai;
    class CAN,RTOR sec;
    class RTOC data;`,
      },
      {
        id: "vl2-auth",
        title: "Auth, Token Rotation & Customer OAuth2 Flow",
        caption: "Blocks Google OAuth2 auto-linking for privileged roles, enforces TOTP MFA for ADMIN/OPERATOR, and rotates refresh families.",
        kind: "sequenceDiagram",
        code: `sequenceDiagram
    participant U as User (Admin/Operator/Customer)
    participant B as React Portal
    participant A as Spring Security / Auth
    participant R as Redis (OAuth2 JSON / Rate Limit)
    participant D as MySQL
    U->>B: Login / Google OAuth2
    B->>A: Credentials or OAuth2 callback
    A->>R: Check rate limit & OAuth2 state
    alt ADMIN or OPERATOR
        A->>A: Block Google auto-link · Require TOTP MFA
        A-->>B: MFA challenge (mustChangePassword if new)
        B->>A: Verify TOTP code
    else CUSTOMER (OAuth2)
        A->>A: Require email_verified == true
    end
    A->>D: Store SHA-256 refresh token family
    A-->>B: 15m in-memory HS256 JWT + HttpOnly SameSite=Strict cookie`,
      },
      {
        id: "vl2-tel",
        title: "Telemetry Event Path (Redis Streams → STOMP)",
        caption: "End-to-end correlated telemetry pipeline persisted with HMAC audit trails and pushed to tenant-scoped dashboards.",
        kind: "sequenceDiagram",
        code: `sequenceDiagram
    participant V as Vehicle / Telemetry Producer
    participant API as Spring Boot API
    participant RS as Redis 7 Streams
    participant S as Consumer Service
    participant DB as MySQL 8
    participant WS as STOMP /topic/telemetry
    participant UI as Role-Scoped Dashboard
    V->>API: Telemetry event (X-Correlation-ID)
    API->>RS: Append typed event
    RS-->>S: Deliver stream event
    S->>DB: Persist event + HMAC audit trail
    S->>WS: Publish tenant-scoped update
    WS-->>UI: Live map, KPIs & shipment status`,
      },
      {
        id: "vl2-er",
        title: "Domain ER Model",
        caption: "Relational schema linking tenant-scoped orders, versioned shipments, warehouses, telemetry events, and immutable HMAC audits.",
        kind: "erDiagram",
        code: `erDiagram
    USER ||--o{ OPERATIONAL_AUDIT_HISTORY : creates
    CUSTOMER ||--o{ ORDER : places
    ORDER ||--o| SHIPMENT : fulfills
    WAREHOUSE ||--o{ INVENTORY_ITEM : stores
    VEHICLE ||--o{ SHIPMENT : assigned_to
    LOCATION ||--o{ SHIPMENT : origin_or_destination
    SHIPMENT ||--o{ TELEMETRY_EVENT : receives

    USER {
        long id PK
        string role
        string email
        boolean mfaEnabled
        boolean mustChangePassword
    }
    ORDER {
        long id PK
        string orderRef
        string status
        long organizationId
    }
    SHIPMENT {
        long id PK
        string status
        float progress
        string trackingToken
        int version
    }
    INVENTORY_ITEM {
        long id PK
        string sku
        int stockLevel
        string zone
    }
    VEHICLE {
        long id PK
        string status
        string driver
    }
    LOCATION {
        long id PK
        string city
        float latitude
        float longitude
    }
    TELEMETRY_EVENT {
        long id PK
        string eventType
        datetime occurredAt
    }
    OPERATIONAL_AUDIT_HISTORY {
        long id PK
        string action
        string actorEmail
        string hmacSignature
        datetime createdAt
    }`,
      },
    ],
    commandDomains: [
      {
        domain: "Auth & Sessions",
        endpoints: "/api/auth/*",
        notes: "15m HS256 JWT (kid, jti, tokenVersion), TOTP MFA challenge, rotating SHA-256 refresh cookies, Customer-only OAuth2.",
      },
      {
        domain: "Orders & Inventory",
        endpoints: "/api/orders · /api/inventory",
        notes: "Tenant-scoped (organizationId + ownerUserId) reservations protected by JPA @Version optimistic locking.",
      },
      {
        domain: "Shipments & Tracking",
        endpoints: "/api/shipments · /track/:trackingToken",
        notes: "POD & RTO transitions plus 128-bit UUID zero-PII public receiver tracking route.",
      },
      {
        domain: "Routing & ETA",
        endpoints: "/api/locations · /api/routes · /api/eta/simulate",
        notes: "OSRM road routing wrapped in Resilience4j circuit breaker + deterministic seeded Monte Carlo p50/p85/p95.",
      },
      {
        domain: "Telemetry & Admin",
        endpoints: "/api/telemetry · /api/dashboard/* · /api/admin/*",
        notes: "Redis 7 Streams ingestion, STOMP /topic/telemetry fan-out, provisioning, master data, and immutable HMAC audit reads.",
      },
    ],
    keyDetails: {
      title: "Security & Multi-Portal Engineering Controls",
      items: [
        {
          heading: "Stateless JWT + Refresh Family Rotation",
          detail: "15-min in-memory HS256 JWT carries kid, jti, and tokenVersion. Refresh cookies are SHA-256 hashed HttpOnly SameSite=Strict; reuse revokes the entire token family.",
          layer: "security",
        },
        {
          heading: "Privileged TOTP MFA & OAuth2 Split",
          detail: "ADMIN and OPERATOR require TOTP MFA + recovery codes and block Google OAuth2 auto-linking. CUSTOMER OAuth2 strictly verifies email_verified == true.",
          layer: "security",
        },
        {
          heading: "Tenant Isolation (RBAC / BOLA)",
          detail: "Every query enforces organizationId + ownerUserId scoping alongside CSRF protection, preventing cross-tenant BOLA/IDOR access.",
          layer: "application",
        },
        {
          heading: "Immutable HMAC Audit Ledger",
          detail: "OperationalAuditHistory records actor, action, timestamp, and HMAC/SHA-256 signatures for tamper-evident dispatch, stock, and RTO handoffs.",
          layer: "data",
        },
        {
          heading: "Resilience4j + Seeded Monte Carlo ETA",
          detail: "OSRM calls degrade cleanly to straight-line fallback when the breaker opens. Seeded RNG ensures reproducible p50/p85/p95 SLA windows.",
          layer: "ai",
        },
        {
          heading: "Zero-PII Public Tracking",
          detail: "/track/:trackingToken uses a 128-bit UUID token exposing status, route progress, and ETA band with zero customer names, addresses, or contact PII.",
          layer: "client",
        },
      ],
    },
    secondaryDetails: {
      title: "Frontend Routes & Runtime Profiles",
      items: [
        {
          heading: "Multi-Portal Routes",
          detail: "ADMIN (provisioning, master data, audits) · OPERATOR (inventory, dispatch, POD, RTO) · CUSTOMER (catalog, orders, receipt confirm) · PUBLIC_RECEIVER (/track/:trackingToken).",
          layer: "client",
        },
        {
          heading: "Profiles: dev / test / prod",
          detail: "dev uses H2 + local defaults for rapid iteration; test runs isolated CI suites with Flyway migrations; prod enforces MySQL 8, Redis 7, TLS Docker Compose, and Prometheus/Grafana/Loki/Tempo.",
          layer: "external",
        },
      ],
    },
    callouts: [
      {
        tone: "info",
        title: "Observability & Correlation",
        body: "Every REST request, Redis Streams event, and audit row propagates X-Correlation-ID across Prometheus metrics, Grafana dashboards, Loki logs, and Tempo distributed traces.",
      },
    ],
  },
];

export const SHARED_PRESENTATION_PATTERN = [
  "Hero Strip — Project index (01–08), domain category, headline metric badge, and stack tags.",
  "Problem · Decision · Trade-off · Outcome — Four compact engineering cards framing intent before implementation.",
  "Architecture Diagrams — Native Mermaid flowcharts, sequence diagrams, and ER diagrams with copyable source and Light/Dark theme sync.",
  "Interactive Simulation Engine — Self-contained state machine with Play / Pause / Step / Reset, scenario toggles, and live execution log.",
  "Boundary Callouts — Explicit honesty around scope limits, TOCTOU windows, zero-MAD fallbacks, and evidentiary framing.",
];

export const ADDITIONAL_NOTEBOOK_PROJECTS = [
  {
    title: "SymphonyForge",
    detail: "Applied AI exploration focused on structured orchestration and deterministic execution.",
  },
  {
    title: "Utility-Belt",
    detail: "Python automation scripts eliminating repetitive local engineering tasks.",
  },
  {
    title: "Logistics-Management",
    detail: "Normalized MySQL/MariaDB relational DBMS schema for multi-category inventory.",
  },
  {
    title: "JavaFX Setup Guide",
    detail: "Reproducible toolchain notes for JDK 24 and OpenJFX desktop development.",
  },
  {
    title: "Plagiarism Checker",
    detail: "Text similarity analyzer powered by Longest Common Subsequence (LCS) dynamic programming.",
  },
];

export const ACCURACY_CHECKLIST = [
  "Clarify-AI install size (< 50 MB) and 4K peak RAM (< 2 GB) reflect the PyTorch-free ONNX Runtime build.",
  "Clarify-AI MCP exposes 4 typed tools over async FastMCP stdio using SPAN, SRVGGNet, and RealPLSKR.",
  "VoxPay is explicitly scoped to Mock Mode / PayPal Sandbox; voice alone cannot execute payments.",
  "EquiScale explicitly surfaces a zero-MAD fallback warning when historical payouts have zero spread.",
  "NLDB Engine highlights the micro-TOCTOU window remaining between re-read/re-hash and final write.",
  "Maritime attribution labels AIS matches strictly as ranked candidates, not definitive legal proof.",
  "All 6 ByteByteGo layer colors sync across legend, Mermaid diagrams, and simulation nodes in Light & Dark modes.",
];
