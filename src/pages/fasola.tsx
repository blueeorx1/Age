import { useEffect, useState } from "react";

const Fasola = () => {
  const [dots, setDots] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setDots((d) => (d + 1) % 4), 600);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      dir="rtl"
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden"
      style={{ background: "#f8f7f4" }}
    >
      {/* Subtle background orbs */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] rounded-full opacity-[0.07]"
          style={{ background: "radial-gradient(circle, #1e3a5f 0%, transparent 65%)" }}
        />
        <div
          className="absolute bottom-[-80px] left-[-80px] w-[400px] h-[400px] rounded-full opacity-[0.06]"
          style={{ background: "radial-gradient(circle, #c8a96e 0%, transparent 65%)" }}
        />
        <div className="absolute top-1/2 left-[15%] w-1.5 h-1.5 rounded-full opacity-20" style={{ background: "#1e3a5f" }} />
        <div className="absolute top-[30%] right-[20%] w-1 h-1 rounded-full opacity-15" style={{ background: "#c8a96e" }} />
        <div className="absolute bottom-[28%] right-[30%] w-1 h-1 rounded-full opacity-15" style={{ background: "#1e3a5f" }} />
      </div>

      {/* Top gradient bar */}
      <div
        className="fixed top-0 left-0 right-0 h-[3px]"
        style={{ background: "linear-gradient(90deg, #1e3a5f 0%, #c8a96e 50%, #1e3a5f 100%)" }}
        aria-hidden="true"
      />

      <div className="w-full max-w-md px-8 relative z-10">
        {/* Icon */}
        <div className="flex justify-center mb-10" aria-hidden="true">
          <div className="relative">
            <div
              className="w-[88px] h-[88px] rounded-[28px] flex items-center justify-center"
              style={{
                background: "linear-gradient(145deg, #1e3a5f 0%, #2d5282 100%)",
                boxShadow: "0 24px 64px rgba(30,58,95,0.28), 0 6px 20px rgba(30,58,95,0.18)",
              }}
            >
              <svg
                width="42"
                height="42"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#c8a96e"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </div>
            <div
              className="absolute inset-0 rounded-[28px]"
              style={{
                boxShadow: "0 0 0 0 rgba(30,58,95,0.3)",
                animation: "ripple 3s ease-out infinite",
              }}
            />
          </div>
        </div>

        {/* Status badge */}
        <div className="flex justify-center mb-5">
          <div
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-[11px] font-bold tracking-[0.12em] uppercase"
            style={{
              background: "rgba(200,169,110,0.11)",
              border: "1px solid rgba(200,169,110,0.3)",
              color: "#8b6914",
            }}
          >
            <span
              className="w-2 h-2 rounded-full inline-block"
              style={{
                background: "#c8a96e",
                boxShadow: "0 0 0 3px rgba(200,169,110,0.25)",
                animation: "pulse 2s ease-in-out infinite",
              }}
            />
            אחזקה מתוכננת
          </div>
        </div>

        {/* Heading */}
        <h1
          className="text-[2.6rem] font-black text-center mb-4 leading-[1.15] tracking-tight"
          style={{ color: "#111827" }}
        >
          האתר בתחזוקה
        </h1>

        {/* Decorative divider */}
        <div className="flex items-center justify-center gap-3 mb-6" aria-hidden="true">
          <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, transparent, #ddd8cf)" }} />
          <div className="w-2 h-2 rounded-full rotate-45" style={{ background: "#c8a96e" }} />
          <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, #ddd8cf, transparent)" }} />
        </div>

        {/* Body text */}
        <p className="text-center text-base leading-relaxed mb-2" style={{ color: "#4b5563" }}>
          אנו עובדים על שיפורים ועדכונים למערכת
        </p>
        <p className="text-center text-sm leading-relaxed mb-12" style={{ color: "#9ca3af" }}>
          אנא נסו שוב בעוד מספר דקות
          {".".repeat(dots).padEnd(3, "\u00a0")}
        </p>

        {/* Progress bar */}
        <div
          className="w-full rounded-full overflow-hidden mb-3"
          style={{ height: "6px", background: "#ebe8e0" }}
          aria-hidden="true"
        >
          <div
            className="h-full rounded-full relative overflow-hidden"
            style={{
              width: "60%",
              background: "linear-gradient(90deg, #1e3a5f 0%, #2d5282 60%, #c8a96e 100%)",
            }}
          >
            <span
              className="absolute inset-0"
              style={{
                background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.45) 50%, transparent 100%)",
                animation: "shimmer 2.2s ease-in-out infinite",
              }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs font-medium" style={{ color: "#b0a898" }}>
            בתהליך...
          </span>
          <span className="text-xs font-extrabold tabular-nums" style={{ color: "#1e3a5f" }}>
            60%
          </span>
        </div>
      </div>

      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-150%); }
          100% { transform: translateX(250%); }
        }
        @keyframes ripple {
          0% { box-shadow: 0 0 0 0 rgba(30,58,95,0.25); }
          70% { box-shadow: 0 0 0 18px rgba(30,58,95,0); }
          100% { box-shadow: 0 0 0 0 rgba(30,58,95,0); }
        }
      `}</style>
    </div>
  );
};

export default Fasola;
