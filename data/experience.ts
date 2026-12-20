export interface ExperienceRole {
  period: string;
  role: string;
  organization: string;
  description: string;
  current?: boolean;
  source: string;
}

export const EXPERIENCE: ExperienceRole[] = [
  {
    period: "Aug 2026 – Present",
    role: "ML Engineer",
    organization: "Infiltrix",
    description: "Machine learning engineering at Infiltrix.",
    current: true,
    source: "Verified experience record — Infiltrix",
  },
  {
    period: "May 2026 – Present",
    role: "Google Student Ambassador",
    organization: "Google SRM Ramapuram",
    description:
      "Delivered workshops, tutorials and product trials on Gemini, Veo and Gemini Nano for building RAG and agentic AI apps. Curated monthly highlights on AI market trends.",
    current: true,
    source: "Verified experience record — Google SRM Ramapuram",
  },
  {
    period: "Jan 2026 – Dec 2026",
    role: "Design Co-Head",
    organization: "GFG Campus Body, SRM Ramapuram",
    description:
      "Led peer-learning tracks on data structures, algorithms and competitive programming. Co-managed the creative division and ran Figma and Canva workshops.",
    source: "Verified experience record — GFG Campus Body, SRM Ramapuram",
  },
  {
    period: "Feb – Apr 2026",
    role: "Contributor, then Campus Lead and Mentor",
    organization: "Open Source Connect Global",
    description:
      "Promoted from Contributor to Campus Lead and Mentor by authoring optimized pull requests and leading workshops for new contributors.",
    source: "Verified experience record — Open Source Connect Global",
  },
  {
    period: "Dec 2025 – Present",
    role: "Member",
    organization: "GeeksforGeeks SRM RMP",
    description:
      "Practised data structures, algorithms and competitive programming; supported organising coding contests and workshops.",
    current: true,
    source: "Verified experience record — GeeksforGeeks SRM RMP",
  },
  {
    period: "Dec 2025 – Dec 2026",
    role: "Member, Design Team",
    organization: "SRM Digital Wing",
    description:
      "Contributed to the club's design work and creative initiatives.",
    source: "Verified experience record — SRM Digital Wing",
  },
  {
    period: "Oct 2025 – Feb 2026",
    role: "Member, Research and Development Team",
    organization: "Sketch Club",
    description:
      "Researched and built early-stage prototypes to turn concepts into validated products.",
    source: "Verified experience record — Sketch Club",
  },
  {
    period: "Aug – Sep 2025",
    role: "Marketing Intern",
    organization: "Corizo Edutech Private Limited",
    description: "Marketing internship, Chennai.",
    source: "Verified experience record — Corizo Edutech Private Limited",
  },
];
