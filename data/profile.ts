export interface ProfileLink {
  label: string;
  href: string;
  external: boolean;
  source: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  grade: string;
  source: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  source: string;
}

export interface ProofTile {
  metric: string;
  context: string;
  source: string;
}

export interface FocusItem {
  title: string;
  detail: string;
  source: string;
}

export interface PrincipleItem {
  number: string;
  title: string;
  detail: string;
  source: string;
}

export const PROFILE = {
  name: "Soumik Kar",
  monogram: "SK",
  role: "Systems & AI Engineer",
  domains: ["Machine Learning", "Data Analytics", "Cloud", "Security"],
  location: "Chennai, India",
  timezone: "Asia/Kolkata",
  timezoneLabel: "IST / UTC+5:30",
  status: "Open to SWE and Applied AI/ML internships",
  heroHeadline: "Builder. Researcher. Explorer.",
  heroIntro:
    "I’m Soumik. I build and ship production software end-to-end—full-stack logistics platforms, actuarial pricing engines, and computer vision pipelines for satellite and medical imaging. Lately, I’ve been wiring LLMs into guarded SQL engines, hardening backend infrastructure, and running local models on bare metal. When I'm not shipping code or mentoring open-source contributors, I'm tweaking my Arch Linux setup.",
  heroSubheadline:
    "Computer Science undergraduate at SRMIST building production AI pipelines, distributed backends and full-stack apps. Two packages on PyPI. Top 100 of 4,400+ teams at the Guidewire DevTrails Hackathon.",
  aboutNarrative:
    "I am a Computer Science undergraduate at SRMIST Ramapuram with a 9.94 CGPA. I like problems where a heavy idea has to fit in a small, dependable package: an inference library under 50 MB, an insurance model priced from a Markov chain, a database interface that refuses unsafe queries. Outside the code I mentor open-source contributors, co-run the design side of a GeeksforGeeks chapter, and teach peers Figma and Canva.",
  email: "ksoumik029@gmail.com",
  resumePath: "/Soumik_Kar_Resume.pdf",
  installCommand: "pip install clarify-ai",
  mcpInstallCommand: "pip install clarify-ai-mcp",
  links: {
    github: {
      label: "GitHub",
      href: "https://github.com/skcode1",
      external: true,
      source: "Verified GitHub Profile (skcode1)",
    },
    linkedin: {
      label: "LinkedIn",
      href: "https://linkedin.com/in/karsoumik",
      external: true,
      source: "Verified LinkedIn Profile (karsoumik)",
    },
    pypiClarify: {
      label: "PyPI: clarify-ai",
      href: "https://pypi.org/project/clarify-ai/",
      external: true,
      source: "PyPI Registry (clarify-ai)",
    },
    pypiClarifyMcp: {
      label: "PyPI: clarify-ai-mcp",
      href: "https://pypi.org/project/clarify-ai-mcp/",
      external: true,
      source: "PyPI Registry (clarify-ai-mcp)",
    },
  } satisfies Record<string, ProfileLink>,
  education: [
    {
      degree: "B.Tech CSE",
      institution: "SRMIST Ramapuram",
      period: "2024–2028",
      grade: "CGPA 9.94",
      source: "SRMIST Ramapuram Academic Record",
    },
    {
      degree: "Senior Secondary (Science)",
      institution: "NBSE",
      period: "2021–2023",
      grade: "82.06%",
      source: "NBSE Senior Secondary Record",
    },
  ] satisfies EducationItem[],
  certifications: [
    {
      title:
        "Microsoft Applied Skills: Generate Reports with AI Research Agents",
      issuer: "Microsoft",
      date: "March 2026",
      source: "Microsoft Applied Skills Credential",
    },
    {
      title: "Diploma in Computer Application",
      issuer: "NIIT",
      date: "March 2022",
      source: "NIIT Diploma Certificate",
    },
  ] satisfies CertificationItem[],
  proofStrip: [
    {
      metric: "Top 100 of 4,400+",
      context: "Guidewire DevTrails Hackathon",
      source: "Guidewire DevTrails Hackathon Leaderboard",
    },
    {
      metric: "Finalist, 30+ teams",
      context: "DeFy'26, VIT Chennai",
      source: "DeFy'26 VIT Chennai Event Record",
    },
    {
      metric: "2 packages",
      context: "clarify-ai and clarify-ai-mcp on PyPI",
      source: "PyPI Published Package Registry",
    },
    {
      metric: "9.94 CGPA",
      context: "B.Tech CSE, SRMIST Ramapuram",
      source: "SRMIST Ramapuram Academic Record",
    },
  ] satisfies ProofTile[],
  currentFocus: [
    {
      title: "Local-first inference",
      detail: "ONNX Runtime",
      source: "clarify-ai engineering specification",
    },
    {
      title: "Agent tooling",
      detail: "FastMCP",
      source: "clarify-ai-mcp engineering specification",
    },
    {
      title: "Geospatial AI",
      detail: "SAR and MetOcean data",
      source: "Maritime Oil Spill Detection pipeline specification",
    },
    {
      title: "Gemini-based RAG and agentic workshops",
      detail: "Google Student Ambassador",
      source: "Google SRM Ramapuram Ambassador activity",
    },
  ] satisfies FocusItem[],
  principles: [
    {
      number: "01",
      title: "Keep the runtime small.",
      detail: "clarify-ai ships under 50 MB without PyTorch.",
      source: "clarify-ai package footprint specification",
    },
    {
      number: "02",
      title: "Bound the resources.",
      detail: "Tiled inference caps peak RAM under 2 GB on 4K images.",
      source: "clarify-ai memory ceiling specification",
    },
    {
      number: "03",
      title: "Verify before trusting.",
      detail: "SHA-256 on models and on query state.",
      source: "clarify-ai model cache & NLDB Engine concurrency control",
    },
    {
      number: "04",
      title: "Block unsafe actions at the edge.",
      detail: "AST and regex guardrails in NLDB Engine.",
      source: "NLDB Engine guardrail architecture",
    },
  ] satisfies PrincipleItem[],
  footer: "© 2026 Soumik Kar. Chennai, India.",
} as const;
