import { BRAND_NAME, CONTACT_EMAIL, ADDRESS } from "@/config";
import { Logo } from "../icons/logo";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Github, Twitter, Linkedin } from "lucide-react";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#case-studies", label: "Case Studies" },
  { href: "#pricing", label: "Pricing" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

const socialLinks = [
  { href: "#", icon: Twitter, label: "Twitter" },
  { href: "#", icon: Linkedin, label: "LinkedIn" },
  { href: "#", icon: Github, label: "GitHub" },
];

export default function Footer() {
  return (
    <footer className="bg-card text-card-foreground border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="text-muted-foreground mt-4">
              We make your growth on social media predictable and profitable.
            </p>
            <div className="mt-4">
              <a href="#" className="text-sm text-primary hover:underline">Download media kit</a>
            </div>
          </div>

          <div className="lg:col-span-8 grid gap-8 sm:grid-cols-2 md:grid-cols-3">
            <div>
              <h4 className="font-semibold font-headline">Navigation</h4>
              <ul className="mt-4 space-y-2">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-muted-foreground hover:text-foreground transition-colors">{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold font-headline">Contact</h4>
              <ul className="mt-4 space-y-2 text-muted-foreground">
                <li><a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-foreground transition-colors">{CONTACT_EMAIL}</a></li>
                <li>{ADDRESS}</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold font-headline">Stay Updated</h4>
              <p className="mt-4 text-muted-foreground text-sm">Join our newsletter for the latest social media insights.</p>
              <form className="mt-4 flex gap-2">
                <Input type="email" placeholder="Enter your email" className="flex-1" aria-label="Email for newsletter"/>
                <Button type="submit">Subscribe</Button>
              </form>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.
          </p>
          <div className="flex gap-4">
            {socialLinks.map((social) => (
              <a key={social.label} href={social.href} aria-label={social.label} className="text-muted-foreground hover:text-foreground transition-colors">
                <social.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
