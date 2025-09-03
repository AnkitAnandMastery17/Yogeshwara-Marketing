"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/icons/logo";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Menu, X } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { CALENDLY_URL } from "@/config";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#case-studies", label: "Case Studies" },
  { href: "#pricing", label: "Pricing" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/80 backdrop-blur-sm border-b" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <Logo className="h-8 w-auto" />
          </a>

          <nav className="hidden md:flex gap-6 items-center">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          
          <div className="hidden md:flex items-center gap-2">
            <Button variant="ghost" asChild>
                <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">Book a Call</a>
            </Button>
            <Button asChild>
                <a href="#free-audit">Get a Proposal</a>
            </Button>
            <ThemeToggle />
          </div>

          <div className="md:hidden flex items-center">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                 <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full">
                <div className="flex flex-col h-full">
                    <div className="flex justify-between items-center pb-4 border-b">
                        <a href="#" onClick={() => setIsMobileMenuOpen(false)}>
                            <Logo className="h-8 w-auto" />
                        </a>
                        <ThemeToggle />
                    </div>
                    <nav className="flex flex-col gap-6 items-start mt-8">
                    {navLinks.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="text-lg font-medium text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {link.label}
                      </a>
                    ))}
                  </nav>
                  <div className="mt-auto pt-8 space-y-4">
                     <Button variant="outline" className="w-full" asChild>
                        <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">Book a Call</a>
                    </Button>
                    <Button className="w-full" asChild>
                        <a href="#free-audit" onClick={() => setIsMobileMenuOpen(false)}>Get a Proposal</a>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
