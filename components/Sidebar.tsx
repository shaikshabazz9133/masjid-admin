"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  HeartHandshake,
  Moon,
  FileText,
  CalendarDays,
  LogOut,
  X,
  Star,
  Clock,
  Users,
} from "lucide-react";
import { logout } from "@/lib/storage";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/donations", label: "Donations", icon: HeartHandshake },
  { href: "/ramadan", label: "Ramadan", icon: Moon },
  { href: "/bills", label: "Bills", icon: FileText },
  { href: "/events", label: "Events", icon: CalendarDays },
  { href: "/prayers", label: "Prayer Timings", icon: Clock },
  { href: "/customer", label: "Customer Portal", icon: Users },
];

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export default function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  function handleLogout() {
    logout();
    router.push("/login");
  }

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-30 md:hidden"
          style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}
          onClick={onClose}
        />
      )}

      <aside
        className={`sidebar ${open ? "open" : ""}`}
        style={{ overflowY: "auto" }}
      >
        {/* Header / Logo */}
        <div
          className="flex items-center justify-between p-5 border-b"
          style={{ borderColor: "rgba(16,185,129,0.1)" }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{
                background:
                  "linear-gradient(135deg, rgba(16,185,129,0.25), rgba(5,150,105,0.15))",
                border: "1px solid rgba(16,185,129,0.3)",
              }}
            >
              <svg viewBox="0 0 40 40" className="w-6 h-6" fill="none">
                <path
                  d="M20 2C18.5 2 17 4 17 6C17 8 18.5 9 20 10.5C21.5 9 23 8 23 6C23 4 21.5 2 20 2Z"
                  fill="#10b981"
                />
                <path
                  d="M13 11H27V14C27 14 25 16 20 16C15 16 13 14 13 14V11Z"
                  fill="#10b981"
                />
                <path d="M9 16H31V17.5H9V16Z" fill="#059669" />
                <path d="M9 17.5L6 23H34L31 17.5H9Z" fill="#10b981" />
                <path d="M4 23H36V24.5H4V23Z" fill="#059669" />
                <path
                  d="M4 24.5V36H15V28H19V36H21V28H25V36H36V24.5H4Z"
                  fill="#10b981"
                />
                <path d="M16 36H24V40H16V36Z" fill="#047857" />
                <rect
                  x="2"
                  y="40"
                  width="36"
                  height="2"
                  rx="1"
                  fill="#059669"
                />
              </svg>
            </div>
            <div>
              <h2 className="font-bold text-sm" style={{ color: "#f8fafc" }}>
                Masjid Admin
              </h2>
              <p className="text-xs" style={{ color: "#475569" }}>
                Management Panel
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="md:hidden p-1.5 rounded-lg transition-colors"
            style={{ color: "#64748b" }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          <p
            className="text-xs font-semibold px-3 mb-3"
            style={{
              color: "#334155",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}
          >
            Main Menu
          </p>
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                onClick={onClose}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${active ? "nav-active" : ""}`}
                style={active ? { color: "#10b981" } : { color: "#64748b" }}
              >
                <Icon
                  className="w-4.5 h-4.5 flex-shrink-0"
                  style={{ width: "18px", height: "18px" }}
                />
                {label}
                {active && (
                  <div
                    className="ml-auto w-1.5 h-1.5 rounded-full"
                    style={{ background: "#10b981" }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Decorative Islamic quote */}
        <div
          className="mx-4 mb-4 p-3 rounded-xl text-center"
          style={{
            background:
              "linear-gradient(135deg, rgba(16,185,129,0.08), rgba(5,150,105,0.04))",
            border: "1px solid rgba(16,185,129,0.1)",
          }}
        >
          <div className="flex justify-center gap-1 mb-1">
            {[...Array(3)].map((_, i) => (
              <Star
                key={i}
                className="w-2.5 h-2.5"
                style={{ color: "#d97706" }}
                fill="#d97706"
              />
            ))}
          </div>
          <p
            className="text-xs"
            style={{ color: "#10b981", fontStyle: "italic" }}
          >
            &quot;The best charity is that given in Ramadan.&quot;
          </p>
          <p className="text-xs mt-0.5" style={{ color: "#334155" }}>
            — Tirmidhi
          </p>
        </div>

        {/* Logout */}
        <div
          className="p-4 border-t"
          style={{ borderColor: "rgba(16,185,129,0.1)" }}
        >
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200"
            style={{ color: "#ef4444" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background =
                "rgba(239,68,68,0.08)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background =
                "transparent";
            }}
          >
            <LogOut
              className="flex-shrink-0"
              style={{ width: "18px", height: "18px" }}
            />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}
