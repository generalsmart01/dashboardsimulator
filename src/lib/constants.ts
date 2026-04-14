import { BarChart3, CreditCard, FileText, LayoutDashboard, Settings, Users, Wallet } from "lucide-react";

import type { DashboardBranding, IntegrationRow, MetricCard, SidebarNavItem, UIState } from "./types";

export const METRICS: MetricCard[] = [
  { label: "Total Revenue", value: "$48,200", delta: "+12.4%", trend: "up" },
  { label: "Transactions", value: "2,841", delta: "+8.1%", trend: "up" },
  { label: "Avg Order", value: "$16.97", delta: "-2.3%", trend: "down" },
  { label: "Failed Rate", value: "0.8%", delta: "-0.2%", trend: "up" },
];

export const TABLE_ROWS: IntegrationRow[] = [
  { name: "Stripe Connect", status: "active", amount: "$12,400", date: "Apr 14" },
  { name: "Paystack API", status: "pending", amount: "$3,200", date: "Apr 13" },
  { name: "Flutterwave", status: "active", amount: "$8,800", date: "Apr 12" },
  { name: "Crypto Gateway", status: "failed", amount: "$0", date: "Apr 11" },
  { name: "Bank Transfer", status: "active", amount: "$21,000", date: "Apr 10" },
];

export const BAR_HEIGHTS = [38, 58, 42, 75, 50, 68, 60, 88, 72, 82, 56, 94];

export const UI_STATES: UIState[] = ["success", "loading", "error", "empty", "offline"];

export const DEFAULT_STATE_LABELS: Record<UIState, string> = {
  success: "Success",
  loading: "Loading",
  error: "Error",
  empty: "Empty",
  offline: "Offline",
};

export const DEFAULT_STATE_SUBTITLES: Record<UIState, string> = {
  loading: "FETCHING DATA...",
  success: "APR 2026 · ALL INTEGRATIONS",
  error: "FAILED · CODE 503",
  empty: "NO DATA YET",
  offline: "CACHED · 23 MINS OLD",
};

export const DEFAULT_BRANDING: DashboardBranding = {
  initials: "DS",
  name: "StateForge",
  version: "v2.0",
};

export const DEFAULT_NAV_ITEMS: SidebarNavItem[] = [
  { icon: LayoutDashboard, label: "Overview", active: true },
  { icon: BarChart3, label: "Analytics" },
  { icon: CreditCard, label: "Transactions" },
  { icon: FileText, label: "Reports" },
];

export const DEFAULT_NAV_SETTINGS: SidebarNavItem[] = [
  { icon: Settings, label: "Integrations" },
  { icon: Users, label: "Team" },
  { icon: Wallet, label: "Billing" },
];
