import { Building2 } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-12 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500">
                <Building2 className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold tracking-tight">PropelAI</span>
            </div>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              AI-powered automation for real estate professionals. 
              Save time, close more deals, and grow your business.
            </p>
            
            {/* Social links placeholder */}
            <div className="mt-5 flex gap-3">
              {['Twitter', 'LinkedIn', 'Instagram'].map((social) => (
                <a 
                  key={social}
                  href="#" 
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary text-xs text-muted-foreground transition-colors hover:bg-secondary/80 hover:text-foreground"
                >
                  {social[0]}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold">Product</h3>
            <ul className="flex flex-col gap-3 text-sm">
              {['Features', 'How It Works', 'Pricing', 'Integrations'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-muted-foreground transition-colors hover:text-foreground">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold">Company</h3>
            <ul className="flex flex-col gap-3 text-sm">
              {['About', 'Blog', 'Contact', 'Careers'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-muted-foreground transition-colors hover:text-foreground">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-sm text-muted-foreground">
            2026 PropelAI. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-muted-foreground transition-colors hover:text-foreground">
              Privacy Policy
            </a>
            <a href="#" className="text-muted-foreground transition-colors hover:text-foreground">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
