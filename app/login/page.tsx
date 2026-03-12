"use client";

import { useState, useEffect, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { login, isAuthenticated } from "@/lib/storage";

/* ── deterministic static data (no hydration mismatch) ── */
const STARS = [
  { id: 0, top: 8, left: 15, size: 1.5, dur: 3.2, delay: 0 },
  { id: 1, top: 12, left: 72, size: 1, dur: 4.1, delay: 1.2 },
  { id: 2, top: 5, left: 42, size: 2, dur: 2.8, delay: 0.5 },
  { id: 3, top: 18, left: 88, size: 1.2, dur: 3.7, delay: 2.1 },
  { id: 4, top: 25, left: 5, size: 1.8, dur: 4.5, delay: 0.8 },
  { id: 5, top: 30, left: 55, size: 1, dur: 3.0, delay: 1.5 },
  { id: 6, top: 40, left: 92, size: 2.2, dur: 2.5, delay: 0.3 },
  { id: 7, top: 50, left: 20, size: 1.3, dur: 4.8, delay: 2.4 },
  { id: 8, top: 60, left: 78, size: 1.6, dur: 3.3, delay: 0.9 },
  { id: 9, top: 70, left: 35, size: 1, dur: 4.0, delay: 1.8 },
  { id: 10, top: 78, left: 65, size: 1.9, dur: 2.7, delay: 0.2 },
  { id: 11, top: 85, left: 10, size: 1.4, dur: 3.9, delay: 1.0 },
  { id: 12, top: 90, left: 50, size: 1.1, dur: 4.3, delay: 2.8 },
  { id: 13, top: 95, left: 85, size: 1.7, dur: 3.1, delay: 0.6 },
  { id: 14, top: 3, left: 28, size: 2.1, dur: 4.6, delay: 1.9 },
  { id: 15, top: 15, left: 60, size: 1.3, dur: 3.5, delay: 0.4 },
  { id: 16, top: 35, left: 44, size: 1.8, dur: 2.9, delay: 2.2 },
  { id: 17, top: 55, left: 8, size: 1.0, dur: 4.2, delay: 1.1 },
  { id: 18, top: 65, left: 97, size: 2.3, dur: 3.8, delay: 0.7 },
  { id: 19, top: 80, left: 30, size: 1.5, dur: 4.7, delay: 2.6 },
  { id: 20, top: 22, left: 82, size: 1.2, dur: 3.4, delay: 1.4 },
  { id: 21, top: 45, left: 68, size: 1.6, dur: 2.6, delay: 0.1 },
  { id: 22, top: 72, left: 53, size: 1.9, dur: 4.4, delay: 2.0 },
  { id: 23, top: 88, left: 76, size: 1.1, dur: 3.6, delay: 1.7 },
  { id: 24, top: 7, left: 95, size: 2.0, dur: 3.0, delay: 2.3 },
  { id: 25, top: 48, left: 2, size: 1.4, dur: 4.9, delay: 0.5 },
  { id: 26, top: 33, left: 37, size: 1.7, dur: 2.8, delay: 1.6 },
  { id: 27, top: 93, left: 22, size: 1.3, dur: 3.3, delay: 2.9 },
  { id: 28, top: 62, left: 47, size: 1.5, dur: 4.1, delay: 0.3 },
  { id: 29, top: 17, left: 13, size: 2.2, dur: 3.7, delay: 1.3 },
];

const PARTICLES = [
  { id: 0, left: 10, delay: 0, dur: 8 },
  { id: 1, left: 25, delay: 1.5, dur: 10 },
  { id: 2, left: 40, delay: 3, dur: 7 },
  { id: 3, left: 60, delay: 0.8, dur: 9 },
  { id: 4, left: 75, delay: 2.2, dur: 11 },
  { id: 5, left: 88, delay: 4, dur: 8 },
  { id: 6, left: 50, delay: 1.0, dur: 12 },
  { id: 7, left: 5, delay: 2.8, dur: 9 },
];

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [step, setStep] = useState<"idle" | "success">("idle");

  useEffect(() => {
    if (isAuthenticated()) router.replace("/dashboard");
  }, [router]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }
    if (!password) {
      setError("Please enter your password.");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    const ok = login(email.trim().toLowerCase(), password);
    if (ok) {
      setStep("success");
      await new Promise((r) => setTimeout(r, 1400));
      router.push("/dashboard");
    } else {
      setError("Invalid credentials. Use admin@masjid.com / admin123");
      setLoading(false);
    }
  }

  return (
    <div
      className="relative min-h-screen overflow-hidden flex items-center justify-center"
      style={{
        background:
          "radial-gradient(ellipse at 20% 50%, #051a30 0%, #020c18 40%, #000a12 100%)",
      }}
    >
      {/* ── Deep space gradient layers ── */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 75% 20%, rgba(5,30,60,0.8) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 80% at 10% 80%, rgba(2,20,40,0.6) 0%, transparent 60%)",
          }}
        />
        <div
          className="absolute inset-0 islamic-pattern"
          style={{ opacity: 0.06 }}
        />
      </div>

      {/* ── Floating orbs ── */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "15%",
          right: "8%",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(16,185,129,0.07) 0%, transparent 70%)",
          animation: "orbFloat 15s ease-in-out infinite",
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: "10%",
          left: "5%",
          width: 300,
          height: 300,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(251,191,36,0.05) 0%, transparent 70%)",
          animation: "orbFloat 20s ease-in-out infinite reverse",
        }}
      />

      {/* ── Stars ── */}
      {STARS.map((s) => (
        <div
          key={s.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
            background: "white",
            animation: `twinkle ${s.dur}s ${s.delay}s ease-in-out infinite`,
          }}
        />
      ))}

      {/* ── Floating particles ── */}
      {PARTICLES.map((p) => (
        <div
          key={p.id}
          className="absolute pointer-events-none rounded-full"
          style={{
            bottom: 0,
            left: `${p.left}%`,
            width: 3,
            height: 3,
            background: "rgba(16,185,129,0.6)",
            animation: `particleDrift ${p.dur}s ${p.delay}s ease-in-out infinite`,
          }}
        />
      ))}

      {/* ── CRESCENT MOON (SVG — true Islamic crescent, not a sun) ── */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "6%",
          right: "10%",
          animation: "crescentOrbit 6s ease-in-out infinite",
        }}
      >
        {/* Outer glow */}
        <div
          style={{
            position: "absolute",
            inset: -30,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(251,191,36,0.15) 0%, transparent 70%)",
            filter: "blur(10px)",
          }}
        />
        <svg width="100" height="100" viewBox="0 0 100 100" fill="none">
          {/* The crescent: big bright circle minus an offset circle = crescent shape */}
          <defs>
            <radialGradient id="moonGrad" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#fef9c3" />
              <stop offset="40%" stopColor="#fde68a" />
              <stop offset="100%" stopColor="#d97706" />
            </radialGradient>
            <mask id="crescentMask">
              <circle cx="50" cy="50" r="40" fill="white" />
              <circle cx="72" cy="38" r="32" fill="black" />
            </mask>
          </defs>
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="url(#moonGrad)"
            mask="url(#crescentMask)"
          />
          {/* Subtle crater texture */}
          <ellipse
            cx="28"
            cy="58"
            rx="5"
            ry="3"
            fill="rgba(180,83,9,0.15)"
            mask="url(#crescentMask)"
          />
          <ellipse
            cx="35"
            cy="38"
            rx="3"
            ry="2"
            fill="rgba(180,83,9,0.1)"
            mask="url(#crescentMask)"
          />
        </svg>
        {/* Star next to crescent */}
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          style={{
            position: "absolute",
            top: 8,
            left: -22,
            animation: "starRotate 4s ease-in-out infinite",
          }}
        >
          <path
            d="M9 1l2.1 5.8H17l-4.7 3.4 1.8 5.8L9 12.8l-5.1 3.2 1.8-5.8L1 6.8h5.9z"
            fill="#fde68a"
          />
        </svg>
      </div>

      {/* ── Mosque silhouette SVG bottom ── */}
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none"
        style={{ height: 200 }}
      >
        <svg
          viewBox="0 0 1440 200"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          <defs>
            <linearGradient id="mosqueGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(16,100,70,0.35)" />
              <stop offset="100%" stopColor="rgba(5,50,35,0.6)" />
            </linearGradient>
          </defs>
          {/* Main building */}
          <rect
            x="200"
            y="140"
            width="1040"
            height="60"
            fill="url(#mosqueGrad)"
          />
          {/* Central dome */}
          <ellipse cx="720" cy="100" rx="130" ry="80" fill="url(#mosqueGrad)" />
          <rect
            x="590"
            y="100"
            width="260"
            height="100"
            fill="url(#mosqueGrad)"
          />
          {/* Dome finial */}
          <rect x="713" y="30" width="14" height="55" fill="url(#mosqueGrad)" />
          <ellipse
            cx="720"
            cy="30"
            rx="10"
            ry="6"
            fill="rgba(251,191,36,0.4)"
          />
          {/* Left minaret */}
          <rect
            x="260"
            y="60"
            width="28"
            height="140"
            fill="url(#mosqueGrad)"
          />
          <ellipse cx="274" cy="58" rx="18" ry="30" fill="url(#mosqueGrad)" />
          <rect x="270" y="30" width="8" height="30" fill="url(#mosqueGrad)" />
          {/* Right minaret */}
          <rect
            x="1152"
            y="60"
            width="28"
            height="140"
            fill="url(#mosqueGrad)"
          />
          <ellipse cx="1166" cy="58" rx="18" ry="30" fill="url(#mosqueGrad)" />
          <rect x="1162" y="30" width="8" height="30" fill="url(#mosqueGrad)" />
          {/* Small side domes */}
          <ellipse cx="480" cy="128" rx="60" ry="40" fill="url(#mosqueGrad)" />
          <rect
            x="420"
            y="128"
            width="120"
            height="72"
            fill="url(#mosqueGrad)"
          />
          <ellipse cx="960" cy="128" rx="60" ry="40" fill="url(#mosqueGrad)" />
          <rect
            x="900"
            y="128"
            width="120"
            height="72"
            fill="url(#mosqueGrad)"
          />
          {/* Arched windows */}
          {[320, 400, 480, 560, 640, 800, 880, 960, 1040, 1120].map((x, i) => (
            <ellipse
              key={i}
              cx={x}
              cy="170"
              rx="14"
              ry="20"
              fill="rgba(0,0,0,0.3)"
            />
          ))}
        </svg>
      </div>

      {/* ── Success overlay ── */}
      {step === "success" && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{
            background:
              "radial-gradient(circle, rgba(2,20,15,0.97) 0%, rgba(0,0,0,0.99) 100%)",
            animation: "fadeIn 0.3s ease-out",
          }}
        >
          <div className="text-center">
            <div className="relative w-24 h-24 mx-auto mb-6">
              {/* Spinning rings */}
              <div
                className="absolute inset-0 rounded-full border-2 border-transparent"
                style={{
                  borderTopColor: "#10b981",
                  animation: "loaderRing 1s linear infinite",
                }}
              />
              <div
                className="absolute inset-2 rounded-full border-2 border-transparent"
                style={{
                  borderTopColor: "#f59e0b",
                  animation: "loaderRing 1.4s linear infinite reverse",
                }}
              />
              <div
                className="absolute inset-4 rounded-full border-2 border-transparent"
                style={{
                  borderTopColor: "rgba(16,185,129,0.4)",
                  animation: "loaderRing 0.8s linear infinite",
                }}
              />
              {/* Check icon */}
              <div
                className="absolute inset-6 rounded-full flex items-center justify-center"
                style={{ background: "rgba(16,185,129,0.15)" }}
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M4 10l5 5 7-8"
                    stroke="#10b981"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
            <p
              className="text-lg font-semibold"
              style={{
                color: "#10b981",
                animation: "textGlow 1.5s ease-in-out infinite",
              }}
            >
              Welcome back, Admin
            </p>
            <p className="text-sm mt-1" style={{ color: "#475569" }}>
              Entering dashboard…
            </p>
          </div>
        </div>
      )}

      {/* ── Login card ── */}
      <div
        className="relative z-10 w-full max-w-[420px] mx-4"
        style={{
          animation: "cardReveal 0.8s cubic-bezier(0.22,1,0.36,1) forwards",
        }}
      >
        <div
          className="rounded-3xl overflow-hidden"
          style={{
            background:
              "linear-gradient(145deg, rgba(5,20,40,0.92) 0%, rgba(2,12,28,0.96) 100%)",
            backdropFilter: "blur(40px)",
            WebkitBackdropFilter: "blur(40px)",
            border: "1px solid rgba(16,185,129,0.18)",
            boxShadow:
              "0 30px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(16,185,129,0.06), inset 0 1px 0 rgba(255,255,255,0.04)",
            animation: "glowPulse 4s ease-in-out infinite",
          }}
        >
          {/* Top accent line */}
          <div
            style={{
              height: 3,
              background:
                "linear-gradient(90deg, transparent, #059669, #f59e0b, #059669, transparent)",
            }}
          />

          {/* Card innards */}
          <div className="px-8 pt-8 pb-8">
            {/* Logo area */}
            <div className="text-center mb-8">
              {/* Crescent + star icon */}
              <div className="relative w-20 h-20 mx-auto mb-5">
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(16,185,129,0.15) 0%, transparent 70%)",
                    animation: "breathe 3s ease-in-out infinite",
                  }}
                />
                <div
                  className="w-full h-full rounded-full flex items-center justify-center"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(16,185,129,0.12), rgba(5,150,105,0.06))",
                    border: "1.5px solid rgba(16,185,129,0.3)",
                  }}
                >
                  <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
                    <defs>
                      <radialGradient
                        id="bigMoonGrad"
                        cx="35%"
                        cy="30%"
                        r="65%"
                      >
                        <stop offset="0%" stopColor="#fef9c3" />
                        <stop offset="50%" stopColor="#fde68a" />
                        <stop offset="100%" stopColor="#d97706" />
                      </radialGradient>
                      <mask id="bigCrescent">
                        <circle cx="22" cy="22" r="16" fill="white" />
                        <circle cx="30" cy="16" r="13" fill="black" />
                      </mask>
                    </defs>
                    <circle
                      cx="22"
                      cy="22"
                      r="16"
                      fill="url(#bigMoonGrad)"
                      mask="url(#bigCrescent)"
                    />
                    <path
                      d="M34 8 L35.5 12 L39 12 L36.5 14.5 L37.5 18 L34 16 L30.5 18 L31.5 14.5 L29 12 L32.5 12 Z"
                      fill="#fde68a"
                      opacity="0.9"
                    />
                  </svg>
                </div>
              </div>

              <h1
                className="text-2xl font-bold tracking-tight"
                style={{ color: "#f8fafc", letterSpacing: "-0.025em" }}
              >
                Masjid Admin
              </h1>
              <p
                className="text-sm mt-1"
                style={{
                  color: "rgba(16,185,129,0.8)",
                  fontStyle: "italic",
                  letterSpacing: "0.05em",
                }}
              >
                بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ
              </p>
              <div className="flex items-center gap-2 justify-center mt-3">
                <div
                  style={{
                    height: 1,
                    width: 40,
                    background:
                      "linear-gradient(90deg, transparent, rgba(16,185,129,0.4))",
                  }}
                />
                <p className="text-xs" style={{ color: "#334155" }}>
                  Management Panel
                </p>
                <div
                  style={{
                    height: 1,
                    width: 40,
                    background:
                      "linear-gradient(90deg, rgba(16,185,129,0.4), transparent)",
                  }}
                />
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email */}
              <div>
                <label
                  className="block text-xs font-semibold mb-2 uppercase tracking-widest"
                  style={{ color: "#64748b" }}
                >
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                      <path
                        d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
                        stroke="rgba(16,185,129,0.5)"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <polyline
                        points="22,6 12,13 2,6"
                        stroke="rgba(16,185,129,0.5)"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@masjid.com"
                    className="input-field pl-10"
                    autoComplete="email"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label
                  className="block text-xs font-semibold mb-2 uppercase tracking-widest"
                  style={{ color: "#64748b" }}
                >
                  Password
                </label>
                <div className="relative">
                  <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                      <rect
                        x="3"
                        y="11"
                        width="18"
                        height="11"
                        rx="2"
                        stroke="rgba(16,185,129,0.5)"
                        strokeWidth="2"
                      />
                      <path
                        d="M7 11V7a5 5 0 0 1 10 0v4"
                        stroke="rgba(16,185,129,0.5)"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="input-field pl-10 pr-12"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg transition-colors"
                    style={{ color: "#475569" }}
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Error */}
              {error && (
                <div
                  className="flex items-start gap-2.5 px-3.5 py-3 rounded-xl text-sm"
                  style={{
                    background: "rgba(239,68,68,0.08)",
                    border: "1px solid rgba(239,68,68,0.2)",
                    color: "#f87171",
                  }}
                >
                  <svg
                    className="w-4 h-4 flex-shrink-0 mt-0.5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {error}
                </div>
              )}

              {/* Submit button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2.5 transition-all duration-300 mt-2"
                style={{
                  background: loading
                    ? "rgba(5,150,105,0.4)"
                    : "linear-gradient(135deg, #059669 0%, #047857 100%)",
                  color: "white",
                  boxShadow: loading
                    ? "none"
                    : "0 8px 30px rgba(5,150,105,0.35), inset 0 1px 0 rgba(255,255,255,0.1)",
                  cursor: loading ? "not-allowed" : "pointer",
                  transform: loading ? "scale(0.99)" : "scale(1)",
                }}
              >
                {loading ? (
                  <>
                    {/* Fancy inline loader */}
                    <div className="relative w-5 h-5">
                      <div
                        className="absolute inset-0 rounded-full border-2 border-transparent"
                        style={{
                          borderTopColor: "rgba(255,255,255,0.9)",
                          animation: "loaderRing 0.8s linear infinite",
                        }}
                      />
                      <div
                        className="absolute inset-1 rounded-full border-2 border-transparent"
                        style={{
                          borderTopColor: "rgba(255,255,255,0.4)",
                          animation: "loaderRing 1.2s linear infinite reverse",
                        }}
                      />
                    </div>
                    Authenticating…
                  </>
                ) : (
                  <>
                    <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
                      <path
                        d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <polyline
                        points="10 17 15 12 10 7"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <line
                        x1="15"
                        y1="12"
                        x2="3"
                        y2="12"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                    Sign In to Dashboard
                  </>
                )}
              </button>
            </form>

            {/* Demo credentials */}
            <div
              className="mt-5 px-4 py-3 rounded-xl text-center"
              style={{
                background: "rgba(16,185,129,0.04)",
                border: "1px dashed rgba(16,185,129,0.15)",
              }}
            >
              <p className="text-xs" style={{ color: "#475569" }}>
                Demo —{" "}
                <span style={{ color: "#10b981" }}>admin@masjid.com</span> /{" "}
                <span style={{ color: "#10b981" }}>admin123</span>
              </p>
            </div>

            {/* Public portal link */}
            <div className="mt-4 text-center">
              <a
                href="/portal"
                className="text-xs transition-colors"
                style={{ color: "#334155" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color =
                    "#10b981";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color =
                    "#334155";
                }}
              >
                View Public Masjid Portal →
              </a>
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-xs mt-4" style={{ color: "#1e293b" }}>
          © 2026 Masjid Management System · All rights reserved
        </p>
      </div>
    </div>
  );
}
