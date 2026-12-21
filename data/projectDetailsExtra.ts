import type { ArchitectureProject } from "@/data/architecturePortfolio";

export interface ProjectExtraDetails {
  githubUrl: string;
  contributions: string[];
  builtInGithub: string[];
  futureScope: string[];
}

export const PROJECT_DETAILS_EXTRA: Record<
  ArchitectureProject["id"],
  ProjectExtraDetails
> = {
  "clarify-ai": {
    githubUrl: "https://github.com/skcode1/Clarify",
    contributions: [
      "Engineered the PyTorch-free ONNX Runtime + OpenCV inference pipeline keeping total install footprint under 50 MB.",
      "Implemented SHA-256 weight verification paired with atomic temp-file-to-cache promotion to block partial/corrupted downloads.",
      "Built the overlap-blended 256×256 tile processor maintaining a hard peak RAM ceiling under 2 GB on 4K images.",
      "Added CUDA, CoreML, and CPU execution provider resolution with 2× / 3× / 4× upscaling across PNG, JPEG, WebP, and TIFF.",
      "Published the package cleanly to PyPI as clarify-ai.",
    ],
    builtInGithub: [
      "Local-first ONNX Runtime inference engine (no PyTorch or TensorFlow runtime dependency).",
      "SHA-256 checksum validation and atomic model caching before session initialization.",
      "256×256 overlapping tile loop with feather blending to eliminate visible seam lines on 4K inputs.",
      "Support for SPAN, EDSR, and GFPGAN exported ONNX models with multi-format output.",
      "Published PyPI package (clarify-ai) with CLI and Python API surface.",
    ],
    futureScope: [
      "INT8 / FP16 quantized model variants for faster CPU-only edge inference.",
      "Optional batch-folder resume checkpoints for very large archival photo sets.",
    ],
  },
  "clarify-ai-mcp": {
    githubUrl: "https://github.com/skcode1/Clarify",
    contributions: [
      "Built the async FastMCP stdio server wrapping the Clarify-AI core safely for autonomous AI agent hosts.",
      "Defined 4 typed MCP tools with strict input schema validation and structured error envelopes.",
      "Implemented the declarative model registry covering SPAN, SRVGGNet, and RealPLSKR with pinned SHA-256 hashes.",
      "Isolated logging away from stdout so JSON-RPC stdio framing remains uncorrupted across MCP clients.",
      "Published the companion package to PyPI as clarify-ai-mcp.",
    ],
    builtInGithub: [
      "Async FastMCP stdio transport exposing 4 typed image-enhancement tools to AI agents.",
      "Declarative model registry (SPAN, SRVGGNet, RealPLSKR) with SHA-256 integrity checks.",
      "Dynamic CUDA / CoreML / CPU provider resolver reported directly inside the MCP response.",
      "Structured JSON result and error envelopes preventing agent-loop crashes.",
    ],
    futureScope: [
      "Optional HTTP/SSE remote MCP transport with bearer-token auth for hosted agent runners.",
      "Per-tool rate limiting and resource quotas for multi-agent concurrent invocations.",
    ],
  },
  "virex-logi": {
    githubUrl: "https://github.com/skcode1/LMS",
    contributions: [
      "Designed the 4-portal multi-tenant platform (ADMIN, OPERATOR, CUSTOMER, PUBLIC_RECEIVER) scoped by organizationId + ownerUserId.",
      "Implemented 15-min HS256 JWTs (kid, jti, tokenVersion), rotating SHA-256 HttpOnly SameSite=Strict refresh cookies, and mandatory TOTP MFA for privileged roles.",
      "Built the immutable OperationalAuditHistory ledger signed with HMAC/SHA-256 plus JPA @Version optimistic locking across stock and dispatch.",
      "Wrapped OSRM routing in Resilience4j circuit breakers, added deterministic seeded Monte Carlo ETAs, and shipped zero-PII /track/:trackingToken.",
      "Configured Flyway migrations, TLS Docker Compose, CI pipelines, and Prometheus/Grafana/Loki/Tempo observability.",
    ],
    builtInGithub: [
      "Multi-portal RBAC/BOLA architecture (ADMIN, OPERATOR, CUSTOMER, PUBLIC_RECEIVER) with tenant isolation.",
      "Hardened auth: 15m JWT, refresh-family reuse revocation, Customer-only Google OAuth2 (email_verified), and privileged TOTP MFA.",
      "Append-only OperationalAuditHistory with HMAC/SHA-256 signatures and @Version optimistic concurrency.",
      "Resilience4j circuit breaker on OSRM, seeded Monte Carlo ETAs (p50/p85/p95), and Redis 7 Streams -> STOMP push.",
      "128-bit UUID zero-PII public receiver tracking (/track/:trackingToken) and dev/test/prod Spring profiles.",
    ],
    futureScope: [
      "Multi-region active-active MySQL/Redis deployment and automated chaos failover testing.",
      "Extended observability alert rules and long-term cold-storage archival for HMAC audit ledgers.",
      "External KMS-backed automated rotation schedules for JWT and HMAC signing keys.",
    ],
  },
  voxpay: {
    githubUrl: "https://github.com/skcode1",
    contributions: [
      "Designed the strict two-phase Prepare vs. Execute payment workflow preventing voice-only fund transfers.",
      "Implemented PIN/MFA step-up authorization gating and expiring draft intent lifecycle.",
      "Added unique Idempotency-Key enforcement to prevent duplicate charges during client retries.",
      "Built environment switching between isolated Mock Mode and PayPal Sandbox with signed webhook reconciliation.",
    ],
    builtInGithub: [
      "Voice command parsing into non-executable DRAFT payment intents.",
      "Mandatory PIN/MFA authorization boundary blocking voice-only execution attempts.",
      "Idempotency key tracking and append-only payment status audit log.",
      "Mock Mode and PayPal Sandbox integration with webhook signature verification blueprint.",
    ],
    futureScope: [
      "Mock / Sandbox boundary only — real banking rail connectivity is NOT implemented.",
      "KYC/AML compliance workflows, fraud scoring, and regulated PCI/production hardening.",
      "Hardware passkey / WebAuthn biometric step-up replacing demo PIN checks.",
    ],
  },
  equiscale: {
    githubUrl: "https://github.com/skcode1/DevTrails-Hackathon",
    contributions: [
      "Formulated the 4-state Markov chain (s₀–s₃) modeling irregular weekly gig-worker earnings.",
      "Implemented closed-form actuarial pricing using exact PMF Value-at-Risk, normalized Shannon entropy loading, and severe-state co-insurance.",
      "Built the Modified Z-score claim anomaly check with explicit zero-MAD fallback handling plus Markov likelihood ratios (Λₖ).",
      "Delivered the live FastAPI + Streamlit underwriting & fraud-triage app (Top 100 of 4,400+ teams at Guidewire DevTrails).",
    ],
    builtInGithub: [
      "4-state Markov transition model (s₀–s₃) for weekly earnings regimes.",
      "Exact PMF VaR, deductible/co-insurance loss formulas, and normalized Shannon entropy (η) premium pricing.",
      "Claim screening combining Modified Z-scores and Markov likelihood ratios with evidence prompts.",
      "Interactive FastAPI backend and Streamlit demo interface.",
    ],
    futureScope: [
      "Zero-MAD fallback calibration and empirical validation against multi-year earnings datasets.",
      "Historical back-testing and formal actuarial review prior to any real-world insurance deployment.",
      "Automated third-party gig-platform API ingestion replacing manual weekly profile entry.",
    ],
  },
  "nldb-engine": {
    githubUrl: "https://github.com/skcode1",
    contributions: [
      "Built the stateless FastAPI orchestration layer separating natural-language prompts from direct DB access.",
      "Implemented dual regex deny-keyword and SQL AST structural validation guardrails blocking destructive DDL.",
      "Designed optimistic SHA-256 snapshot hashing for lock-free human-in-the-loop (HITL) approval verification.",
      "Structured Dockerized RedisStack semantic caching setup to reduce repeated LLM query latency.",
    ],
    builtInGithub: [
      "Stateless FastAPI NL-to-SQL gateway with regex + AST safety guardrails.",
      "SHA-256 snapshot hashing and re-read verification rejecting stale human approvals.",
      "Dockerized RedisStack integration scaffold for query caching.",
    ],
    futureScope: [
      "RAG-based schema/validation retrieval for large multi-table enterprise schemas.",
      "Full production RedisStack semantic cache invalidation pipeline.",
      "Atomic DB-level CAS version predicates to close the micro-TOCTOU window between final re-read and write.",
    ],
  },
  "maritime-oil-spill": {
    githubUrl: "https://github.com/skcode1/Oil-Spill-Detection-Pipeline",
    contributions: [
      "Implemented the ResNet-34 U-Net segmentation pipeline on Sentinel-1 SAR imagery in PyTorch.",
      "Built GeoJSON polygon vectorization with GeoPandas and Shapely.",
      "Engineered the backward 2nd-order Runge-Kutta (RK2) Lagrangian drift engine driven by ERA5 winds and CMEMS currents.",
      "Created the FastAPI orchestration service correlating hindcast origin windows with AIS vessel tracks to rank candidates.",
    ],
    builtInGithub: [
      "Sentinel-1 SAR slick segmentation using a PyTorch ResNet-34 U-Net model.",
      "Raster-to-GeoJSON polygon conversion using GeoPandas and Shapely.",
      "Backward RK2 advection engine integrating ERA5 wind fields and CMEMS surface currents.",
      "Spatiotemporal AIS matcher outputting ranked vessel candidates with supporting context.",
    ],
    futureScope: [
      "Expanded satellite AIS coverage and explicit dark-vessel gap uncertainty modeling.",
      "Automated wind-magnitude look-alike suppression directly inside the inference API.",
      "Vessel matches remain ranked candidates with uncertainty — never definitive legal proof.",
    ],
  },
  "plagiarism-checker": {
    githubUrl: "https://github.com/skcode1",
    contributions: [
      "Built the local-first JavaFX 21 desktop application supporting .txt, .pdf (Apache PDFBox 3.0.1), and .docx (Apache POI 5.2.5) uploads.",
      "Implemented stopword-aware tokenization and punctuation normalization before building token arrays A and B.",
      "Engineered the full O(|A| × |B|) LCS Dynamic Programming matrix with deterministic backtracking and interactive matrix inspection.",
      "Added Sørensen–Dice similarity scoring (2 × LCS / (|A| + |B|) × 100), sentence-level overlap highlighting, JUnit 5 tests, and OpenPDF forensic report export.",
    ],
    builtInGithub: [
      "Standalone JavaFX 21 GUI packaged via Maven (target/plagiarism-checker-1.0-SNAPSHOT.jar).",
      "Multi-format document ingestion using Apache PDFBox 3.0.1 and Apache POI 5.2.5.",
      "Full LCS Dynamic Programming matrix calculation, backtracking, and matched-sentence highlighting.",
      "Sørensen–Dice similarity percentage readout and downloadable PDF reports via OpenPDF 1.3.30.",
      "Automated JUnit 5.10.2 unit tests validating normalization, LCS length, and scoring.",
    ],
    futureScope: [
      "Space-optimized Hirschberg/two-row mode for very large multi-hundred-page thesis documents.",
      "Optional batch multi-document N×N similarity matrix comparison view.",
    ],
  },
};
