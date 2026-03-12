"use client";

import { useEffect, useState } from "react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  HeartHandshake,
  Moon,
  FileText,
  CalendarDays,
  TrendingUp,
  Users,
  DollarSign,
  Award,
} from "lucide-react";
import Header from "@/components/Header";
import { useSidebarToggle } from "@/app/(dashboard)/layout";
import {
  getDonations,
  getRamadanDonations,
  getBills,
  getEvents,
  formatCurrency,
} from "@/lib/storage";

const MONTHLY_LABELS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const COLORS = ["#10b981", "#f59e0b", "#3b82f6", "#8b5cf6"];

export default function DashboardPage() {
  const toggle = useSidebarToggle();
  const [stats, setStats] = useState({
    totalDonations: 0,
    yearlyCollections: 0,
    fridayCollections: 0,
    ramadanCollections: 0,
    totalBills: 0,
    upcomingEvents: 0,
  });
  const [monthlyData, setMonthlyData] = useState<
    { name: string; donations: number; ramadan: number }[]
  >([]);
  const [purposeData, setPurposeData] = useState<
    { name: string; value: number }[]
  >([]);
  const [recentDonations, setRecentDonations] = useState<
    ReturnType<typeof getDonations>
  >([]);

  useEffect(() => {
    const donations = getDonations();
    const ramadan = getRamadanDonations();
    const bills = getBills();
    const events = getEvents();
    const today = new Date().toISOString().split("T")[0];

    const totalDonations = donations.reduce((s, d) => s + d.amount, 0);
    const currentYear = new Date().getFullYear().toString();
    const yearlyCollections = donations
      .filter((d) => d.date.startsWith(currentYear))
      .reduce((s, d) => s + d.amount, 0);
    const fridayCollections = donations
      .filter((d) => d.purpose === "friday")
      .reduce((s, d) => s + d.amount, 0);
    const ramadanCollections = [
      ...donations.filter((d) => d.purpose === "ramadan"),
      ...ramadan,
    ].reduce((s, d) => s + d.amount, 0);
    const totalBills = bills.reduce((s, b) => s + b.amount, 0);
    const upcomingEvents = events.filter((e) => e.date >= today).length;

    setStats({
      totalDonations,
      yearlyCollections,
      fridayCollections,
      ramadanCollections,
      totalBills,
      upcomingEvents,
    });
    setRecentDonations(donations.slice(0, 5));

    // Monthly data (current year)
    const monthly = MONTHLY_LABELS.map((name, idx) => {
      const month = String(idx + 1).padStart(2, "0");
      const prefix = `${currentYear}-${month}`;
      const don = donations
        .filter((d) => d.date.startsWith(prefix))
        .reduce((s, d) => s + d.amount, 0);
      const ram = ramadan
        .filter((d) => d.date.startsWith(prefix))
        .reduce((s, d) => s + d.amount, 0);
      return { name, donations: don, ramadan: ram };
    });
    setMonthlyData(monthly);

    // Purpose pie data
    const purposeTotals: Record<string, number> = {
      General: 0,
      Ramadan: 0,
      "Jumu'ah": 0,
      "Special Event": 0,
    };
    donations.forEach((d) => {
      if (d.purpose === "general") purposeTotals["General"] += d.amount;
      else if (d.purpose === "ramadan") purposeTotals["Ramadan"] += d.amount;
      else if (d.purpose === "friday") purposeTotals["Jumu'ah"] += d.amount;
      else purposeTotals["Special Event"] += d.amount;
    });
    setPurposeData(
      Object.entries(purposeTotals).map(([name, value]) => ({ name, value })),
    );
  }, []);

  const statCards = [
    {
      label: "Total Donations",
      value: formatCurrency(stats.totalDonations),
      icon: HeartHandshake,
      color: "#10b981",
      bg: "rgba(16,185,129,0.1)",
      change: "+12% this month",
    },
    {
      label: "Yearly Collections",
      value: formatCurrency(stats.yearlyCollections),
      icon: TrendingUp,
      color: "#3b82f6",
      bg: "rgba(59,130,246,0.1)",
      change: `${new Date().getFullYear()}`,
    },
    {
      label: "Jumu'ah Collections",
      value: formatCurrency(stats.fridayCollections),
      icon: Users,
      color: "#8b5cf6",
      bg: "rgba(139,92,246,0.1)",
      change: "All Fridays",
    },
    {
      label: "Ramadan Collections",
      value: formatCurrency(stats.ramadanCollections),
      icon: Moon,
      color: "#f59e0b",
      bg: "rgba(245,158,11,0.1)",
      change: "This Ramadan",
    },
    {
      label: "Total Bills",
      value: formatCurrency(stats.totalBills),
      icon: FileText,
      color: "#ef4444",
      bg: "rgba(239,68,68,0.1)",
      change: "All expenses",
    },
    {
      label: "Upcoming Events",
      value: stats.upcomingEvents.toString(),
      icon: CalendarDays,
      color: "#06b6d4",
      bg: "rgba(6,182,212,0.1)",
      change: "Scheduled",
    },
  ];

  return (
    <div>
      <Header
        title="Dashboard"
        subtitle="Welcome back — here's your Masjid overview"
        onMenuToggle={toggle}
      />

      <div className="p-4 md:p-6 space-y-6">
        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          {statCards.map((card, i) => (
            <div
              key={i}
              className="glass-card rounded-2xl p-4 md:p-5 hover:border-emerald-500/20 transition-all duration-300"
              style={{
                animation: `slideUp ${0.1 + i * 0.07}s ease-out forwards`,
                opacity: 0,
              }}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p
                    className="text-xs font-medium truncate"
                    style={{ color: "#64748b" }}
                  >
                    {card.label}
                  </p>
                  <p
                    className="text-lg md:text-xl font-bold mt-1 truncate"
                    style={{ color: "#f8fafc" }}
                  >
                    {card.value}
                  </p>
                  <p className="text-xs mt-1" style={{ color: card.color }}>
                    {card.change}
                  </p>
                </div>
                <div
                  className="w-9 h-9 md:w-10 md:h-10 rounded-xl flex-shrink-0 flex items-center justify-center"
                  style={{ background: card.bg }}
                >
                  <card.icon
                    style={{ width: "18px", height: "18px", color: card.color }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
          {/* Area chart */}
          <div className="xl:col-span-2 glass-card rounded-2xl p-4 md:p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3
                  className="font-semibold text-sm"
                  style={{ color: "#f8fafc" }}
                >
                  Monthly Collections
                </h3>
                <p className="text-xs mt-0.5" style={{ color: "#475569" }}>
                  Donations vs Ramadan collections
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span
                  className="flex items-center gap-1.5 text-xs"
                  style={{ color: "#64748b" }}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ background: "#10b981" }}
                  />{" "}
                  Donations
                </span>
                <span
                  className="flex items-center gap-1.5 text-xs"
                  style={{ color: "#64748b" }}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ background: "#f59e0b" }}
                  />{" "}
                  Ramadan
                </span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart
                data={monthlyData}
                margin={{ top: 5, right: 5, left: -20, bottom: 0 }}
              >
                <defs>
                  <linearGradient
                    id="colorDonations"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorRamadan" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(255,255,255,0.04)"
                />
                <XAxis
                  dataKey="name"
                  tick={{ fill: "#475569", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#475569", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    background: "rgba(15,23,42,0.95)",
                    border: "1px solid rgba(16,185,129,0.2)",
                    borderRadius: "10px",
                    fontSize: "12px",
                  }}
                  labelStyle={{ color: "#94a3b8" }}
                  formatter={(v) => [`£${Number(v)}`, ""]}
                />
                <Area
                  type="monotone"
                  dataKey="donations"
                  stroke="#10b981"
                  strokeWidth={2}
                  fill="url(#colorDonations)"
                />
                <Area
                  type="monotone"
                  dataKey="ramadan"
                  stroke="#f59e0b"
                  strokeWidth={2}
                  fill="url(#colorRamadan)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Pie chart */}
          <div className="glass-card rounded-2xl p-4 md:p-5">
            <h3
              className="font-semibold text-sm mb-1"
              style={{ color: "#f8fafc" }}
            >
              By Purpose
            </h3>
            <p className="text-xs mb-4" style={{ color: "#475569" }}>
              Donation distribution
            </p>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie
                  data={purposeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {purposeData.map((_, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: "rgba(15,23,42,0.95)",
                    border: "1px solid rgba(16,185,129,0.2)",
                    borderRadius: "10px",
                    fontSize: "12px",
                  }}
                  formatter={(v) => [`£${Number(v)}`, ""]}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-1.5 mt-2">
              {purposeData.map((d, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between text-xs"
                >
                  <span
                    className="flex items-center gap-2"
                    style={{ color: "#94a3b8" }}
                  >
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ background: COLORS[i % COLORS.length] }}
                    />
                    {d.name}
                  </span>
                  <span style={{ color: "#f8fafc" }}>£{d.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bar chart + Recent donations */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          {/* Bar chart */}
          <div className="glass-card rounded-2xl p-4 md:p-5">
            <h3
              className="font-semibold text-sm mb-1"
              style={{ color: "#f8fafc" }}
            >
              Quarterly Overview
            </h3>
            <p className="text-xs mb-4" style={{ color: "#475569" }}>
              Total collections by quarter
            </p>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart
                data={[
                  {
                    name: "Q1",
                    amount: monthlyData
                      .slice(0, 3)
                      .reduce((s, d) => s + d.donations + d.ramadan, 0),
                  },
                  {
                    name: "Q2",
                    amount: monthlyData
                      .slice(3, 6)
                      .reduce((s, d) => s + d.donations + d.ramadan, 0),
                  },
                  {
                    name: "Q3",
                    amount: monthlyData
                      .slice(6, 9)
                      .reduce((s, d) => s + d.donations + d.ramadan, 0),
                  },
                  {
                    name: "Q4",
                    amount: monthlyData
                      .slice(9, 12)
                      .reduce((s, d) => s + d.donations + d.ramadan, 0),
                  },
                ]}
                margin={{ top: 5, right: 5, left: -20, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(255,255,255,0.04)"
                />
                <XAxis
                  dataKey="name"
                  tick={{ fill: "#475569", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#475569", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    background: "rgba(15,23,42,0.95)",
                    border: "1px solid rgba(16,185,129,0.2)",
                    borderRadius: "10px",
                    fontSize: "12px",
                  }}
                  formatter={(v) => [`£${Number(v)}`, "Total"]}
                />
                <Bar dataKey="amount" fill="#10b981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Recent donations */}
          <div className="glass-card rounded-2xl p-4 md:p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3
                  className="font-semibold text-sm"
                  style={{ color: "#f8fafc" }}
                >
                  Recent Donations
                </h3>
                <p className="text-xs mt-0.5" style={{ color: "#475569" }}>
                  Latest 5 contributions
                </p>
              </div>
              <DollarSign className="w-4 h-4" style={{ color: "#10b981" }} />
            </div>
            <div className="space-y-3">
              {recentDonations.length === 0 && (
                <p
                  className="text-sm text-center py-4"
                  style={{ color: "#475569" }}
                >
                  No donations yet
                </p>
              )}
              {recentDonations.map((d, i) => (
                <div
                  key={d.id}
                  className="flex items-center justify-between p-3 rounded-xl"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.04)",
                    animation: `slideUp ${0.1 + i * 0.05}s ease-out forwards`,
                    opacity: 0,
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0"
                      style={{
                        background:
                          "linear-gradient(135deg, rgba(16,185,129,0.2), rgba(5,150,105,0.1))",
                        color: "#10b981",
                      }}
                    >
                      {d.donorName.charAt(0)}
                    </div>
                    <div>
                      <p
                        className="text-sm font-medium"
                        style={{ color: "#f8fafc" }}
                      >
                        {d.donorName}
                      </p>
                      <p
                        className="text-xs capitalize"
                        style={{ color: "#475569" }}
                      >
                        {d.purpose === "friday" ? "Jumu'ah" : d.purpose} ·{" "}
                        {new Date(d.date).toLocaleDateString("en-GB", {
                          day: "2-digit",
                          month: "short",
                        })}
                      </p>
                    </div>
                  </div>
                  <span
                    className="font-semibold text-sm"
                    style={{ color: "#10b981" }}
                  >
                    £{d.amount.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Islamic quote banner */}
        <div
          className="rounded-2xl p-5 text-center"
          style={{
            background:
              "linear-gradient(135deg, rgba(16,185,129,0.08) 0%, rgba(5,150,105,0.04) 100%)",
            border: "1px solid rgba(16,185,129,0.15)",
          }}
        >
          <p
            className="text-lg font-semibold mb-1"
            style={{ color: "#10b981", direction: "rtl" }}
          >
            وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ
          </p>
          <p className="text-sm" style={{ color: "#64748b" }}>
            &quot;Establish prayer and give zakah&quot; — Quran 2:43
          </p>
        </div>
      </div>
    </div>
  );
}
