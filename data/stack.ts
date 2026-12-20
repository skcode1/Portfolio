export interface StackDomain {
  domain: string;
  items: string[];
  source: string;
}

export const STACK_DOMAINS: StackDomain[] = [
  {
    domain: "Languages",
    items: ["Java", "C/C++", "Python"],
    source: "Verified technical stack — Languages",
  },
  {
    domain: "AI, ML & Data",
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
    domain: "Backend & Systems",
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
    domain: "Frontend",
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
    domain: "Tools",
    items: ["Git/GitHub", "Docker", "Linux", "Maven", "Figma"],
    source: "Verified technical stack — Tools",
  },
];

