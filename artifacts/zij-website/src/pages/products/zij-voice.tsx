import React from 'react';
import { motion } from 'framer-motion';
import { PageSEO } from '@/components/page-seo';
import { Mic, Smartphone, FolderSync, ShieldCheck, FileCheck } from 'lucide-react';
import { Link } from 'wouter';

export default function ZijVoice() {
  return (
    <>
      <PageSEO
        title="Zij Voice — Ethical Voice AI"
        description="Zij Voice is a cross-device ethical voice AI system with absolute safeguards — no eavesdropping, no data monetisation, halal content filters, privacy by design."
        canonicalUrl="https://zijai.themuslim.company/products/zij-voice"
        pageType="product-voice"
        keywords={[
          'Zij Voice assistant', 'ethical voice AI', 'privacy voice assistant',
          'halal voice AI', 'Islamic voice assistant', 'safe voice AI',
          'family friendly voice AI', 'no eavesdropping voice AI', 'Muslim voice assistant',
          'ethical Siri alternative', 'ethical Alexa alternative', 'halal voice assistant',
        ]}
      />

      <section className="pt-32 pb-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
        <div className="container mx-auto px-6 max-w-6xl relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary font-bold tracking-wider uppercase text-sm mb-4 block">Command & Control</span>
            <h1 className="text-5xl md:text-7xl font-bold font-heading mb-6">
              Zij <span className="text-gradient">Voice</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Navigate, manage, and secure your digital life across all devices using only your voice. Backed by tamper-proof audit logs and biometric authentication.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              { icon: FolderSync, title: "File Management", desc: "Create, rename, move, and sort files across synced devices instantly." },
              { icon: Smartphone, title: "App Control", desc: "Open applications, trigger macros, and manage system states hands-free." },
              { icon: Mic, title: "Routine Automation", desc: "String together complex workflows triggered by a single voice phrase." }
            ].map((feat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass-panel p-8 rounded-3xl text-center"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 text-primary mx-auto flex items-center justify-center mb-6">
                  <feat.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{feat.title}</h3>
                <p className="text-muted-foreground">{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white/[0.02] border-t border-white/5">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold font-heading mb-6">Required Safeguards</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Voice control is powerful, which makes it a vector for abuse. We've built in structural limits.
              </p>
              <ul className="space-y-6">
                {[
                  { title: "Voice Authentication", desc: "Commands only execute if the voice print matches the verified owner." },
                  { title: "Confirmation Prompts", desc: "Destructive actions (deleting files, sending funds) require explicit 'Yes, confirm' secondary prompts." },
                  { title: "Granular Permissions", desc: "Isolate voice control to specific folders or apps, leaving sensitive areas untouched." },
                  { title: "Audit Logs", desc: "A permanent, encrypted log of every command executed, readable only by you." }
                ].map((item, i) => (
                  <li key={i} className="flex gap-4">
                    <ShieldCheck className="w-6 h-6 text-primary shrink-0" />
                    <div>
                      <h4 className="text-white font-bold mb-1">{item.title}</h4>
                      <p className="text-muted-foreground text-sm">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-panel p-8 rounded-3xl border-primary/20 bg-primary/5">
              <h3 className="text-2xl font-bold text-white mb-6">Feature Tiers</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 rounded-xl bg-white/5">
                  <span className="font-bold text-white">Free</span>
                  <span className="text-sm text-muted-foreground">Basic commands, 1 device</span>
                </div>
                <div className="flex justify-between items-center p-4 rounded-xl bg-primary/10 border border-primary/20">
                  <span className="font-bold text-primary">Pro</span>
                  <span className="text-sm text-primary/80">Routines, 3 devices</span>
                </div>
                <div className="flex justify-between items-center p-4 rounded-xl bg-white/5">
                  <span className="font-bold text-white">Premium</span>
                  <span className="text-sm text-muted-foreground">Audit logs, 5 devices</span>
                </div>
                <div className="flex justify-between items-center p-4 rounded-xl bg-white/5">
                  <span className="font-bold text-white">Enterprise</span>
                  <span className="text-sm text-muted-foreground">Custom limits, unlimited</span>
                </div>
              </div>
              <Link href="/contact" className="w-full mt-8 py-3 rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-all text-center block">
                Contact Sales
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
