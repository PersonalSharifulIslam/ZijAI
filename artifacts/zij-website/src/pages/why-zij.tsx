import React from 'react';
import { motion } from 'framer-motion';
import { PageSEO } from '@/components/page-seo';
import { Check, X } from 'lucide-react';

export default function WhyZij() {
  return (
    <>
      <PageSEO
        title="Why Zij AI"
        description="Compare Zij AI against typical AI platforms — universal ethics, enterprise-grade security, transparent data ownership, and halal structural compliance. No data mining, no addiction loops."
        canonicalUrl="https://zijai.themuslim.company/why-zij"
        pageType="why-zij"
        keywords={[
          'why ethical AI', 'Zij AI vs ChatGPT', 'ethical AI vs big tech',
          'privacy AI comparison', 'data sovereignty AI', 'no data mining AI',
          'AI data privacy comparison', 'halal AI vs mainstream AI',
          'ethical AI benefits', 'why choose Zij AI', 'best ethical AI platform',
          'Islamic AI vs Google AI', 'trust-first AI platform',
        ]}
      />

      <section className="pt-32 pb-24 text-center">
        <div className="container mx-auto px-6 max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-primary font-bold tracking-wider uppercase text-sm mb-4 block">The Paradigm Shift</span>
            <h1 className="text-5xl md:text-7xl font-bold font-heading mb-6">
              Why <span className="text-gradient">Zij AI?</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-12">
              The AI industry is racing to build the most capable models, often at the expense of human privacy, fairness, and safety. Zij AI fundamentally redesigns the equation.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 pb-32">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="glass-panel rounded-3xl overflow-hidden shadow-2xl">
            {/* Table Header */}
            <div className="grid grid-cols-1 md:grid-cols-3 bg-white/[0.03] border-b border-white/10">
              <div className="p-8 hidden md:block">
                <h3 className="text-xl font-bold text-white">Comparison</h3>
                <p className="text-sm text-muted-foreground mt-2">Our structural differences</p>
              </div>
              <div className="p-8 border-t md:border-t-0 md:border-l border-white/10 bg-black/20">
                <h3 className="text-xl font-bold text-white/50">Typical AI Platforms</h3>
                <p className="text-sm text-muted-foreground mt-2">Optimized for engagement & data</p>
              </div>
              <div className="p-8 border-t md:border-t-0 md:border-l border-white/10 bg-primary/10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl rounded-full" />
                <h3 className="text-2xl font-bold text-primary relative z-10">Zij Platform Inc™</h3>
                <p className="text-sm text-white/70 mt-2 relative z-10">Optimized for trust & utility</p>
              </div>
            </div>

            {/* Table Body */}
            {[
              {
                feature: "Business Model",
                typical: "Data harvesting, ad-targeting, locking users into ecosystems.",
                zij: "Transparent SaaS/Enterprise licensing. Data is never the product."
              },
              {
                feature: "Financial Tools",
                typical: "Integrates with any financial system, often promoting debt and high-interest loops.",
                zij: "Strictly interest-free tools promoting equity and ethical commerce."
              },
              {
                feature: "Content Filter",
                typical: "Reactive PR-based filtering. Focuses on western-centric safety norms.",
                zij: "Structural Prophetic Model ethics. Blocks gambling, exploitation, and usury at the root."
              },
              {
                feature: "Target Audience",
                typical: "Engagement-heavy consumers and data-mining enterprises.",
                zij: "Organizations and individuals who require absolute data sovereignty."
              },
              {
                feature: "Identity Verification",
                typical: "Email/Phone number. Susceptible to bots and deepfakes.",
                zij: "Hardware-secured (Zij Key) and multi-sector unified identity."
              }
            ].map((row, i) => (
              <div key={i} className="grid grid-cols-1 md:grid-cols-3 border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors">
                <div className="p-6 md:p-8 font-medium text-white">
                  <span className="md:hidden text-muted-foreground text-xs uppercase tracking-wider block mb-2">Feature</span>
                  {row.feature}
                </div>
                <div className="p-6 md:p-8 text-muted-foreground md:border-l border-white/5 flex items-start gap-3">
                  <X className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
                  <span>{row.typical}</span>
                </div>
                <div className="p-6 md:p-8 text-white md:border-l border-white/5 bg-primary/5 flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="font-medium">{row.zij}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
