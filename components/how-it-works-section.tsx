"use client";

import { Search, Settings, TrendingUp } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: Search,
    title: "Analyze Your Business",
    description: "We start by understanding your unique processes, pain points, and goals to create a tailored automation strategy.",
  },
  {
    step: "02",
    icon: Settings,
    title: "Automate Processes",
    description: "Our AI implements smart automation across lead management, follow-ups, and daily operations.",
  },
  {
    step: "03",
    icon: TrendingUp,
    title: "Scale and Grow",
    description: "Watch your efficiency soar as automation handles the heavy lifting while you focus on growth.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            How It{" "}
            <span className="text-gradient">Works</span>
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Getting started is simple. We handle the complexity so you can focus on results.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step.title} className="group relative">
              {/* Connection line */}
              {index < steps.length - 1 && (
                <div className="absolute left-1/2 top-12 hidden h-px w-full bg-border lg:block" style={{ left: '60%' }} />
              )}
              
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-6">
                  {/* Icon container */}
                  <div className="glass-card flex h-24 w-24 items-center justify-center rounded-2xl transition-all duration-300 group-hover:-translate-y-1">
                    <step.icon className="h-10 w-10 text-blue-400" />
                  </div>
                  
                  {/* Step number badge */}
                  <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-blue-500 text-xs font-bold text-white">
                    {step.step}
                  </span>
                </div>
                
                <h3 className="mb-3 text-xl font-semibold">
                  {step.title}
                </h3>
                <p className="max-w-sm text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
