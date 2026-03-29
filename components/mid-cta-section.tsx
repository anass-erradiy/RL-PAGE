"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface MidCtaSectionProps {
  onBookCall: () => void;
}

export function MidCtaSection({ onBookCall }: MidCtaSectionProps) {
  return (
    <section className="px-6 py-24 lg:px-8">
      <div className="glass-card mx-auto max-w-4xl rounded-2xl p-10 text-center sm:p-14">
        <h2 className="text-balance text-2xl font-bold tracking-tight sm:text-3xl">
          Ready to Transform Your{" "}
          <span className="text-gradient">Real Estate Business?</span>
        </h2>
        
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          Join the growing number of agents and brokers who are saving hours every week 
          and closing more deals with AI-powered automation.
        </p>
        
        <div className="mt-8">
          <Button 
            size="lg" 
            onClick={onBookCall} 
            className="btn-primary group gap-2 border-0 px-8 py-6 text-base font-semibold text-white"
          >
            Schedule a Free Call
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  );
}
