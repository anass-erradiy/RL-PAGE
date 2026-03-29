"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Zap } from "lucide-react";

interface HeroSectionProps {
  onBookCall: () => void;
  onLearnMore: () => void;
}

export function HeroSection({ onBookCall, onLearnMore }: HeroSectionProps) {
  return (
    <section className="relative px-6 pb-24 pt-32 lg:px-8 lg:pt-40">
      <div className="mx-auto max-w-4xl text-center">
        {/* Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm">
          <Zap className="h-4 w-4 text-blue-400" />
          <span className="text-blue-300">AI-Powered Real Estate Automation</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          Automate Your{" "}
          <span className="text-gradient">Real Estate</span>{" "}
          Business
        </h1>

        {/* Subheadline */}
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
          Save time, reduce manual work, and increase revenue with intelligent automation. 
          Let AI handle your leads while you focus on closing deals.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button 
            size="lg" 
            onClick={onBookCall} 
            className="btn-primary group gap-2 border-0 px-8 py-6 text-base font-semibold text-white"
          >
            Book a Call
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            onClick={onLearnMore}
            className="border-border bg-transparent px-8 py-6 text-base font-semibold transition-colors hover:bg-secondary"
          >
            Learn More
          </Button>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 gap-8 sm:grid-cols-4">
          {[
            { value: "10x", label: "Faster Response" },
            { value: "50%", label: "More Conversions" },
            { value: "20hrs", label: "Saved Weekly" },
            { value: "100+", label: "Agents Trust Us" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center">
              <span className="text-3xl font-bold text-blue-400 sm:text-4xl">
                {stat.value}
              </span>
              <span className="mt-1 text-sm text-muted-foreground">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
