"use client";

export function HowItWorks() {
  const layers = [
    {
      title: "Purpose",
      subtitle: "Why you exist",
      description:
        "Define your mission and ensure every team member understands it.",
      number: "01",
    },
    {
      title: "Process",
      subtitle: "How the work gets done",
      description: "Streamline workflows and eliminate bottlenecks in execution.",
      number: "02",
    },
    {
      title: "Story",
      subtitle: "How you communicate",
      description:
        "Share your impact story with stakeholders and the community.",
      number: "03",
    },
  ];

  return (
    <section id="how-it-works" className="py-20 px-6">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-block glass-dark px-4 py-2 rounded-full text-sm font-medium">
            <span className="text-primary">→</span> The Framework
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold">
            Three Layers of <span className="gradient-text">Excellence</span>
          </h2>
        </div>

        {/* Layers */}
        <div className="space-y-8">
          {layers.map((layer, index) => (
            <div
              key={index}
              className={`glass-dark p-8 sm:p-12 rounded-2xl flex items-start gap-8 hover:bg-white/15 transition-all ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
            >
              {/* Number */}
              <div className="flex-shrink-0">
                <div className="text-6xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  {layer.number}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 space-y-3">
                <h3 className="text-2xl font-bold">{layer.title}</h3>
                <p className="text-primary font-semibold">{layer.subtitle}</p>
                <p className="text-white/70 leading-relaxed">
                  {layer.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Text */}
        <div className="text-center space-y-4 pt-8">
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            BeMo connects these three layers in one system, eliminating
            duplication and helping teams move forward with more clarity.
          </p>
        </div>
      </div>
    </section>
  );
}
