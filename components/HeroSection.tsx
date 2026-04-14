"use client";

import { ArrowRight } from "lucide-react";

export function HeroSection() {
  const scrollToFeatures = () => {
    document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-primary to-transparent rounded-full blur-3xl opacity-20 animate-pulse" />
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-gradient-to-l from-secondary to-transparent rounded-full blur-3xl opacity-20 animate-pulse" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Main Content */}
        <div className="space-y-8 text-center mb-16">
          {/* Badge */}
          <div className="inline-block">
            <div className="glass-dark px-4 py-2 rounded-full text-sm font-medium">
              <span className="text-primary">→</span> Now in Public Beta
            </div>
          </div>

          {/* Headline */}
          <div className="space-y-4">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
              Where{" "}
              <span className="gradient-text-animated">
                Missions Gain
              </span>
              <br />
              <span className="gradient-text-animated">Momentum</span>
            </h1>

            <p className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
              Connect your funding, communications, and execution in one shared
              system. Built for nonprofit teams that want clarity, not chaos.
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <button className="px-8 py-4 min-h-12 bg-gradient-to-r from-primary to-secondary rounded-lg font-semibold text-lg hover:shadow-lg hover:shadow-primary/50 transition-all duration-200 transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white flex items-center justify-center gap-2">
              Join the Free Beta
              <ArrowRight size={20} />
            </button>
            <button
              onClick={scrollToFeatures}
              className="px-8 py-4 min-h-12 glass-dark rounded-lg font-semibold text-lg hover:bg-white/20 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary flex items-center justify-center gap-2"
            >
              Learn More
              <ArrowRight size={20} />
            </button>
          </div>
        </div>

        {/* Visual Element - Dashboard Preview */}
        <div className="relative mt-20">
          <div className="glass-dark p-1 rounded-2xl overflow-hidden">
            <div className="bg-gradient-to-br from-dark-secondary via-dark-tertiary to-dark-secondary rounded-xl p-8 sm:p-12 min-h-96 flex flex-col justify-center items-center space-y-4 relative">
              {/* Animated background elements */}
              <div className="absolute top-10 left-10 w-20 h-20 border border-primary/20 rounded-full animate-float" />
              <div className="absolute bottom-20 right-10 w-32 h-32 border border-secondary/10 rounded-lg animate-pulse" />

              <p className="text-white/50 text-center max-w-md relative z-10">
                ✨ Dashboard Preview - Coming Soon
              </p>
              <div className="text-4xl font-bold text-white/20 relative z-10">
                Unified Platform
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
