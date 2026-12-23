import React from 'react';
import { motion } from 'framer-motion';
import { PageSEO } from '@/components/page-seo';
import { Eye, BookOpen, Ban } from 'lucide-react';

export default function Mission() {
  return (
    <>
      <PageSEO
        title="Mission & Vision"
        description="The mission and vision of Zij Platform Inc™ — building AI on trust, fairness, and the knowledge tradition of the Islamic Golden Age. What we build and what we refuse to build."
        canonicalUrl="https://zijai.themuslim.company/mission"
        pageType="mission"
        keywords={[
          'Zij Platform mission', 'ethical AI mission statement', 'responsible AI vision',
          'Islamic technology mission', 'AI for humanity', 'trust fairness AI',
          'halal AI mission', 'ethical innovation mission', 'AI without exploitation',
          'Islamic values technology mission', 'ethical AI company mission',
        ]}
      />

      <section className="pt-32 pb-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/3" />
        
        <div className="container mx-auto px-6 max-w-4xl relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-5xl md:text-7xl font-bold font-heading mb-12">
              Mission & <span className="text-gradient">Vision</span>
            </h1>
            
            <div className="space-y-16">
              <div className="glass-panel p-10 rounded-3xl">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <TargetIcon />
                  </div>
                  <h2 className="text-3xl font-bold text-white">Our Mission</h2>
                </div>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  "To build a global technology ecosystem that empowers humanity through intelligent, secure, and ethical solutions—rooted in fairness, transparency, and the prophetic model of trust."
                </p>
              </div>

              <div className="glass-panel p-10 rounded-3xl">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                    <Eye className="w-6 h-6" />
                  </div>
                  <h2 className="text-3xl font-bold text-white">Our Vision</h2>
                </div>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  "To become the world's most trusted technological foundation, where every digital interaction is safeguarded by uncompromising ethics, absolute data sovereignty, and universal human dignity."
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white/[0.02] border-t border-white/5">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-heading mb-4">The Ethical Framework</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">We define our success not just by what we build, but by what we explicitly refuse to build.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3 text-primary mb-8">
                <BookOpen className="w-8 h-8" />
                <h3 className="text-3xl font-bold">What We Build</h3>
              </div>
              <ul className="space-y-4">
                {[
                  "Privacy-first intelligence networks",
                  "Tools for financial inclusion (strictly interest-free)",
                  "Hardware-secured identity verification",
                  "Family-safe content environments",
                  "Transparent algorithms with audit trails",
                  "Carbon-aware computing models"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/5">
                    <div className="w-2 h-2 mt-2 rounded-full bg-primary shrink-0" />
                    <span className="text-white/80">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3 text-destructive mb-8">
                <Ban className="w-8 h-8" />
                <h3 className="text-3xl font-bold">What We Refuse</h3>
              </div>
              <ul className="space-y-4">
                {[
                  "Surveillance capitalism and data brokering",
                  "Interest-based (Usury) financial integrations",
                  "Gambling, predatory gaming, or addictive UX loops",
                  "Deepfake generation designed for deception",
                  "Algorithmic bias that marginalizes minorities",
                  "Black-box systems without human-in-the-loop escalation"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 p-4 rounded-xl bg-destructive/5 border border-destructive/20">
                    <div className="w-2 h-2 mt-2 rounded-full bg-destructive shrink-0" />
                    <span className="text-white/80">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}

function TargetIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>
  );
}
