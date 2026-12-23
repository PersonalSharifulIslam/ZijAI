import React from 'react';
import { motion } from 'framer-motion';
import { PageSEO } from '@/components/page-seo';
import { Shield, EyeOff, MapPin, Eraser } from 'lucide-react';

export default function ZijGuardian() {
  return (
    <>
      <PageSEO
        title="Zij Guardian — Ethical Content Protection"
        description="Zij Guardian is an AI-powered ethical content filtering, anti-theft, and device protection system — structurally blocking haram, harmful, and exploitative content for families and enterprises."
        canonicalUrl="https://zijai.themuslim.company/products/zij-guardian"
        pageType="product-guardian"
        keywords={[
          'Zij Guardian', 'ethical content filter', 'halal content moderation',
          'family safety AI', 'parental control AI', 'device protection AI',
          'Islamic content filter', 'haram content blocker', 'Muslim parental control',
          'AI content protection', 'anti-theft AI device', 'ethical AI security',
          'child safe AI', 'family AI protection',
        ]}
      />

      <section className="pt-32 pb-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-red-500/10 rounded-full blur-[120px] -translate-y-1/2 -translate-x-1/2" />
        <div className="container mx-auto px-6 max-w-6xl relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-red-500 font-bold tracking-wider uppercase text-sm mb-4 block">Device Security</span>
            <h1 className="text-5xl md:text-7xl font-bold font-heading mb-6">
              Zij <span className="text-red-500">Guardian</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12">
              Advanced anti-theft and crisis response protocol. When physical security is compromised, Guardian locks down your digital life instantly.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="glass-panel p-8 rounded-3xl border-t-4 border-t-red-500">
              <h3 className="text-2xl font-bold text-white mb-6">Trigger Conditions</h3>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-muted-foreground">
                  <div className="w-2 h-2 rounded-full bg-red-500" /> Unauthorized physical movement detection.
                </li>
                <li className="flex items-center gap-3 text-muted-foreground">
                  <div className="w-2 h-2 rounded-full bg-red-500" /> Repeated biometric failures.
                </li>
                <li className="flex items-center gap-3 text-muted-foreground">
                  <div className="w-2 h-2 rounded-full bg-red-500" /> Remote trigger via verified companion device.
                </li>
              </ul>
            </div>
            
            <div className="glass-panel p-8 rounded-3xl border-t-4 border-t-orange-500">
              <h3 className="text-2xl font-bold text-white mb-6">Automated Response</h3>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-muted-foreground">
                  <div className="w-2 h-2 rounded-full bg-orange-500" /> Immediate deep-lock of sensitive files.
                </li>
                <li className="flex items-center gap-3 text-muted-foreground">
                  <div className="w-2 h-2 rounded-full bg-orange-500" /> Silent screenshot capture & front-camera snap.
                </li>
                <li className="flex items-center gap-3 text-muted-foreground">
                  <div className="w-2 h-2 rounded-full bg-orange-500" /> Encrypted location broadcast to trusted contacts.
                </li>
              </ul>
            </div>
          </div>

          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-heading mb-4">Required Ethical Safeguards</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: "Owner Only", desc: "Data is sent only to you or explicitly verified contacts." },
              { icon: EyeOff, title: "No Corporate Peeking", desc: "Zij cannot see Guardian location data or photos." },
              { icon: Eraser, title: "Remote Wipe", desc: "Absolute cryptoshredding if recovery is impossible." },
              { icon: MapPin, title: "False Positives", desc: "Grace period to cancel false alarms via Zij Key." }
            ].map((safe, i) => (
              <div key={i} className="glass-panel p-6 rounded-2xl text-center">
                <safe.icon className="w-8 h-8 text-red-400 mx-auto mb-4" />
                <h4 className="font-bold text-white mb-2">{safe.title}</h4>
                <p className="text-sm text-muted-foreground">{safe.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
