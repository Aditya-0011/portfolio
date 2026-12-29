"use client";

import { useState } from "react";
import { MessageSquareQuote } from "lucide-react";

import Quote from "@/components/pages/not-found/Quote";

export default function QuoteReveal() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="mt-4 flex flex-col items-center justify-center gap-4">
        <p className="text-base font-medium text-pretty text-white/70">
          Need a personal quote for searching this blog?
        </p>
        <button
          type="button"
          onClick={() => setCount((value) => value + 1)}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/10 bg-neutral-900 px-6 py-3 text-sm font-bold whitespace-nowrap text-white shadow-lg transition-[transform,border-color,background-color] duration-300 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none active:scale-[0.97]"
        >
          <MessageSquareQuote className="size-5" aria-hidden="true" />
          {count === 0 ? "Get My Quote" : "Get Another Quote"}
        </button>
      </div>
      <div
        aria-live="polite"
        className="relative -z-10 flex min-h-32 w-full items-center justify-center"
      >
        {count > 0 && <Quote key={count} />}
      </div>
    </>
  );
}
