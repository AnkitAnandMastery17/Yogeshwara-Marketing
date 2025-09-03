import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const testimonials = [
    {
        quote: "The first month with NOVASOCIAL beat our last quarter combined. Their data-driven approach to creative is a game-changer.",
        name: "Maya K.",
        title: "VP Growth, DTC",
        avatar: "https://picsum.photos/100/100?random=1",
        avatarHint: "professional headshot",
    },
    {
        quote: "Finally a partner that owns the number and the narrative. They're deeply integrated into our team and our goals.",
        name: "Lucas P.",
        title: "CMO, SaaS",
        avatar: "https://picsum.photos/100/100?random=2",
        avatarHint: "corporate portrait",
    },
    {
        quote: "They made social our #1 pipeline source within 90 days. The results speak for themselves. Highly recommend.",
        name: "Alina R.",
        title: "Founder, Consumer App",
        avatar: "https://picsum.photos/100/100?random=3",
        avatarHint: "startup founder",
    },
     {
        quote: "NOVASOCIAL's strategic insights are second to none. They helped us navigate a complex market with incredible results.",
        name: "David Chen",
        title: "Head of Marketing, Fintech",
        avatar: "https://picsum.photos/100/100?random=4",
        avatarHint: "business person",
    },
];


export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-headline font-bold">Why Our Partners Love Working With Us</h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
            Don&apos;t just take our word for it. Here&apos;s what our clients have to say.
          </p>
        </div>
        
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/2">
                <div className="p-1 h-full">
                  <Card className="h-full flex flex-col justify-between">
                    <CardContent className="p-6">
                      <p className="text-lg mb-6">&quot;{testimonial.quote}&quot;</p>
                      <div className="flex items-center">
                        <Avatar>
                          <AvatarImage src={testimonial.avatar} alt={testimonial.name} data-ai-hint={testimonial.avatarHint}/>
                          <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="ml-4">
                          <p className="font-semibold">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  );
}
