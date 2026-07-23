import React from 'react';
import { motion } from 'framer-motion';
import { PageSEO } from '@/components/page-seo';

export default function Founder() {
  return (
    <>
      <PageSEO
        title="Founder — Shariful Islam"
        description="Shariful Islam is the Founder & CEO of The Muslim Company and Zij Platform Inc™. A Bangladeshi engineer, ethical visionary, and entrepreneur building AI on Islamic principles."
        canonicalUrl="https://zij.ai/founder"
        pageType="founder"
        keywords={[
          'Shariful Islam', 'Zij Platform founder', 'Muslim entrepreneur',
          'Islamic AI founder', 'The Muslim Company CEO', 'ethical AI leader',
          'Bangladeshi tech founder', 'Prophetic Model Business', 'halal AI entrepreneur',
          'Islamic technology visionary', 'Muslim tech CEO', 'Shariful Islam CEO',
        ]}
      />

      <section className="pt-32 pb-24 relative overflow-hidden">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            <motion.div 
              initial={{ opacity: 0, x: -20 }} 
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-5"
            >
              <div className="aspect-[4/5] rounded-3xl overflow-hidden relative glass-panel p-2">
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
                <div className="w-full h-full bg-white/5 rounded-2xl flex items-center justify-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-30 mix-blend-overlay z-0" />
                  <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex flex-col items-center justify-center p-8 text-center relative z-10">
                    <span className="text-5xl font-heading font-bold text-white mb-2">SI</span>
                    <div className="w-16 h-1 bg-primary rounded-full mt-4" />
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }} 
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-7"
            >
              <span className="text-primary font-bold tracking-wider uppercase text-sm mb-4 block">Founder & CEO</span>
              <h1 className="text-5xl md:text-7xl font-bold font-heading mb-6">
                Shariful <span className="text-gradient-gold">Islam</span>
              </h1>
              
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-white/80">Bangladeshi Engineer</span>
                <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-white/80">Ethical Visionary</span>
                <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-white/80">Entrepreneur</span>
              </div>

              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Shariful Islam is the Founder & CEO of The Muslim Company and the visionary force behind Zij Platform Inc™. As an engineer, he recognized a critical flaw in modern technology: the systemic separation of code from ethics.
                </p>
                <p>
                  His philosophy is rooted in the "Prophetic Model of Business"—a framework that demands fairness, extreme transparency, and zero exploitation. He believes that technology should be a tool for universal empowerment, not a mechanism for surveillance capitalism.
                </p>
                <p className="border-l-4 border-primary pl-6 py-2 italic text-white font-medium">
                  "We are not just building software. We are proving that you can build the most advanced, globally scalable technology on earth while keeping your soul intact."
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </>
  );
}
