import Image from "next/image";

const clientLogos = [
  { src: "https://picsum.photos/150/50?grayscale&random=1", alt: "Client Logo 1", hint: "tech company" },
  { src: "https://picsum.photos/150/50?grayscale&random=2", alt: "Client Logo 2", hint: "startup logo" },
  { src: "https://picsum.photos/150/50?grayscale&random=3", alt: "Client Logo 3", hint: "media brand" },
  { src: "https://picsum.photos/150/50?grayscale&random=4", alt: "Client Logo 4", hint: "finance app" },
  { src: "https://picsum.photos/150/50?grayscale&random=5", alt: "Client Logo 5", hint: "fashion label" },
  { src: "https://picsum.photos/150/50?grayscale&random=6", alt: "Client Logo 6", hint: "food industry" },
];

export default function SocialProof() {
  return (
    <section className="py-12 bg-background">
      <div className="container mx-auto px-4">
        <h3 className="text-center text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Trusted by the world&apos;s most innovative brands
        </h3>
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8 items-center justify-items-center">
          {clientLogos.map((logo, index) => (
            <Image
              key={index}
              src={logo.src}
              alt={logo.alt}
              width={150}
              height={50}
              className="opacity-60 hover:opacity-100 transition-opacity"
              data-ai-hint={logo.hint}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
