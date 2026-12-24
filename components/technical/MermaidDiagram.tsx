"use client";

import { useEffect, useId, useState } from "react";
import { Check, Code2, Copy, Eye } from "lucide-react";

interface MermaidDiagramProps {
  title: string;
  caption?: string;
  kind: "flowchart" | "sequenceDiagram" | "erDiagram";
  code: string;
}

function useDocumentTheme(): "light" | "dark" {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const readTheme = (): "light" | "dark" => {
      return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    };

    setTheme(readTheme());

    const observer = new MutationObserver(() => {
      setTheme(readTheme());
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const onThemeEvent = () => setTheme(readTheme());
    window.addEventListener("theme-change", onThemeEvent);

    return () => {
      observer.disconnect();
      window.removeEventListener("theme-change", onThemeEvent);
    };
  }, []);

  return theme;
}

export function MermaidDiagram({ title, caption, kind, code }: MermaidDiagramProps) {
  const theme = useDocumentTheme();
  const reactId = useId().replace(/:/g, "");
  const [svg, setSvg] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [showSource, setShowSource] = useState(false);
  const [draftCode, setDraftCode] = useState(code);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setDraftCode(code);
  }, [code]);

  useEffect(() => {
    let cancelled = false;

    async function render() {
      try {
        const mermaidModule = await import("mermaid");
        const mermaid = mermaidModule.default;
        const isDark = theme === "dark";

        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "loose",
          theme: isDark ? "dark" : "neutral",
          fontFamily: "var(--font-inter), ui-sans-serif, system-ui, sans-serif",
          themeVariables: isDark
            ? {
                background: "#111113",
                primaryColor: "#18181b",
                primaryTextColor: "#fafafa",
                primaryBorderColor: "#3f3f46",
                lineColor: "#a1a1aa",
                secondaryColor: "#18181b",
                tertiaryColor: "#202024",
                noteBkgColor: "#18181b",
                noteTextColor: "#fafafa",
                actorBkg: "#18181b",
                actorBorder: "#71717a",
                actorTextColor: "#fafafa",
                signalColor: "#d4d4d8",
                signalTextColor: "#fafafa",
              }
            : {
                background: "#f7f6f2",
                primaryColor: "#ecebe6",
                primaryTextColor: "#1f2227",
                primaryBorderColor: "#5a3a22",
                lineColor: "#525763",
                secondaryColor: "#e2e0d8",
                tertiaryColor: "#ecebe6",
                noteBkgColor: "#ecebe6",
                noteTextColor: "#1f2227",
                actorBkg: "#ffffff",
                actorBorder: "#525763",
                actorTextColor: "#1f2227",
                signalColor: "#2a2d34",
                signalTextColor: "#1f2227",
              },
          flowchart: {
            curve: "basis",
            padding: 14,
          },
          sequence: {
            useMaxWidth: true,
            actorMargin: 36,
            messageMargin: 28,
          },
        });

        const renderId = `mmd-${reactId}-${theme}-${Date.now()}`;
        const { svg: renderedSvg } = await mermaid.render(renderId, draftCode);
        if (!cancelled) {
          setSvg(renderedSvg);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to render diagram.");
        }
      }
    }

    render();

    return () => {
      cancelled = true;
    };
  }, [draftCode, theme, reactId]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(draftCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="flex flex-col overflow-hidden rounded-[12px] border border-[var(--line)] bg-[var(--surface)]">
      {/* Diagram Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] px-4 py-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="rounded-[4px] border border-[var(--line-strong)] bg-[var(--surface-2)] px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted)]">
              {kind}
            </span>
            <h4 className="truncate font-sans text-[16px] font-semibold text-[var(--fg)]">
              {title}
            </h4>
          </div>
          {caption && (
            <p className="mt-0.5 text-xs text-[var(--muted)]">{caption}</p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowSource((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-[6px] border border-[var(--line-strong)] bg-[var(--bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--fg)] transition-colors hover:bg-[var(--surface-hover)]"
          >
            {showSource ? (
              <>
                <Eye className="h-3.5 w-3.5" /> Diagram
              </>
            ) : (
              <>
                <Code2 className="h-3.5 w-3.5" /> Source
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-[6px] border border-[var(--line-strong)] bg-[var(--bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--fg)] transition-colors hover:bg-[var(--surface-hover)]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#0D9488] dark:text-[#2DD4BF]" /> Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" /> Copy
              </>
            )}
          </button>
        </div>
      </div>

      {/* Rendered SVG or Raw Editable Source */}
      {showSource ? (
        <div className="p-4">
          <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--muted)]">
            Editable Mermaid Source (updates live)
          </label>
          <textarea
            value={draftCode}
            onChange={(e) => setDraftCode(e.target.value)}
            rows={14}
            spellCheck={false}
            className="w-full resize-y rounded-[8px] border border-[var(--line-strong)] bg-[var(--bg)] p-3 font-mono text-xs leading-relaxed text-[var(--fg)] focus:border-[var(--accent)] focus:outline-none"
          />
          {draftCode !== code && (
            <button
              type="button"
              onClick={() => setDraftCode(code)}
              className="mt-2 font-mono text-[11px] text-[var(--accent)] hover:underline"
            >
              Reset to original diagram
            </button>
          )}
        </div>
      ) : error ? (
        <div className="p-4">
          <div className="rounded-[8px] border border-[#DC2626]/40 bg-[#DC2626]/10 p-3 font-mono text-xs text-[#DC2626] dark:border-[#F87171]/40 dark:bg-[#F87171]/10 dark:text-[#F87171]">
            Mermaid syntax error: {error}
          </div>
        </div>
      ) : (
        <div className="overflow-x-auto bg-[var(--surface)] p-4 sm:p-5">
          <div
            className="flex min-w-[540px] justify-center [&_svg]:h-auto [&_svg]:max-w-full"
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        </div>
      )}
    </div>
  );
}
