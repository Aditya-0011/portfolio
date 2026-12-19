"use client";

import { AlertTriangle } from "lucide-react";

type ErrorStateProps = {
  content: string;
  children?: React.ReactNode;
};

export function ErrorState({ content, children }: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="mx-auto flex w-full max-w-lg flex-col items-center justify-center gap-8 rounded-2xl border border-white/5 bg-neutral-900/40 p-8 shadow-2xl backdrop-blur-xl sm:p-12"
    >
      <div className="flex size-20 items-center justify-center rounded-full bg-red-500/10 shadow-[0_0_30px_-10px_rgba(239,68,68,0.3)] ring-1 ring-red-500/20">
        <AlertTriangle className="size-10 text-red-500" aria-hidden="true" />
      </div>

      <div className="space-y-3 text-center">
        <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
          Unable to load {content}
        </h3>
        <p className="mx-auto max-w-sm text-sm/relaxed font-medium text-white/50 sm:text-base/relaxed">
          An error occurred while fetching the data. Please try again later or
          contact me if the issue persists.
        </p>
      </div>
      {children}
    </div>
  );
}
