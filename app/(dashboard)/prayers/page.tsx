"use client";

import { useState, useEffect, FormEvent } from "react";
import Header from "@/components/Header";
import {
  getPrayerTimings,
  setPrayerTimings,
  getMasjidConfig,
  setMasjidConfig,
} from "@/lib/storage";
import type { PrayerTimings, MasjidConfig } from "@/lib/types";
import { useSidebarToggle } from "@/app/(dashboard)/layout";

const PRAYER_META = [
  { key: "fajr", label: "Fajr", arabic: "الفجر", icon: "🌙", color: "#6366f1" },
  {
    key: "dhuhr",
    label: "Dhuhr",
    arabic: "الظهر",
    icon: "☀️",
    color: "#f59e0b",
  },
  { key: "asr", label: "Asr", arabic: "العصر", icon: "🌤️", color: "#10b981" },
  {
    key: "maghrib",
    label: "Maghrib",
    arabic: "المغرب",
    icon: "🌅",
    color: "#f97316",
  },
  {
    key: "isha",
    label: "Isha",
    arabic: "العشاء",
    icon: "🌟",
    color: "#8b5cf6",
  },
  {
    key: "jummuah",
    label: "Jumu'ah",
    arabic: "الجمعة",
    icon: "🕌",
    color: "#059669",
  },
] as const;

