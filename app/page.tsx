"use client";

import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { TrustSection } from "@/components/trust-section";
import { HowItWorksSection } from "@/components/how-it-works-section";
import { MidCtaSection } from "@/components/mid-cta-section";
import { BenefitsSection } from "@/components/benefits-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { CalendlySection } from "@/components/calendly-section";
import { FinalCtaSection } from "@/components/final-cta-section";
import { Footer } from "@/components/footer";

export default function Home() {
  const scrollToCalendly = () => {
    const element = document.getElementById("book-call");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="page-gradient relative min-h-screen">
      <Header onBookCall={scrollToCalendly} />
      <main>
        <HeroSection onBookCall={scrollToCalendly} onLearnMore={() => scrollToSection("how-it-works")} />
        <TrustSection />
        <HowItWorksSection />
        <MidCtaSection onBookCall={scrollToCalendly} />
        <BenefitsSection />
        <TestimonialsSection />
        <CalendlySection />
        <FinalCtaSection onBookCall={scrollToCalendly} />
      </main>
      <Footer />
    </div>
  );
}
