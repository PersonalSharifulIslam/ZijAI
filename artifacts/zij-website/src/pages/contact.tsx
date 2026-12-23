import React from 'react';
import { motion } from 'framer-motion';
import { PageSEO } from '@/components/page-seo';
import { Mail, MapPin, Building2 } from 'lucide-react';

export default function Contact() {
  return (
    <>
      <PageSEO
        title="Contact Zij Platform for Enterprise AI"
        description="Contact Zij Platform for enterprise AI integration, partnerships, press and support, or reach The Muslim Company for broad organisational inquiries."
        canonicalUrl="https://zijai.themuslim.company/contact"
        pageType="contact"
        keywords={[
          'contact Zij Platform Inc', 'enterprise AI inquiry', 'ethical AI partnership',
          'halal AI contact', 'Zij.AI enterprise sales', 'AI company contact',
          'The Muslim Company contact', 'Shariful Islam contact', 'ethical AI support',
          'contact@zij.ai', 'help@themuslim.company',
        ]}
      />

      <section className="pt-32 pb-24">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <span className="text-primary font-bold tracking-wider uppercase text-sm mb-4 block">Connect</span>
              <h1 className="text-5xl md:text-6xl font-bold font-heading mb-6">
                Let's Build the <span className="text-gradient">Future.</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-12">
                Whether you are an enterprise seeking ethical AI integration, a prospective partner, or a member of the press, our team is ready to connect.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold mb-1">Direct Email</h3>
                    <p className="text-muted-foreground mb-2">For general inquiries and support.</p>
                    <a href="mailto:contact@zij.ai" className="text-primary hover:underline">contact@zij.ai</a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                    <Building2 className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold mb-1">Enterprise Sales</h3>
                    <p className="text-muted-foreground mb-2">For custom deployment and licensing.</p>
                    <a href="mailto:enterprise@zij.ai" className="text-accent hover:underline">enterprise@zij.ai</a>
                  </div>
                </div>

                {/* Parent Company */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-primary/70" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                  </div>
                  <div>
                    <h3 className="text-white font-bold mb-1">Parent Company</h3>
                    <p className="text-muted-foreground mb-2">
                      Zij Platform is a division of{' '}
                      <a
                        href="https://www.themuslim.company/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        The Muslim Company
                      </a>
                      . For broad organisational inquiries:
                    </p>
                    <a href="mailto:help@themuslim.company" className="text-primary/80 hover:text-primary hover:underline transition-colors">help@themuslim.company</a>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }} 
              animate={{ opacity: 1, x: 0 }}
              className="glass-panel p-8 md:p-10 rounded-3xl relative"
            >
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/80">Full Name</label>
                    <input type="text" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/80">Email Address</label>
                    <input type="email" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" placeholder="john@company.com" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/80">Inquiry Type</label>
                  <select className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all appearance-none">
                    <option value="general" className="bg-background">General Inquiry</option>
                    <option value="enterprise" className="bg-background">Enterprise Solutions</option>
                    <option value="partnership" className="bg-background">Partnership</option>
                    <option value="media" className="bg-background">Media / Press</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/80">Message</label>
                  <textarea rows={5} className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none" placeholder="How can we help you?"></textarea>
                </div>

                <button type="button" className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-all">
                  Send Message
                </button>
              </form>
            </motion.div>

          </div>
        </div>
      </section>
    </>
  );
}
