"use client";

import { useState, useEffect } from "react";
import {
  getDonations,
  getRamadanDonations,
  getMasjidConfig,
  getPrayerTimings,
  getEvents,
  formatCurrency,
} from "@/lib/storage";
import type { Donation, Event } from "@/lib/types";

const PRAYER_META = [
  { key: "fajr", label: "Fajr", arabic: "الفجر", icon: "🌙", color: "#818cf8" },
  {
    key: "dhuhr",
    label: "Dhuhr",
    arabic: "الظهر",
    icon: "☀️",
    color: "#fbbf24",
  },
  { key: "asr", label: "Asr", arabic: "العصر", icon: "🌤️", color: "#34d399" },
  {
    key: "maghrib",
    label: "Maghrib",
    arabic: "المغرب",
    icon: "🌅",
    color: "#fb923c",
  },
  {
    key: "isha",
    label: "Isha",
    arabic: "العشاء",
    icon: "✨",
    color: "#a78bfa",
  },
  {
    key: "jummuah",
    label: "Jumu'ah",
    arabic: "الجمعة",
    icon: "🕌",
    color: "#10b981",
  },
] as const;

const STARS = [
  { top: 5, left: 10, s: 1.5, d: 3, dl: 0 },
  { top: 12, left: 75, s: 1, d: 4, dl: 1 },
  { top: 8, left: 45, s: 2, d: 2.5, dl: 0.5 },
  { top: 20, left: 88, s: 1.3, d: 3.5, dl: 2 },
  { top: 3, left: 30, s: 1.8, d: 2.8, dl: 0.3 },
  { top: 18, left: 60, s: 1.1, d: 4.2, dl: 1.5 },
  { top: 28, left: 5, s: 1.6, d: 3.1, dl: 0.8 },
];

