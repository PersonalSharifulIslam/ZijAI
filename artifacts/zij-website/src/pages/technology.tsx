import React from 'react';
import { motion } from 'framer-motion';
import { PageSEO } from '@/components/page-seo';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const STANDARDS = [
  {
    category: "SEO Foundation",
    items: [
      "Semantic HTML5 structure and landmark tags.",
      "Dynamic Meta Tags & React Helmet Async integration.",
      "Schema.org JSON-LD Structured Data across all entities.",
      "Canonical URLs to prevent duplicate content indexing.",
      "Optimized robots.txt and automated sitemap.xml."
    ]
  },
  {
    category: "Backend & Architecture",
    items: [
      "Edge-deployed content delivery networks (CDN).",
      "Stateless authentication mechanisms.",
      "Microservices architecture separating Identity, AI Processing, and Storage.",
      "Database schema designed for immediate data purging compliance."
    ]
  },
  {
    category: "Security",
    items: [
      "AES-256 encryption at rest and in transit.",
      "Hardware-level verification compatibility (Zij Key).",
      "Strict Content Security Policy (CSP) headers.",
      "Zero-trust network architecture internally."
    ]
  },
  {
    category: "Performance & Scalability",
    items: [
      "Framer Motion for hardware-accelerated UI transitions.",
      "Asset lazy-loading and intelligent code splitting.",
      "Optimized Core Web Vitals (LCP, FID, CLS).",
      "Offline-first PWA capabilities for critical data."
    ]
  },
  {
    category: "Legal & Compliance",
    items: [
      "GDPR and CCPA equivalent structural compliance.",
      "Transparent audit logs for algorithm decisions.",
      "Accessibility compliance (WCAG 2.1 AA)."
    ]
  }
];

export default function Technology() {
  return (
    <>
      <PageSEO
        title="Technology, Standards and Architecture"
        description="See the engineering standards behind Zij Platform, including privacy-first infrastructure, structured data, security and ethical, performant architecture."
        canonicalUrl="https://zijai.themuslim.company/technology"
        pageType="technology"
        keywords={[
          'ethical AI technology', 'privacy-first AI infrastructure', 'secure AI architecture',
          'AI structured data', 'ethical AI engineering', 'data privacy technology',
          'halal tech infrastructure', 'Schema.org AI', 'AI SEO optimization',
          'Islamic tech standards', 'AI security architecture', 'ethical software standards',
        ]}
      />

      <section className="pt-32 pb-24 text-center border-b border-white/5">
        <div className="container mx-auto px-6 max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-5xl md:text-7xl font-bold font-heading mb-6">
              Technical <span className="text-gradient">Standards.</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              A transparent view into our engineering practices. We build robust, secure, and highly performant systems designed for global enterprise deployment.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="glass-panel p-8 md:p-12 rounded-3xl">
            <Accordion type="single" collapsible className="w-full space-y-4">
              {STANDARDS.map((std, i) => (
                <AccordionItem key={i} value={`category-${i}`} className="border border-white/10 rounded-2xl px-6 bg-white/[0.02]">
                  <AccordionTrigger className="text-xl font-bold text-white hover:text-primary hover:no-underline py-6">
                    {std.category}
                  </AccordionTrigger>
                  <AccordionContent className="pb-6">
                    <ul className="space-y-4">
                      {std.items.map((item, j) => (
                        <li key={j} className="flex items-start gap-3">
                          <div className="w-2 h-2 mt-2 rounded-full bg-primary shrink-0" />
                          <span className="text-muted-foreground text-lg">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
    </>
  );
}
