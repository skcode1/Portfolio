"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Code2,
  Cpu,
  Database,
  FileCode2,
  Layers,
  Layout,
  Sparkles,
  Terminal,
  Wrench,
  Zap,
} from "lucide-react";
import type { SkillFolderDefinition, SkillCategoryId } from "@/data/stack";

export function getSkillIcon(name: string, category?: string) {
  const key = name.toLowerCase();
  if (key.includes("react") || key.includes("next")) return Layers;
  if (
    key.includes("typescript") ||
    key.includes("java") ||
    key.includes("c/c++") ||
    key.includes("python")
  ) {
    return Code2;
  }
  if (
    key.includes("tailwind") ||
    key.includes("css") ||
    key.includes("streamlit")
  ) {
    return Layout;
  }
  if (key.includes("vite") || key.includes("gsap") || key.includes("framer")) {
    return Zap;
  }
  if (
    key.includes("pytorch") ||
    key.includes("onnx") ||
    key.includes("opencv") ||
    key.includes("tensor")
  ) {
    return Cpu;
  }
  if (
    key.includes("sql") ||
    key.includes("mongo") ||
    key.includes("redis") ||
    key.includes("postgres")
  ) {
    return Database;
  }
  if (
    key.includes("docker") ||
    key.includes("git") ||
    key.includes("linux")
  ) {
    return Terminal;
  }
  if (category?.toLowerCase().includes("ai")) return Sparkles;
  if (category?.toLowerCase().includes("tool")) return Wrench;
  return FileCode2;
}

const POP_OUT_PRESETS = [
  // Top row (3 tilted chips)
  { x: -78, y: -62, rotate: -4.5, z: 11 },
  { x: 0, y: -68, rotate: 1.5, z: 12 },
  { x: 78, y: -58, rotate: 4.0, z: 11 },
  // Middle row (3 slightly closer tilted chips)
  { x: -84, y: -22, rotate: -2.5, z: 13 },
  { x: -2, y: -26, rotate: 2.2, z: 14 },
  { x: 82, y: -20, rotate: -3.0, z: 13 },
] as const;

export function SkillDomainGlyph({
  category,
  className = "text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]",
  size = 18,
}: {
  category: Exclude<SkillCategoryId, "all">;
  className?: string;
  size?: number;
}) {
  switch (category) {
    case "languages":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M8 7L3 12L8 17M16 7L21 12L16 17M13.5 5L10.5 19"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "ai-ml":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <circle
            cx="6"
            cy="12"
            r="2.2"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <circle
            cx="18"
            cy="7"
            r="2.2"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <circle
            cx="18"
            cy="17"
            r="2.2"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path
            d="M8.1 11.1L15.9 7.8M8.1 12.9L15.9 16.2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "backend":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <rect
            x="4"
            y="4.5"
            width="16"
            height="6"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1.65"
          />
          <rect
            x="4"
            y="13.5"
            width="16"
            height="6"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1.65"
          />
          <circle cx="8" cy="7.5" r="0.9" fill="currentColor" />
          <circle cx="8" cy="16.5" r="0.9" fill="currentColor" />
        </svg>
      );
    case "frontend":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <rect
            x="3.5"
            y="4.5"
            width="17"
            height="15"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.65"
          />
          <path
            d="M3.5 9.5H20.5M9.5 9.5V19.5"
            stroke="currentColor"
            strokeWidth="1.65"
          />
        </svg>
      );
    case "tools":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M4.5 7.5L9.5 12L4.5 16.5M12 16.5H19.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="2.5"
            y="4"
            width="19"
            height="16"
            rx="2.5"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      );
  }
}

interface SkillFolderProps {
  folder: SkillFolderDefinition;
  isOpen: boolean;
  onToggle: () => void;
}

