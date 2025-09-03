import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BarChart, Clapperboard, Megaphone, MessageSquare, Handshake, Bot } from "lucide-react";

const services = [
    {
        icon: Bot,
        title: "Social Strategy",
        description: "Audience research, positioning, and channel roadmap aligned to revenue goals."
    },
    {
        icon: Clapperboard,
        title: "Content Production",
        description: "Scripts, shoots, edits, thumbnails, captions, and weekly publishing."
    },
    {
        icon: Megaphone,
        title: "Paid Social & UGC Ads",
        description: "Creative testing frameworks that scale CAC-efficient growth."
    },
    {
        icon: MessageSquare,
        title: "Community & Engagement",
        description: "Inbox, comments, DMs, and playbooks that build superfans."
    },
    {
        icon: Handshake,
        title: "Influencer Partnerships",
        description: "Briefs, creator sourcing, contracts, and performance tracking."
    },
    {
        icon: BarChart,
        title: "Analytics & Reporting",
        description: "KPI dashboards, cohort insights, and action plans every week."
    }
];

export default function Services() {
  return (
    <section id="services" className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-headline font-bold">A Full-Funnel Social Media Solution</h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
            From high-level strategy to daily execution, we&apos;ve got you covered.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Card key={service.title}>
              <CardHeader>
                <div className="mb-4">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                        <service.icon className="w-6 h-6" />
                    </div>
                </div>
                <CardTitle className="font-headline">{service.title}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
