import React from 'react';
import { motion } from 'framer-motion';
import { PageSEO } from '@/components/page-seo';
import { Target, Users, Scale, HeartHandshake } from 'lucide-react';

export default function About() {
  return (
    <>
      <PageSEO
        title="About Zij Platform, AI Division"
        description="Zij Platform is the technology and AI division of The Muslim Company, building digital infrastructure for human dignity, fairness and absolute trust."
        canonicalUrl="https://zijai.themuslim.company/about"
        pageType="about"
        keywords={[
          'about Zij Platform Inc', 'Muslim AI company', 'Islamic technology company',
          'Shariful Islam founder', 'The Muslim Company division', 'ethical tech company',
          'global AI platform', 'halal AI company', 'Prophetic Model Business Group',
          'Islamic Golden Age technology', 'AI based on Islamic values',
        ]}
      />

      {/* Header */}
      <section className="pt-32 pb-20 border-b border-white/5 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-opacity-20">
        <div className="container mx-auto px-6 max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-primary font-bold tracking-wider uppercase text-sm mb-4 block">About The Company</span>
            <h1 className="text-5xl md:text-7xl font-bold font-heading mb-8">
              A Prophetic Model <br/><span className="text-gradient-gold">Business Group.</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl">
              Zij Platform Inc™ is a global technology and AI company, established as a distinct division of The Muslim Company. We build digital infrastructure optimized for human dignity, fairness, and absolute trust.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Corporate Structure */}
      <section className="py-24">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="text-3xl font-bold mb-6">Corporate Structure</h2>
              <div className="space-y-6">
                <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-primary">
                  <h3 className="text-xl font-bold text-white mb-2">The Muslim Company</h3>
                  <p className="text-muted-foreground">The parent organization. A global entity operating strictly on prophetic business models—prioritizing ethical commerce, zero-interest transactions, and community upliftment over pure extraction.</p>
                </div>
                <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-accent ml-8">
                  <h3 className="text-xl font-bold text-white mb-2">Zij Platform Inc™</h3>
                  <p className="text-muted-foreground">The technology and AI division. Dedicated to translating those core human and ethical values into deployable, global technological infrastructure.</p>
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative h-[500px] rounded-3xl overflow-hidden bg-white/5 border border-white/10 flex items-center justify-center p-8 text-center">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 mix-blend-overlay"></div>
              <div>
                <h3 className="text-4xl font-heading font-bold text-white mb-4">Our Vision</h3>
                <p className="text-xl text-white/80">To prove that the most advanced technology in the world can be built without compromising the soul of humanity.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-white/[0.02] border-y border-white/5">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-heading mb-4">Foundational Values</h2>
            <p className="text-muted-foreground">The principles that govern every line of code we write.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Target, title: "Intentionality", desc: "We do not build technology for technology's sake. Every product must serve a tangible human benefit." },
              { icon: Scale, title: "Justice", desc: "Fairness in data practices, fairness in access, and fairness in algorithmic outputs." },
              { icon: HeartHandshake, title: "Trust", desc: "Trust is our primary currency. We earn it through absolute transparency and zero exploitation." },
              { icon: Users, title: "Global Empathy", desc: "Designing for the global majority, respecting regional cultures, and prioritizing digital equity." }
            ].map((value, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-panel p-8 rounded-3xl text-center"
              >
                <div className="w-16 h-16 mx-auto bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6">
                  <value.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{value.title}</h3>
                <p className="text-muted-foreground">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
