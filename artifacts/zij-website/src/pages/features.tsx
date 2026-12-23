import React from 'react';
import { motion } from 'framer-motion';
import { PageSEO } from '@/components/page-seo';
import { Network, Fingerprint, WifiOff, Globe2, Users, ShieldAlert, Leaf, HeartHandshake, Database, BarChart3, Activity } from 'lucide-react';

const FEATURES = [
  { icon: BarChart3, title: "1. Ethical Transparency Score", desc: "Every output provides an 'ETS' score, detailing the confidence, potential biases, and data sources used to generate the response." },
  { icon: ShieldAlert, title: "2. Community Trust Layer", desc: "A decentralized reporting system where verified users can flag outputs that violate ethical guidelines, immediately alerting our human-in-the-loop team." },
  { icon: Fingerprint, title: "3. Multi-Sector Unified Identity", desc: "A single, highly secure, hardware-backed identity token (via Zij Key) that works across banking, governance, and enterprise tools." },
  { icon: WifiOff, title: "4. Offline-First Capability", desc: "Critical intelligent features process locally on your device without needing a cloud connection, ensuring absolute privacy for sensitive data." },
  { icon: Globe2, title: "5. Regional & Cultural Intelligence", desc: "Models fine-tuned to respect and understand local cultural nuances, avoiding the homogenization of global AI." },
  { icon: Users, title: "6. Family / Organization Mode", desc: "Strict hierarchical controls allowing administrators or parents to set absolute boundaries on what the AI can access or process." },
  { icon: Activity, title: "7. Financial Inclusion Tools", desc: "Built-in analytics for equity-based commerce, strictly filtering out usury (Riba) calculations to promote fair trade." },
  { icon: Network, title: "8. Crisis & Emergency Response Mode", desc: "In detected emergencies, the system locks non-essential data and opens direct lines to predefined trusted contacts (via Zij Guardian)." },
  { icon: Leaf, title: "9. Carbon-Aware Computing", desc: "Zij AI schedules non-urgent background processing during times when the local grid is using the highest percentage of renewable energy." },
  { icon: HeartHandshake, title: "10. Human-in-the-Loop Escalation", desc: "If the AI encounters an ethical ambiguity it cannot resolve with high confidence, it refuses to guess and escalates to a verified human expert." },
  { icon: Database, title: "11. Data Ownership Dashboard", desc: "A single visual interface showing exactly where your data lives, what it's used for, with a one-click 'Erase All' button." }
];

export default function Features() {
  return (
    <>
      <PageSEO
        title="Unique Features"
        description="The 11 unique technological differentiators that set Zij Platform Inc™ apart — ethical AI, Islamic knowledge base, interest-free finance tools, family safety, multilingual support, and more."
        canonicalUrl="https://zijai.themuslim.company/features"
        pageType="features"
        keywords={[
          'Zij AI features', 'ethical AI features', 'halal AI features',
          'interest-free AI finance', 'family safe AI', 'enterprise ethical AI',
          'Islamic knowledge AI', 'multilingual AI Arabic', 'privacy AI features',
          'AI parental controls', 'secure AI platform features', 'ethical AI capabilities',
        ]}
      />

      <section className="pt-32 pb-24 border-b border-white/5 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-opacity-20">
        <div className="container mx-auto px-6 max-w-5xl text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-primary font-bold tracking-wider uppercase text-sm mb-4 block">Capabilities</span>
            <h1 className="text-5xl md:text-7xl font-bold font-heading mb-6">
              Engineering <span className="text-gradient">Trust.</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              Our 11 core differentiators aren't just features—they are structural guarantees built directly into the platform's architecture.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURES.map((feat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="glass-panel p-8 rounded-3xl hover:-translate-y-1 transition-transform duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                  <feat.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feat.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
