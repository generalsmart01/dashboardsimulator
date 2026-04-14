import {
  Activity,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Database,
  FolderKanban,
  LayoutDashboard,
  Menu,
  Network,
  PanelTop,
  Settings,
  UserRound,
  Wrench,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { NavLink, Outlet } from "react-router-dom";

import { cn } from "@/lib/utils";

const navItems = [
  { to: "/", label: "Overview", icon: LayoutDashboard },
  { to: "/scenario-builder", label: "Scenario Builder", icon: Wrench },
  { to: "/data-models", label: "Data Models", icon: Database },
  { to: "/component-playground", label: "Component Playground", icon: PanelTop },
  { to: "/network-simulator", label: "Network Simulator", icon: Network },
  { to: "/test-reports", label: "Test Reports", icon: ClipboardCheck },
  { to: "/team-presets", label: "Team Presets", icon: FolderKanban },
  { to: "/profile", label: "User Profile", icon: UserRound },
  { to: "/settings", label: "Settings", icon: Settings },
];

const SIDEBAR_COLLAPSED_KEY = "resilience-lab-sidebar-collapsed";

export default function AppLayout() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem(SIDEBAR_COLLAPSED_KEY);
    if (!raw) return;
    setIsSidebarCollapsed(raw === "true");
  }, []);

  useEffect(() => {
    localStorage.setItem(SIDEBAR_COLLAPSED_KEY, String(isSidebarCollapsed));
  }, [isSidebarCollapsed]);

  return (
    <div className="h-screen overflow-hidden bg-[#080b12] text-zinc-300 font-['Outfit',sans-serif]">
      <div className="flex h-full min-h-0 flex-col lg:flex-row">
        {isMobileSidebarOpen && (
          <div className="fixed inset-0 z-40 bg-black/60 lg:hidden" onClick={() => setIsMobileSidebarOpen(false)} aria-hidden="true" />
        )}
        <aside
          className={cn(
            "w-full border-b border-zinc-900 bg-[#0c1018] lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:border-b-0 lg:border-r lg:overflow-y-auto",
            "fixed inset-y-0 left-0 z-50 w-[250px] translate-x-0 transition-transform lg:translate-x-0",
            isMobileSidebarOpen ? "translate-x-0" : "-translate-x-full",
            isSidebarCollapsed ? "lg:w-[76px]" : "lg:w-[250px]",
          )}
        >
          <div className={cn("flex items-center px-4 py-4", isSidebarCollapsed ? "justify-center" : "gap-2")}>
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-blue-500 font-mono text-[11px] font-bold text-white">
              RL
            </div>
            {!isSidebarCollapsed && (
              <div>
                <p className="text-sm font-bold text-zinc-100">Resilience Lab</p>
                <p className="font-mono text-[10px] text-zinc-500">Developer Dashboard QA</p>
              </div>
            )}
          </div>
          <nav className="grid gap-1 px-2 pb-3">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                onClick={() => setIsMobileSidebarOpen(false)}
                className={({ isActive }) =>
                  cn(
                    "flex items-center rounded-md px-3 py-2 text-xs transition-colors",
                    isSidebarCollapsed ? "justify-center" : "gap-2",
                    isActive
                      ? "bg-zinc-900 text-blue-300 border border-blue-500/40"
                      : "text-zinc-500 hover:bg-zinc-900/50 hover:text-zinc-300 border border-transparent",
                  )
                }
                title={isSidebarCollapsed ? label : undefined}
              >
                <Icon className="h-3.5 w-3.5" />
                {!isSidebarCollapsed && <span>{label}</span>}
              </NavLink>
            ))}
          </nav>
        </aside>

        <main
          className={cn(
            "min-w-0 min-h-0 flex-1 overflow-y-auto",
            isSidebarCollapsed ? "lg:ml-[76px]" : "lg:ml-[250px]",
          )}
        >
          <header className="sticky top-0 z-20 flex items-center justify-between border-b border-zinc-900 bg-[#0c1018] px-4 py-3 sm:px-6">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsMobileSidebarOpen((current) => !current)}
                className="inline-flex rounded-md border border-zinc-800 bg-zinc-950 p-1.5 text-zinc-400 hover:text-zinc-200 lg:hidden"
                aria-label={isMobileSidebarOpen ? "Close menu" : "Open menu"}
                title={isMobileSidebarOpen ? "Close menu" : "Open menu"}
              >
                {isMobileSidebarOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => setIsSidebarCollapsed((current) => !current)}
                className="hidden rounded-md border border-zinc-800 bg-zinc-950 p-1.5 text-zinc-400 hover:text-zinc-200 lg:inline-flex"
                aria-label={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
                title={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              >
                {isSidebarCollapsed ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
              </button>
              <div>
                <h1 className="m-0 text-base font-bold tracking-tight text-zinc-100">Frontend Resilience Lab</h1>
                <p className="font-mono text-[10px] text-zinc-500">Build and validate dashboard states before shipping</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              
              <div className="inline-flex items-center gap-1 rounded-md border border-zinc-800 bg-zinc-950 px-2 py-1 font-mono text-[10px] uppercase tracking-wide text-zinc-400">
                <Activity className="h-3 w-3 text-emerald-400" />
                Live Sandbox
              </div>
            </div>
          </header>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
