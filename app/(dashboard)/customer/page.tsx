"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import { useSidebarToggle } from "@/app/(dashboard)/layout";
import {
  getDonations,
  getRamadanDonations,
  getEvents,
  formatCurrency,
} from "@/lib/storage";

export default function CustomerPortalPage() {
  const toggle = useSidebarToggle();
  const [copied, setCopied] = useState(false);
  const [portalUrl, setPortalUrl] = useState("http://localhost:3000/portal");
  const [stats, setStats] = useState({
    totalDonors: 0,
    totalAmount: 0,
    ramadanAmount: 0,
    upcomingEvents: 0,
  });

  useEffect(() => {
    const origin = window.location.origin;
    setPortalUrl(`${origin}/portal`);

    const donations = getDonations();
    const ramadan = getRamadanDonations();
    const events = getEvents();
    const today = new Date().toISOString().split("T")[0];

    setStats({
      totalDonors: donations.length,
      totalAmount: donations.reduce((s, d) => s + d.amount, 0),
      ramadanAmount: ramadan.reduce((s, d) => s + d.amount, 0),
      upcomingEvents: events.filter((e) => e.date >= today).length,
    });
  }, []);

  function copyLink() {
    navigator.clipboard.writeText(portalUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  }

  function shareWhatsApp() {
    const msg = encodeURIComponent(
      `Assalamu Alaikum 🕌\n\nView our Masjid's donations, prayer timings, events and more:\n${portalUrl}\n\nJazakAllah Khair`,
    );
    window.open(`https://wa.me/?text=${msg}`, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="page-wrapper">
      <Header
        title="Customer Portal"
        subtitle="Manage and share the public-facing masjid portal with your community"
        onMenuToggle={toggle}
      />

      <div className="p-6 space-y-6">
        {/* ── Hero share card ── */}
        <div
          className="rounded-2xl p-6"
          style={{
            background:
              "linear-gradient(135deg, rgba(16,185,129,0.1) 0%, rgba(5,150,105,0.05) 50%, rgba(245,158,11,0.06) 100%)",
            border: "1px solid rgba(16,185,129,0.2)",
          }}
        >
          {/* Icon + heading */}
          <div className="flex items-center gap-4 mb-5">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{
                background:
                  "linear-gradient(135deg, rgba(16,185,129,0.2), rgba(5,150,105,0.1))",
                border: "1px solid rgba(16,185,129,0.3)",
              }}
            >
              <svg width="26" height="26" fill="none" viewBox="0 0 24 24">
                <path
                  d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"
                  stroke="#10b981"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="9" cy="7" r="4" stroke="#10b981" strokeWidth="2" />
                <path
                  d="M23 21v-2a4 4 0 0 0-3-3.87"
                  stroke="#10b981"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M16 3.13a4 4 0 0 1 0 7.75"
                  stroke="#10b981"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div>
              <h2 className="text-lg font-bold" style={{ color: "#f1f5f9" }}>
                Public Portal
              </h2>
              <p className="text-sm mt-0.5" style={{ color: "#64748b" }}>
                A beautiful public page for your community — no login needed. It
                automatically reflects everything you enter in the admin panel.
              </p>
            </div>
          </div>

          {/* Portal URL display */}
          <div
            className="flex items-center gap-3 px-4 py-3 rounded-xl mb-5"
            style={{
              background: "rgba(0,0,0,0.2)",
              border: "1px solid rgba(16,185,129,0.15)",
            }}
          >
            <svg
              className="w-4 h-4 flex-shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              style={{ color: "#10b981" }}
            >
              <circle
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="2"
              />
              <line
                x1="2"
                y1="12"
                x2="22"
                y2="12"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
            <span
              className="flex-1 text-sm font-mono truncate"
              style={{ color: "#94a3b8" }}
            >
              {portalUrl}
            </span>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-3">
            {/* Copy link */}
            <button
              onClick={copyLink}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200"
              style={{
                background: copied
                  ? "rgba(16,185,129,0.2)"
                  : "rgba(16,185,129,0.15)",
                color: copied ? "#10b981" : "#34d399",
                border: `1px solid ${copied ? "rgba(16,185,129,0.4)" : "rgba(16,185,129,0.25)"}`,
                boxShadow: copied ? "0 0 12px rgba(16,185,129,0.15)" : "none",
              }}
            >
              {copied ? (
                <>
                  <svg width="15" height="15" fill="none" viewBox="0 0 24 24">
                    <path
                      d="M20 6L9 17l-5-5"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  Link Copied!
                </>
              ) : (
                <>
                  <svg width="15" height="15" fill="none" viewBox="0 0 24 24">
                    <rect
                      x="9"
                      y="9"
                      width="13"
                      height="13"
                      rx="2"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                    <path
                      d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                  Copy Link
                </>
              )}
            </button>

            {/* Open in new tab */}
            <a
              href="/portal"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200"
              style={{
                background: "rgba(99,102,241,0.12)",
                color: "#a5b4fc",
                border: "1px solid rgba(99,102,241,0.2)",
              }}
            >
              <svg width="15" height="15" fill="none" viewBox="0 0 24 24">
                <path
                  d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <polyline
                  points="15 3 21 3 21 9"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <line
                  x1="10"
                  y1="14"
                  x2="21"
                  y2="3"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              Open Portal
            </a>

            {/* Share via WhatsApp */}
            <button
              onClick={shareWhatsApp}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200"
              style={{
                background: "rgba(37,211,102,0.12)",
                color: "#4ade80",
                border: "1px solid rgba(37,211,102,0.2)",
              }}
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
              </svg>
              Share on WhatsApp
            </button>
          </div>
        </div>

        {/* ── What customers can see ── */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              icon: "🤲",
              label: "Total Donors",
              value: stats.totalDonors.toString(),
              sub: "on the donor list",
              color: "#10b981",
              bg: "rgba(16,185,129,0.08)",
              border: "rgba(16,185,129,0.15)",
            },
            {
              icon: "💰",
              label: "Total Donations",
              value: formatCurrency(stats.totalAmount),
              sub: "visible to public",
              color: "#34d399",
              bg: "rgba(52,211,153,0.08)",
              border: "rgba(52,211,153,0.15)",
            },
            {
              icon: "🌙",
              label: "Ramadan Collections",
              value: formatCurrency(stats.ramadanAmount),
              sub: "displayed on portal",
              color: "#a78bfa",
              bg: "rgba(167,139,250,0.08)",
              border: "rgba(167,139,250,0.15)",
            },
            {
              icon: "📅",
              label: "Upcoming Events",
              value: stats.upcomingEvents.toString(),
              sub: "shown on portal",
              color: "#fbbf24",
              bg: "rgba(251,191,36,0.08)",
              border: "rgba(251,191,36,0.15)",
            },
          ].map((s, i) => (
            <div
              key={i}
              className="rounded-2xl p-5"
              style={{
                background: s.bg,
                border: `1px solid ${s.border}`,
              }}
            >
              <div className="text-2xl mb-3">{s.icon}</div>
              <p className="text-xl font-bold" style={{ color: s.color }}>
                {s.value}
              </p>
              <p
                className="text-xs font-semibold mt-1 uppercase tracking-wider"
                style={{ color: "#94a3b8" }}
              >
                {s.label}
              </p>
              <p className="text-xs mt-0.5" style={{ color: "#334155" }}>
                {s.sub}
              </p>
            </div>
          ))}
        </div>

        {/* ── What's on the portal ── */}
        <div
          className="rounded-2xl p-6"
          style={{
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <h3
            className="text-sm font-semibold uppercase tracking-widest mb-5"
            style={{ color: "#475569" }}
          >
            What customers see on the portal
          </h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              {
                icon: "💰",
                title: "Financial Overview",
                desc: "Total donations, Jumu'ah collections, Ramadan total and current balance",
              },
              {
                icon: "🕌",
                title: "Prayer Timings",
                desc: "All 6 daily prayers — updated instantly when you change them in Prayer Timings",
              },
              {
                icon: "🤲",
                title: "Donor Names",
                desc: "Searchable list of all donors with amounts and dates",
              },
              {
                icon: "📅",
                title: "Upcoming Events",
                desc: "All events you add in the Events module appear here automatically",
              },
              {
                icon: "🗺️",
                title: "Masjid Location",
                desc: "Google Maps showing the masjid — configured in Prayer Timings → Masjid Info",
              },
              {
                icon: "📝",
                title: "Masjid Info",
                desc: "Name, address, phone and about text — set in Prayer Timings → Masjid Info",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-4 rounded-xl"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.05)",
                }}
              >
                <span className="text-xl flex-shrink-0 mt-0.5">
                  {item.icon}
                </span>
                <div>
                  <p
                    className="text-sm font-semibold"
                    style={{ color: "#e2e8f0" }}
                  >
                    {item.title}
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: "#475569" }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Note ── */}
        <div
          className="flex items-start gap-3 px-4 py-3.5 rounded-xl"
          style={{
            background: "rgba(245,158,11,0.06)",
            border: "1px solid rgba(245,158,11,0.15)",
          }}
        >
          <svg
            className="w-4 h-4 flex-shrink-0 mt-0.5"
            fill="none"
            viewBox="0 0 24 24"
            style={{ color: "#f59e0b" }}
          >
            <circle
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="2"
            />
            <line
              x1="12"
              y1="8"
              x2="12"
              y2="12"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="12"
              y1="16"
              x2="12.01"
              y2="16"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <p className="text-xs" style={{ color: "#78716c" }}>
            The portal at{" "}
            <span className="font-mono" style={{ color: "#d97706" }}>
              /portal
            </span>{" "}
            is completely public — no login needed. Share it freely with your
            community via WhatsApp, social media, or any messaging app. All data
            updates in real-time as you manage the admin panel.
          </p>
        </div>
      </div>
    </div>
  );
}
