import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import logo from "@/assets/logo.png";

/**
 * Full-screen branded loader that:
 *   1. Removes the inline SSR splash (`#app-initial-loader`) once React has hydrated
 *   2. Re-appears as a glass overlay during slow route transitions
 *      (pendingMs threshold is enforced by the router's `defaultPendingMs`)
 */
export function PageLoader() {
  const status = useRouterState({ select: (s) => s.status });
  const isLoading = useRouterState({ select: (s) => s.isLoading });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const splash = document.getElementById("app-initial-loader");
    if (splash) {
      splash.classList.add("opacity-0");
      const t = window.setTimeout(() => splash.remove(), 400);
      return () => window.clearTimeout(t);
    }
  }, []);

  const visible = mounted && (status === "pending" || isLoading);

  return (
    <div
      aria-hidden={!visible}
      className={`pointer-events-none fixed inset-0 z-[100] flex items-center justify-center transition-opacity duration-300 ${
        visible ? "opacity-100 pointer-events-auto" : "opacity-0"
      }`}
    >
      <div className="absolute inset-0 glass-strong" />
      <div className="relative flex flex-col items-center gap-5">
        <div className="relative h-24 w-24">
          {/* Spinning brand-gradient ring */}
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary border-r-primary/40 animate-spin" />
          {/* Centered logo */}
          <div className="absolute inset-2 rounded-full bg-white/90 flex items-center justify-center shadow-elegant">
            <img src={logo} alt="Jubra" className="h-12 w-12 object-contain" />
          </div>
        </div>
        <div className="text-center">
          <div className="font-display font-bold text-lg text-secondary">Loading…</div>
          <div className="text-xs uppercase tracking-[0.2em] text-primary animate-pulse">Just a moment</div>
        </div>
      </div>
    </div>
  );
}
