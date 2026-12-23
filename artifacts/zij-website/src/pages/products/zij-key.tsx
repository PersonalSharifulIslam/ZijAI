import React from 'react';
import { motion } from 'framer-motion';
import { PageSEO } from '@/components/page-seo';
import { KeyRound, ShieldCheck, Fingerprint, Lock } from 'lucide-react';
import { Link } from 'wouter';

export default function ZijKey() {
  return (
    <>
      <PageSEO
        title="Zij Key — Hardware Privacy Device"
        description="Zij Key is a hardware USB/dongle providing zero-knowledge AI identity verification and offline privacy. Proof of identity in the AI era — no cloud dependency, no data leakage."
        canonicalUrl="https://zijai.themuslim.company/products/zij-key"
        pageType="product-key"
        keywords={[
          'Zij Key', 'hardware AI security', 'physical privacy device',
          'AI identity verification', 'USB security key AI', 'offline AI processing',
          'zero-knowledge AI hardware', 'hardware privacy dongle', 'AI security device',
          'Islamic tech hardware', 'privacy USB device', 'AI hardware verification',
          'no cloud AI device', 'ethical hardware security',
        ]}
      />

      <section className="pt-32 pb-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
        <div className="container mx-auto px-6 max-w-6xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <span className="text-emerald-500 font-bold tracking-wider uppercase text-sm mb-4 block">Hardware Identity</span>
              <h1 className="text-5xl md:text-7xl font-bold font-heading mb-6">
                Zij <span className="text-emerald-400">Key</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                In an era of perfect digital mimicry and deepfakes, software verification is fundamentally broken. Zij Key provides absolute hardware proof of identity.
              </p>
              <div className="flex gap-4">
                <Link href="/contact" className="glow-effect px-8 py-4 rounded-full bg-white text-background font-bold hover:bg-white/90 transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                  Reserve Hardware
                </Link>
              </div>
            </motion.div>
            
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="relative flex justify-center">
              <div className="w-48 h-64 bg-zinc-900 rounded-2xl border border-zinc-700 shadow-2xl relative overflow-hidden flex flex-col items-center justify-end pb-8">
                <div className="absolute top-0 inset-x-0 h-16 bg-zinc-800 border-b border-zinc-700 flex items-center justify-center">
                  <div className="w-12 h-4 bg-zinc-950 rounded-sm border border-zinc-800" />
                </div>
                <div className="w-16 h-16 rounded-full border-2 border-emerald-500/30 flex items-center justify-center mb-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center">
                    <Fingerprint className="w-6 h-6 text-emerald-400" />
                  </div>
                </div>
                <span className="text-zinc-500 font-bold tracking-widest text-sm">ZIJ.AI</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white/[0.02] border-t border-white/5">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-heading mb-4">The Verification Process</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Hardware means nothing if the initial issuance is flawed. We employ strict Know-Your-Customer (KYC) protocols before a Key is shipped.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { step: "1", title: "National ID", desc: "Submission of government issued identity." },
              { step: "2", title: "Liveness Check", desc: "Real-time biometric video verification." },
              { step: "3", title: "Human Review", desc: "Zij verification team manual audit." },
              { step: "4", title: "Hardware Lock", desc: "Key is minted and cryptographically bound to you." }
            ].map((phase, i) => (
              <div key={i} className="glass-panel p-6 rounded-2xl relative overflow-hidden">
                <div className="absolute -top-4 -right-4 text-8xl font-black text-white/5 z-0">{phase.step}</div>
                <div className="relative z-10">
                  <h4 className="font-bold text-white mb-2">{phase.title}</h4>
                  <p className="text-sm text-muted-foreground">{phase.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
