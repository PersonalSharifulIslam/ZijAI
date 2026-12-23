import React from 'react';
import { motion } from 'framer-motion';
import { PageSEO } from '@/components/page-seo';

export default function Terms() {
  return (
    <>
      <PageSEO
        title="Terms of Service and Ethical Usage"
        description="Read the terms for Zij AI, Zij Voice, Zij Guardian and Zij Key, covering ethical usage, account security, intellectual property and user responsibilities."
        canonicalUrl="https://zijai.themuslim.company/terms"
        pageType="legal"
        keywords={[
          'Zij Platform terms of service', 'ethical AI terms', 'halal AI usage terms',
          'Zij.AI legal terms', 'Islamic ethical AI agreement', 'AI fair use policy',
        ]}
      />

      <section className="pt-32 pb-24">
        <div className="container mx-auto px-6 max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-6xl font-bold font-heading mb-8">Terms of Service</h1>
            <div className="prose prose-invert max-w-none prose-p:text-muted-foreground prose-headings:text-white">
              <p className="lead text-xl mb-12">
                Welcome to Zij Platform Inc™. By accessing or using our services (Zij AI, Zij Voice, Zij Guardian, Zij Key), you agree to be bound by these Terms of Service.
              </p>

              <h2>1. Usage Terms & Ethical Compliance</h2>
              <p>
                Zij Platform is built upon strict ethical guidelines derived from the Prophetic Model of Business. Users agree not to utilize our tools to facilitate:
              </p>
              <ul>
                <li>Usurious (interest-based) financial transactions or exploitation.</li>
                <li>The generation of deceptive content, deepfakes, or misinformation.</li>
                <li>Surveillance, stalking, or non-consensual tracking of individuals.</li>
                <li>Gambling, predatory gaming, or illegal activities.</li>
              </ul>

              <h2>2. Account Security & Identity</h2>
              <p>
                You are responsible for maintaining the confidentiality of your account credentials and hardware keys (Zij Key). We reserve the right to suspend accounts that demonstrate suspicious or unauthorized access patterns.
              </p>

              <h2>3. Intellectual Property</h2>
              <p>
                The code, algorithms, hardware designs, and trademarks of Zij Platform Inc™ remain the exclusive property of Zij Platform Inc™ and its parent organization, The Muslim Company. You retain full ownership of the inputs and outputs generated through your use of the service.
              </p>

              <h2>4. Disclaimer of Warranties</h2>
              <p>
                Our services are provided "as is" and "as available." While we strive for extreme accuracy and reliability, we do not guarantee that the AI models will be perfectly error-free at all times.
              </p>

              <h2>5. Limitation of Liability</h2>
              <p>
                Zij Platform Inc™ shall not be liable for any indirect, incidental, or consequential damages arising from the use or inability to use our services, beyond the scope permitted by applicable law.
              </p>

              <h2>6. Governing Law</h2>
              <p>
                These terms shall be governed by and construed in accordance with the laws applicable to international technology deployment, with dispute resolution mechanisms favoring arbitration and equitable mediation.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
