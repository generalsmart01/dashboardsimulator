import { motion } from "framer-motion";
import { AlertCircle, Inbox, Plus, RefreshCw, WifiOff } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";

import { BAR_HEIGHTS, METRICS, TABLE_ROWS } from "../lib/constants";
import { MiniBar, SkeletonLine, StateBadge, StatusPill } from "../components/ui";
import type { ThemeMode } from "../lib/types";

export function SuccessView({ theme }: { theme: ThemeMode }) {
  const cardClass = theme === "light" ? "bg-white border-zinc-200" : "bg-zinc-900 border-zinc-800";
  const headerTextClass = theme === "light" ? "text-zinc-500" : "text-zinc-600";
  const cellTextClass = theme === "light" ? "text-zinc-700" : "text-zinc-300";
  const rowHoverClass = theme === "light" ? "hover:bg-zinc-100" : "hover:bg-zinc-800/40";

  return (
    <motion.div
      key="success"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.2 }}
      className="p-3 sm:p-6 space-y-4"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
        {METRICS.map((m) => (
          <Card key={m.label} className={cardClass}>
            <CardContent className="p-4">
              <p className={cn("font-mono text-[9px] tracking-widest uppercase mb-1", headerTextClass)}>{m.label}</p>
              <p className={cn("text-2xl font-extrabold tracking-tight", theme === "light" ? "text-zinc-900" : "text-zinc-100")}>{m.value}</p>
              <p className={cn("font-mono text-[10px] mt-1", m.trend === "up" ? "text-emerald-400" : "text-red-400")}>
                {m.delta} vs last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {[
          { title: "Monthly Revenue", color: "#3b82f6", heights: BAR_HEIGHTS },
          { title: "Transaction Volume", color: "#10b981", heights: [...BAR_HEIGHTS].reverse() },
        ].map((chart) => (
          <Card key={chart.title} className={cardClass}>
            <CardContent className="p-4">
              <p className={cn("font-mono text-[9px] tracking-widest uppercase mb-3", headerTextClass)}>{chart.title}</p>
              <div className="flex items-end gap-1 h-20 overflow-x-auto">
                {chart.heights.map((h, i) => (
                  <MiniBar key={i} height={h} color={chart.color} active={i === 11} />
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className={cardClass}>
        <CardHeader className={cn("flex flex-row items-center justify-between py-3 px-5 border-b", theme === "light" ? "border-zinc-200" : "border-zinc-800")}>
          <CardTitle className={cn("text-sm font-semibold", theme === "light" ? "text-zinc-700" : "text-zinc-400")}>Recent Integrations</CardTitle>
          <StateBadge state="success" />
        </CardHeader>
        <div className="overflow-x-auto">
          <Table className="min-w-[520px]">
          <TableHeader>
            <TableRow className={cn(theme === "light" ? "border-zinc-200" : "border-zinc-800", "hover:bg-transparent")}>
              <TableHead className={cn("font-mono text-[9px] tracking-widest uppercase", headerTextClass)}>Integration</TableHead>
              <TableHead className={cn("font-mono text-[9px] tracking-widest uppercase", headerTextClass)}>Status</TableHead>
              <TableHead className={cn("font-mono text-[9px] tracking-widest uppercase", headerTextClass)}>Amount</TableHead>
              <TableHead className={cn("font-mono text-[9px] tracking-widest uppercase", headerTextClass)}>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {TABLE_ROWS.map((row) => (
              <TableRow key={row.name} className={`text-left ${cn(theme === "light" ? "border-zinc-200" : "border-zinc-800", rowHoverClass)}`}>
                <TableCell className={cn("font-medium text-xs", cellTextClass)}>{row.name}</TableCell>
                <TableCell>
                  <StatusPill status={row.status} />
                </TableCell>
                <TableCell className={cn("text-xs", theme === "light" ? "text-zinc-600" : "text-zinc-500")}>{row.amount}</TableCell>
                <TableCell className={cn("font-mono text-[10px]", headerTextClass)}>{row.date}</TableCell>
              </TableRow>
            ))}
          </TableBody>
          </Table>
        </div>
      </Card>
    </motion.div>
  );
}

export function LoadingView({ theme }: { theme: ThemeMode }) {
  const cardClass = theme === "light" ? "bg-white border-zinc-200" : "bg-zinc-900 border-zinc-800";
  const borderClass = theme === "light" ? "border-zinc-200" : "border-zinc-800";

  return (
    <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="p-3 sm:p-6 space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
        {[0, 1, 2, 3].map((i) => (
          <Card key={i} className={cardClass}>
            <CardContent className="p-4 space-y-2">
              <SkeletonLine className="h-2 w-3/5" />
              <SkeletonLine className="h-7 w-4/5" />
              <SkeletonLine className="h-2 w-2/5" />
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {[0, 1].map((i) => (
          <Card key={i} className={cardClass}>
            <CardContent className="p-4 space-y-3">
              <SkeletonLine className="h-2 w-2/5" />
              <SkeletonLine className="h-20 w-full rounded-md" />
            </CardContent>
          </Card>
        ))}
      </div>
      <Card className={cardClass}>
        <CardHeader className={cn("py-3 px-5 border-b", borderClass)}>
          <SkeletonLine className="h-3 w-36" />
        </CardHeader>
        <CardContent className="p-5 space-y-3">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="flex gap-4">
              <SkeletonLine className="h-2.5 flex-[2]" />
              <SkeletonLine className="h-2.5 flex-1" />
              <SkeletonLine className="h-2.5 flex-1" />
              <SkeletonLine className="h-2.5 flex-[0.6]" />
            </div>
          ))}
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function ErrorView({ onRetry, theme }: { onRetry: () => void; theme: ThemeMode }) {
  const cardClass = theme === "light" ? "bg-white border-zinc-200" : "bg-zinc-900 border-zinc-800";
  const borderClass = theme === "light" ? "border-zinc-200" : "border-zinc-800";

  return (
    <motion.div key="error" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="p-3 sm:p-6 space-y-4">
      <div className="bg-red-950/50 border border-red-900 rounded-lg p-4 flex items-start gap-3">
        <div className="w-8 h-8 bg-red-900 rounded-lg flex items-center justify-center flex-shrink-0">
          <AlertCircle className="w-4 h-4 text-red-400" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-bold text-red-400 mb-1">Failed to fetch dashboard data</p>
          <p className="font-mono text-[10px] text-red-900">503 Service Unavailable · api.stateforge.io/v2/metrics</p>
          <p className="font-mono text-[10px] text-red-900 mt-0.5">Last successful sync: 14 mins ago</p>
          <Button
            size="sm"
            variant="outline"
            className="mt-2 h-7 text-xs font-mono text-red-400 border-red-900 bg-red-950 hover:bg-red-900"
            onClick={onRetry}
          >
            <RefreshCw className="w-3 h-3 mr-1.5" />
            Retry request
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 opacity-40">
        {METRICS.map((m) => (
          <Card key={m.label} className={cardClass}>
            <CardContent className="p-4">
              <p className="font-mono text-[9px] text-zinc-600 tracking-widest uppercase mb-1">{m.label}</p>
              <p className="text-2xl font-extrabold text-zinc-700 tracking-tight">—</p>
              <p className="font-mono text-[10px] mt-1 text-zinc-700">unavailable</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className={cn(cardClass, "opacity-35")}>
        <CardHeader className={cn("flex flex-row items-center justify-between py-3 px-5 border-b", borderClass)}>
          <CardTitle className="text-sm font-semibold text-zinc-600">Recent Integrations</CardTitle>
          <StateBadge state="error" />
        </CardHeader>
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <p className="font-mono text-[10px] text-zinc-700">Data unavailable — server unreachable</p>
        </div>
      </Card>
    </motion.div>
  );
}

export function EmptyView({ theme }: { theme: ThemeMode }) {
  const cardClass = theme === "light" ? "bg-white border-zinc-200" : "bg-zinc-900 border-zinc-800";
  const borderClass = theme === "light" ? "border-zinc-200" : "border-zinc-800";

  return (
    <motion.div
      key="empty"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className="p-3 sm:p-6 space-y-4"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
        {["Total Revenue", "Transactions", "Avg Order", "Failed Rate"].map((label) => (
          <Card key={label} className={cardClass}>
            <CardContent className="p-4">
              <p className="font-mono text-[9px] text-zinc-700 tracking-widest uppercase mb-1">{label}</p>
              <p className="text-2xl font-extrabold text-zinc-800 tracking-tight">$0.00</p>
              <p className="font-mono text-[10px] mt-1 text-zinc-800">no activity yet</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className={cardClass}>
        <CardHeader className={cn("py-3 px-5 border-b", borderClass)}>
          <CardTitle className="text-sm font-semibold text-zinc-400">Recent Integrations</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center py-14 text-center">
          <div className="w-14 h-14 bg-zinc-800 border border-zinc-700 rounded-xl flex items-center justify-center mb-4">
            <Inbox className="w-6 h-6 text-zinc-600" />
          </div>
          <p className="text-sm font-bold text-zinc-600 mb-2">No integrations yet</p>
          <p className="font-mono text-[10px] text-zinc-700 max-w-[220px] leading-relaxed">
            Connect your first payment gateway to start tracking revenue data
          </p>
          <Button size="sm" variant="outline" className="mt-4 h-7 text-xs font-mono text-blue-400 border-blue-900 bg-blue-950 hover:bg-blue-900">
            <Plus className="w-3 h-3 mr-1.5" />
            Add integration
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function OfflineView({ theme }: { theme: ThemeMode }) {
  const cardClass = theme === "light" ? "bg-white border-zinc-200" : "bg-zinc-900 border-zinc-800";
  const borderClass = theme === "light" ? "border-zinc-200" : "border-zinc-800";

  return (
    <motion.div
      key="offline"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className="p-3 sm:p-6 space-y-4"
    >
      <div className="bg-amber-950/40 border border-amber-900 rounded-lg px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <WifiOff className="w-4 h-4 text-amber-400 animate-pulse" />
          <div>
            <p className="text-xs font-bold text-amber-400">You are offline</p>
            <p className="font-mono text-[10px] text-amber-900">Showing cached data · changes will not sync</p>
          </div>
        </div>
        <span className="font-mono text-[9px] text-amber-900 bg-amber-950 border border-amber-900 px-2 py-0.5 rounded tracking-wider">
          STALE
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
        {METRICS.map((m) => (
          <Card key={m.label} className={cn(cardClass, "opacity-60")}>
            <CardContent className="p-4">
              <p className="font-mono text-[9px] text-zinc-600 tracking-widest uppercase mb-1">{m.label}</p>
              <p className="text-2xl font-extrabold text-zinc-500 tracking-tight">{m.value}</p>
              <p className="font-mono text-[10px] mt-1 text-amber-900">● cached</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 opacity-55">
        {[
          { title: "Monthly Revenue", heights: BAR_HEIGHTS },
          { title: "Transaction Volume", heights: [...BAR_HEIGHTS].reverse() },
        ].map((chart) => (
          <Card key={chart.title} className={cardClass}>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-3">
                <p className="font-mono text-[9px] text-zinc-600 tracking-widest uppercase">{chart.title}</p>
                <span className="font-mono text-[9px] text-amber-900 bg-amber-950 border border-amber-900 px-1.5 py-0.5 rounded">
                  CACHED
                </span>
              </div>
              <div className="flex items-end gap-1 h-20 overflow-x-auto">
                {chart.heights.map((h, i) => (
                  <MiniBar key={i} height={h} color="#b45309" active={false} />
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className={cn(cardClass, "opacity-65")}>
        <CardHeader className={cn("flex flex-row items-center justify-between py-3 px-5 border-b", borderClass)}>
          <CardTitle className="text-sm font-semibold text-zinc-400">Recent Integrations</CardTitle>
          <span className="font-mono text-[9px] text-amber-900 bg-amber-950 border border-amber-900 px-2 py-0.5 rounded tracking-wider">
            23 MIN AGO
          </span>
        </CardHeader>
        <div className="overflow-x-auto">
          <Table className="min-w-[520px]">
          <TableHeader>
            <TableRow className="border-zinc-800 hover:bg-transparent">
              <TableHead className="font-mono text-[9px] text-zinc-700 tracking-widest uppercase">Integration</TableHead>
              <TableHead className="font-mono text-[9px] text-zinc-700 tracking-widest uppercase">Status</TableHead>
              <TableHead className="font-mono text-[9px] text-zinc-700 tracking-widest uppercase">Amount</TableHead>
              <TableHead className="font-mono text-[9px] text-zinc-700 tracking-widest uppercase">Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {TABLE_ROWS.map((row) => (
              <TableRow key={row.name} className="border-zinc-800 hover:bg-zinc-800/20">
                <TableCell className="font-medium text-zinc-600 text-xs">{row.name}</TableCell>
                <TableCell>
                  <StatusPill status={row.status} />
                </TableCell>
                <TableCell className="text-zinc-700 text-xs">{row.amount}</TableCell>
                <TableCell className="font-mono text-[10px] text-zinc-700">{row.date}</TableCell>
              </TableRow>
            ))}
          </TableBody>
          </Table>
        </div>
      </Card>
    </motion.div>
  );
}
