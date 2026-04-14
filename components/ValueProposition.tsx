"use client";

import { ArrowRight, Check, X } from "lucide-react";

const painPoints = [
  "6 disconnected tools that don't share data",
  "Grant reports that take 2 weeks to compile",
  "New staff spending months getting up to speed",
  "Communications that restart from zero every cycle",
  "Leadership blind to program status until a crisis",
];

const solutions = [
  {
    title: "Connected Operations",
    body: "Your grants, programs, and communications share a single foundational data model. No more spreadsheets-as-databases.",
    accent: "#05347E",
    bg: "#E9F0FA",
  },
  {
    title: "Automated Intelligence",
    body: "Reports assemble from live data. What used to take 2 weeks now takes 2 hours — with more consistency and less stress.",
    accent: "#FF8210",
    bg: "#FFF3E6",
  },
  {
    title: "Organizational Memory",
    body: "Your team's institutional knowledge is structured, searchable, and transferable. New hires get context in days, not months.",
    accent: "#4CBB17",
    bg: "#EAF7E3",
  },
  {
    title: "Executive Visibility",
    body: "Leadership gains real-time clarity on program health, funding pipeline, and team workload — without asking for updates.",
    accent: "#21D7E8",
    bg: "#E4FAFB",
  },
];

export function ValueProposition() {
  return (
    <section className="py-20 px-6 section-tinted">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14 space-y-4">
          <span className="eyebrow">Built for Real Nonprofits</span>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-sapphire-900">
            Designed for the way{" "}
            <span className="gradient-text">you actually work</span>
          </h2>
          <p className="text-lg text-sapphire-600 max-w-xl mx-auto leading-relaxed">
            Most software is built for corporate teams. BeMo is built for
            mission-driven organizations that need clarity, not complexity.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 xl:gap-16 items-start">

          {/* ── LEFT: Pain → Gain ────────────────── */}
          <div className="space-y-6">
            {/* Before */}
            <div className="card p-7">
              <div
                className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase mb-5 px-3 py-1.5 rounded-full"
                style={{ background: "#FFF3E6", color: "#DB6B09", border: "1px solid #FFD8B0" }}
              >
                <X size={11} />
                Before BeMo
              </div>
              <ul className="space-y-3">
                {painPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-3 text-sm text-sapphire-700">
                    <span
                      className="flex-shrink-0 mt-0.5"
                      style={{
                        width: 18,
                        height: 18,
                        borderRadius: "50%",
                        background: "#FFF3E6",
                        border: "1.5px solid #FFD8B0",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <X size={10} color="#DB6B09" />
                    </span>
                    {pt}
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA */}
            <button className="btn-primary-lg">
              See the difference yourself
              <ArrowRight size={18} />
            </button>

            {/* Stat callout */}
            <div
              className="rounded-xl p-5 border"
              style={{ background: "#E9F0FA", borderColor: "#C8D9F3" }}
            >
              <p className="text-sm text-sapphire-700 leading-relaxed">
                <span className="font-black text-sapphire-900 text-base">
                  83% of nonprofit staff
                </span>{" "}
                say coordination overhead is their biggest barrier to program
                impact. BeMo was built to close that gap.
              </p>
            </div>
          </div>

          {/* ── RIGHT: Solutions ─────────────────── */}
          <div className="space-y-4">
            <div
              className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase mb-1 px-3 py-1.5 rounded-full"
              style={{ background: "#EAF7E3", color: "#378F10", border: "1px solid #C8EDB7" }}
            >
              <Check size={11} />
              With BeMo
            </div>
            {solutions.map((s) => (
              <div
                key={s.title}
                className="card p-6 flex gap-4 items-start group cursor-default"
                style={{
                  borderLeft: `3px solid ${s.accent}`,
                  transition: "transform 0.2s, box-shadow 0.2s",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.transform = "translateX(3px)";
                  el.style.boxShadow = "0 4px 16px rgba(1,20,58,0.09)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.transform = "";
                  el.style.boxShadow = "";
                }}
              >
                <div
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 9,
                    background: s.bg,
                    border: `1px solid ${s.accent}25`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    marginTop: 2,
                  }}
                >
                  <Check size={16} color={s.accent} />
                </div>
                <div>
                  <h4 className="font-bold text-sapphire-900 text-sm mb-1">{s.title}</h4>
                  <p className="text-sm text-sapphire-600 leading-relaxed">{s.body}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

