"use client";

interface LoaderProps {
  message?: string;
}

export default function Loader({ message = "Loading..." }: LoaderProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center"
      style={{
        background:
          "radial-gradient(ellipse at center, #020c18 0%, #000a10 100%)",
      }}
    >
      {/* Twinkling stars */}
      {[
        { top: 10, left: 20, s: 1.5, d: 2.5, dl: 0 },
        { top: 25, left: 70, s: 1, d: 3.5, dl: 1 },
        { top: 15, left: 55, s: 2, d: 2, dl: 0.5 },
        { top: 60, left: 10, s: 1.5, d: 4, dl: 1.5 },
        { top: 80, left: 80, s: 1, d: 3, dl: 0.8 },
        { top: 45, left: 90, s: 1.8, d: 2.8, dl: 2 },
        { top: 70, left: 40, s: 1.2, d: 3.8, dl: 0.3 },
        { top: 5, left: 85, s: 1.6, d: 2.3, dl: 1.2 },
      ].map((star, i) => (
        <div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            top: `${star.top}%`,
            left: `${star.left}%`,
            width: star.s,
            height: star.s,
            background: "white",
            animation: `twinkle ${star.d}s ${star.dl}s ease-in-out infinite`,
          }}
        />
      ))}

      {/* Main loader widget */}
      <div className="relative flex flex-col items-center">
        {/* Crescent moon above */}
        <div
          style={{
            marginBottom: 24,
            animation: "crescentOrbit 4s ease-in-out infinite",
          }}
        >
          <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
            <defs>
              <radialGradient id="lMoon" cx="35%" cy="30%" r="65%">
                <stop offset="0%" stopColor="#fef9c3" />
                <stop offset="50%" stopColor="#fde68a" />
                <stop offset="100%" stopColor="#d97706" />
              </radialGradient>
              <mask id="lCrescent">
                <circle cx="28" cy="28" r="22" fill="white" />
                <circle cx="40" cy="20" r="17" fill="black" />
              </mask>
            </defs>
            <circle
              cx="28"
              cy="28"
              r="22"
              fill="url(#lMoon)"
              mask="url(#lCrescent)"
            />
          </svg>
        </div>

        {/* Three concentric spinning rings */}
        <div className="relative" style={{ width: 100, height: 100 }}>
          {/* Ring 1 */}
          <div
            className="absolute inset-0 rounded-full border-2 border-transparent"
            style={{
              borderTopColor: "#10b981",
              animation: "loaderRing 1s linear infinite",
            }}
          />
          {/* Ring 2 */}
          <div
            className="absolute rounded-full border-2 border-transparent"
            style={{
              inset: 10,
              borderTopColor: "#f59e0b",
              animation: "loaderRing 1.5s linear infinite reverse",
            }}
          />
          {/* Ring 3 */}
          <div
            className="absolute rounded-full border-2 border-transparent"
            style={{
              inset: 22,
              borderTopColor: "rgba(16,185,129,0.5)",
              animation: "loaderRing 0.8s linear infinite",
            }}
          />
          {/* Center pulsing core */}
          <div
            className="absolute rounded-full flex items-center justify-center"
            style={{
              inset: 34,
              background:
                "radial-gradient(circle, rgba(16,185,129,0.3) 0%, rgba(5,150,105,0.1) 100%)",
              animation: "breathe 1.5s ease-in-out infinite",
            }}
          />
        </div>

        {/* Pulsing dots */}
        <div className="flex items-center gap-2 mt-8">
          {[0, 0.2, 0.4].map((delay, i) => (
            <div
              key={i}
              className="rounded-full"
              style={{
                width: 8,
                height: 8,
                background: i === 1 ? "#f59e0b" : "#10b981",
                animation: `loaderDot 1.2s ${delay}s ease-in-out infinite`,
              }}
            />
          ))}
        </div>

        {/* Text */}
        <p
          className="mt-5 text-base font-semibold tracking-widest uppercase"
          style={{
            color: "#10b981",
            animation: "textGlow 2s ease-in-out infinite",
            letterSpacing: "0.2em",
          }}
        >
          {message}
        </p>
        <p
          className="mt-1 text-xs"
          style={{ color: "#1e3a2f", fontStyle: "italic" }}
        >
          بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ
        </p>
      </div>
    </div>
  );
}
