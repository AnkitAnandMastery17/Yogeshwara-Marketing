import CaseStudies from "@/components/sections/CaseStudies";
import Contact from "@/components/sections/Contact";
import Faq from "@/components/sections/Faq";
import Footer from "@/components/sections/Footer";
import FreeAudit from "@/components/sections/FreeAudit";
import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import Pricing from "@/components/sections/Pricing";
import Process from "@/components/sections/Process";
import Services from "@/components/sections/Services";
import SocialProof from "@/components/sections/SocialProof";
import Testimonials from "@/components/sections/Testimonials";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="main-content" className="flex-1">
        <Hero />
        <SocialProof />
        <Services />
        <CaseStudies />
        <Process />
        <Pricing />
        <Testimonials />
        <Faq />
        <FreeAudit />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
