import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { HowItWorks } from "@/components/HowItWorks";
import { ValueProposition } from "@/components/ValueProposition";
import { Testimonials } from "@/components/Testimonials";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-dark">
      <Navigation />
      <div className="pt-16">
        <HeroSection />
        <FeaturesSection />
        <HowItWorks />
        <ValueProposition />
        <Testimonials />
        <CTASection />
      </div>
      <Footer />
    </main>
  );
}
