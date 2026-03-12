"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import { isAuthenticated } from "@/lib/storage";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.replace("/login");
    } else {
      setChecked(true);
    }
  }, [router]);

  if (!checked) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: "#0f172a" }}
      >
        <div
          className="w-8 h-8 border-2 rounded-full animate-spin"
          style={{
            borderColor: "rgba(16,185,129,0.3)",
            borderTopColor: "#10b981",
          }}
        />
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div
        className="main-content"
        data-sidebar-toggle={() => setSidebarOpen((v) => !v)}
      >
        {/* Pass toggle to children via context would be ideal; here we inject via cloneElement substitute */}
        {/* We use a layout trick: children receive the toggle via a callback ref stored in window */}
        <div id="sidebar-toggle-ref" data-fn="setSidebarOpen" />
        {/* Render children with toggle capability via custom event */}
        <div onClick={() => {}} id="layout-root">
          {/* We provide the toggle function by exposing it on the header button */}
          <SidebarToggleProvider onToggle={() => setSidebarOpen((v) => !v)}>
            {children}
          </SidebarToggleProvider>
        </div>
      </div>
    </div>
  );
}

/* A simple context to expose sidebarToggle to child pages/headers */
import { createContext, useContext } from "react";

export const SidebarToggleContext = createContext<() => void>(() => {});

export function useSidebarToggle() {
  return useContext(SidebarToggleContext);
}

function SidebarToggleProvider({
  children,
  onToggle,
}: {
  children: React.ReactNode;
  onToggle: () => void;
}) {
  return (
    <SidebarToggleContext.Provider value={onToggle}>
      {children}
    </SidebarToggleContext.Provider>
  );
}
