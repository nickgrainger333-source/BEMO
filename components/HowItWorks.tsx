"use client";

import { Compass, GitMerge, Megaphone } from "lucide-react";

const layers = [
  {
    number: "01",
    icon: Compass,
    title: "Purpose",
    subtitle: "Why your organization exists",
    description:
      "Define your theory of change and make it visible to your entire team. BeMo structures your mission as a living foundation — not a static document — so every grant application, program design, and team decision stays anchored to your real why.",
    highlight: "Mission alignment that scales as you grow.",
    accent: "#05347E",
    lightBg: "#E9F0FA",
  },
  {
    number: "02",
    icon: GitMerge,
    title: "Process",
    subtitle: "How the work actually gets done",
    description:
      "Map your programs, funding cycles, and communications into connected workflows. Eliminate the hand-off friction that creates gaps between your grant team, your programs team, and your ops team — they all see the same picture.",
    highlight: "One model. Zero duplication.",
    accent: "#FF8210",
    lightBg: "#FFF3E6",
  },
  {
    number: "03",
    icon: Megaphone,
    title: "Story",
    subtitle: "How you share your impact",
    description:
      "Your data becomes your narrative. BeMo automatically surfaces the right evidence — program outcomes, funding milestones, team progress — so you can produce compelling funder reports, board updates, and community communications without starting from scratch every time.",
    highlight: "Reports that write themselves.",
    accent: "#4CBB17",
    lightBg: "#EAF7E3",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="eyebrow">The Framework</span>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-sapphire-900">
            Three layers of{" "}
            <span className="gradient-text">excellence</span>
          </h2>
          <p className="text-lg text-sapphire-600 max-w-xl mx-auto leading-relaxed">
            BeMo connects purpose, process, and story in one system — so your
            team stops chasing alignment and starts creating momentum.
          </p>
        </div>

        {/* Layers */}
        <div className="space-y-6">
          {layers.map((layer, i) => {
            const Icon = layer.icon;
            const isReversed = i % 2 === 1;
            return (
              <div
                key={layer.number}
                className={`card p-8 sm:p-10 flex flex-col lg:flex-row gap-8 lg:gap-14 items-start lg:items-center ${
                  isReversed ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Number + Icon */}
                <div className="flex-shrink-0 flex lg:flex-col items-center lg:items-start gap-4">
                  <div
                    className="text-[64px] font-black leading-none"
                    style={{ color: layer.accent, opacity: 0.18, letterSpacing: "-0.04em" }}
                  >
                    {layer.number}
                  </div>
                  <div
                    className="icon-chip"
                    style={{ background: layer.lightBg, border: `1px solid ${layer.accent}30` }}
                  >
                    <Icon size={22} color={layer.accent} />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 space-y-3">
                  <div className="flex items-baseline gap-3 flex-wrap">
                    <h3 className="text-2xl font-black tracking-tight text-sapphire-900">
                      {layer.title}
                    </h3>
                    <span className="text-sm font-semibold" style={{ color: layer.accent }}>
                      — {layer.subtitle}
                    </span>
                  </div>
                  <p className="text-base text-sapphire-600 leading-relaxed max-w-prose">
                    {layer.description}
                  </p>
                  <div
                    className="inline-flex items-center gap-2 text-sm font-semibold rounded-lg px-3 py-2 mt-1"
                    style={{ background: layer.lightBg, color: layer.accent }}
                  >
                    <span
                      style={{
                        width: 5,
                        height: 5,
                        borderRadius: "50%",
                        background: layer.accent,
                        display: "inline-block",
                        flexShrink: 0,
                      }}
                    />
                    {layer.highlight}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom callout */}
        <div
          className="mt-10 rounded-2xl p-8 text-center border"
          style={{ background: "#F1F5FD", borderColor: "#C8D9F3" }}
        >
          <p className="text-base text-sapphire-700 max-w-2xl mx-auto leading-relaxed">
            Teams using BeMo report{" "}
            <strong className="text-sapphire-900">40% fewer coordination meetings</strong>{" "}
            and{" "}
            <strong className="text-sapphire-900">3× faster reporting cycles</strong>{" "}
            after their first 30 days.
          </p>
        </div>

      </div>
    </section>
  );
}

