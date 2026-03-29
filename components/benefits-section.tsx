"use client";

import { Check, TrendingUp, Clock, Users } from "lucide-react";

const benefits = [
  {
    title: "Save Hours Every Week",
    description: "Automate repetitive tasks and reclaim your valuable time for high-impact activities.",
    icon: Clock,
  },
  {
    title: "Never Miss a Lead",
    description: "Instant response and intelligent routing ensure every lead gets immediate attention.",
    icon: Users,
  },
  {
    title: "Increase Conversion Rates",
    description: "Personalized, timely follow-ups powered by AI dramatically improve your close rate.",
    icon: TrendingUp,
  },
  {
    title: "Streamline Operations",
    description: "Unified workflows and integrations eliminate friction and boost team productivity.",
    icon: Check,
  },
];

const metrics = [
  { label: "Leads This Week", value: "127", change: "+23%", positive: true },
  { label: "Response Time", value: "< 2 min", change: "-85%", positive: true },
  { label: "Conversion Rate", value: "18.3%", change: "+47%", positive: true },
];

export function BenefitsSection() {
  return (
    <section id="benefits" className="px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              Why Real Estate Professionals{" "}
              <span className="text-gradient">Choose Us</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Our platform is designed specifically for the real estate industry, 
              addressing the unique challenges agents and brokers face daily.
            </p>

            <div className="mt-10 flex flex-col gap-6">
              {benefits.map((benefit) => (
                <div key={benefit.title} className="group flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/10">
                    <benefit.icon className="h-5 w-5 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{benefit.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Metrics Dashboard */}
          <div className="glass-card rounded-xl p-6">
            {/* Header bar */}
            <div className="mb-5 flex items-center gap-2">
              <div className="h-2.5 w-2.5 rounded-full bg-red-500" />
              <div className="h-2.5 w-2.5 rounded-full bg-yellow-500" />
              <div className="h-2.5 w-2.5 rounded-full bg-green-500" />
              <span className="ml-3 text-sm text-muted-foreground">PropelAI Dashboard</span>
            </div>
            
            <div className="flex flex-col gap-4">
              {metrics.map((metric, index) => (
                <div 
                  key={metric.label}
                  className="rounded-lg bg-secondary/50 p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{metric.label}</span>
                    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${metric.positive ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
                      {metric.change}
                    </span>
                  </div>
                  <span className="mt-1 block text-2xl font-bold">
                    {metric.value}
                  </span>
                  
                  {/* Progress bar */}
                  <div className="mt-3 h-1 overflow-hidden rounded-full bg-secondary">
                    <div 
                      className="h-full rounded-full bg-blue-500"
                      style={{ width: `${70 + index * 10}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            
            {/* Live indicator */}
            <div className="mt-5 flex items-center gap-2">
              <div className="relative h-2 w-2">
                <div className="absolute h-2 w-2 animate-ping rounded-full bg-emerald-500" />
                <div className="h-2 w-2 rounded-full bg-emerald-500" />
              </div>
              <span className="text-xs text-muted-foreground">Live data</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
