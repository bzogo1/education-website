import type { Metadata } from "next";
import { SiteHeader } from "@/components/writemate/site-header";
import { SiteFooter } from "@/components/writemate/site-footer";
import { SupportContent } from "@/components/writemate/support-content";

export const metadata: Metadata = {
  title: "Support - WriteMate AI | Get Help & FAQs",
  description:
    "Get quick answers and support from our expert team. Browse FAQs and contact us for assistance with WriteMate AI.",
};

export default function SupportPage() {
  return (
    <div className="antialiased bg-theme-dark min-h-screen flex flex-col">
      <SiteHeader />
      <SupportContent />
      <SiteFooter />
    </div>
  );
}
