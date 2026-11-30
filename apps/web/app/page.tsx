import { About } from "@/components/landing/about";
import { Cta } from "@/components/landing/cta";
import { Features } from "@/components/landing/features";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Marquee } from "@/components/landing/marquee";
import { Promises } from "@/components/landing/promises";
import { Questions } from "@/components/landing/questions";
import { SiteFooter } from "@/components/landing/site-footer";
import { SiteHeader } from "@/components/landing/site-header";

// Public homepage (#17). Designs: "Job seeker landing page" in Figma (#6).
export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Promises />
        <About />
        <HowItWorks />
        <Features />
        <Marquee />
        <Cta />
        <Questions />
      </main>
      <SiteFooter />
    </>
  );
}
