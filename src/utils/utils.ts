import { cn } from "@/lib/utils";

import type { UIState } from "../lib/types";

export function getStateButtonClass(activeState: UIState, state: UIState) {
  return cn(
    "font-mono text-[9px] sm:text-[10px] tracking-widest h-7 px-2.5 sm:px-3 rounded-md border transition-all whitespace-nowrap",
    activeState === state
      ? {
          success: "bg-emerald-950 border-emerald-800 text-emerald-400",
          loading: "bg-blue-950 border-blue-800 text-blue-400",
          error: "bg-red-950 border-red-900 text-red-400",
          empty: "bg-zinc-800 border-zinc-700 text-zinc-400",
          offline: "bg-amber-950 border-amber-800 text-amber-400",
        }[state]
      : "bg-transparent border-zinc-800 text-zinc-600 hover:text-zinc-400 hover:border-zinc-700",
  );
}

export function getStateSubtitle(state: UIState) {
  return {
    loading: "FETCHING DATA...",
    success: "APR 2026 · ALL INTEGRATIONS",
    error: "FAILED · CODE 503",
    empty: "NO DATA YET",
    offline: "CACHED · 23 MINS OLD",
  }[state];
}