export function SkillFolder({ folder, isOpen, onToggle }: SkillFolderProps) {
  const [isHovered, setIsHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const popOutItems = folder.items.slice(0, 6);
  const remainingCount = Math.max(0, folder.items.length - popOutItems.length);

  const backColor =
    folder.id === "frontend"
      ? "#C29258"
      : folder.id === "backend"
        ? "#B34B24"
        : "#5E3224";

  // Back wall stays 100% stationary; only the front metallic flap hinges straight forward
  const flapRotateX = shouldReduceMotion
    ? 0
    : isOpen
      ? -24
      : isHovered
        ? -11
        : 0;

  const flapTranslateY = shouldReduceMotion
    ? 0
    : isOpen
      ? 6
      : isHovered
        ? 2
        : 0;

  return (
    <div className={`relative pt-14 ${isOpen ? "z-30" : "z-10"}`}>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={`folder-tray-${folder.id}`}
        onClick={onToggle}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{ perspective: 1100 }}
        className="group relative mx-auto block aspect-[276/163] w-full max-w-[360px] cursor-pointer rounded-[14px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--bg)]"
      >
        {/* Layer 1 (z-0): Stationary Folder Backing (Exact match to PNG tab silhouette: x=0..96, y=0..17; body y=18..162 in 276×163) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          {/* Top-left raised tab */}
          <div
            style={{ backgroundColor: backColor }}
            className="absolute left-0 top-0 h-[16%] w-[35.1%] rounded-t-[11px] dark:border-x dark:border-t dark:border-white/[0.1]"
          />
          {/* Main flat stationary back pocket */}
          <div
            style={{ backgroundColor: backColor }}
            className="absolute inset-x-0 bottom-0 top-[11%] rounded-[14px] shadow-[0_12px_26px_rgba(0,0,0,0.12)] dark:border dark:border-white/[0.1] dark:shadow-[0_16px_32px_rgba(0,0,0,0.48)]"
          />
        </div>

        {/* Layer 2 (z-10): Funky, Clean, Icon-Paired Pop-Out Chip Fan */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[calc(100%-34px)] z-10 flex items-end justify-center"
        >
          <AnimatePresence>
            {isOpen &&
              popOutItems.map((skill, index) => {
                const preset = POP_OUT_PRESETS[index] ?? {
                  x: 0,
                  y: -40,
                  rotate: 0,
                  z: 10,
                };
                const Icon = getSkillIcon(skill.name, skill.category);
                return (
                  <motion.span
                    key={skill.name}
                    initial={
                      shouldReduceMotion
                        ? { opacity: 0, x: preset.x, y: preset.y }
                        : { opacity: 0, x: 0, y: 28, scale: 0.72, rotate: 0 }
                    }
                    animate={{
                      opacity: 1,
                      x: preset.x,
                      y: preset.y,
                      scale: 1,
                      rotate: shouldReduceMotion ? 0 : preset.rotate,
                    }}
                    exit={
                      shouldReduceMotion
                        ? { opacity: 0, x: preset.x, y: preset.y }
                        : { opacity: 0, x: 0, y: 22, scale: 0.76, rotate: 0 }
                    }
                    transition={
                      shouldReduceMotion
                        ? { duration: 0.12 }
                        : {
                            type: "spring",
                            stiffness: 340,
                            damping: 22,
                            delay: index * 0.032,
                          }
                    }
                    style={{ zIndex: preset.z }}
                    className="absolute inline-flex items-center gap-1.5 whitespace-nowrap rounded-[10px] border border-[#5A3A22]/25 bg-white/95 px-2.5 py-1.5 font-sans text-[11px] font-medium text-[#1A1918] shadow-[0_8px_18px_rgba(0,0,0,0.12)] dark:border-[#DFD7CE]/25 dark:bg-[#1E1E24] dark:text-[#F6F6F4] dark:shadow-[0_10px_24px_rgba(0,0,0,0.55)]"
                  >
                    <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[5px] bg-[#DFD7CE]/60 text-[#5A3A22] dark:bg-[#F2E0C7]/90 dark:text-[#5A3A22]">
                      <Icon className="h-3 w-3" strokeWidth={2.2} />
                    </span>
                    <span>{skill.name}</span>
                  </motion.span>
                );
              })}

            {/* Centered "+N more" Badge resting right on the folder lip */}
            {isOpen && remainingCount > 0 && (
              <motion.span
                key="more-badge"
                initial={
                  shouldReduceMotion
                    ? { opacity: 0, y: 6 }
                    : { opacity: 0, y: 20, scale: 0.8 }
                }
                animate={{ opacity: 1, y: 6, scale: 1 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0, y: 6 }
                    : { opacity: 0, y: 16, scale: 0.8 }
                }
                transition={
                  shouldReduceMotion
                    ? { duration: 0.12 }
                    : {
                        type: "spring",
                        stiffness: 360,
                        damping: 24,
                        delay: 0.2,
                      }
                }
                className="absolute z-[15] inline-flex items-center whitespace-nowrap rounded-[9px] border border-[#5A3A22]/25 bg-white/95 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#5A3A22] shadow-[0_6px_14px_rgba(0,0,0,0.12)] dark:border-[#DFD7CE]/25 dark:bg-[#1E1E24] dark:text-[#F2E0C7]"
              >
                +{remainingCount} more
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Layer 3 (z-20): Hinged Front Metallic Flap (Only y=18..162 body hinges straight forward) */}
        <motion.div
          initial={false}
          animate={{
            rotateX: flapRotateX,
            y: flapTranslateY,
          }}
          transition={
            shouldReduceMotion
              ? { duration: 0.12 }
              : { type: "spring", stiffness: 280, damping: 24 }
          }
          style={{
            transformOrigin: "bottom center",
            transformPerspective: 1100,
            transformStyle: "preserve-3d",
          }}
          className="absolute inset-x-0 bottom-0 top-[11%] z-20 select-none"
        >
          {/* Clip out the PNG's baked top-left tab (y=0..17) & bottom padding (y=163..183) */}
          <div className="relative h-full w-full overflow-hidden rounded-[14px] shadow-[0_14px_26px_rgba(0,0,0,0.18)]">
            <Image
              src={folder.coverImage}
              alt={`${folder.title} folder`}
              width={276}
              height={184}
              priority
              unoptimized
              className="pointer-events-none absolute left-0 top-[-12.41%] h-[126.9%] w-full max-w-none select-none"
            />
          </div>

          {/* Plain text OPEN / CLOSE toggle baseline-aligned with baked-in folder label */}
          <span className="pointer-events-none absolute bottom-[14.5%] right-[6%] z-30 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase leading-none tracking-[0.1em] text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.55)] transition-colors duration-200 group-hover:text-white">
            <span>{isOpen ? "close" : "open"}</span>
            <span
              aria-hidden="true"
              className={`inline-block transition-transform duration-200 ${
                isOpen ? "rotate-180" : "group-hover:translate-y-0.5"
              }`}
            >
              ↓
            </span>
          </span>
        </motion.div>
      </button>
    </div>
  );
}
