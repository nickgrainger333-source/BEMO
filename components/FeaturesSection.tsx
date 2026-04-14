"use client";

import {
  Zap,
  Target,
  BarChart3,
  Users,
  Shield,
  Lightbulb,
} from "lucide-react";

export function FeaturesSection() {
  const features = [
    {
      icon: Target,
      title: "Purpose Clarity",
      description:
        "Align every team member with your mission. Clear purpose drives execution.",
      color: "from-primary",
    },
    {
      icon: BarChart3,
      title: "Connectedry",
      description:
        "Break down silos between funding, operations, and communications.",
      color: "from-secondary",
    },
    {
      icon: Lightbulb,
      title: "Shared Intelligence",
      description:
        "One source of truth for all your nonprofit's critical information.",
      color: "from-primary",
    },
    {
      icon: Users,
      title: "Team Synergy",
      description:
        "Foster collaboration between departments without lost context.",
      color: "from-secondary",
    },
    {
      icon: Zap,
      title: "Momentum Builder",
      description: "Track progress, celebrate wins, maintain forward motion.",
      color: "from-primary",
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description:
        "Bank-level encryption and compliance for your sensitive data.",
      color: "from-secondary",
    },
  ];

  return (
    <section
      id="features"
      className="py-20 px-6 bg-gradient-to-b from-dark via-dark-secondary to-dark"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-block glass-dark px-4 py-2 rounded-full text-sm font-medium">
            <span className="text-primary">→</span> Why BeMo
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold">
            Everything You Need{" "}
            <span className="gradient-text">to Thrive</span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Six core capabilities designed specifically for nonprofit excellence
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group glass-dark p-8 rounded-2xl hover:bg-white/15 transition-all duration-300 hover:border-white/30 hover:-translate-y-2 cursor-pointer"
              >
                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.color} to-transparent flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}
                  role="img"
                  aria-label={feature.title}
                >
                  <Icon size={24} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-white/70 group-hover:text-white/90 transition-colors">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
