"use client";

import { motion } from "motion/react";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

const DocGroup = ({ title, links }: { title: string; links: { label: string; active?: boolean }[] }) => (
  <div>
    <span className="border-b border-white/20 py-2 text-xs text-white/40 block">{title}</span>
    <ul className="space-y-5 py-4">
      {links.map((link) => (
        <li key={link.label}>
          <a
            href="#"
            className={`${link.active ? "text-white" : "text-white/60"} font-medium text-sm`}
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

export function DocsContent() {
  return (
      <section className="border-y border-white/20 mb-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="border-x border-white/20 sm:flex">
            <aside className="px-6 py-8 lg:py-16 sm:w-70 border-r flex flex-col justify-between border-white/20">
              <div className="flex-1">
                <DocGroup
                  title="Getting Started"
                  links={[
                    { label: "Introduction", active: true },
                    { label: "Quickstart: First Project" },
                    { label: "Setup & API Key" },
                  ]}
                />
                <DocGroup
                  title="Core Features"
                  links={[
                    { label: "Blog writer" },
                    { label: "Social Generator" },
                    { label: "Email Writer" },
                    { label: "SEO Tools" },
                  ]}
                />
                <DocGroup
                  title="Intergrations"
                  links={[{ label: "Notion" }, { label: "Wordpress" }, { label: "Shopify" }]}
                />
                <DocGroup title="Billing & Account" links={[{ label: "Billing" }, { label: "Rate Limit" }]} />
              </div>
              <div className="mt-16">
                <h3 className="text-base text-white font-medium">Need Help?</h3>
                <a href="#" className="text-sm text-white/60">Support@Writemate AIr.example</a>
              </div>
            </aside>
            <div className="flex-1 p-5 sm:p-10 lg:p-20">
              <motion.div {...fadeUp}>
                <div className="mb-5">
                  <h2 className="mb-5 text-white text-3xl">Introduction</h2>
                  <p className="text-white/80 text-base">
                    The AI Writer is a suite for generating content: blog posts, social media, email, ads, product copy, and more.
                  </p>
                </div>
                <div className="space-y-5">
                  <h3 className="text-base font-medium text-white">What it does</h3>
                  <p className="text-white/80 text-base">
                    It turns prompts into structured content using templates and a brand voice. Use
                    <span className="font-medium text-white">built-in SEO tools</span>
                    to add headings, FAQs, and meta descriptions. Keyword-to-outline, FAQ generation, meta title suggestions, and on-page improvements.
                  </p>
                  <p className="text-white/80 text-base">
                    Export generated content to Notion pages using the Notion integration. Link your account from integrations settings. Publish directly to WordPress via OAuth — create drafts or publish posts automatically.
                  </p>
                  <p className="text-white/80 text-base">
                    <span className="font-medium text-white"> Standard plan:</span>
                    60 requests/min. Contact support for enterprise limits. Billing is monthly. Pro plans include unlimited generation with fair use limits. View invoices from your account settings.
                    <span className="font-medium text-white">Generate product descriptions</span>
                    and SEO metadata and push them to Shopify listings in bulk. Publish directly to WordPress via OAuth — create drafts or publish posts automatically.
                  </p>
                  <p className="text-white/80 text-base">
                    Export generated content to Notion pages using the Notion integration. Link your account from integrations settings. Keyword-to-outline, FAQ generation, meta title suggestions, and on-page improvements. Templates for cold outreach, welcome flows, and newsletters. Supports personalization tokens and A/B subject lines. Generate carousels, captions, hooks, and scheduling-ready content. Includes a 'viral hook' mode. Use the Blog Writer template to generate outlines, drafts, headings, and meta descriptions optimized for SEO. Toggle tone and length.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
  );
}
