import { createFileRoute } from "@tanstack/react-router";
import { Loader } from "@/components/site/Loader";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { MouseGlow } from "@/components/site/MouseGlow";
import { GlowBackground } from "@/components/site/GlowBackground";
import { Navbar } from "@/components/site/Navbar";
import { FloatingCTA } from "@/components/site/FloatingCTA";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Services } from "@/components/site/Services";
import { Pricing } from "@/components/site/Pricing";
import { WhyChooseUs } from "@/components/site/WhyChooseUs";
import { Portfolio } from "@/components/site/Portfolio";
import { Process } from "@/components/site/Process";
import { Stats } from "@/components/site/Stats";
import { Testimonials } from "@/components/site/Testimonials";
import { CTASection } from "@/components/site/CTASection";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SHINE Laser & Signages | Premium Signage Solutions in Hyderabad" },
      {
        name: "description",
        content:
          "Premium signboards, illuminated branding, laser-cut signage & LED solutions. Own manufacturing, installation across AP & Telangana. Get a free quote today.",
      },
      { property: "og:title", content: "SHINE Laser & Signages | Premium Signage Solutions" },
      {
        property: "og:description",
        content:
          "Design. Build. Impact. Premium signage that helps businesses dominate attention.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Loader />
      <ScrollProgress />
      <MouseGlow />
      <GlowBackground />
      <Navbar />
      <FloatingCTA />
      <main>
        <Hero />
        <About />
        <Services />
        <Pricing />
        <WhyChooseUs />
        <Portfolio />
        <Process />
        <Stats />
        <Testimonials />
        <CTASection />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
