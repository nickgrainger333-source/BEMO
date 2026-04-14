"use client";

import { Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "BeMo fundamentally changed how we operate. For the first time, our grants team and our programs team actually share the same picture. We lost a funder last year because of a late report — that would never happen now.",
    author: "Sarah Johnson",
    role: "Executive Director",
    org: "Community First Foundation",
    initials: "SJ",
    focus: "Funding Coordination",
    accentA: "#05347E",
    accentB: "#2B5FBF",
  },
  {
    quote:
      "I was skeptical that anything could replace our spreadsheets. But BeMo didn't ask us to change how we think — it just made everything visible. The time we save on coordination alone has been transformative.",
    author: "Michael Chen",
    role: "VP of Operations",
    org: "Global Impact Initiative",
    initials: "MC",
    focus: "Team Efficiency",
    accentA: "#FF8210",
    accentB: "#F4790C",
  },
  {
    quote:
      "Our funders now comment on how polished and consistent our reporting is. That comes from BeMo surfacing the right data at the right time. We went from dreading quarterly reports to actually feeling proud of them.",
    author: "Dr. Lisa Martinez",
    role: "Development Director",
    org: "Education for All",
    initials: "LM",
    focus: "Impact Reporting",
    accentA: "#4CBB17",
    accentB: "#43A914",
  },
];

export function Testimonials() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14 space-y-4">
          <span className="eyebrow">Social Proof</span>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-sapphire-900">
            Trusted by{" "}
            <span className="gradient-text">nonprofit leaders</span>
          </h2>
          <p className="text-lg text-sapphire-600 max-w-lg mx-auto leading-relaxed">
            Hear from the teams who use BeMo every day to run their
            organizations with more clarity and less chaos.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.author} className="card-hover p-8 flex flex-col gap-5">

              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className="fill-solar-400 text-solar-400"
                  />
                ))}
              </div>

              {/* Focus tag */}
              <span
                className="self-start text-2xs font-bold tracking-widest uppercase px-2.5 py-1 rounded-full"
                style={{
                  background: `${t.accentA}12`,
                  color: t.accentA,
                  border: `1px solid ${t.accentA}20`,
                }}
              >
                {t.focus}
              </span>

              {/* Quote */}
              <blockquote className="flex-1">
                {/* Decorative open-quote */}
                <div
                  className="text-[56px] leading-none mb-1 font-black"
                  style={{ color: t.accentA, opacity: 0.14, lineHeight: 0.8 }}
                  aria-hidden="true"
                >
                  &ldquo;
                </div>
                <p className="text-sm text-sapphire-700 leading-relaxed">
                  {t.quote}
                </p>
              </blockquote>

              {/* Author */}
              <div
                className="flex items-center gap-3 pt-4"
                style={{
                  borderTop: `1px solid ${t.accentA}18`,
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    background: `linear-gradient(135deg, ${t.accentA}, ${t.accentB})`,
                    color: "#fff",
                    fontSize: 12,
                    fontWeight: 800,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="font-bold text-sapphire-900 text-sm">{t.author}</p>
                  <p className="text-2xs text-sapphire-500 font-medium">
                    {t.role} · {t.org}
                  </p>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Trust bar */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10 text-center text-sm text-sapphire-600">
          <div>
            <span className="block text-2xl font-black text-sapphire-900 tracking-tight">40+</span>
            nonprofits in beta
          </div>
          <div className="hidden sm:block w-px h-10 bg-sapphire-200" />
          <div>
            <span className="block text-2xl font-black text-sapphire-900 tracking-tight">94%</span>
            team alignment
          </div>
          <div className="hidden sm:block w-px h-10 bg-sapphire-200" />
          <div>
            <span className="block text-2xl font-black text-sapphire-900 tracking-tight">3×</span>
            faster reporting
          </div>
        </div>

      </div>
    </section>
  );
}

