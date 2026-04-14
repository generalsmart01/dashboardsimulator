import { motion } from "framer-motion";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

import type { IntegrationRow, UIState } from "../../lib/types";

export function StateBadge({ state }: { state: UIState }) {
  const config = {
    success: { label: "● Live", className: "bg-emerald-950 text-emerald-400 border-emerald-800" },
    loading: { label: "● Loading", className: "bg-blue-950 text-blue-400 border-blue-800" },
    error: { label: "● Error", className: "bg-red-950 text-red-400 border-red-900" },
    empty: { label: "● No Data", className: "bg-zinc-900 text-zinc-500 border-zinc-700" },
    offline: { label: "● Offline", className: "bg-amber-950 text-amber-400 border-amber-800" },
  };
  const { label, className } = config[state];
  return (
    <Badge variant="outline" className={cn("font-mono text-[10px] tracking-widest", className)}>
      {label}
    </Badge>
  );
}

export function SkeletonLine({ className }: { className?: string }) {
  return <div className={cn("bg-zinc-800 rounded animate-pulse", className)} />;
}

export function MiniBar({ height, color, active }: { height: number; color: string; active: boolean }) {
  return (
    <motion.div
      className="flex-1 rounded-t-sm"
      style={{ backgroundColor: color }}
      initial={{ height: 0 }}
      animate={{ height: `${height}%`, opacity: active ? 1 : 0.4 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    />
  );
}

export function StatusPill({ status }: { status: IntegrationRow["status"] }) {
  const styles = {
    active: "bg-emerald-950 text-emerald-400",
    pending: "bg-amber-950 text-amber-400",
    failed: "bg-red-950 text-red-400",
  };
  return (
    <span className={cn("font-mono text-[9px] px-2 py-0.5 rounded tracking-wider uppercase", styles[status])}>
      {status}
    </span>
  );
}
