import type { Metadata } from "next";
import { SiteHeader } from "@/components/writemate/site-header";
import { SiteFooter } from "@/components/writemate/site-footer";
import { TrustedBy } from "@/components/writemate/hero";
import { PricingCards, PricingTable, Faq, CtaBottom } from "@/components/writemate/sections";

export const metadata: Metadata = {
  title: "Pricing - WriteMate AI | Affordable Plans for All",
  description:
    "Choose the perfect WriteMate AI plan for your content creation needs. Flexible pricing starting from as low as you need.",
};

export default function PricingPage() {
  return (
    <div className="antialiased bg-theme-dark">
      <SiteHeader />
      <PricingCards />
      <TrustedBy />
      <PricingTable />
      <Faq />
      <CtaBottom />
      <SiteFooter />
    </div>
  );
}
