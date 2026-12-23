import React from 'react';
import { motion } from 'framer-motion';
import { PageSEO } from '@/components/page-seo';

export default function Privacy() {
  return (
    <>
      <PageSEO
        title="Privacy Policy and Data Sovereignty"
        description="Read how Zij Platform protects data sovereignty with minimised collection, strong encryption, no data selling and complete user control over personal data."
        canonicalUrl="https://zijai.themuslim.company/privacy"
        pageType="legal"
        keywords={[
          'Zij privacy policy', 'ethical AI privacy', 'data sovereignty policy',
          'no data selling AI', 'privacy-first AI policy', 'halal AI data policy',
          'AI user data rights', 'GDPR ethical AI', 'Islamic privacy principles',
        ]}
      />

      <section className="pt-32 pb-24">
        <div className="container mx-auto px-6 max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-6xl font-bold font-heading mb-8">Privacy Policy</h1>
            <div className="prose prose-invert max-w-none prose-p:text-muted-foreground prose-headings:text-white">
              <p className="lead text-xl border-l-4 border-primary pl-6 py-2 mb-12">
                At Zij Platform Inc™, privacy is not a feature; it is our foundational premise. We operate under a strict "Data Sovereignty" model. You own your data. We do not sell it, broker it, or exploit it.
              </p>

              <h2>1. Data Collection & Minimization</h2>
              <p>
                We collect only the minimum amount of data required to provide our services. For Zij AI and Zij Voice, this includes processing inputs locally whenever possible. When cloud processing is required, data is anonymized and encrypted in transit and at rest.
              </p>

              <h2>2. Usage of Data</h2>
              <p>
                Your personal data is used explicitly for fulfilling the service you requested. We do not use your private interactions to train our public models without explicit, opt-in consent.
              </p>

              <h2>3. Data Storage & Security</h2>
              <p>
                We utilize enterprise-grade encryption (AES-256 or higher). Access to decrypted user data by Zij employees is structurally impossible by design.
              </p>

              <h2>4. Zero Data Selling Policy</h2>
              <p>
                Under no circumstances will Zij Platform Inc™ or its parent organization, The Muslim Company, sell, rent, or lease your personal information to third parties, advertisers, or data brokers.
              </p>

              <h2>5. Your Rights (GDPR & Beyond)</h2>
              <p>
                We comply with global privacy standards, including GDPR. You have the right to:
              </p>
              <ul>
                <li>Access all data we hold about you.</li>
                <li>Correct any inaccuracies.</li>
                <li>Request absolute deletion of your data via the "Data Ownership Dashboard" (One-click Erase All).</li>
              </ul>

              <h2>6. Contact for Privacy Concerns</h2>
              <p>
                If you have questions regarding this policy or your data, please contact our Data Protection Officer at <strong>privacy@zij.ai</strong>.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
