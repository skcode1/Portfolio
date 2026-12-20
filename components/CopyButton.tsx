"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyButtonProps {
  value: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
  iconOnly?: boolean;
  variant?: "default" | "tactile";
}

export function CopyButton({
  value,
  label = "Copy",
  copiedLabel = "Copied",
  className = "",
  iconOnly = false,
  variant = "default",
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = useCallback(async () => {
    let success = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = value;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        success = document.execCommand("copy");
        document.body.removeChild(textarea);
      } catch {
        success = false;
      }
    }

    if (success) {
      setCopied(true);
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      timerRef.current = setTimeout(() => {
        setCopied(false);
      }, 2000);
    }
  }, [value]);

  if (variant === "tactile") {
    return (
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? `${copiedLabel}: ${value}` : `Copy ${value}`}
        className={`tactile-amatic-pill group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 ${className}`}
      >
        <span aria-hidden="true" className="tactile-amatic-dot" />
        <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[var(--fg)]">
          {copied ? (
            <Check className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
          ) : (
            <Copy className="h-3.5 w-3.5 text-[var(--muted)]" aria-hidden="true" />
          )}
          <span>{copied ? copiedLabel : label}</span>
        </span>
        <span aria-hidden="true" className="tactile-amatic-dot" />
        <span className="sr-only" aria-live="polite">
          {copied ? `${copiedLabel} to clipboard` : ""}
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? `${copiedLabel}: ${value}` : `${label}: ${value}`}
      className={`inline-flex items-center justify-center gap-2 rounded-tag border border-line bg-surface-2 px-3 py-1.5 text-xs font-medium text-fg transition-colors duration-150 hover:border-line-strong hover:bg-surface-hover hover:text-accent ${className}`}
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
      ) : (
        <Copy className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
      )}
      {!iconOnly && (
        <span className="font-mono">{copied ? copiedLabel : label}</span>
      )}
      <span className="sr-only" aria-live="polite">
        {copied ? `${copiedLabel} to clipboard` : ""}
      </span>
    </button>
  );
}
