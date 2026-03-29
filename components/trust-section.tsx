"use client";

import { Bot, Link2, Workflow, Zap } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Lead Automation",
    description: "Capture, qualify, and nurture leads automatically. Never miss an opportunity again.",
  },
  {
    icon: Link2,
    title: "CRM Integration",
    description: "Seamlessly connect with your existing CRM and tools for a unified workflow.",
  },
  {
    icon: Workflow,
    title: "Workflow Optimization",
    description: "Streamline your daily operations with intelligent process automation.",
  },
  {
    icon: Bot,
    title: "AI-Powered Follow-ups",
    description: "Smart, personalized follow-ups that engage leads at the perfect moment.",
  },
];

export function TrustSection() {
  return (
    <section id="features" className="px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            Stop Losing Leads to{" "}
            <span className="text-gradient">Manual Processes</span>
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Manual work, lost leads, and inefficiency are costing you time and money. 
            Our AI-powered platform automates the tedious tasks so you can focus on what matters most.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div 
              key={feature.title} 
              className="glass-card group rounded-xl p-6 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-blue-500/10">
                <feature.icon className="h-5 w-5 text-blue-400" />
              </div>
              
              <h3 className="mb-2 text-lg font-semibold">
                {feature.title}
              </h3>
              
              <p className="text-sm text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
