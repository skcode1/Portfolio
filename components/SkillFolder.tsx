"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { SkillFolderDefinition, SkillCategoryId } from "@/data/stack";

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

const FAN_ROTATIONS = [-6, 0, 6, -4, 3, -3] as const;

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

  const flapRotateX = shouldReduceMotion
    ? 0
    : isOpen
      ? -32
      : isHovered
        ? -14
        : 0;
  const flapTranslateY = shouldReduceMotion ? 0 : isOpen ? 8 : 0;

  return (
    <div className="relative pt-16">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={`folder-tray-${folder.id}`}
        onClick={onToggle}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group relative block h-[215px] w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--bg)] rounded-[18px]"
      >
        {/* Layer 1 (z-0): Back Folder Wall + Raised Left Tab */}
        <div aria-hidden="true" className="absolute inset-0 z-0">
          {/* Top-left folder tab */}
          <div
            style={{ backgroundColor: folder.backPocketColor }}
            className="absolute -top-4 left-0 h-7 w-[112px] rounded-t-[12px] dark:border-x dark:border-t dark:border-white/[0.12]"
          />
          {/* Back pocket body */}
          <div
            style={{ backgroundColor: folder.backPocketColor }}
            className="absolute inset-0 rounded-[18px] shadow-[0_14px_30px_rgba(0,0,0,0.08)] dark:border dark:border-white/[0.12] dark:shadow-[0_18px_36px_rgba(0,0,0,0.45)]"
          />
        </div>

        {/* Layer 2 (z-10): Pop-Out Skill Badges Container */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-2 bottom-[calc(100%-34px)] z-10 flex flex-wrap items-end justify-center gap-1.5 pb-1"
        >
          {/* Subtle peeking paper tabs inside closed folder lip */}
          <div
            className={`absolute inset-x-5 -bottom-4 flex items-end justify-center gap-2 transition-all duration-200 ${
              isOpen
                ? "opacity-0"
                : isHovered
                  ? "-translate-y-2 opacity-100"
                  : "-translate-y-0.5 opacity-90"
            }`}
          >
            <span className="h-5 w-16 rounded-t-[8px] border border-[var(--line)] bg-[var(--surface)]/90 shadow-sm" />
            <span className="h-6 w-20 rounded-t-[8px] border border-[var(--line)] bg-[var(--surface)] shadow-sm" />
            <span className="h-5 w-14 rounded-t-[8px] border border-[var(--line)] bg-[var(--surface)]/90 shadow-sm" />
          </div>

          {popOutItems.map((skill, index) => {
            const fanRotate = shouldReduceMotion
              ? 0
              : FAN_ROTATIONS[index % FAN_ROTATIONS.length];
            const closedY = shouldReduceMotion ? 0 : 28;
            const openY = shouldReduceMotion ? 0 : -4 - (index % 3) * 4;

            return (
              <motion.span
                key={skill.name}
                initial={false}
                animate={
                  isOpen
                    ? {
                        opacity: 1,
                        y: openY,
                        scale: 1,
                        rotate: fanRotate,
                      }
                    : {
                        opacity: 0,
                        y: closedY,
                        scale: 0.78,
                        rotate: 0,
                      }
                }
                transition={
                  shouldReduceMotion
                    ? { duration: 0.12 }
                    : {
                        type: "spring",
                        stiffness: 340,
                        damping: 22,
                        delay: isOpen ? index * 0.035 : 0,
                      }
                }
                className="flex items-center gap-1.5 whitespace-nowrap rounded-[12px] border border-[var(--line-strong)] bg-[var(--surface)] px-3 py-1.5 text-[12px] font-medium text-[var(--fg)] shadow-[0_10px_24px_rgba(0,0,0,0.16)]"
              >
                <SkillDomainGlyph
                  category={skill.category}
                  size={13}
                  className="shrink-0 text-[var(--accent)]"
                />
                <span>{skill.name}</span>
              </motion.span>
            );
          })}

          {remainingCount > 0 && (
            <motion.span
              initial={false}
              animate={
                isOpen
                  ? {
                      opacity: 1,
                      y: shouldReduceMotion ? 0 : -6,
                      scale: 1,
                      rotate: shouldReduceMotion ? 0 : 2,
                    }
                  : {
                      opacity: 0,
                      y: shouldReduceMotion ? 0 : 28,
                      scale: 0.78,
                      rotate: 0,
                    }
              }
              transition={
                shouldReduceMotion
                  ? { duration: 0.12 }
                  : {
                      type: "spring",
                      stiffness: 340,
                      damping: 22,
                      delay: isOpen ? popOutItems.length * 0.035 : 0,
                    }
              }
              className="whitespace-nowrap rounded-[12px] border border-[var(--line-strong)] bg-[var(--grid-surface)] px-2.5 py-1.5 font-mono text-[11px] font-medium text-[var(--fg)] shadow-[0_10px_24px_rgba(0,0,0,0.14)]"
            >
              +{remainingCount} more
            </motion.span>
          )}
        </div>

        {/* Layer 3 (z-20): 3D Perspective Front Folder Flap */}
        <motion.div
          initial={false}
          animate={{
            rotateX: flapRotateX,
            y: flapTranslateY,
          }}
          transition={
            shouldReduceMotion
              ? { duration: 0.12 }
              : { type: "spring", stiffness: 320, damping: 26 }
          }
          style={{
            transformOrigin: "bottom center",
            transformPerspective: 900,
            background: folder.flapGradient,
            color: folder.inkColor,
          }}
          className="relative z-20 flex h-full w-full flex-col justify-between rounded-[18px] p-6 shadow-[0_6px_18px_rgba(0,0,0,0.12)] dark:border dark:border-white/[0.12]"
        >
          {/* Top Row: Folder Index + Item Count */}
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs font-medium tracking-[0.08em] opacity-80 tabular-nums">
              {folder.index}
            </span>
            <span
              style={{
                borderColor:
                  folder.id === "frontend"
                    ? "rgba(31, 34, 39, 0.28)"
                    : "rgba(255, 255, 255, 0.28)",
              }}
              className="rounded-full border px-2.5 py-0.5 font-mono text-[11px] opacity-90 tabular-nums"
            >
              {folder.countLabel}
            </span>
          </div>

          {/* Bottom Row: Bold Folder Title + Toggle Hint Pill */}
          <div className="mt-auto flex items-end justify-between gap-3 pt-4">
            <h3 className="font-sans text-[20px] sm:text-[22px] font-bold uppercase leading-none tracking-[0.02em] pb-1.5 text-white">
              {folder.title}
            </h3>

            <span
              style={{
                backgroundColor:
                  folder.id === "frontend"
                    ? "rgba(255, 255, 255, 0.22)"
                    : folder.id === "backend"
                      ? "rgba(255, 255, 255, 0.22)"
                      : "rgba(246, 242, 238, 0.16)",
                color: "#FFFFFF",
              }}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 font-mono text-[11px] font-bold uppercase leading-none tracking-[0.04em] transition-transform duration-200 group-hover:scale-[1.03]"
            >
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
          </div>
        </motion.div>
      </button>
    </div>
  );
}
