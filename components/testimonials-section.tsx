"use client";

import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    quote: "PropelAI transformed how we handle leads. Our response time went from hours to minutes, and our conversion rate increased by 40%.",
    name: "Sarah Mitchell",
    role: "Broker, Mitchell Realty",
    initials: "SM",
    rating: 5,
  },
  {
    quote: "I was skeptical about automation, but the results speak for themselves. I save at least 15 hours a week on follow-ups alone.",
    name: "James Rodriguez",
    role: "Real Estate Agent",
    initials: "JR",
    rating: 5,
  },
  {
    quote: "The CRM integration was seamless. Everything just works together now, and my team is more productive than ever.",
    name: "Emily Chen",
    role: "Team Lead, Prestige Properties",
    initials: "EC",
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            Trusted by{" "}
            <span className="text-gradient">Real Estate Professionals</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            See what agents and brokers are saying about their experience with PropelAI.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.name} 
              className="glass-card rounded-xl p-6"
            >
              {/* Quote icon */}
              <Quote className="mb-4 h-8 w-8 text-muted-foreground/30" />
              
              {/* Stars */}
              <div className="mb-4 flex gap-1">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                ))}
              </div>
              
              <p className="text-foreground/80 leading-relaxed">
                {testimonial.quote}
              </p>
              
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500 text-sm font-bold text-white">
                  {testimonial.initials}
                </div>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
