import type { Metadata } from "next";
import { SiteHeader } from "@/components/writemate/site-header";
import { SiteFooter } from "@/components/writemate/site-footer";
import { Hero, TrustedBy } from "@/components/writemate/hero";
import { Features, UseCases, PricingCards, Testimonials, Faq, CtaBottom } from "@/components/writemate/sections";

export const metadata: Metadata = {
  title: "WriteMate AI - Content Creation at Its Best",
  description:
    "Supercharge your content creation with AI-driven design, copy, images, and SEO optimization. Edit visually, publish, or export clean HTML/CSS.",
};

export default function HomePage() {
  return (
    <div className="antialiased bg-theme-dark">
      <SiteHeader />
      <Hero />
      <TrustedBy />
      <Features />
      <UseCases />
      <PricingCards />
      <Testimonials />
      <Faq />
      <CtaBottom />
      <SiteFooter />
    </div>
  );
}
