import React from 'react';
import { motion } from 'framer-motion';
import { PageSEO } from '@/components/page-seo';
import { ShieldCheck, Scale, Lock, HeartHandshake } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export default function Ethics() {
  return (
    <>
      <PageSEO
        title="Ethics, Fairness and Commitment to Trust"
        description="Ethics at Zij is architecture, not an afterthought, guiding fairness, transparency, privacy by design and responsible innovation in every product."
        canonicalUrl="https://zijai.themuslim.company/ethics"
        pageType="ethics"
        keywords={[
          'AI ethics', 'Islamic AI ethics', 'ethical AI principles', 'halal AI framework',
          'responsible AI ethics', 'no data exploitation AI', 'AI without manipulation',
          'structural ethics AI', 'Islamic values AI', 'trust-based AI',
          'data privacy AI ethics', 'ethical AI commitment', 'AI Shariah compliance',
        ]}
      />

      <section className="pt-32 pb-24 border-b border-white/5 relative">
        <div className="container mx-auto px-6 max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-primary font-bold tracking-wider uppercase text-sm mb-4 block">Governance</span>
            <h1 className="text-5xl md:text-7xl font-bold font-heading mb-8">
              Ethics as <span className="text-gradient">Architecture.</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl">
              Ethics at Zij is not a policy added after the fact. It is the architectural foundation of our database schemas, our model weights, and our business model.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
            {[
              { icon: Scale, title: "Fairness", desc: "Our models are trained on diverse, global datasets. We actively test against biases that marginalize specific demographics or regions." },
              { icon: ShieldCheck, title: "Transparency", desc: "Users have the right to know when they are interacting with AI, how decisions are made, and what data informed that decision." },
              { icon: Lock, title: "Data Privacy By Design", desc: "Data is processed locally where possible. Cloud processing uses strict encryption. We never sell your data to advertisers." },
              { icon: HeartHandshake, title: "Responsible Innovation", desc: "We deploy slowly. If a feature compromises user trust or safety, we do not ship it, regardless of market pressure." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-panel p-8 rounded-3xl"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="glass-panel p-10 rounded-3xl mb-24">
            <h2 className="text-3xl font-bold font-heading mb-8">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="w-full">
              {[
                { q: "How does Zij ensure data is never sold?", a: "Our business model is based on software-as-a-service (SaaS) and enterprise licensing. We are fundamentally not an advertising company. Our Terms of Service legally bind us against data brokering." },
                { q: "What does 'interest-free' mean for your financial tools?", a: "In accordance with Islamic ethical principles (and broader equitable financial practices), our AI tools will not facilitate, recommend, or process transactions involving usury (Riba). We focus on equity, trade, and transparent commerce." },
                { q: "How do you handle algorithmic bias?", a: "Through our 'Regional & Cultural Intelligence' framework, we train our models on culturally contextual datasets, avoiding the western-centric bias prevalent in typical LLMs. We conduct rigorous human-in-the-loop audits before deployment." },
                { q: "Is Zij only for Muslims?", a: "No. While our ethical framework is rooted in Islamic principles (The Prophetic Model), the resulting values—fairness, privacy, honesty, and anti-exploitation—are universal. Zij Platform is built for humanity." }
              ].map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="border-white/10">
                  <AccordionTrigger className="text-left text-lg font-medium text-white hover:text-primary transition-colors">{faq.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
    </>
  );
}
