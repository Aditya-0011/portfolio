"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import { usePathname } from "next/navigation";

type Stage = "asking" | "loading" | "printed" | "exposed";

const DISCONNECTED = ["The machines hung up.", "Consider yourself lucky."];
const TYPING_PAUSE_MS = 1500;

function Prompt() {
  return (
    <>
      <span className="text-emerald-400">visitor@gateway</span>
      <span className="text-white/50">:~$ </span>
    </>
  );
}

async function fetchQuote(): Promise<string[]> {
  try {
    const res = await fetch("/api/quote");
    if (!res.ok) return DISCONNECTED;
    const data = await res.json();
    return Array.isArray(data.quote) ? data.quote : DISCONNECTED;
  } catch {
    return DISCONNECTED;
  }
}

export default function Terminal() {
  const pathname = usePathname();
  const [stage, setStage] = useState<Stage>("asking");
  const [quote, setQuote] = useState<string[]>([]);
  const [typed, setTyped] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const open = async () => {
    if (stage !== "asking") return;
    setStage("loading");
    setQuote(await fetchQuote());
    setStage("printed");
  };

  const onKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (event.key.toLowerCase() !== "y") return;
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (stage !== "asking") return;
    event.preventDefault();
    void open();
  });

  useEffect(() => {
    const listener = (event: KeyboardEvent) => onKeyDown(event);
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, []);

  useEffect(() => {
    if (stage === "printed") inputRef.current?.focus({ preventScroll: true });
  }, [stage]);

  useEffect(() => {
    if (stage !== "printed" || !typed) return;
    const timer = setTimeout(() => setStage("exposed"), TYPING_PAUSE_MS);
    return () => clearTimeout(timer);
  }, [stage, typed]);

  if (stage === "exposed") {
    const command = typed.trim();
    return (
      <div
        role="status"
        className="flex min-h-86 w-full max-w-lg flex-col items-center justify-center gap-3 sm:min-h-80"
      >
        <h2 className="text-xl font-bold tracking-tight text-balance text-white sm:text-2xl">
          It&apos;s Not an Actual Terminal
        </h2>
        <p className="text-base/relaxed text-pretty wrap-anywhere text-white/70">
          {command ? (
            <>
              You really typed{" "}
              <span className="text-rose-400">&ldquo;{command}&rdquo;</span>{" "}
              into a rectangle with three colored dots.
            </>
          ) : (
            <>
              You really pressed Enter on a rectangle with three colored dots.
            </>
          )}{" "}
          Here&apos;s some normal text for you instead. It doesn&apos;t run
          commands either, but at least it never pretended to.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl overflow-hidden rounded-xl border border-white/10 bg-neutral-900/60 text-left shadow-2xl">
      <div className="grid h-10 grid-cols-[3.25rem_1fr_3.25rem] items-center border-b border-white/10 bg-white/5 px-4">
        <div className="flex gap-2" aria-hidden="true">
          <span className="size-3 rounded-full bg-red-500" />
          <span className="size-3 rounded-full bg-amber-400" />
          <span className="size-3 rounded-full bg-green-500" />
        </div>
        <p className="text-center text-xs text-white/50">visitor@gateway: ~</p>
      </div>
      <div className="flex min-h-76 flex-col gap-5 p-4 font-mono text-[0.8125rem]/5 wrap-anywhere text-white/85 sm:min-h-70 sm:text-sm/5">
        <div>
          <p className="line-clamp-2">
            <Prompt />
            curl {pathname}
          </p>
          <p className="text-rose-400">404 Not Found</p>
        </div>
        <div>
          <p>My machines want to say something about this request.</p>
          <button
            type="button"
            onClick={() => void open()}
            disabled={stage !== "asking"}
            className="group block w-full rounded-sm text-left focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none enabled:cursor-pointer"
          >
            <span className="text-rose-400 transition-colors group-enabled:group-hover:text-white">
              Open at your own risk?
            </span>{" "}
            <span className="text-white/50">[y/N]</span>{" "}
            {stage === "asking" ? (
              <span
                aria-hidden="true"
                className="inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-white/85 motion-reduce:animate-none"
              />
            ) : (
              "y"
            )}
          </button>
        </div>
        <div role="status" className="empty:hidden">
          {stage === "printed" && quote.map((line) => <p key={line}>{line}</p>)}
        </div>
        {stage === "printed" && (
          <form
            className="flex items-center"
            onSubmit={(event) => {
              event.preventDefault();
              setStage("exposed");
            }}
          >
            <span className="shrink-0 whitespace-pre">
              <Prompt />
            </span>
            <input
              ref={inputRef}
              value={typed}
              onChange={(event) => setTyped(event.target.value)}
              maxLength={60}
              aria-label="Terminal command"
              autoComplete="off"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              className="h-5 min-w-0 flex-1 border-0 bg-transparent p-0 font-mono text-base/5 text-white/85 caret-white focus:ring-0 focus:outline-none sm:text-sm/5"
            />
          </form>
        )}
      </div>
    </div>
  );
}
