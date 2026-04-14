"use client";

import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-20 px-6 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-l from-primary via-secondary to-transparent rounded-full blur-3xl opacity-20 animate-pulse" />
      </div>

      <div className="max-w-4xl mx-auto text-center space-y-8">
        <h2 className="text-5xl sm:text-6xl font-bold leading-tight">
          Ready to bring{" "}
          <span className="gradient-text">clarity and momentum</span> to your
          work?
        </h2>

        <p className="text-xl text-white/70 max-w-2xl mx-auto">
          Join the public beta and help shape the future of nonprofit
          collaboration. Limited spots available.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <button className="px-10 py-4 min-h-12 bg-gradient-to-r from-primary to-secondary rounded-lg font-semibold text-lg hover:shadow-lg hover:shadow-primary/50 transition-all duration-200 transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white flex items-center justify-center gap-2">
            Join the Free Beta
            <ArrowRight size={20} />
          </button>
          <button className="px-10 py-4 min-h-12 glass-dark rounded-lg font-semibold text-lg hover:bg-white/20 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
            Schedule a Demo
          </button>
        </div>

        {/* Trust indicators */}
        <div className="pt-8 space-y-4">
          <p className="text-sm text-white/50">
            ✓ No credit card required • ✓ Multi-team support • ✓ Full feature
            access
          </p>
        </div>
      </div>
    </section>
  );
}
