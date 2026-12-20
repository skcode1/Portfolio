"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { FLAGSHIP_PROJECTS } from "@/data/projects";
import { applyThemePreference } from "@/components/ThemeToggle";

interface CommandItem {
  id: string;
  group: "Go to" | "Copy" | "Open" | "Switch";
  label: string;
  hint?: string;
  shortcut: string;
  keywords: string;
  action: () => void | Promise<void>;
}

const GROUP_ORDER: CommandItem["group"][] = ["Go to", "Copy", "Open", "Switch"];

function isEditableElement(el: Element | null): boolean {
  if (!el) return false;
  const tag = el.tagName.toLowerCase();
  if (tag === "input" || tag === "textarea" || tag === "select") {
    return true;
  }
  return (el as HTMLElement).isContentEditable === true;
}

export function CommandPalette() {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const router = useRouter();
  const pathname = usePathname();

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);

  const closeDialog = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  }, []);

  const openDialog = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
      setOpen(true);
      setQuery("");
      setActiveIndex(0);
      setFeedback(null);
      requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    }
  }, []);

  const navigateToSection = useCallback(
    (hash: string) => {
      closeDialog();
      if (pathname === "/") {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          window.history.replaceState(null, "", `#${hash}`);
          return;
        }
      }
      router.push(`/#${hash}`);
    },
    [closeDialog, pathname, router],
  );

  const navigateToCaseStudy = useCallback(
    (slug: string) => {
      closeDialog();
      router.push(`/projects/${slug}`);
    },
    [closeDialog, router],
  );

  const copyText = useCallback(
    async (text: string, label: string) => {
      try {
        await navigator.clipboard.writeText(text);
        setFeedback(`Copied ${label}`);
      } catch {
        setFeedback(`Copy failed for ${label}`);
      }
      setTimeout(() => {
        closeDialog();
      }, 450);
    },
    [closeDialog],
  );

  const openExternal = useCallback(
    (url: string) => {
      closeDialog();
      window.open(url, "_blank", "noopener,noreferrer");
    },
    [closeDialog],
  );

  const items = useMemo<CommandItem[]>(() => {
    const sectionItems: CommandItem[] = [
      {
        id: "go-home",
        group: "Go to",
        label: "Home",
        hint: "Intro & thesis",
        shortcut: "G H",
        keywords: "home top intro hero",
        action: () => navigateToSection("top"),
      },
      {
        id: "go-work",
        group: "Go to",
        label: "Projects",
        hint: "All notched-folder projects",
        shortcut: "G P",
        keywords: "work projects case studies clarify mariscope",
        action: () => {
          closeDialog();
          router.push("/projects");
        },
      },
      {
        id: "go-lab",
        group: "Go to",
        label: "Lab",
        hint: "Principles & technical stack",
        shortcut: "G L",
        keywords: "lab principles stack architecture",
        action: () => navigateToSection("lab"),
      },
      {
        id: "go-open-source",
        group: "Go to",
        label: "Open Source",
        hint: "Experience & repository archive",
        shortcut: "G O",
        keywords: "open source experience archive community",
        action: () => navigateToSection("open-source"),
      },
      {
        id: "go-about",
        group: "Go to",
        label: "About",
        hint: "Education & certifications",
        shortcut: "G A",
        keywords: "about bio education certifications srmist",
        action: () => navigateToSection("about"),
      },
      {
        id: "go-contact",
        group: "Go to",
        label: "Contact",
        hint: "Send message or copy email",
        shortcut: "G C",
        keywords: "contact email message form",
        action: () => navigateToSection("contact"),
      },
    ];

    const projectItems: CommandItem[] = FLAGSHIP_PROJECTS.map((project) => ({
      id: `go-case-${project.slug}`,
      group: "Go to",
      label: project.title,
      hint: `Case study ${project.number}`,
      shortcut: project.number,
      keywords: `${project.title} ${project.slug} ${project.tags.join(" ")}`,
      action: () => navigateToCaseStudy(project.slug),
    }));

    const copyItems: CommandItem[] = [
      {
        id: "copy-email",
        group: "Copy",
        label: PROFILE.email,
        hint: "Email address",
        shortcut: "C E",
        keywords: "copy email address gmail contact",
        action: () => copyText(PROFILE.email, "email"),
      },
      {
        id: "copy-pip-clarify",
        group: "Copy",
        label: PROFILE.installCommand,
        hint: "PyPI runtime package",
        shortcut: "C P",
        keywords: "copy pip install clarify-ai pypi",
        action: () => copyText(PROFILE.installCommand, "pip command"),
      },
      {
        id: "copy-pip-mcp",
        group: "Copy",
        label: PROFILE.mcpInstallCommand,
        hint: "PyPI FastMCP package",
        shortcut: "C M",
        keywords: "copy pip install clarify-ai-mcp fastmcp pypi",
        action: () => copyText(PROFILE.mcpInstallCommand, "MCP command"),
      },
    ];

    const openItems: CommandItem[] = [
      {
        id: "open-github",
        group: "Open",
        label: "GitHub",
        hint: "github.com/skcode1",
        shortcut: "O G",
        keywords: "open github skcode1 code",
        action: () => openExternal(PROFILE.links.github.href),
      },
      {
        id: "open-linkedin",
        group: "Open",
        label: "LinkedIn",
        hint: "linkedin.com/in/karsoumik",
        shortcut: "O L",
        keywords: "open linkedin karsoumik profile",
        action: () => openExternal(PROFILE.links.linkedin.href),
      },
      {
        id: "open-resume",
        group: "Open",
        label: "Resume (PDF)",
        hint: "Soumik_Kar_Resume.pdf",
        shortcut: "O R",
        keywords: "open resume pdf cv download",
        action: () => openExternal(PROFILE.resumePath),
      },
    ];

    const switchItems: CommandItem[] = [
      {
        id: "theme-dark",
        group: "Switch",
        label: "Theme: Dark",
        hint: "Obsidian graphite ground",
        shortcut: "T D",
        keywords: "theme dark night mode obsidian",
        action: () => {
          applyThemePreference("dark");
          closeDialog();
        },
      },
      {
        id: "theme-light",
        group: "Switch",
        label: "Theme: Light",
        hint: "Warm stone ground",
        shortcut: "T L",
        keywords: "theme light day mode stone",
        action: () => {
          applyThemePreference("light");
          closeDialog();
        },
      },
      {
        id: "theme-system",
        group: "Switch",
        label: "Theme: System",
        hint: "Match OS preference",
        shortcut: "T S",
        keywords: "theme system auto os",
        action: () => {
          applyThemePreference("system");
          closeDialog();
        },
      },
    ];

    return [
      ...sectionItems,
      ...projectItems,
      ...copyItems,
      ...openItems,
      ...switchItems,
    ];
  }, [
    closeDialog,
    copyText,
    navigateToCaseStudy,
    navigateToSection,
    openExternal,
    router,
  ]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint && item.hint.toLowerCase().includes(q)) ||
        item.keywords.toLowerCase().includes(q),
    );
  }, [items, query]);

  const groupedItems = useMemo(() => {
    const map = new Map<CommandItem["group"], CommandItem[]>();
    for (const g of GROUP_ORDER) {
      map.set(g, []);
    }
    for (const item of filteredItems) {
      map.get(item.group)?.push(item);
    }
    return GROUP_ORDER.map((group) => ({
      group,
      entries: map.get(group) ?? [],
    })).filter((g) => g.entries.length > 0);
  }, [filteredItems]);

  const flatVisibleItems = useMemo(
    () => groupedItems.flatMap((g) => g.entries),
    [groupedItems],
  );

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      const isCmdK =
        (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
      const isSlash =
        event.key === "/" &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        !isEditableElement(document.activeElement);

      if (isCmdK) {
        event.preventDefault();
        if (open) {
          closeDialog();
        } else {
          openDialog();
        }
        return;
      }

      if (isSlash && !open) {
        event.preventDefault();
        openDialog();
      }
    };

    const handleCustomOpen = () => {
      openDialog();
    };

    window.addEventListener("keydown", handleGlobalKeyDown);
    window.addEventListener("open-command-palette", handleCustomOpen);
    return () => {
      window.removeEventListener("keydown", handleGlobalKeyDown);
      window.removeEventListener("open-command-palette", handleCustomOpen);
    };
  }, [closeDialog, open, openDialog]);

  const handleDialogKeyDown = (
    event: React.KeyboardEvent<HTMLDialogElement>,
  ) => {
    if (flatVisibleItems.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % flatVisibleItems.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex(
        (prev) =>
          (prev - 1 + flatVisibleItems.length) % flatVisibleItems.length,
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      const target = flatVisibleItems[activeIndex];
      if (target) {
        void target.action();
      }
    }
  };

  useEffect(() => {
    const activeButton = listRef.current?.querySelector<HTMLElement>(
      `[data-cmd-index="${activeIndex}"]`,
    );
    activeButton?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  let runningIndex = -1;

  return (
    <dialog
      ref={dialogRef}
      aria-label="Command palette"
      onCancel={(event) => {
        event.preventDefault();
        closeDialog();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          closeDialog();
        }
      }}
      onKeyDown={handleDialogKeyDown}
      className="cmd-dialog m-auto w-[min(92vw,600px)] rounded-card border border-line bg-surface p-0 text-fg shadow-card"
    >
      <div className="flex items-center gap-3 border-b border-line px-4 py-3">
        <Search className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Jump to section, copy command, open link, switch theme..."
          aria-label="Search commands"
          className="w-full bg-transparent text-sm text-fg placeholder:text-muted focus:outline-none"
        />
        {feedback && (
          <span className="shrink-0 font-mono text-xs text-accent">
            {feedback}
          </span>
        )}
        <button
          type="button"
          onClick={closeDialog}
          aria-label="Close command palette"
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-tag border border-line bg-surface-2 text-muted transition-colors hover:text-fg"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      <div
        ref={listRef}
        role="listbox"
        aria-label="Available commands"
        className="max-h-[60vh] overflow-y-auto p-2"
      >
        {groupedItems.length === 0 ? (
          <div className="px-3 py-8 text-center text-sm text-muted">
            No matching commands for &ldquo;{query}&rdquo;.
          </div>
        ) : (
          groupedItems.map(({ group, entries }) => (
            <div key={group} className="mb-2 last:mb-0">
              <div className="type-mono-label px-3 py-1.5 text-muted">
                {group}
              </div>
              <div className="space-y-0.5">
                {entries.map((item) => {
                  runningIndex += 1;
                  const idx = runningIndex;
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      data-cmd-index={idx}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => void item.action()}
                      className={`flex w-full items-center justify-between gap-4 rounded-tag px-3 py-2 text-left text-sm transition-colors duration-100 ${
                        isActive
                          ? "bg-surface-hover text-fg"
                          : "text-fg/90 hover:bg-surface-2"
                      }`}
                    >
                      <div className="min-w-0">
                        <span
                          className={`font-medium ${
                            isActive ? "text-accent" : "text-fg"
                          }`}
                        >
                          {item.label}
                        </span>
                        {item.hint && (
                          <span className="ml-2 text-xs text-muted">
                            {item.hint}
                          </span>
                        )}
                      </div>
                      <kbd className="shrink-0 rounded border border-line bg-bg px-1.5 py-0.5 font-mono text-[11px] text-muted">
                        {item.shortcut}
                      </kbd>
                    </button>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>

      <div className="flex items-center justify-between border-t border-line px-4 py-2 font-mono text-[11px] text-muted">
        <span>↑↓ navigate · ↵ run</span>
        <span>ESC close</span>
      </div>
    </dialog>
  );
}

export function CommandPaletteTrigger({
  className = "",
}: {
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("open-command-palette"))}
      aria-label="Open command palette"
      className={`inline-flex items-center justify-center rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-1 font-mono text-[11px] leading-none text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)] ${className}`}
    >
      <kbd className="font-mono">⌘K</kbd>
    </button>
  );
}
