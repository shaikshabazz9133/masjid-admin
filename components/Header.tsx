"use client";

import { Menu, Bell, Search } from "lucide-react";

interface HeaderProps {
  title: string;
  subtitle?: string;
  onMenuToggle: () => void;
}

export default function Header({ title, subtitle, onMenuToggle }: HeaderProps) {
  return (
    <header
      className="sticky top-0 z-20 flex items-center justify-between px-4 md:px-6 h-16"
      style={{
        background: "rgba(15, 23, 42, 0.9)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(16,185,129,0.08)",
      }}
    >
      {/* Left: hamburger + title */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuToggle}
          className="md:hidden p-2 rounded-lg transition-colors"
          style={{ color: "#64748b", background: "rgba(255,255,255,0.04)" }}
          aria-label="Toggle sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <h1
            className="text-base md:text-lg font-semibold"
            style={{ color: "#f8fafc" }}
          >
            {title}
          </h1>
          {subtitle && (
            <p className="text-xs hidden sm:block" style={{ color: "#475569" }}>
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {/* Right: search + notifications */}
      <div className="flex items-center gap-2 md:gap-3">
        <div
          className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl text-sm"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.06)",
            color: "#475569",
          }}
        >
          <Search className="w-3.5 h-3.5" />
          <span className="text-xs hidden md:block">Quick search…</span>
        </div>

        <button
          className="relative p-2 rounded-xl transition-colors"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.06)",
            color: "#64748b",
          }}
          aria-label="Notifications"
        >
          <Bell className="w-4 h-4" />
          <span
            className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full"
            style={{ background: "#10b981" }}
          />
        </button>

        {/* Avatar */}
        <div
          className="w-8 h-8 rounded-xl flex items-center justify-center text-sm font-bold"
          style={{
            background: "linear-gradient(135deg, #059669, #047857)",
            color: "white",
          }}
        >
          A
        </div>
      </div>
    </header>
  );
}
