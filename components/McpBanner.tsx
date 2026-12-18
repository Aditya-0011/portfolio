"use client";

import { useState, useSyncExternalStore } from "react";
import { Check, Copy, X } from "lucide-react";

const STORAGE_KEY = "mcp-banner-dismissed";
const CHANGE_EVENT = "mcp-banner-change";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function isDismissed(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function dismiss() {
  try {
    localStorage.setItem(STORAGE_KEY, "1");
  } catch {
    return;
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export default function McpBanner({ url }: { url: string }) {
  const dismissed = useSyncExternalStore(subscribe, isDismissed, () => false);
  const [copied, setCopied] = useState(false);

  if (dismissed) return null;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <aside
      aria-label="MCP server"
      className="border-b border-white/10 bg-neutral-950 text-sm text-white/80"
    >
      <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-2 sm:px-6 lg:px-8">
        <p className="flex min-w-0 flex-1 items-center gap-2 md:justify-center">
          <span className="min-w-0 text-xs text-balance sm:text-sm md:shrink-0">
            Too lazy to scroll? Ask your AI.
          </span>
          <span className="hidden min-w-0 items-center gap-1 whitespace-nowrap md:flex">
            <span className="text-white/60">Add</span>
            <code
              translate="no"
              className="truncate rounded bg-white/5 px-1.5 py-0.5 font-mono text-xs text-blue-300"
            >
              {url}
            </code>
            <span className="text-white/60">as an MCP server.</span>
          </span>
        </p>
        <button
          type="button"
          onClick={() => void copy()}
          aria-label={copied ? "MCP Server URL Copied" : "Copy MCP Server URL"}
          title={copied ? "Copied" : "Copy URL"}
          className="flex shrink-0 items-center gap-1.5 rounded-md p-1.5 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
        >
          {copied ? (
            <Check className="size-4 text-emerald-400" aria-hidden="true" />
          ) : (
            <Copy className="size-4" aria-hidden="true" />
          )}
          <span className="text-xs whitespace-nowrap md:hidden">
            {copied ? "Copied" : "Copy MCP URL"}
          </span>
        </button>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss"
          title="Dismiss"
          className="shrink-0 rounded-md p-1.5 text-white/50 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}
