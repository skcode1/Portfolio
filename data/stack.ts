export type SkillCategoryId =
  | "all"
  | "languages"
  | "ai-ml"
  | "backend"
  | "frontend"
  | "tools";

export interface SkillItem {
  name: string;
  domain: string;
  category: Exclude<SkillCategoryId, "all">;
  usageNote: string;
}

export interface StackDomain {
  id: Exclude<SkillCategoryId, "all">;
  domain: string;
  tabLabel: string;
  items: string[];
  source: string;
}

export const STACK_DOMAINS: StackDomain[] = [
  {
    id: "languages",
    domain: "Languages",
    tabLabel: "Languages",
    items: ["Java", "C/C++", "Python"],
    source: "Verified technical stack — Languages",
  },
  {
    id: "ai-ml",
    domain: "AI, ML & Data",
    tabLabel: "AI, ML & Data",
    items: [
      "PyTorch",
      "TensorFlow",
      "scikit-learn",
      "NumPy",
      "pandas",
      "matplotlib",
      "ONNX Runtime",
      "OpenCV",
    ],
    source: "Verified technical stack — AI, ML & Data",
  },
  {
    id: "backend",
    domain: "Backend & Systems",
    tabLabel: "Backend & Systems",
    items: [
      "FastAPI",
      "Spring Boot",
      "Node.js",
      "Streamlit",
      "REST APIs",
      "Microservices",
      "System Design",
      "MySQL",
      "SQLite",
      "MariaDB",
      "RedisStack",
    ],
    source: "Verified technical stack — Backend & Systems",
  },
  {
    id: "frontend",
    domain: "Frontend",
    tabLabel: "Frontend & Motion",
    items: [
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Vite",
      "GSAP",
      "Framer Motion",
    ],
    source: "Verified technical stack — Frontend",
  },
  {
    id: "tools",
    domain: "Tools",
    tabLabel: "DevOps & Design Tools",
    items: ["Git/GitHub", "Docker", "Linux", "Maven", "Figma"],
    source: "Verified technical stack — Tools",
  },
];
export const SKILL_ITEMS: SkillItem[] = [
  // Languages (3)
  {
    name: "Java",
    domain: "Languages",
    category: "languages",
    usageNote: "Spring Boot dispatch core for VIREX LOGI & JDK 24 / JavaFX",
  },
  {
    name: "C/C++",
    domain: "Languages",
    category: "languages",
    usageNote: "Data structures, algorithms & competitive programming tracks",
  },
  {
    name: "Python",
    domain: "Languages",
    category: "languages",
    usageNote: "Clarify AI, MariScope, EquiScale & NLDB Engine pipelines",
  },

  // AI, ML & Data (8)
  {
    name: "ONNX Runtime",
    domain: "AI, ML & Data",
    category: "ai-ml",
    usageNote: "PyTorch-free <50 MB local inference across CUDA, CoreML & CPU",
  },
  {
    name: "OpenCV",
    domain: "AI, ML & Data",
    category: "ai-ml",
    usageNote:
      "256×256 overlap tiling & seam-free image blending in Clarify AI",
  },
  {
    name: "PyTorch",
    domain: "AI, ML & Data",
    category: "ai-ml",
    usageNote: "ResNet-34 U-Net Sentinel-1 SAR oil-slick segmentation",
  },
  {
    name: "TensorFlow",
    domain: "AI, ML & Data",
    category: "ai-ml",
    usageNote: "Neural model prototyping, evaluation & conversion workflows",
  },
  {
    name: "scikit-learn",
    domain: "AI, ML & Data",
    category: "ai-ml",
    usageNote: "Classical modeling, baseline pipelines & anomaly scoring",
  },
  {
    name: "NumPy",
    domain: "AI, ML & Data",
    category: "ai-ml",
    usageNote: "Markov state matrices, PMF VaR & Monte Carlo ETA sampling",
  },
  {
    name: "pandas",
    domain: "AI, ML & Data",
    category: "ai-ml",
    usageNote: "AIS vessel track telemetry & weekly gig-earnings streams",
  },
  {
    name: "matplotlib",
    domain: "AI, ML & Data",
    category: "ai-ml",
    usageNote: "Drift trajectory & actuarial distribution diagnostics",
  },

  // Backend & Systems (11)
  {
    name: "FastAPI",
    domain: "Backend & Systems",
    category: "backend",
    usageNote: "Stateless NLDB orchestration, EquiScale & MariScope APIs",
  },
  {
    name: "Spring Boot",
    domain: "Backend & Systems",
    category: "backend",
    usageNote: "Enterprise logistics, inventory ledgers & OSRM dispatch core",
  },
  {
    name: "RedisStack",
    domain: "Backend & Systems",
    category: "backend",
    usageNote: "Dockerized semantic query caching in NLDB Engine",
  },
  {
    name: "MySQL",
    domain: "Backend & Systems",
    category: "backend",
    usageNote: "Multi-category inventory & order ledgers in VIREX LOGI",
  },
  {
    name: "SQLite",
    domain: "Backend & Systems",
    category: "backend",
    usageNote: "Local state persistence & read-safe SQL verification",
  },
  {
    name: "MariaDB",
    domain: "Backend & Systems",
    category: "backend",
    usageNote: "Relational schema design & transactional DBMS workloads",
  },
  {
    name: "Node.js",
    domain: "Backend & Systems",
    category: "backend",
    usageNote: "Full-stack service scripting & web tooling runtimes",
  },
  {
    name: "Streamlit",
    domain: "Backend & Systems",
    category: "backend",
    usageNote: "Interactive parametric insurance dashboard for EquiScale",
  },
  {
    name: "REST APIs",
    domain: "Backend & Systems",
    category: "backend",
    usageNote: "Schema-validated contracts & rate-limited HTTP services",
  },
  {
    name: "Microservices",
    domain: "Backend & Systems",
    category: "backend",
    usageNote: "Decoupled segmentation, routing & ledger service boundaries",
  },
  {
    name: "System Design",
    domain: "Backend & Systems",
    category: "backend",
    usageNote: "Lock-free SHA-256 HITL state, bounded RAM & SLA routing",
  },

  // Frontend & Motion (6)
  {
    name: "React.js",
    domain: "Frontend & Motion",
    category: "frontend",
    usageNote: "VIREX LOGI live geospatial telemetry & dispatch UI",
  },
  {
    name: "TypeScript",
    domain: "Frontend & Motion",
    category: "frontend",
    usageNote: "Strict-typed Next.js 15 App Router & API validation",
  },
  {
    name: "Tailwind CSS",
    domain: "Frontend & Motion",
    category: "frontend",
    usageNote: "Tokenized design systems & responsive editorial grids",
  },
  {
    name: "Vite",
    domain: "Frontend & Motion",
    category: "frontend",
    usageNote: "Fast HMR & optimized frontend bundles for React apps",
  },
  {
    name: "Framer Motion",
    domain: "Frontend & Motion",
    category: "frontend",
    usageNote: "GPU-composited layoutId springs & reduced-motion support",
  },
  {
    name: "GSAP",
    domain: "Frontend & Motion",
    category: "frontend",
    usageNote: "Precision scroll choreography in interactive web builds",
  },

  // DevOps & Design Tools (5)
  {
    name: "Git/GitHub",
    domain: "DevOps & Design Tools",
    category: "tools",
    usageNote: "Open Source Connect Global PR reviews & contributor mentoring",
  },
  {
    name: "Docker",
    domain: "DevOps & Design Tools",
    category: "tools",
    usageNote: "Containerized RedisStack & reproducible backend stacks",
  },
  {
    name: "Linux",
    domain: "DevOps & Design Tools",
    category: "tools",
    usageNote: "Arch Linux daily driver & bare-metal local AI inference",
  },
  {
    name: "Maven",
    domain: "DevOps & Design Tools",
    category: "tools",
    usageNote: "Java build lifecycle & Spring Boot dependency management",
  },
  {
    name: "Figma",
    domain: "DevOps & Design Tools",
    category: "tools",
    usageNote: "GFG Campus Body & SRM Digital Wing UI design workshops",
  },
];

