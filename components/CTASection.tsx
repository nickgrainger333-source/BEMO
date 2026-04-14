"use client";

import { ArrowRight, CalendarDays } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Nav panel */}
        <div
          className="relative rounded-3xl overflow-hidden px-8 py-16 sm:px-14 text-center"
          style={{
            background: "linear-gradient(145deg, #01143A 0%, #03265F 55%, #021F4E 100%)",
          }}
        >
          {/* Ambient orbs */}
          <div
            className="absolute top-0 right-0 w-72 h-72 rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(255,130,16,0.12) 0%, transparent 70%)",
              transform: "translate(25%, -30%)",
            }}
          />
          <div
            className="absolute bottom-0 left-0 w-80 h-80 rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(33,215,232,0.08) 0%, transparent 70%)",
              transform: "translate(-25%, 30%)",
            }}
          />

          {/* Content */}
          <div className="relative z-10 space-y-7 max-w-2xl mx-auto">
            <div>
              <span
                className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase px-3 py-1.5 rounded-full mb-6"
                style={{
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  color: "rgba(255,255,255,0.75)",
                }}
              >
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: "#4CBB17",
                    display: "inline-block",
                    boxShadow: "0 0 0 2px rgba(76,187,23,0.3)",
                  }}
                />
                Limited Beta Spots Remaining
              </span>
            </div>

            <h2
              className="text-4xl sm:text-5xl font-black leading-tight tracking-tight"
              style={{ color: "#fff" }}
            >
              Your mission deserves better than{" "}
              <span
                style={{
                  background: "linear-gradient(90deg, #FF8210, #FFD180)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                spreadsheets and silence.
              </span>
            </h2>

            <p
              className="text-lg leading-relaxed max-w-lg mx-auto"
              style={{ color: "rgba(255,255,255,0.7)" }}
            >
              Join 40+ nonprofit teams already using BeMo to connect their
              funding, communications, and execution in one clear system.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <button
                className="inline-flex items-center justify-center gap-2 px-8 py-4 min-h-[52px] font-semibold text-base rounded-xl cursor-pointer transition-all duration-150"
                style={{
                  background: "#fff",
                  color: "#05347E",
                  border: "none",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.25)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-2px)";
                  (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 6px 20px rgba(0,0,0,0.3)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.transform = "";
                  (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 2px 8px rgba(0,0,0,0.25)";
                }}
              >
                Start Free Today
                <ArrowRight size={18} />
              </button>
              <button
                className="inline-flex items-center justify-center gap-2 px-8 py-4 min-h-[52px] font-semibold text-base rounded-xl cursor-pointer transition-all duration-150"
                style={{
                  background: "rgba(255,255,255,0.08)",
                  color: "rgba(255,255,255,0.9)",
                  border: "1px solid rgba(255,255,255,0.18)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background =
                    "rgba(255,255,255,0.14)";
                  (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background =
                    "rgba(255,255,255,0.08)";
                  (e.currentTarget as HTMLButtonElement).style.transform = "";
                }}
              >
                <CalendarDays size={18} />
                Schedule a Demo
              </button>
            </div>

            <p
              className="text-sm"
              style={{ color: "rgba(255,255,255,0.45)" }}
            >
              ✓ No credit card required &nbsp;·&nbsp; ✓ Full feature access &nbsp;·&nbsp; ✓ Cancel anytime
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