export default function PrayersPage() {
  const toggle = useSidebarToggle();
  const [timings, setTimings] = useState<Omit<PrayerTimings, "updatedAt">>({
    fajr: "05:15",
    dhuhr: "13:00",
    asr: "16:30",
    maghrib: "19:45",
    isha: "21:30",
    jummuah: "13:15",
  });
  const [config, setConfig] = useState<MasjidConfig>({
    name: "",
    address: "",
    phone: "",
    about: "",
    lat: "",
    lng: "",
    googleMapsEmbedUrl: "",
  });
  const [prayerSaved, setPrayerSaved] = useState(false);
  const [configSaved, setConfigSaved] = useState(false);
  const [activeTab, setActiveTab] = useState<"prayers" | "masjid">("prayers");

  useEffect(() => {
    const pt = getPrayerTimings();
    setTimings({
      fajr: pt.fajr,
      dhuhr: pt.dhuhr,
      asr: pt.asr,
      maghrib: pt.maghrib,
      isha: pt.isha,
      jummuah: pt.jummuah,
    });
    setConfig(getMasjidConfig());
  }, []);

  function handleSavePrayers(e: FormEvent) {
    e.preventDefault();
    setPrayerTimings(timings);
    setPrayerSaved(true);
    setTimeout(() => setPrayerSaved(false), 2500);
  }

  function handleSaveConfig(e: FormEvent) {
    e.preventDefault();
    setMasjidConfig(config);
    setConfigSaved(true);
    setTimeout(() => setConfigSaved(false), 2500);
  }

  return (
    <div className="page-wrapper">
      <Header
        title="Prayer Timings & Masjid Info"
        subtitle="Manage prayer times and masjid details for the public portal"
        onMenuToggle={toggle}
      />

      <div className="p-6">
        {/* Tabs */}
        <div
          className="flex gap-1 p-1 rounded-xl mb-8 w-fit"
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          {(["prayers", "masjid"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="px-6 py-2.5 rounded-lg text-sm font-semibold capitalize transition-all duration-200"
              style={
                activeTab === tab
                  ? {
                      background:
                        "linear-gradient(135deg, rgba(16,185,129,0.2), rgba(5,150,105,0.15))",
                      color: "#10b981",
                      border: "1px solid rgba(16,185,129,0.25)",
                    }
                  : { color: "#475569" }
              }
            >
              {tab === "prayers" ? "🕌 Prayer Timings" : "🗺️ Masjid Info"}
            </button>
          ))}
        </div>

        {/* ── Prayer Timings Panel ── */}
        {activeTab === "prayers" && (
          <div style={{ maxWidth: 760 }}>
            {/* Current time cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
              {PRAYER_META.map((pm) => (
                <div
                  key={pm.key}
                  className="rounded-2xl px-5 py-4 flex items-center gap-4"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.07)",
                  }}
                >
                  <div className="text-2xl">{pm.icon}</div>
                  <div>
                    <p
                      className="text-xs font-semibold uppercase tracking-wider"
                      style={{ color: pm.color }}
                    >
                      {pm.label}
                    </p>
                    <p
                      className="text-lg font-bold mt-0.5"
                      style={{ color: "#f1f5f9" }}
                    >
                      {timings[pm.key]}
                    </p>
                    <p className="text-xs" style={{ color: "#334155" }}>
                      {pm.arabic}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Edit form */}
            <form onSubmit={handleSavePrayers}>
              <div
                className="rounded-2xl p-6"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                }}
              >
                <h3
                  className="text-base font-semibold mb-5"
                  style={{ color: "#f1f5f9" }}
                >
                  Update Prayer Times
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {PRAYER_META.map((pm) => (
                    <div key={pm.key}>
                      <label
                        className="block text-xs font-semibold mb-2 uppercase tracking-wider"
                        style={{ color: "#64748b" }}
                      >
                        {pm.icon} {pm.label} ({pm.arabic})
                      </label>
                      <input
                        type="time"
                        value={timings[pm.key]}
                        onChange={(e) =>
                          setTimings((prev) => ({
                            ...prev,
                            [pm.key]: e.target.value,
                          }))
                        }
                        className="input-field"
                        required
                      />
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-4 mt-6">
                  <button type="submit" className="btn-primary px-8">
                    Save Prayer Times
                  </button>
                  {prayerSaved && (
                    <div
                      className="flex items-center gap-2 text-sm px-4 py-2 rounded-lg"
                      style={{
                        background: "rgba(16,185,129,0.1)",
                        border: "1px solid rgba(16,185,129,0.2)",
                        color: "#10b981",
                      }}
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24">
                        <path
                          d="M20 6L9 17l-5-5"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      Saved successfully!
                    </div>
                  )}
                </div>
              </div>
            </form>
          </div>
        )}

        {/* ── Masjid Info Panel ── */}
        {activeTab === "masjid" && (
          <form onSubmit={handleSaveConfig} style={{ maxWidth: 760 }}>
            <div
              className="rounded-2xl p-6"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              <h3
                className="text-base font-semibold mb-5"
                style={{ color: "#f1f5f9" }}
              >
                Masjid Details
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    className="block text-xs font-semibold mb-2 uppercase tracking-wider"
                    style={{ color: "#64748b" }}
                  >
                    Masjid Name
                  </label>
                  <input
                    type="text"
                    value={config.name}
                    onChange={(e) =>
                      setConfig((p) => ({ ...p, name: e.target.value }))
                    }
                    placeholder="Al-Noor Masjid"
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label
                    className="block text-xs font-semibold mb-2 uppercase tracking-wider"
                    style={{ color: "#64748b" }}
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={config.phone}
                    onChange={(e) =>
                      setConfig((p) => ({ ...p, phone: e.target.value }))
                    }
                    placeholder="+44 20 1234 5678"
                    className="input-field"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label
                    className="block text-xs font-semibold mb-2 uppercase tracking-wider"
                    style={{ color: "#64748b" }}
                  >
                    Address
                  </label>
                  <input
                    type="text"
                    value={config.address}
                    onChange={(e) =>
                      setConfig((p) => ({ ...p, address: e.target.value }))
                    }
                    placeholder="123 Islamic Road, London, UK"
                    className="input-field"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label
                    className="block text-xs font-semibold mb-2 uppercase tracking-wider"
                    style={{ color: "#64748b" }}
                  >
                    About / Description
                  </label>
                  <textarea
                    value={config.about}
                    onChange={(e) =>
                      setConfig((p) => ({ ...p, about: e.target.value }))
                    }
                    rows={3}
                    className="input-field resize-none"
                    placeholder="Brief description about the masjid..."
                  />
                </div>
                <div>
                  <label
                    className="block text-xs font-semibold mb-2 uppercase tracking-wider"
                    style={{ color: "#64748b" }}
                  >
                    Latitude
                  </label>
                  <input
                    type="text"
                    value={config.lat}
                    onChange={(e) =>
                      setConfig((p) => ({ ...p, lat: e.target.value }))
                    }
                    placeholder="51.5074"
                    className="input-field"
                  />
                </div>
                <div>
                  <label
                    className="block text-xs font-semibold mb-2 uppercase tracking-wider"
                    style={{ color: "#64748b" }}
                  >
                    Longitude
                  </label>
                  <input
                    type="text"
                    value={config.lng}
                    onChange={(e) =>
                      setConfig((p) => ({ ...p, lng: e.target.value }))
                    }
                    placeholder="-0.1278"
                    className="input-field"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label
                    className="block text-xs font-semibold mb-2 uppercase tracking-wider"
                    style={{ color: "#64748b" }}
                  >
                    Google Maps Embed URL{" "}
                    <span
                      style={{
                        color: "#334155",
                        fontWeight: 400,
                        textTransform: "none",
                      }}
                    >
                      (optional — paste the src URL from Google Maps embed code)
                    </span>
                  </label>
                  <input
                    type="url"
                    value={config.googleMapsEmbedUrl}
                    onChange={(e) =>
                      setConfig((p) => ({
                        ...p,
                        googleMapsEmbedUrl: e.target.value,
                      }))
                    }
                    placeholder="https://www.google.com/maps/embed?..."
                    className="input-field"
                  />
                </div>
              </div>
              <div className="flex items-center gap-4 mt-6">
                <button type="submit" className="btn-primary px-8">
                  Save Masjid Info
                </button>
                {configSaved && (
                  <div
                    className="flex items-center gap-2 text-sm px-4 py-2 rounded-lg"
                    style={{
                      background: "rgba(16,185,129,0.1)",
                      border: "1px solid rgba(16,185,129,0.2)",
                      color: "#10b981",
                    }}
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <path
                        d="M20 6L9 17l-5-5"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    Saved successfully!
                  </div>
                )}
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
