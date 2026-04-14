"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Wifi, WifiOff } from "lucide-react";
import { cn } from "@/lib/utils";
import { ContentHeader, Sidebar, TopBar } from "@/components/ui";
import { EmptyView, ErrorView, LoadingView, OfflineView, SuccessView } from "@/utils/views";
import type { ThemeMode, UIState } from "@/lib/types";

// ─── Main Component ───────────────────────────────────────────────────────────

export default function DashboardStateSimulator() {
  const [activeState, setActiveState] = useState<UIState>("success");
  const [isRetrying, setIsRetrying] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [connectionToast, setConnectionToast] = useState<"offline" | "online" | null>(null);
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === "undefined") return "dark";
    return (localStorage.getItem("dashboard-theme") as ThemeMode) ?? "dark";
  });

  useEffect(() => {
    localStorage.setItem("dashboard-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (!connectionToast) return;
    const timeoutId = window.setTimeout(() => setConnectionToast(null), 2200);
    return () => window.clearTimeout(timeoutId);
  }, [connectionToast]);

  const handleRetry = () => {
    setIsRetrying(true);
    setActiveState("loading");
    setTimeout(() => {
      setActiveState("error");
      setIsRetrying(false);
    }, 2000);
  };

  const toggleTheme = () => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  };

  const toggleSidebar = () => {
    setIsSidebarOpen((current) => !current);
  };

  const handleStateChange = (state: UIState) => {
    const wasOffline = activeState === "offline";
    setActiveState(state);
    if (state === "offline") {
      setConnectionToast("offline");
      return;
    }

    if (wasOffline) {
      setConnectionToast("online");
    }
  };

  return (
    <div
      className={cn(
        "flex flex-col h-screen w-full font-['Outfit',sans-serif]",
        theme === "light" ? "bg-zinc-50 text-zinc-700" : "bg-[#080b12] text-zinc-300",
      )}
    >
      <TopBar
        activeState={activeState}
        isRetrying={isRetrying}
        theme={theme}
        isSidebarOpen={isSidebarOpen}
        onStateChange={handleStateChange}
        onThemeToggle={toggleTheme}
        onSidebarToggle={toggleSidebar}
      />

      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            className="fixed inset-0 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              className="absolute inset-0 bg-black/50"
              onClick={() => setIsSidebarOpen(false)}
              aria-label="Close menu"
            />
            <motion.div
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="relative h-full w-[240px]"
            >
              <Sidebar
                theme={theme}
                className="h-full !w-[240px] border-r border-b-0 overflow-y-auto overflow-x-hidden"
                onNavigate={() => setIsSidebarOpen(false)}
              />
            </motion.div>
          </motion.div>
        )}

        {connectionToast && (
          <motion.div
            key={connectionToast}
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="fixed left-3 right-3 sm:left-auto sm:right-4 bottom-4 z-50"
          >
            <div
              className={cn(
                "flex items-center gap-2 rounded-md border px-3 py-2 text-xs font-mono tracking-wide shadow-lg backdrop-blur",
                connectionToast === "offline"
                  ? "border-red-600 bg-red-950/90 text-red-200"
                  : "border-emerald-600 bg-emerald-950/90 text-emerald-200",
              )}
            >
              {connectionToast === "offline" ? (
                <WifiOff className="h-3.5 w-3.5" />
              ) : (
                <Wifi className="h-3.5 w-3.5" />
              )}
              <span>{connectionToast === "offline" ? "Internet connection offline" : "Internet connection online"}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Body */}
      <div className="flex flex-col lg:flex-row flex-1 min-h-0">
        <Sidebar theme={theme} className="hidden lg:block" />

        {/* Main Content */}
        <main className={cn("flex-1 overflow-y-auto", theme === "light" ? "bg-zinc-50" : "bg-[#080b12]")}>
          <ContentHeader activeState={activeState} theme={theme} />

          {/* State Views with AnimatePresence */}
          <AnimatePresence mode="wait">
            {activeState === "success" && <SuccessView key="success" theme={theme} />}
            {activeState === "loading" && <LoadingView key="loading" theme={theme} />}
            {activeState === "error" && <ErrorView key="error" onRetry={handleRetry} theme={theme} />}
            {activeState === "empty" && <EmptyView key="empty" theme={theme} />}
            {activeState === "offline" && <OfflineView key="offline" theme={theme} />}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}