import Link from "next/link";
import { BookOpen } from "lucide-react";

import QuoteReveal from "@/components/pages/not-found/QuoteReveal";

export default function BlogNotFound() {
  return (
    <div className="relative isolate mx-auto flex min-h-[70vh] max-w-4xl flex-col items-center justify-center gap-6 px-4 py-16 text-center">
      <title>Blog Not Found | Aditya Punmiya</title>
      <p className="bg-linear-to-r from-rose-500 to-rose-300 bg-clip-text text-7xl font-extrabold tracking-tighter text-transparent sm:text-9xl">
        404
      </p>
      <h1 className="text-2xl font-bold tracking-tight text-balance text-white sm:text-3xl">
        This Crime Was Never Committed
      </h1>
      <p className="max-w-lg text-base/relaxed text-pretty text-white/70">
        There&apos;s no article here. Either the link is wrong, or I came to my
        senses before writing it. My record suggests the link.
      </p>
      <Link
        href="/blogs"
        className="inline-flex items-center justify-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-6 py-3 text-sm font-bold whitespace-nowrap text-rose-400 shadow-lg transition-[transform,border-color,background-color] duration-300 hover:-translate-y-0.5 hover:border-rose-500/50 hover:bg-rose-500/20 focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none active:scale-[0.97]"
      >
        <BookOpen className="size-5" aria-hidden="true" />
        See the Real Crimes
      </Link>
      <QuoteReveal />
    </div>
  );
}
