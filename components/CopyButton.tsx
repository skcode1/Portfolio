"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyButtonProps {
  value: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
  iconOnly?: boolean;
}

export function CopyButton({
  value,
  label = "Copy",
  copiedLabel = "Copied",
  className = "",
  iconOnly = false,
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

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? `${copiedLabel}: ${value}` : `${label}: ${value}`}
      className={`inline-flex items-center justify-center gap-2 rounded-tag border border-line bg-surface-2 px-3 py-1.5 text-xs font-medium text-fg transition-colors duration-150 hover:border-line-strong hover:bg-surface-hover hover:text-accent ${className}`}
    >
      {copied ? (
        <Check
          width={14}
          height={14}
          className="h-3.5 w-3.5 shrink-0 text-accent"
          aria-hidden="true"
        />
      ) : (
        <Copy
          width={14}
          height={14}
          className="h-3.5 w-3.5 shrink-0 text-muted"
          aria-hidden="true"
        />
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
