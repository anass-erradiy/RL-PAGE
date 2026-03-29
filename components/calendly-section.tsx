"use client";

import { useEffect } from "react";
import { Calendar, Clock, CheckCircle } from "lucide-react";

export function CalendlySection() {
  useEffect(() => {
    // Load Calendly widget script
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Cleanup script on unmount
      const existingScript = document.querySelector(
        'script[src="https://assets.calendly.com/assets/external/widget.js"]'
      );
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, []);

  return (
    <section id="book-call" className="px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm">
            <Calendar className="h-4 w-4 text-blue-400" />
            <span className="text-blue-300">Schedule Your Consultation</span>
          </div>

          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            Book a{" "}
            <span className="text-gradient">Free Strategy Call</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Let&apos;s discuss how PropelAI can help automate your real estate business 
            and save you hours every week.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Left Side - Benefits */}
          <div className="flex flex-col justify-center space-y-6">
            <h3 className="text-lg font-semibold">What to Expect</h3>
            
            {[
              {
                icon: Clock,
                title: "30-Minute Call",
                description: "A focused conversation about your business needs",
              },
              {
                icon: CheckCircle,
                title: "Custom Strategy",
                description: "Personalized automation recommendations for your workflow",
              },
              {
                icon: Calendar,
                title: "No Commitment",
                description: "Free consultation with zero pressure to sign up",
              },
            ].map((item) => (
              <div key={item.title} className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/10">
                  <item.icon className="h-5 w-5 text-blue-400" />
                </div>
                <div>
                  <h4 className="font-medium">{item.title}</h4>
                  <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Calendly Embed - Takes 2 columns */}
          <div className="lg:col-span-2">
            <div className="glass-card overflow-hidden rounded-2xl">
              <div
                className="calendly-inline-widget"
                data-url="https://calendly.com/minchanger02/30min"
                style={{ minWidth: "320px", height: "700px" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
