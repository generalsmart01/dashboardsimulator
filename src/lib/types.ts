import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export type UIState = "success" | "loading" | "error" | "empty" | "offline";
export type ThemeMode = "dark" | "light";

export interface MetricCard {
  label: string;
  value: string;
  delta: string;
  trend: "up" | "down";
}

export interface IntegrationRow {
  name: string;
  status: "active" | "pending" | "failed";
  amount: string;
  date: string;
}

export interface SidebarNavItem {
  icon: LucideIcon;
  label: string;
  active?: boolean;
}

export interface DashboardBranding {
  initials: string;
  name: string;
  version?: string;
}

export interface DashboardNavConfig {
  mainLabel?: string;
  configLabel?: string;
  mainItems?: SidebarNavItem[];
  configItems?: SidebarNavItem[];
}

export interface DashboardViewContext {
  theme: ThemeMode;
  onRetry: () => void;
}

export type DashboardStateViews = Partial<Record<UIState, (context: DashboardViewContext) => ReactNode>>;

export interface DashboardSimulatorProps {
  title?: string;
  stateSubtitles?: Partial<Record<UIState, string>>;
  stateLabels?: Partial<Record<UIState, string>>;
  enabledStates?: UIState[];
  branding?: Partial<DashboardBranding>;
  nav?: DashboardNavConfig;
  views?: DashboardStateViews;
  initialState?: UIState;
  activeState?: UIState;
  onActiveStateChange?: (state: UIState) => void;
  fullscreen?: boolean;
}

export interface TeamPreset {
  id: string;
  name: string;
  owner: string;
  states: UIState[];
  createdAt: string;
}

export interface TestRun {
  id: string;
  suite: string;
  result: "pass" | "fail";
  at: string;
}
