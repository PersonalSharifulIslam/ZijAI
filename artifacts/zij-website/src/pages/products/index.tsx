import React from 'react';
import { motion } from 'framer-motion';
import { PageSEO } from '@/components/page-seo';
import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';

const PRODUCTS = [
  {
    name: "Zij AI",
    tagline: "Ethical Intelligence",
    url: "/products/zij-ai",
    desc: "Our flagship conversational assistant and enterprise intelligence layer. Trained for fairness, strictly compliant with ethical frameworks, and designed to respect data sovereignty.",
    color: "from-blue-500/20 to-purple-500/20"
  },
  {
    name: "Zij Voice",
    tagline: "Command & Control",
    url: "/products/zij-voice",
    desc: "A cross-device voice control system that manages your digital environment with granular safeguards, explicit permissions, and a tamper-proof audit log.",
    color: "from-primary/20 to-accent/20"
  },
  {
    name: "Zij Guardian",
    tagline: "Device Protection",
    url: "/products/zij-guardian",
    desc: "An advanced anti-theft system that locks devices on unauthorized physical movement, secures critical data instantly, and requires multi-factor unlock protocols.",
    color: "from-red-500/20 to-orange-500/20"
  },
  {
    name: "Zij Key",
    tagline: "Hardware Verification",
    url: "/products/zij-key",
    desc: "A physical USB/dongle device establishing absolute proof of identity. Because in the age of deepfakes and algorithmic mimicry, software authentication is no longer enough.",
    color: "from-emerald-500/20 to-teal-500/20"
  }
];

export default function Products() {
  return (
    <>
      <PageSEO 
        title="Products"
        description="The Zij Platform ethical AI ecosystem — Zij AI, Zij Voice, Zij Guardian, and Zij Key. Four products built on Islamic Golden Age principles of precision, knowledge, and integrity."
        canonicalUrl="https://zijai.themuslim.company/products"
        pageType="products-index"
        keywords={[
          'Zij AI products', 'ethical AI products', 'Islamic AI platform',
          'privacy AI tools', 'halal AI ecosystem', 'Zij Platform ecosystem',
          'ethical AI suite', 'Zij AI Voice Guardian Key', 'Muslim AI products',
          'ethical artificial intelligence products', 'halal technology products',
        ]}
      />

      <section className="pt-32 pb-24 text-center">
        <div className="container mx-auto px-6 max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-5xl md:text-7xl font-bold font-heading mb-6">
              The <span className="text-gradient">Ecosystem.</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Four unified products forming a cohesive digital architecture designed to serve, secure, and verify.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-32">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PRODUCTS.map((prod, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link href={prod.url} className="block group glass-panel p-10 rounded-3xl relative overflow-hidden h-full">
                  <div className={`absolute inset-0 bg-gradient-to-br ${prod.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  <div className="relative z-10 flex flex-col h-full">
                    <span className="text-primary font-bold tracking-wider uppercase text-sm mb-4">{prod.tagline}</span>
                    <h2 className="text-4xl font-bold text-white mb-6">{prod.name}</h2>
                    <p className="text-lg text-muted-foreground mb-8 flex-1">{prod.desc}</p>
                    <div className="flex items-center gap-2 text-white font-medium group-hover:text-primary transition-colors mt-auto">
                      Explore Product <ArrowRight className="w-5 h-5" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
