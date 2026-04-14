import { cn } from "@/lib/utils";

import { getStateSubtitle } from "../../utils/utils";
import type { ThemeMode, UIState } from "../../lib/types";
import { StateBadge } from "./shared";

export function ContentHeader({
  activeState,
  theme,
  title = "Revenue Overview",
  stateSubtitles,
}: {
  activeState: UIState;
  theme: ThemeMode;
  title?: string;
  stateSubtitles?: Partial<Record<UIState, string>>;
}) {
  const isLight = theme === "light";

  return (
    <div className="flex items-start justify-between gap-3 px-3 sm:px-6 pt-4 sm:pt-5">
      <div>
        <h1 className={cn("text-base sm:text-lg font-extrabold tracking-tight", isLight ? "text-zinc-900" : "text-gray-200")}>{title}</h1>
        <p className={cn("font-mono text-[10px] mt-0.5", isLight ? "text-zinc-500" : "text-zinc-700")}>{getStateSubtitle(activeState, stateSubtitles)}</p>
      </div>
      <StateBadge state={activeState} />
    </div>
  );
}
