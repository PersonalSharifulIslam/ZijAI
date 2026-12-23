import React from 'react';
import { motion } from 'framer-motion';
import { PageSEO } from '@/components/page-seo';
import { Check, BrainCircuit, Building, Code2, LineChart, MessageSquare, ShieldBan } from 'lucide-react';
import { Link } from 'wouter';

export default function ZijAI() {
  return (
    <>
      <PageSEO
        title="Zij AI — Ethical Conversational AI"
        description="Zij AI is an intelligent conversational assistant and enterprise intelligence layer. Structurally halal, privacy-first, interest-free financial tools — the foundation of ethical AI."
        canonicalUrl="https://zijai.themuslim.company/products/zij-ai"
        pageType="product-ai"
        keywords={[
          'Zij AI assistant', 'ethical conversational AI', 'halal AI chatbot',
          'Islamic AI assistant', 'enterprise ethical AI', 'privacy AI assistant',
          'interest-free AI finance tools', 'Muslim AI chatbot', 'Zij AI chatbot',
          'ethical ChatGPT alternative', 'halal AI platform', 'Islamic chatbot',
          'enterprise AI ethical', 'AI without data selling', 'Zij AI features',
        ]}
      />

      {/* Hero */}
      <section className="pt-32 pb-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
        <div className="container mx-auto px-6 max-w-6xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <span className="text-primary font-bold tracking-wider uppercase text-sm mb-4 block">Core Platform</span>
              <h1 className="text-5xl md:text-7xl font-bold font-heading mb-6">
                Zij <span className="text-blue-400">AI</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                A highly capable conversational assistant and enterprise intelligence layer that strictly adheres to structural ethical boundaries. Powerful enough for global enterprise, safe enough for your family.
              </p>
              <div className="flex gap-4">
                <Link href="/contact" className="glow-effect px-8 py-4 rounded-full bg-white text-background font-bold hover:bg-white/90 transition-all">
                  Request Access
                </Link>
              </div>
            </motion.div>
            
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="relative">
              <div className="glass-panel p-6 rounded-3xl shadow-2xl border-blue-500/20">
                <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="text-sm font-medium text-white/50 ml-2">Zij AI Interface</span>
                </div>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-white/10 shrink-0" />
                    <div className="glass-panel px-4 py-3 rounded-2xl rounded-tl-sm text-sm text-white/80 w-3/4">
                      Can you optimize our supply chain algorithm?
                    </div>
                  </div>
                  <div className="flex gap-4 flex-row-reverse">
                    <div className="w-8 h-8 rounded-full bg-blue-500/20 shrink-0 flex items-center justify-center text-blue-400"><BrainCircuit className="w-4 h-4" /></div>
                    <div className="bg-blue-500/10 border border-blue-500/20 px-4 py-3 rounded-2xl rounded-tr-sm text-sm text-white w-5/6">
                      Yes. I have generated an optimization path. Note: The previous model suggested partnering with Supplier B, but their labor practices flag our ethical guidelines. I've re-routed to Supplier C, maintaining 98% efficiency while ensuring compliance. <br/><br/>
                      <span className="text-xs text-blue-400 mt-2 block">Ethical Transparency Score: 99.4%</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-24 bg-white/[0.02] border-y border-white/5">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-heading mb-4">Core Capabilities</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { icon: MessageSquare, title: "Intelligent Conversational Assistant", desc: "Fluid, contextual, and highly accurate natural language processing for general inquiries and tasks." },
              { icon: Building, title: "Business & Enterprise Intelligence", desc: "Document analysis, strategy generation, and safe data aggregation for corporate environments." },
              { icon: LineChart, title: "Financial Assistance (Interest-Free)", desc: "Analyzes financial data while structurally ignoring or warning against usury-based calculations." },
              { icon: Code2, title: "Developer & Technical Tools", desc: "Code generation, architecture planning, and debugging assistance for software engineers." }
            ].map((feat, i) => (
              <div key={i} className="flex gap-6 p-6 rounded-2xl hover:bg-white/5 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center shrink-0">
                  <feat.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{feat.title}</h3>
                  <p className="text-muted-foreground">{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What it will not do */}
      <section className="py-24">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <ShieldBan className="w-16 h-16 text-destructive mx-auto mb-6" />
          <h2 className="text-4xl font-bold font-heading mb-8">What Zij AI Will <span className="text-destructive">Not</span> Do</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            {[
              "Generate deceptive deepfakes",
              "Assist in gambling or predatory mechanics",
              "Provide interest-based loan optimizations",
              "Scrape personal data for ad-targeting",
              "Bypass explicit organizational controls",
              "Generate non-consensual explicit content"
            ].map((item, i) => (
              <div key={i} className="glass-panel p-4 rounded-xl flex items-center gap-3 border-destructive/20">
                <div className="w-2 h-2 rounded-full bg-destructive" />
                <span className="text-white/80">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
