export const INFILTRIX_GRID_SRC = "/images/Group 3016501.png";
export const VASTOS_BOARD_SRC = "/images/Group 3016500.png";

export interface SlideAsset {
  readonly src: string;
  readonly title: string;
}

export const CREATIVE_POSTERS: readonly SlideAsset[] = [
  {
    src: "/images/Instagram story - 26.png",
    title: "Eid Al-Fitr",
  },
  {
    src: "/images/Instagram post - 95.png",
    title: "World Humanitarian Day",
  },
  {
    src: "/images/Group 3016373.png",
    title: "World Music Day",
  },
  {
    src: "/images/Instagram post - 98.png",
    title: "World Humanitarian Day — Heroes",
  },
  {
    src: "/images/Instagram story - 40.png",
    title: "World Intellectual Property Day",
  },
  {
    src: "/images/Group 3016499.png",
    title: "World No Tobacco Day",
  },
  {
    src: "/images/Instagram story - 34.png",
    title: "Instagram Story Poster 34",
  },
  {
    src: "/images/Instagram story - 35.png",
    title: "Happy Vishu 2026",
  },
  {
    src: "/images/Instagram story - 27(1).png",
    title: "Eid Mubarak",
  },
  {
    src: "/images/Instagram story - 47.png",
    title: "International Chess Day",
  },
  {
    src: "/images/Instagram post - 184(1).png",
    title: "Instagram Post 184",
  },
  {
    src: "/images/Instagram post - 185.png",
    title: "Instagram Post 185",
  },
];

export const INFILTRIX_SLIDES: readonly SlideAsset[] = [
  {
    src: "/images/Instagram post - 164.jpg",
    title: "Your Security Should Remember",
  },
  {
    src: "/images/Instagram post - 165.png",
    title: "Threats Don't Stop",
  },
  {
    src: "/images/Instagram post - 166.png",
    title: "Detection Isn't Enough",
  },
  {
    src: "/images/Instagram post - 167.png",
    title: "Meet Infiltrix",
  },
  {
    src: "/images/Instagram post - 168.png",
    title: "Detect. Understand. Respond. Remember.",
  },
  {
    src: "/images/Instagram post - 169.png",
    title: "The Security That Detects & Explains",
  },
];

export const INFILTRIX_SLOT2_SLIDES: readonly string[] = [
  "/images/Instagram post - 171.png",
  "/images/Instagram post - 173.png",
  "/images/Instagram post - 174.png",
];

export interface TechnicalPage {
  readonly id: string;
  readonly index: string;
  readonly title: string;
  readonly pageLabel: "Page 1/2" | "Page 2/2";
  readonly side: "left" | "right";
  readonly src: string;
}

const TECHNICAL_SOURCES: readonly {
  readonly id: string;
  readonly title: string;
  readonly src: string;
}[] = [
  {
    id: "gig-worker-insurance",
    title: "Weekly Income Insurance",
    src: "/images/Notebook Blueprints for Gig Worker Insurance.png",
  },
  {
    id: "voxpay",
    title: "VoxPay",
    src: "/images/VoxPay Voice-Powered Finance Blueprint.png",
  },
  {
    id: "clarify-ai-mcp",
    title: "Clarify-AI-MCP",
    src: "/images/Clarify-AI-MCP Notebook Cheat Sheet.png",
  },
  {
    id: "clarify-ai",
    title: "Clarify-AI",
    src: "/images/Clarify-AI Notebook Product Brief.png",
  },
  {
    id: "virex-logi",
    title: "Virex Logi",
    src: "/images/Virex Logi Technical Notebook Overview.png",
  },
  {
    id: "maritime-oil-spill",
    title: "Maritime Oil Spill Detection",
    src: "/images/Maritime Oil Spill Detection Blueprint.png",
  },
];

export const TECHNICAL_PAGES: readonly TechnicalPage[] =
  TECHNICAL_SOURCES.flatMap((spread, idx) => [
    {
      id: `${spread.id}-p1`,
      index: String(idx * 2 + 1).padStart(2, "0"),
      title: spread.title,
      pageLabel: "Page 1/2" as const,
      side: "left" as const,
      src: spread.src,
    },
    {
      id: `${spread.id}-p2`,
      index: String(idx * 2 + 2).padStart(2, "0"),
      title: spread.title,
      pageLabel: "Page 2/2" as const,
      side: "right" as const,
      src: spread.src,
    },
  ]);