export default function PortalPage() {
  const [donations, setDonations] = useState<Donation[]>([]);
  const [ramadan, setRamadan] = useState<{ amount: number; count: number }>({
    amount: 0,
    count: 0,
  });
  const [bills, setBills] = useState<number>(0);
  const [prayers, setPrayers] = useState<Record<string, string>>({});
  const [events, setEvents] = useState<Event[]>([]);
  const [config, setConfig] = useState({
    name: "Al-Noor Masjid",
    address: "",
    phone: "",
    about: "",
    lat: "51.5074",
    lng: "-0.1278",
    googleMapsEmbedUrl: "",
  });
  const [donorSearch, setDonorSearch] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const d = getDonations();
    const r = getRamadanDonations();
    const b = ((): number => {
      try {
        const raw = localStorage.getItem("masjid_bills");
        if (!raw) return 975; // default seed total
        const bills = JSON.parse(raw) as Array<{ amount: number }>;
        return bills.reduce((sum, b) => sum + b.amount, 0);
      } catch {
        return 0;
      }
    })();
    const pr = getPrayerTimings();
    const ev = getEvents();
    const cfg = getMasjidConfig();

    setDonations(d);
    setRamadan({
      amount: r.reduce((s, x) => s + x.amount, 0),
      count: r.length,
    });
    setBills(b);
    setPrayers({
      fajr: pr.fajr,
      dhuhr: pr.dhuhr,
      asr: pr.asr,
      maghrib: pr.maghrib,
      isha: pr.isha,
      jummuah: pr.jummuah,
    });
    setEvents(ev);
    setConfig(cfg);
    setMounted(true);
  }, []);

  const totalDonations = donations.reduce((s, d) => s + d.amount, 0);
  const fridayTotal = donations
    .filter((d) => d.purpose === "friday")
    .reduce((s, d) => s + d.amount, 0);
  const balance = totalDonations + ramadan.amount - bills;

  const filteredDonors = donations
    .filter((d) =>
      d.donorName.toLowerCase().includes(donorSearch.toLowerCase()),
    )
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const today = new Date().toISOString().split("T")[0];
  const upcomingEvents = events
    .filter((e) => e.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date));

  const mapSrc =
    config.googleMapsEmbedUrl ||
    `https://maps.google.com/maps?q=${encodeURIComponent(config.lat + "," + config.lng)}&z=15&output=embed`;

  if (!mounted) return null;

  return (
    <div
      className="min-h-screen"
      style={{
        background:
          "radial-gradient(ellipse at 30% 0%, #051a30 0%, #020c18 50%, #000a10 100%)",
      }}
    >
      {/* ── Stars ── */}
      {STARS.map((s, i) => (
        <div
          key={i}
          className="fixed rounded-full pointer-events-none"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: s.s,
            height: s.s,
            background: "white",
            animation: `twinkle ${s.d}s ${s.dl}s ease-in-out infinite`,
            zIndex: 0,
          }}
        />
      ))}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "url(\"data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 5 L32 20 L47 20 L35 29 L39 44 L30 35 L21 44 L25 29 L13 20 L28 20Z' fill='none' stroke='rgba(16,185,129,0.04)' stroke-width='1'/%3E%3C/svg%3E\")",
          opacity: 0.5,
          zIndex: 0,
        }}
      />

      <div className="relative z-10">
        {/* ── HERO ── */}
        <section className="relative overflow-hidden pt-16 pb-20 px-4 text-center">
          {/* Crescent moon */}
          <div
            className="absolute top-6 right-16 pointer-events-none"
            style={{ animation: "crescentOrbit 8s ease-in-out infinite" }}
          >
            <svg width="70" height="70" viewBox="0 0 70 70" fill="none">
              <defs>
                <radialGradient id="heroMoon" cx="35%" cy="30%" r="65%">
                  <stop offset="0%" stopColor="#fef9c3" />
                  <stop offset="50%" stopColor="#fde68a" />
                  <stop offset="100%" stopColor="#d97706" />
                </radialGradient>
                <mask id="heroCresc">
                  <circle cx="35" cy="35" r="28" fill="white" />
                  <circle cx="50" cy="25" r="22" fill="black" />
                </mask>
              </defs>
              <circle
                cx="35"
                cy="35"
                r="28"
                fill="url(#heroMoon)"
                mask="url(#heroCresc)"
              />
            </svg>
          </div>

          <div className="max-w-3xl mx-auto">
            <p
              className="text-3xl mb-3"
              style={{
                color: "rgba(251,191,36,0.7)",
                fontFamily: "serif",
                letterSpacing: "0.1em",
              }}
            >
              بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ
            </p>
            <h1
              className="text-4xl sm:text-5xl font-bold mb-3"
              style={{
                color: "#f8fafc",
                letterSpacing: "-0.03em",
                animation: "cardReveal 0.8s ease-out",
              }}
            >
              {config.name}
            </h1>
            {config.address && (
              <p
                className="text-base mb-2 flex items-center justify-center gap-2"
                style={{ color: "#94a3b8" }}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24">
                  <path
                    d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"
                    fill="currentColor"
                  />
                </svg>
                {config.address}
              </p>
            )}
            {config.phone && (
              <p className="text-sm mb-4" style={{ color: "#475569" }}>
                📞 {config.phone}
              </p>
            )}
            {config.about && (
              <p
                className="text-base leading-relaxed max-w-xl mx-auto"
                style={{ color: "#64748b" }}
              >
                {config.about}
              </p>
            )}
            <div className="flex items-center gap-2 justify-center mt-6">
              <div
                style={{
                  height: 1,
                  width: 60,
                  background:
                    "linear-gradient(90deg, transparent, rgba(16,185,129,0.5))",
                }}
              />
              <p
                className="text-xs uppercase tracking-widest"
                style={{ color: "#10b981" }}
              >
                Public Portal
              </p>
              <div
                style={{
                  height: 1,
                  width: 60,
                  background:
                    "linear-gradient(90deg, rgba(16,185,129,0.5), transparent)",
                }}
              />
            </div>
          </div>
        </section>

        {/* ── FINANCIALS ── */}
        <section className="px-4 py-10 max-w-5xl mx-auto">
          <SectionHeading
            icon="💰"
            title="Financial Overview"
            arabic="المالية"
          />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
            {[
              {
                label: "Total Donations",
                value: formatCurrency(totalDonations),
                sub: `${donations.length} donors`,
                color: "#10b981",
                icon: "🤲",
              },
              {
                label: "Jumu'ah Collections",
                value: formatCurrency(fridayTotal),
                sub: "Friday donations",
                color: "#f59e0b",
                icon: "🕌",
              },
              {
                label: "Ramadan Collections",
                value: formatCurrency(ramadan.amount),
                sub: `${ramadan.count} donations`,
                color: "#a78bfa",
                icon: "🌙",
              },
              {
                label: "Current Balance",
                value: formatCurrency(balance),
                sub: "After expenses",
                color: balance >= 0 ? "#34d399" : "#f87171",
                icon: "📊",
              },
            ].map((stat, i) => (
              <div
                key={i}
                className="rounded-2xl p-5 text-center"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  animation: `cardReveal ${0.3 + i * 0.1}s ease-out`,
                }}
              >
                <div className="text-2xl mb-2">{stat.icon}</div>
                <p className="text-xl font-bold" style={{ color: stat.color }}>
                  {stat.value}
                </p>
                <p
                  className="text-xs font-semibold mt-1"
                  style={{ color: "#94a3b8" }}
                >
                  {stat.label}
                </p>
                <p className="text-xs mt-0.5" style={{ color: "#334155" }}>
                  {stat.sub}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── PRAYER TIMES ── */}
        <section className="px-4 py-10 max-w-5xl mx-auto">
          <SectionHeading
            icon="🕌"
            title="Prayer Timings"
            arabic="أوقات الصلاة"
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-6">
            {PRAYER_META.map((pm, i) => (
              <div
                key={pm.key}
                className="rounded-2xl px-5 py-5 flex items-center gap-4"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  animation: `cardReveal ${0.2 + i * 0.08}s ease-out`,
                }}
              >
                <div className="text-3xl">{pm.icon}</div>
                <div>
                  <p
                    className="text-xs font-semibold uppercase tracking-wider"
                    style={{ color: pm.color }}
                  >
                    {pm.label}
                  </p>
                  <p
                    className="text-2xl font-bold mt-0.5"
                    style={{ color: "#f1f5f9" }}
                  >
                    {prayers[pm.key] || "--:--"}
                  </p>
                  <p className="text-xs" style={{ color: "#334155" }}>
                    {pm.arabic}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── DONOR LIST ── */}
        <section className="px-4 py-10 max-w-5xl mx-auto">
          <SectionHeading
            icon="🤲"
            title="Our Generous Donors"
            arabic="المتبرعون"
          />
          <div className="mt-6">
            {/* Search */}
            <div className="relative mb-5" style={{ maxWidth: 380 }}>
              <svg
                className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none"
                fill="none"
                viewBox="0 0 24 24"
                style={{ color: "#334155" }}
              >
                <circle
                  cx="11"
                  cy="11"
                  r="8"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  d="M21 21l-4.35-4.35"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <input
                type="text"
                placeholder="Search donor name…"
                value={donorSearch}
                onChange={(e) => setDonorSearch(e.target.value)}
                className="input-field pl-10"
              />
            </div>

            <div
              className="rounded-2xl overflow-hidden"
              style={{ border: "1px solid rgba(255,255,255,0.07)" }}
            >
              <div
                className="grid grid-cols-12 px-4 py-3 text-xs font-semibold uppercase tracking-wider"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  color: "#475569",
                  borderBottom: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <div className="col-span-5">Donor</div>
                <div className="col-span-3">Amount</div>
                <div className="col-span-2 hidden sm:block">Purpose</div>
                <div className="col-span-2 text-right">Date</div>
              </div>
              {filteredDonors.length === 0 ? (
                <div className="py-12 text-center" style={{ color: "#334155" }}>
                  No donors found
                </div>
              ) : (
                filteredDonors.slice(0, 30).map((d, i) => (
                  <div
                    key={d.id}
                    className="grid grid-cols-12 px-4 py-3.5 text-sm transition-colors"
                    style={{
                      borderBottom: "1px solid rgba(255,255,255,0.04)",
                      background:
                        i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.01)",
                    }}
                  >
                    <div className="col-span-5 flex items-center gap-2.5">
                      <div
                        className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold"
                        style={{
                          background: "rgba(16,185,129,0.12)",
                          color: "#10b981",
                          border: "1px solid rgba(16,185,129,0.2)",
                        }}
                      >
                        {d.donorName.charAt(0)}
                      </div>
                      <span style={{ color: "#e2e8f0" }}>{d.donorName}</span>
                    </div>
                    <div
                      className="col-span-3 font-semibold"
                      style={{ color: "#34d399" }}
                    >
                      {formatCurrency(d.amount)}
                    </div>
                    <div className="col-span-2 hidden sm:block">
                      <span
                        className={`badge badge-${d.purpose === "general" ? "green" : d.purpose === "ramadan" ? "gold" : d.purpose === "friday" ? "blue" : "purple"} text-xs`}
                      >
                        {d.purpose === "friday"
                          ? "Jumu'ah"
                          : d.purpose.charAt(0).toUpperCase() +
                            d.purpose.slice(1)}
                      </span>
                    </div>
                    <div
                      className="col-span-2 text-right text-xs"
                      style={{ color: "#475569" }}
                    >
                      {new Date(d.date).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>
            {filteredDonors.length > 30 && (
              <p
                className="text-center text-xs mt-3"
                style={{ color: "#334155" }}
              >
                Showing first 30 of {filteredDonors.length} donors
              </p>
            )}
          </div>
        </section>

        {/* ── UPCOMING EVENTS ── */}
        {upcomingEvents.length > 0 && (
          <section className="px-4 py-10 max-w-5xl mx-auto">
            <SectionHeading
              icon="📅"
              title="Upcoming Events"
              arabic="الفعاليات"
            />
            <div className="grid sm:grid-cols-2 gap-4 mt-6">
              {upcomingEvents.map((ev, i) => (
                <div
                  key={ev.id}
                  className="rounded-2xl overflow-hidden"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.07)",
                    animation: `cardReveal ${0.2 + i * 0.1}s ease-out`,
                  }}
                >
                  {ev.imageUrl && (
                    <div className="h-36 overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={ev.imageUrl}
                        alt={ev.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h3
                        className="font-semibold"
                        style={{ color: "#f1f5f9" }}
                      >
                        {ev.title}
                      </h3>
                      <span className="badge badge-green text-xs flex-shrink-0">
                        Upcoming
                      </span>
                    </div>
                    <div
                      className="flex items-center gap-3 text-xs mb-3"
                      style={{ color: "#64748b" }}
                    >
                      <span className="flex items-center gap-1">
                        <svg
                          className="w-3 h-3"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <rect
                            x="3"
                            y="4"
                            width="18"
                            height="18"
                            rx="2"
                            stroke="currentColor"
                            strokeWidth="2"
                          />
                          <line
                            x1="16"
                            y1="2"
                            x2="16"
                            y2="6"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                          <line
                            x1="8"
                            y1="2"
                            x2="8"
                            y2="6"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                          <line
                            x1="3"
                            y1="10"
                            x2="21"
                            y2="10"
                            stroke="currentColor"
                            strokeWidth="2"
                          />
                        </svg>
                        {new Date(ev.date).toLocaleDateString("en-GB", {
                          weekday: "short",
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </span>
                      {ev.time && <span>🕐 {ev.time}</span>}
                    </div>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "#64748b" }}
                    >
                      {ev.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── MAP ── */}
        <section className="px-4 py-10 max-w-5xl mx-auto">
          <SectionHeading icon="🗺️" title="Find Us" arabic="موقعنا" />
          <div
            className="mt-6 rounded-2xl overflow-hidden"
            style={{ border: "1px solid rgba(255,255,255,0.1)", height: 380 }}
          >
            <iframe
              src={mapSrc}
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Masjid Location"
            />
          </div>
          {config.address && (
            <p
              className="text-sm text-center mt-3"
              style={{ color: "#475569" }}
            >
              📍 {config.address}
            </p>
          )}
        </section>

        {/* ── Footer ── */}
        <footer
          className="text-center py-10 px-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
        >
          <p
            className="text-2xl mb-2"
            style={{ color: "rgba(251,191,36,0.5)", fontFamily: "serif" }}
          >
            اللَّهُمَّ تَقَبَّلْ مِنَّا
          </p>
          <p className="text-xs" style={{ color: "#1e293b" }}>
            © {new Date().getFullYear()} {config.name} · All rights reserved
          </p>
        </footer>
      </div>
    </div>
  );
}

function SectionHeading({
  icon,
  title,
  arabic,
}: {
  icon: string;
  title: string;
  arabic: string;
}) {
  return (
    <div className="flex items-center gap-4">
      <div className="text-2xl">{icon}</div>
      <div>
        <h2 className="text-xl font-bold" style={{ color: "#f1f5f9" }}>
          {title}
        </h2>
        <p
          className="text-sm"
          style={{ color: "#334155", fontFamily: "serif" }}
        >
          {arabic}
        </p>
      </div>
      <div
        className="flex-1 ml-2"
        style={{
          height: 1,
          background:
            "linear-gradient(90deg, rgba(16,185,129,0.3), transparent)",
        }}
      />
    </div>
  );
}
