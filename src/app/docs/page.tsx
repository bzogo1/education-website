import type { Metadata } from "next";
import { SiteHeader } from "@/components/writemate/site-header";
import { SiteFooter } from "@/components/writemate/site-footer";
import { DocsContent } from "@/components/writemate/docs-content";

export const metadata: Metadata = {
  title: "Documentation - WriteMate AI | Complete Guide",
  description:
    "Complete documentation and guides for WriteMate AI. Learn how to use all features, integrations, and advanced tools.",
};

export default function DocsPage() {
  return (
    <div className="antialiased bg-theme-dark min-h-screen flex flex-col">
      <SiteHeader />
      <DocsContent />
      <SiteFooter />
    </div>
  );
}
