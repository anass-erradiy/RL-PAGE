"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Zap } from "lucide-react";

interface FinalCtaSectionProps {
  onBookCall: () => void;
}

export function FinalCtaSection({ onBookCall }: FinalCtaSectionProps) {
  return (
    <section className="px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-4xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm">
          <Zap className="h-4 w-4 text-blue-400" />
          <span className="text-blue-300">Limited Spots Available</span>
        </div>

        <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          Start{" "}
          <span className="text-gradient">Automating</span>{" "}
          Today
        </h2>
        
        <p className="mx-auto mt-6 max-w-2xl text-muted-foreground">
          Take the first step toward a more efficient, profitable real estate business. 
          Schedule your free consultation and see how PropelAI can transform your workflow.
        </p>

        <div className="mt-10">
          <Button 
            size="lg" 
            onClick={onBookCall} 
            className="btn-primary group gap-2 border-0 px-8 py-6 text-base font-semibold text-white"
          >
            Get in Touch
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>

        <p className="mt-6 text-sm text-muted-foreground">
          No commitment required. See results in your first week.
        </p>
        
        {/* Trust badges */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>Free Consultation</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>No Credit Card Required</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>Cancel Anytime</span>
          </div>
        </div>
      </div>
    </section>
  );
}
