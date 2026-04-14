"use client";

import { ArrowRight, CheckCircle2 } from "lucide-react";
import { DashboardPreview } from "./DashboardPreview";

const trustPoints = [
  "No credit card required",
  "Free forever plan",
  "Setup in under 10 minutes",
];

export function HeroSection() {
  return (
    <section className="relative pt-16 pb-16 lg:pt-24 lg:pb-24 overflow-hidden">
      {/* Subtle background */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div
          className="absolute top-0 left-0 w-full h-full"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 10% 0%, rgba(5,52,126,0.07) 0%, transparent 70%), radial-gradient(ellipse 40% 40% at 90% 10%, rgba(33,215,232,0.06) 0%, transparent 60%)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-10 xl:gap-16 items-center">

          {/* ── LEFT: Copy ─────────────────────── */}
          <div className="space-y-7">
            {/* Eyebrow */}
            <div>
              <span className="eyebrow">
                <span
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    background: "#4CBB17",
                    display: "inline-block",
                    boxShadow: "0 0 0 2px rgba(76,187,23,0.25)",
                  }}
                />
                Now in Public Beta
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl sm:text-6xl lg:text-[58px] xl:text-[66px] font-black leading-[1.04] tracking-tight text-sapphire-900">
              Where{" "}
              <span className="gradient-text">Missions</span>
              <br />
              Gain{" "}
              <span className="gradient-text">Momentum</span>
            </h1>

            {/* Sub */}
            <p className="text-lg text-sapphire-600 leading-relaxed max-w-[480px]">
              Connect your grant tracking, team communications, and program
              execution in one intelligent system — built so nonprofit teams
              can move faster with more clarity.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button className="btn-primary-lg">
                Start Free Today
                <ArrowRight size={18} />
              </button>
              <button
                onClick={() =>
                  document
                    .getElementById("features")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="btn-secondary-lg"
              >
                See How It Works
              </button>
            </div>

            {/* Trust list */}
            <ul className="flex flex-col sm:flex-row flex-wrap gap-x-5 gap-y-2 pt-1">
              {trustPoints.map((pt) => (
                <li
                  key={pt}
                  className="flex items-center gap-1.5 text-sm text-sapphire-600"
                >
                  <CheckCircle2 size={15} className="text-verdant-500 flex-shrink-0" />
                  {pt}
                </li>
              ))}
            </ul>

            {/* Social proof avatars */}
            <div className="flex items-center gap-3 pt-2">
              <div className="flex -space-x-2">
                {["SJ", "MC", "LM", "RO", "TK"].map((initials) => (
                  <div
                    key={initials}
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      border: "2px solid #fff",
                      background: "linear-gradient(135deg, #05347E, #2B5FBF)",
                      color: "#fff",
                      fontSize: 10,
                      fontWeight: 800,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "0 1px 3px rgba(1,20,58,0.15)",
                    }}
                  >
                    {initials}
                  </div>
                ))}
              </div>
              <p className="text-sm text-sapphire-600">
                <span className="font-bold text-sapphire-900">40+</span>{" "}
                nonprofits already in the beta
              </p>
            </div>
          </div>

          {/* ── RIGHT: Dashboard preview ────────── */}
          <div className="relative w-full">
            {/* Ambient glow */}
            <div
              className="absolute -inset-4 -z-10 rounded-3xl"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(5,52,126,0.08) 0%, transparent 70%)",
              }}
            />
            <DashboardPreview />
          </div>

        </div>
      </div>
    </section>
  );
}

