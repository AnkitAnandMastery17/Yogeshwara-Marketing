const processSteps = [
    {
        step: 1,
        title: "Discover",
        description: "We dive deep into your brand, audience, and goals to build a foundation for success."
    },
    {
        step: 2,
        title: "Strategize",
        description: "We craft a data-driven content and channel roadmap designed to hit your KPIs."
    },
    {
        step: 3,
        title: "Create",
        description: "Our team plans, produces, and polishes platform-native content that captures attention."
    },
    {
        step: 4,
        title: "Launch",
        description: "We publish, promote, and engage with your community across all your social channels."
    },
    {
        step: 5,
        title: "Optimize",
        description: "We analyze performance data weekly to iterate, improve, and accelerate your growth."
    },
];

export default function Process() {
  return (
    <section id="process" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-headline font-bold">Our 5-Step Path to Predictable Growth</h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
            We follow a proven, agile process to turn your social media into a revenue engine.
          </p>
        </div>

        <div className="relative">
             <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-border -translate-y-1/2" aria-hidden="true"></div>
            <div className="relative grid md:grid-cols-5 gap-8">
                {processSteps.map((item, index) => (
                    <div key={item.step} className="text-center md:text-left">
                        <div className="flex justify-center md:justify-start items-center gap-4">
                            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground font-bold text-xl ring-8 ring-background">
                                {item.step}
                            </div>
                            <h3 className="md:hidden text-xl font-headline font-bold">{item.title}</h3>
                        </div>
                        <h3 className="hidden md:block text-xl font-headline font-bold mt-6">{item.title}</h3>
                        <p className="text-muted-foreground mt-2">{item.description}</p>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
}
