"use client";

import {
  Target,
  TrendingUp,
  FileBarChart,
  Users,
  Send,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: Target,
    title: "Mission Command",
    description:
      "Keep every program and team member anchored to your theory of change. Mission alignment that's visible, not just framed on a wall.",
    accent: "#05347E",
    accentLight: "#E9F0FA",
    iconColor: "#fff",
    tag: "Clarity",
  },
  {
    icon: TrendingUp,
    title: "Funding Intelligence",
    description:
      "Track grant cycles, donation trends, and budget health in real time. Never be caught off-guard by a deadline or a funding gap again.",
    accent: "#FF8210",
    accentLight: "#FFF3E6",
    iconColor: "#fff",
    tag: "Grants",
  },
  {
    icon: FileBarChart,
    title: "Impact Reporting",
    description:
      "Surface the data your funders care about automatically. Turn event notes and program data into polished reports — in hours, not weeks.",
    accent: "#05347E",
    accentLight: "#E9F0FA",
    iconColor: "#fff",
    tag: "Reports",
  },
  {
    icon: Users,
    title: "Team Coordination",
    description:
      "Assign ownership, resolve blockers, and run cross-team workstreams without a dozen follow-up emails. Everyone moves together.",
    accent: "#4CBB17",
    accentLight: "#EAF7E3",
    iconColor: "#fff",
    tag: "Teams",
  },
  {
    icon: Send,
    title: "Stakeholder Comms",
    description:
      "Coordinate donor newsletters, board updates, and community outreach from a single hub your whole team can trust and access.",
    accent: "#21D7E8",
    accentLight: "#E4FAFB",
    iconColor: "#fff",
    tag: "Outreach",
  },
  {
    icon: ShieldCheck,
    title: "Secure by Design",
    description:
      "Role-based permissions, comprehensive audit trails, and SOC 2-aligned data handling. Security that earns your stakeholders' trust.",
    accent: "#FF8210",
    accentLight: "#FFF3E6",
    iconColor: "#fff",
    tag: "Security",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 px-6 section-tinted">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14 space-y-4">
          <span className="eyebrow">Why BeMo</span>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-sapphire-900">
            Everything you need{" "}
            <span className="gradient-text">to thrive</span>
          </h2>
          <p className="text-lg text-sapphire-600 max-w-xl mx-auto leading-relaxed">
            Six core capabilities designed specifically for the way modern
            nonprofits actually work.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="group card-hover p-7 cursor-default"
                style={{ borderTop: `3px solid ${f.accent}` }}
              >
                {/* Top row */}
                <div className="flex items-start justify-between mb-5">
                  {/* Icon chip */}
                  <div
                    className="icon-chip"
                    style={{ background: f.accent }}
                  >
                    <Icon size={20} color={f.iconColor} />
                  </div>
                  {/* Tag badge */}
                  <span
                    className="text-2xs font-bold tracking-widest uppercase"
                    style={{ color: f.accent, opacity: 0.7 }}
                  >
                    {f.tag}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-sapphire-900 mb-2 tracking-tight">
                  {f.title}
                </h3>
                <p className="text-sm text-sapphire-600 leading-relaxed">
                  {f.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

