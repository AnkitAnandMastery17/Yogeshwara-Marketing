"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { personalizeHeadlineAction } from "@/lib/actions";
import { BRAND_NAME, CALENDLY_URL } from "@/config";
import Image from "next/image";

const originalHeadline = "Grow faster on social. We make it predictable.";
const subhead = `${BRAND_NAME} plans, produces, and optimizes content that wins attention and drives revenue across TikTok, Instagram, YouTube, and LinkedIn.`;

export default function Hero() {
  const [headline, setHeadline] = useState(originalHeadline);

  useEffect(() => {
    const getPersonalizedHeadline = async () => {
      try {
        const personalized = await personalizeHeadlineAction(originalHeadline);
        setHeadline(personalized);
      } catch (error) {
        // Fallback to original headline is handled in the action
        console.error("Failed to personalize headline:", error);
      }
    };

    getPersonalizedHeadline();
  }, []);

  return (
    <section className="relative bg-background overflow-hidden">
        <div className="absolute inset-0 bg-grid-slate-900/[0.04] bg-[bottom_1px_center] dark:bg-grid-slate-400/[0.05] dark:bg-bottom dark:border-b dark:border-slate-100/5 [mask-image:linear-gradient(to_bottom,transparent,white)]"></div>
        <div className="container mx-auto px-4 py-24 md:py-32 relative">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="text-center lg:text-left">
                    <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tighter leading-tight">
                        {headline}
                    </h1>
                    <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0">
                        {subhead}
                    </p>
                    <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                        <Button size="lg" asChild>
                            <a href="#free-audit">Get a Proposal</a>
                        </Button>
                        <Button size="lg" variant="outline" asChild>
                            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">Book a Call</a>
                        </Button>
                    </div>
                    <p className="mt-6 text-sm text-muted-foreground">
                        Trusted by high-growth brands and creators.
                    </p>
                </div>
                <div className="relative h-64 lg:h-auto lg:aspect-square">
                    <div className="absolute -inset-4 bg-gradient-to-r from-primary to-accent rounded-full opacity-10 blur-3xl"></div>
                    <Image 
                        src="https://picsum.photos/800/800"
                        alt="Abstract 3D gradient shapes"
                        width={800}
                        height={800}
                        className="rounded-3xl shadow-2xl relative"
                        data-ai-hint="abstract gradient"
                        priority
                    />
                </div>
            </div>
        </div>
    </section>
  );
}
