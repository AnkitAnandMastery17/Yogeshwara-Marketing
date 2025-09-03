import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
    {
        question: "How fast can we start?",
        answer: "Typical kickoff in 7–10 business days after onboarding. This allows us to complete our deep-dive, set up tracking, and finalize your 30-day content calendar."
    },
    {
        question: "What do you need from us?",
        answer: "Brand assets, product access, key metrics, and a dedicated point person for feedback and approvals. The more context you provide, the faster we can deliver results."
    },
    {
        question: "Do you work worldwide?",
        answer: "Yes. Our team operates across multiple time zones, allowing us to manage social accounts and run campaigns for clients around the globe."
    },
    {
        question: "What metrics do you report?",
        answer: "We focus on metrics that matter to your bottom line: Reach, engagement, CTR, CPA/CPL, ROAS, retention signals, and detailed content diagnostics to see what's working and why."
    },
    {
        question: "Is there a minimum term?",
        answer: "We have an initial 90-day commitment to ensure we have enough time to show meaningful results. After that, our agreements are month-to-month."
    },
    {
        question: "Can you join our Slack?",
        answer: "Yes, we are happy to join your Slack or Teams environment. We believe in seamless integration with your existing workflow for clear communication."
    },
    {
        question: "Do you do one-off projects?",
        answer: "Absolutely. We offer one-off services like strategy sprints, content production days, and channel audits for clients who aren't ready for a monthly retainer."
    },
    {
        question: "What about B2B?",
        answer: "We excel at B2B social media. We run powerful LinkedIn content engines for founders, executives, and sales teams to build authority and drive qualified pipeline."
    },
];

export default function Faq() {
  return (
    <section id="faq" className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-headline font-bold">Frequently Asked Questions</h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
            Have questions? We&apos;ve got answers. Here are some of the most common things we get asked.
          </p>
        </div>
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