export type SkillFolderId = "frontend" | "backend" | "tools-devops";

export interface SkillFolderDefinition {
  id: SkillFolderId;
  index: string;
  title: string;
  countLabel: string;
  coverImage: string;
  primaryColor: string;
  backPocketColor: string;
  flapGradient: string;
  inkColor: string;
  items: SkillItem[];
}

const FRONTEND_SKILL_NAMES = new Set([
  "React.js",
  "TypeScript",
  "Tailwind CSS",
  "Vite",
  "Framer Motion",
  "GSAP",
  "Streamlit",
]);

const TOOLS_DEVOPS_SKILL_NAMES = new Set([
  "REST APIs",
  "Git/GitHub",
  "Docker",
  "Linux",
  "Maven",
  "Figma",
]);

const frontendSkills = SKILL_ITEMS.filter((item) =>
  FRONTEND_SKILL_NAMES.has(item.name),
);
const toolsDevopsSkills = SKILL_ITEMS.filter((item) =>
  TOOLS_DEVOPS_SKILL_NAMES.has(item.name),
);
const backendSkills = SKILL_ITEMS.filter(
  (item) =>
    !FRONTEND_SKILL_NAMES.has(item.name) &&
    !TOOLS_DEVOPS_SKILL_NAMES.has(item.name),
);

export const SKILL_FOLDERS: SkillFolderDefinition[] = [
  {
    id: "frontend",
    index: "01",
    title: "Frontend",
    countLabel: `${frontendSkills.length} skills`,
    coverImage: "/images/folder-frontend.png",
    primaryColor: "#FFC27A",
    backPocketColor: "#E5A95F",
    flapGradient:
      "linear-gradient(160deg, #FFD29D 0%, #FFC27A 60%, #EBA654 100%)",
    inkColor: "#1F2227",
    items: frontendSkills,
  },
  {
    id: "backend",
    index: "02",
    title: "Backend",
    countLabel: `${backendSkills.length} skills`,
    coverImage: "/images/folder-backend.png",
    primaryColor: "#E2541F",
    backPocketColor: "#B83E12",
    flapGradient:
      "linear-gradient(160deg, #EE6B38 0%, #E2541F 60%, #C24314 100%)",
    inkColor: "#FFF9F5",
    items: backendSkills,
  },
  {
    id: "tools-devops",
    index: "03",
    title: "Tools & DevOps",
    countLabel: `${toolsDevopsSkills.length} tools`,
    coverImage: "/images/folder-tools.png",
    primaryColor: "#3D1308",
    backPocketColor: "#250B04",
    flapGradient:
      "linear-gradient(160deg, #592011 0%, #3D1308 60%, #2A0C05 100%)",
    inkColor: "#F6F2EE",
    items: toolsDevopsSkills,
  },
];
