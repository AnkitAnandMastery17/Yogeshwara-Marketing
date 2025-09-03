import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";


const plans = [
    {
        name: "Starter",
        price: "$2.5k–$4k/mo",
        description: "For brands testing the waters of professional social media management.",
        features: [
            "Strategy lite",
            "8–12 posts/mo",
            "Monthly report",
            "Inbox management (1 hr/day)"
        ],
        cta: "Choose Starter"
    },
    {
        name: "Growth",
        price: "$5k–$9k/mo",
        description: "Our most popular plan for scaling brands ready for rapid growth.",
        features: [
            "Full social strategy",
            "16–24 posts/mo",
            "Paid creative testing",
            "Weekly performance report"
        ],
        cta: "Choose Growth",
        popular: true
    },
    {
        name: "Scale",
        price: "$10k–$20k+/mo",
        description: "For established brands aiming for market leadership.",
        features: [
            "Multi-channel strategy",
            "Studio-level production",
            "Influencer management",
            "Live KPI dashboards & SLOs"
        ],
        cta: "Choose Scale"
    }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-headline font-bold">Predictable Pricing, Unbeatable ROI</h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
            Choose a plan that fits your goals. We scale with you from launch to market leader.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan) => (
            <Card key={plan.name} className={`flex flex-col ${plan.popular ? 'border-primary ring-2 ring-primary' : ''}`}>
              {plan.popular && <div className="bg-primary text-primary-foreground text-center text-sm font-semibold py-1 rounded-t-lg">Most Popular</div>}
              <CardHeader>
                <CardTitle className="font-headline">{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
                <div className="text-4xl font-bold pt-4">{plan.price}</div>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start">
                      <Check className="h-5 w-5 text-primary mr-3 mt-1 flex-shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant={plan.popular ? 'default' : 'outline'}>{plan.cta}</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        <div className="text-center mt-12">
            <p className="text-sm text-muted-foreground mb-4">Results you can expect: Higher engagement, lower acquisition costs, and a social presence that drives real revenue.</p>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="link">Compare plans</Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl">
                <DialogHeader>
                  <DialogTitle className="font-headline">Compare Our Plans</DialogTitle>
                  <DialogDescription>
                    Find the perfect fit for your social media goals.
                  </DialogDescription>
                </DialogHeader>
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Feature</TableHead>
                                {plans.map(p => <TableHead key={p.name} className="text-center">{p.name}</TableHead>)}
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {["Strategy", "Content Volume", "Reporting", "Community Mgmt", "Paid Ads", "Influencers"].map(feature => (
                                <TableRow key={feature}>
                                    <TableCell className="font-medium">{feature}</TableCell>
                                    <TableCell className="text-center text-muted-foreground">Lite</TableCell>
                                    <TableCell className="text-center text-muted-foreground">Full</TableCell>
                                    <TableCell className="text-center text-muted-foreground">Multi-channel</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
              </DialogContent>
            </Dialog>
        </div>
      </div>
    </section>
  );
}
