"use client";

import { ArrowRight } from "lucide-react";

export function ValueProposition() {
  return (
    <section className="py-20 px-6 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-primary to-transparent rounded-full blur-3xl opacity-10" />
      </div>

      <div className="max-w-7xl mx-auto space-y-16">
        <h2 className="text-4xl sm:text-5xl font-bold text-center">
          Designed for <span className="gradient-text">Real Nonprofits</span>
        </h2>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Text */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold">The Problem</h3>
              <p className="text-white/70 text-lg leading-relaxed">
                Nonprofits spend countless hours chasing information between
                tools. Your funding team doesn't talk to your programs team.
                Your communications team starts from scratch every time.
              </p>
            </div>

            <div className="space-y-4 pt-6">
              <h3 className="text-2xl font-bold">The Solution</h3>
              <p className="text-white/70 text-lg leading-relaxed">
                One connected model. Zero duplication. Your entire organization
                working from the same foundation, moving real work forward
                instead of chasing alignment.
              </p>
            </div>

            <button className="mt-8 px-8 py-4 bg-gradient-to-r from-primary to-secondary rounded-lg font-semibold text-lg hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 transform hover:scale-105 flex items-center gap-2 w-fit">
              Get Started Today
              <ArrowRight size={20} />
            </button>
          </div>

          {/* Right - Visual */}
          <div className="relative">
            <div className="space-y-4">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="glass-dark p-6 rounded-xl hover:bg-white/15 transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex-shrink-0 group-hover:scale-110 transition-transform" />
                    <div>
                      <h4 className="font-semibold">Feature {item}</h4>
                      <p className="text-sm text-white/60">
                        Streamline your workflow
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
