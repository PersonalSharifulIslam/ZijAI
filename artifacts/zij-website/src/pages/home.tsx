import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowRight, Shield, Globe, Cpu, Lock, CheckCircle2 } from 'lucide-react';
import { PageSEO } from '@/components/page-seo';

export default function Home() {
  return (
    <>
      <PageSEO
        title="Zij AI - Zij Platform"
        exactTitle
        description="Zij Platform builds secure, ethical, trust-first AI for individuals and enterprises, optimising for fairness and long-term human benefit, not engagement."
        canonicalUrl="https://zijai.themuslim.company/"
        pageType="home"
        keywords={[
          'ethical AI platform', 'Islamic AI company', 'Zij Platform Inc', 'Zij.AI',
          'trust-first AI', 'privacy AI', 'halal artificial intelligence',
          'responsible AI company', 'ethical technology', 'AI without compromise',
          'Islamic Golden Age AI', 'Shariful Islam', 'halal AI', 'ethical AI 2025',
          'AI data privacy', 'no data selling AI', 'Muslim AI platform',
        ]}
      />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
        {/* Background Effects */}
        <div className="absolute inset-0 z-0 [mask-image:linear-gradient(to_bottom,transparent_0,transparent_72px,black_260px)]">
          <div className="absolute top-1/4 left-1/4 w-[50vw] h-[50vw] bg-primary/10 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-1/4 right-1/4 w-[40vw] h-[40vw] bg-accent/10 rounded-full blur-[100px] translate-x-1/2 translate-y-1/2" />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
        </div>

        <div className="container relative z-10 px-6 max-w-7xl mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-primary mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Platform In Deployment
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold font-heading leading-tight tracking-tight mb-8"
          >
            Intelligence.<br />
            <span className="text-gradient">Without Compromise.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12"
          >
            Most AI platforms optimize for engagement and data. Zij AI optimizes for trust, fairness, and long-term human benefit.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/products/zij-ai" className="glow-effect w-full sm:w-auto px-8 py-4 rounded-full bg-white text-background text-lg font-bold hover:bg-white/90 transition-all flex items-center justify-center gap-2">
              Explore Zij AI <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/contact" className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/5 text-white border border-white/10 hover:bg-white/10 text-lg font-bold transition-all flex items-center justify-center">
              Request Enterprise Access
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Trust Principles */}
      <section className="py-24 border-y border-white/5 bg-white/[0.02]">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: Shield, title: "Uncompromising Ethics", desc: "No interest-based exploitation, gambling, or deceptive content. Built on universal ethical principles." },
              { icon: Lock, title: "Data Sovereignty", desc: "Your data is yours. No selling to third parties. Complete transparency and control over your digital footprint." },
              { icon: Globe, title: "Global Fairness", desc: "Inclusive AI designed for humanity, not just for engagement metrics. Built to empower, not exploit." }
            ].map((feature, i) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                key={i} 
                className="flex flex-col gap-4 text-center md:text-left items-center md:items-start"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-white">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Matrix */}
      <section className="py-32 relative">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="mb-16 text-center max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6">The Zij Ecosystem</h2>
            <p className="text-lg text-muted-foreground">A unified suite of intelligent, secure, and ethical platforms working together to protect and empower you.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {[
              { name: "Zij AI", url: "/products/zij-ai", tag: "Intelligence", desc: "Ethical conversational assistant & enterprise intelligence.", color: "from-blue-500/20 to-purple-500/20" },
              { name: "Zij Voice", url: "/products/zij-voice", tag: "Control", desc: "Cross-device command system with granular safeguards.", color: "from-primary/20 to-accent/20" },
              { name: "Zij Guardian", url: "/products/zij-guardian", tag: "Security", desc: "Advanced anti-theft and device protection layer.", color: "from-red-500/20 to-orange-500/20" },
              { name: "Zij Key", url: "/products/zij-key", tag: "Hardware", desc: "Physical identity and ownership verification module.", color: "from-emerald-500/20 to-teal-500/20" }
            ].map((product, i) => (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                key={i}
              >
                <Link href={product.url} className={`glass-panel block p-10 rounded-3xl h-full hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden group`}>
                  <div className={`absolute inset-0 bg-gradient-to-br ${product.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  <div className="relative z-10">
                    <span className="text-xs font-bold uppercase tracking-wider text-primary mb-4 block">{product.tag}</span>
                    <h3 className="text-3xl font-bold text-white mb-4">{product.name}</h3>
                    <p className="text-muted-foreground text-lg mb-8">{product.desc}</p>
                    <span className="inline-flex items-center gap-2 text-white font-medium group-hover:text-primary transition-colors">
                      Learn more <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Differentiator Table */}
      <section className="py-32 bg-white/[0.02] border-t border-white/5">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-heading mb-6">Why We Are Different</h2>
          </div>
          
          <div className="glass-panel rounded-3xl overflow-hidden">
            {/* Mobile: stacked cards */}
            <div className="md:hidden divide-y divide-white/5">
              {[
                ["Data Usage", "Mined & Sold", "100% Private, Never Sold"],
                ["Optimization", "Engagement/Addiction", "Trust & Utility"],
                ["Ethics Layer", "Reactionary PR", "Structural & Islamic Principles"],
                ["Financial Tools", "Promotes Debt/Interest", "Strictly Interest-Free"],
                ["Security", "Cloud Only", "Cloud + Hardware (Zij Key)"]
              ].map((row, i) => (
                <div key={i} className="p-5 space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-white/40">{row[0]}</p>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-white/5 p-3">
                      <p className="text-[10px] uppercase tracking-wider text-white/40 mb-1">Typical AI</p>
                      <p className="text-sm text-muted-foreground">{row[1]}</p>
                    </div>
                    <div className="rounded-xl bg-primary/10 p-3">
                      <p className="text-[10px] uppercase tracking-wider text-primary/70 mb-1">Zij Platform</p>
                      <p className="text-sm text-white font-semibold">{row[2]}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {/* Desktop: 3-col grid */}
            <div className="hidden md:block">
              <div className="grid grid-cols-3 border-b border-white/10 bg-white/5">
                <div className="p-6 font-bold text-white/50 text-sm uppercase tracking-wider">Feature</div>
                <div className="p-6 font-bold text-white text-sm uppercase tracking-wider">Typical AI</div>
                <div className="p-6 font-bold text-primary text-sm uppercase tracking-wider bg-primary/5">Zij Platform</div>
              </div>
              {[
                ["Data Usage", "Mined & Sold", "100% Private, Never Sold"],
                ["Optimization", "Engagement/Addiction", "Trust & Utility"],
                ["Ethics Layer", "Reactionary PR", "Structural & Islamic Principles"],
                ["Financial Tools", "Promotes Debt/Interest", "Strictly Interest-Free"],
                ["Security", "Cloud Only", "Cloud + Hardware (Zij Key)"]
              ].map((row, i) => (
                <div key={i} className="grid grid-cols-3 border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors">
                  <div className="p-6 text-white/70 font-medium text-sm">{row[0]}</div>
                  <div className="p-6 text-muted-foreground text-sm">{row[1]}</div>
                  <div className="p-6 text-white font-bold bg-primary/5 flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" /> {row[2]}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA / Newsletter */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5" />
        <div className="container mx-auto px-6 max-w-4xl relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-bold font-heading mb-6 text-white">Join the Deployment.</h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            We are currently onboarding enterprise partners and early access users. Secure your place in the ethical AI future.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-xl mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            />
            <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-all shrink-0">
              Join Waitlist
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
