"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";

interface AboutFolderItem {
  id: string;
  title: string;
  coverImage: string;
  backColor: string;
  paperImage: string;
  paperAspect: string;
  paperWidth: number;
  paperHeight: number;
}

const ABOUT_FOLDERS: AboutFolderItem[] = [
  {
    id: "soumik",
    title: "SOUMIK KAR",
    coverImage: "/images/Group 3016526.png",
    backColor: "#C29258",
    paperImage: "/images/Soumik Kar Student Profile Notebook Page.png",
    paperAspect: "aspect-[3/2]",
    paperWidth: 1536,
    paperHeight: 1024,
  },
  {
    id: "team-projects",
    title: "TEAM PROJECTS",
    coverImage: "/images/Group 3016525.png",
    backColor: "#B34B24",
    paperImage: "/images/Handwritten Notebook Project Portfolio.png",
    paperAspect: "aspect-[2/3]",
    paperWidth: 1024,
    paperHeight: 1536,
  },
  {
    id: "ongoing",
    title: "PACKAGES AND ONGOING",
    coverImage: "/images/Group 3016524.png",
    backColor: "#260B05",
    paperImage: "/images/Ongoing AI Projects Notebook Page.png",
    paperAspect: "aspect-[2/3]",
    paperWidth: 1024,
    paperHeight: 1536,
  },
];

export function AboutFolders() {
  const shouldReduceMotion = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [lightboxItem, setLightboxItem] = useState<AboutFolderItem | null>(
    null
  );
  const rowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (lightboxItem) {
          setLightboxItem(null);
        } else if (openId) {
          setOpenId(null);
        }
      }
    };

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (lightboxItem) return;
      const target = event.target as Node | null;
      if (openId && rowRef.current && target && !rowRef.current.contains(target)) {
        setOpenId(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, [openId, lightboxItem]);

  return (
    <>
      <div
        ref={rowRef}
        className="mt-12 grid grid-cols-1 gap-10 pt-24 md:grid-cols-3 md:gap-7 lg:gap-9"
      >
        {ABOUT_FOLDERS.map((folder) => {
          const isOpen = openId === folder.id;
          const isHovered = hoveredId === folder.id;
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
            <div
              key={folder.id}
              onMouseEnter={() => setHoveredId(folder.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{ perspective: 1100 }}
              className={`relative mx-auto aspect-[385/188] w-full max-w-[385px] ${
                isOpen ? "z-30" : "z-10"
              }`}
            >
              {/* Stationary Back Folder Wall (inset bottom slightly to match PNG's transparent margin) */}
              <div
                aria-hidden="true"
                style={{ backgroundColor: folder.backColor }}
                className="pointer-events-none absolute inset-x-0 bottom-[7%] top-0 z-0 rounded-[18px] shadow-[0_12px_26px_rgba(0,0,0,0.12)] dark:border dark:border-white/[0.1] dark:shadow-[0_16px_32px_rgba(0,0,0,0.48)]"
              />

              {/* Popping-Out Handwritten Notebook Paper (Sibling button so clicking opens Lightbox validly) */}
              <AnimatePresence>
                {isOpen && (
                  <motion.button
                    type="button"
                    aria-label={`Open full preview of ${folder.title} notebook page`}
                    initial={
                      shouldReduceMotion
                        ? { opacity: 0, y: -96 }
                        : { opacity: 0, y: 36, scale: 0.86, rotate: -2 }
                    }
                    animate={{
                      opacity: 1,
                      y: shouldReduceMotion ? -96 : -108,
                      scale: 1,
                      rotate: shouldReduceMotion ? 0 : -1,
                    }}
                    exit={
                      shouldReduceMotion
                        ? { opacity: 0, y: -96 }
                        : { opacity: 0, y: 28, scale: 0.88, rotate: 0 }
                    }
                    transition={
                      shouldReduceMotion
                        ? { duration: 0.14 }
                        : { type: "spring", stiffness: 280, damping: 22 }
                    }
                    onClick={() => setLightboxItem(folder)}
                    className={`absolute inset-x-[12%] top-0 z-20 ${folder.paperAspect} max-h-[210px] cursor-zoom-in overflow-hidden rounded-[10px] border border-black/15 bg-white shadow-[0_18px_36px_rgba(0,0,0,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]`}
                  >
                    <Image
                      src={folder.paperImage}
                      alt={`${folder.title} notebook page`}
                      fill
                      unoptimized
                      className="object-cover object-top"
                    />
                  </motion.button>
                )}
              </AnimatePresence>

              {/* Hinged Front Flap Toggle Button (Opens straight forward toward user) */}
              <button
                type="button"
                aria-expanded={isOpen}
                aria-label={`${folder.title} notebook folder — ${isOpen ? "close" : "open"}`}
                onClick={() => setOpenId(isOpen ? null : folder.id)}
                className="relative z-30 block h-full w-full cursor-pointer rounded-[18px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--bg)]"
              >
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
                  className="relative h-full w-full select-none"
                >
                  <Image
                    src={folder.coverImage}
                    alt={folder.title}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-contain object-top"
                  />
                </motion.div>
              </button>
            </div>
          );
        })}
      </div>

      {/* Full-Screen Readable Notebook Lightbox */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${lightboxItem.title} notebook page`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-[780px] overflow-auto rounded-[16px] bg-white p-2 shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setLightboxItem(null)}
                className="sticky right-2 top-2 z-10 float-right flex h-8 w-8 items-center justify-center rounded-full bg-black/75 text-white transition-colors hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="h-4 w-4" />
              </button>
              <Image
                src={lightboxItem.paperImage}
                alt={`${lightboxItem.title} notebook page preview`}
                width={lightboxItem.paperWidth}
                height={lightboxItem.paperHeight}
                unoptimized
                className="h-auto w-full rounded-[10px]"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
