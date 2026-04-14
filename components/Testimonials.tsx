"use client";

import { Star } from "lucide-react";

export function Testimonials() {
  const testimonials = [
    {
      quote:
        "BeMo transformed how our team communicates. We finally have one source of truth.",
      author: "Sarah Johnson",
      role: "Executive Director",
      organization: "Community First Foundation",
      avatar: "SJ",
    },
    {
      quote:
        "The time we save coordinating between teams is incredible. We can focus on our mission.",
      author: "Michael Chen",
      role: "Operations Manager",
      organization: "Global Impact Initiative",
      avatar: "MC",
    },
    {
      quote:
        "Our funders love how clear and organized our updates are now. Professionalism level up.",
      author: "Dr. Lisa Martinez",
      role: "Development Director",
      organization: "Education for All",
      avatar: "LM",
    },
  ];

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-dark via-dark-secondary to-dark">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-block glass-dark px-4 py-2 rounded-full text-sm font-medium">
            <span className="text-primary">→</span> Social Proof
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold">
            Trusted by <span className="gradient-text">nonprofit leaders</span>
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="glass-dark p-8 rounded-2xl space-y-4 hover:bg-white/15 transition-all"
            >
              {/* Stars */}
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="fill-secondary text-secondary"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-lg italic text-white/80">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="pt-4 border-t border-white/10 space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-bold text-sm">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{testimonial.author}</p>
                    <p className="text-xs text-white/60">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-xs text-white/50">{testimonial.organization}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
