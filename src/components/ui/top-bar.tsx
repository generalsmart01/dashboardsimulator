import { Menu, Moon, Sun, X } from "lucide-react";

import { cn } from "@/lib/utils";

import { DEFAULT_BRANDING, DEFAULT_STATE_LABELS, UI_STATES } from "../../lib/constants";
import { getStateButtonClass } from "../../utils/utils";
import type { DashboardBranding, ThemeMode, UIState } from "../../lib/types";

export function TopBar({
  activeState,
  isRetrying,
  theme,
  isSidebarOpen,
  branding,
  stateLabels,
  enabledStates = UI_STATES,
  onStateChange,
  onThemeToggle,
  onSidebarToggle,
}: {
  activeState: UIState;
  isRetrying: boolean;
  theme: ThemeMode;
  isSidebarOpen: boolean;
  branding?: Partial<DashboardBranding>;
  stateLabels?: Partial<Record<UIState, string>>;
  enabledStates?: UIState[];
  onStateChange: (state: UIState) => void;
  onThemeToggle: () => void;
  onSidebarToggle: () => void;
}) {
  const isLight = theme === "light";
  const resolvedBranding = { ...DEFAULT_BRANDING, ...branding };
  const resolvedStateLabels = { ...DEFAULT_STATE_LABELS, ...stateLabels };

  return (
    <header
      className={cn(
        "flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between px-3 sm:px-5 py-3 border-b flex-shrink-0",
        isLight ? "bg-white border-zinc-200" : "bg-[#0c1018] border-zinc-900",
      )}
    >
      <div className="flex items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onSidebarToggle}
            className={cn(
              "inline-flex lg:hidden h-7 w-7 items-center justify-center rounded-md border",
              isLight ? "border-zinc-300 text-zinc-600 hover:bg-zinc-100" : "border-zinc-800 text-zinc-400 hover:bg-zinc-900",
            )}
            aria-label={isSidebarOpen ? "Close menu" : "Open menu"}
          >
            {isSidebarOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
          </button>
          <div className="w-7 h-7 bg-blue-500 rounded-md flex items-center justify-center font-mono text-[10px] font-bold text-white">
            {resolvedBranding.initials}
          </div>
          <span className={cn("text-sm font-bold tracking-tight", isLight ? "text-zinc-900" : "text-zinc-100")}>{resolvedBranding.name}</span>
          {resolvedBranding.version && (
            <span
              className={cn(
                "font-mono text-[9px] border px-1.5 py-0.5 rounded",
                isLight ? "text-zinc-500 border-zinc-300" : "text-zinc-700 border-zinc-800",
              )}
            >
              {resolvedBranding.version}
            </span>
          )}
        </div>
        
        <button
          className={cn(
            "ml-2 h-7 px-2.5 rounded-md border inline-flex items-center gap-1.5 text-[10px] font-mono tracking-widest",
            isLight ? "border-zinc-300 text-zinc-600 hover:bg-zinc-100" : "border-zinc-800 text-zinc-400 hover:bg-zinc-900",
          )}
          onClick={onThemeToggle}
          type="button"
        >
          {isLight ? <Moon className="w-3 h-3" /> : <Sun className="w-3 h-3" />}
          {isLight ? "" : ""}
        </button>
      </div>

      <div className="flex gap-1.5 items-center flex-wrap">
        {enabledStates.map((state) => (
          <button
            key={state}
            className={getStateButtonClass(activeState, state)}
            onClick={() => onStateChange(state)}
            disabled={isRetrying}
          >
            {resolvedStateLabels[state].toUpperCase()}
          </button>
        ))}
      </div>
    </header>
  );
}
