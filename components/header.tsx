"use client";

import { Button } from "@/components/ui/button";
import { Building2, Menu, X } from "lucide-react";
import { useState } from "react";

interface HeaderProps {
  onBookCall: () => void;
}

export function Header({ onBookCall }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500">
            <Building2 className="h-5 w-5 text-white" />
          </div>
          <span className="text-lg font-bold tracking-tight">PropelAI</span>
        </div>

        <nav className="hidden items-center gap-8 md:flex">
          <a href="#features" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Features
          </a>
          <a href="#how-it-works" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            How It Works
          </a>
          <a href="#benefits" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Benefits
          </a>
          <a href="#testimonials" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Testimonials
          </a>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {/* <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
            Log In
          </Button> */}
          <Button 
            size="sm" 
            onClick={onBookCall}
            className="btn-primary border-0 px-5 text-white"
          >
            Book a Call
          </Button>
        </div>

        <button
          className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-border/50 bg-background px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-4">
            <a href="#features" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Features
            </a>
            <a href="#how-it-works" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              How It Works
            </a>
            <a href="#benefits" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Benefits
            </a>
            <a href="#testimonials" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Testimonials
            </a>
            <div className="flex flex-col gap-2 pt-4">
              {/* <Button variant="ghost" size="sm" className="justify-start text-muted-foreground">
                Log In
              </Button> */}
              <Button 
                size="sm" 
                onClick={onBookCall}
                className="btn-primary border-0 text-white"
              >
                Book a Call
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
