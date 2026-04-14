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
