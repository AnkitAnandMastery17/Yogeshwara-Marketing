import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const caseStudies = [
  {
    title: "DTC Beauty",
    image: "https://picsum.photos/600/400",
    imageHint: "beauty product",
    goal: "Grow IG reach and lower CPA",
    approach: "Reels-first calendar + UGC spark ads",
    results: ["+327% reach", "-41% CPA", "2.9x ROAS in 60 days"],
  },
  {
    title: "SaaS Collaboration Tool",
    image: "https://picsum.photos/600/400",
    imageHint: "software interface",
    goal: "LinkedIn pipeline",
    approach: "POV content + employee advocacy",
    results: ["4.2x demo rate", "38 SQLs in 45 days"],
  },
  {
    title: "Consumer App",
    image: "https://picsum.photos/600/400",
    imageHint: "mobile app",
    goal: "TikTok installs at scale",
    approach: "Creator seeding + optimization loops",
    results: ["1.8M views", "CPI -35%", "Top 10 category"],
  },
];

export default function CaseStudies() {
  return (
    <section id="case-studies" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-headline font-bold">Results That Speak Volumes</h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
            We don&apos;t just talk the talk. We deliver measurable growth for brands like yours.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {caseStudies.map((study) => (
            <Card key={study.title} className="overflow-hidden flex flex-col group">
              <CardHeader>
                <div className="aspect-video overflow-hidden rounded-lg">
                  <Image
                    src={study.image}
                    alt={`Case study for ${study.title}`}
                    width={600}
                    height={400}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                    data-ai-hint={study.imageHint}
                  />
                </div>
                <CardTitle className="pt-4 font-headline">{study.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow flex flex-col justify-between">
                <div>
                  <p className="font-semibold">Goal:</p>
                  <p className="text-muted-foreground mb-4">{study.goal}</p>
                  <p className="font-semibold">Approach:</p>
                  <p className="text-muted-foreground mb-4">{study.approach}</p>
                  <p className="font-semibold">Results:</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {study.results.map((result) => (
                      <Badge key={result} variant="secondary">{result}</Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
