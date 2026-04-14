import { cn } from "@/lib/utils";

import { DEFAULT_NAV_ITEMS, DEFAULT_NAV_SETTINGS } from "../../lib/constants";
import type { SidebarNavItem, ThemeMode } from "../../lib/types";

export function Sidebar({
  theme,
  className,
  mainLabel = "Main",
  configLabel = "Config",
  mainItems = DEFAULT_NAV_ITEMS,
  configItems = DEFAULT_NAV_SETTINGS,
  onNavigate,
}: {
  theme: ThemeMode;
  className?: string;
  mainLabel?: string;
  configLabel?: string;
  mainItems?: SidebarNavItem[];
  configItems?: SidebarNavItem[];
  onNavigate?: () => void;
}) {
  const isLight = theme === "light";

  return (
    <aside
      className={cn(
        "w-full lg:w-[200px] border-b lg:border-b-0 lg:border-r py-3 lg:py-4 flex-shrink-0 overflow-x-auto lg:overflow-y-auto",
        isLight ? "bg-white border-zinc-200" : "bg-[#0c1018] border-zinc-900",
        className,
      )}
    >
      <p className={cn("block font-mono text-[9px] text-left tracking-[0.12em] uppercase px-4 pb-1.5", isLight ? "text-zinc-400" : "text-zinc-800")}>
        {mainLabel}
      </p>
      <div className="flex-col gap-1 px-2 lg:px-0 min-w-max">
        {mainItems.map(({ icon: Icon, label, active }) => (
          <div
            key={label}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-2.5 px-3 lg:px-4 py-2 text-xs cursor-pointer border-l-0 lg:border-l-2 rounded-md lg:rounded-none transition-all whitespace-nowrap",
              active
                ? isLight
                  ? "text-blue-700 border-blue-500 bg-blue-50"
                  : "text-blue-300 border-blue-500 bg-zinc-900/60"
                : isLight
                  ? "text-zinc-500 border-transparent hover:text-zinc-800 hover:bg-zinc-100"
                  : "text-zinc-600 border-transparent hover:text-zinc-400 hover:bg-zinc-900/40",
            )}
          >
            <Icon className="w-3.5 h-3.5" />
            {label}
          </div>
        ))}
      </div>
      <hr className={cn("my-2 lg:my-3", isLight ? "border-zinc-200" : "border-zinc-900")} />
      <p className={cn("block font-mono text-[9px] text-left tracking-[0.12em] uppercase px-4 pb-1.5", isLight ? "text-zinc-400" : "text-zinc-800")}>
        {configLabel}
      </p>
      <div className="flex-col gap-1 px-2 lg:px-0 min-w-max">
        {configItems.map(({ icon: Icon, label }) => (
          <div
            key={label}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-2.5 px-3 lg:px-4 py-2 text-xs cursor-pointer border-l-0 lg:border-l-2 border-transparent rounded-md lg:rounded-none transition-all whitespace-nowrap",
              isLight ? "text-zinc-500 hover:text-zinc-800 hover:bg-zinc-100" : "text-zinc-600 hover:text-zinc-400 hover:bg-zinc-900/40",
            )}
          >
            <Icon className="w-3.5 h-3.5" />
            {label}
          </div>
        ))}
      </div>
    </aside>
  );
}
