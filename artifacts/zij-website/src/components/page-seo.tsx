import { useSEO, useSchema } from '@/hooks/use-seo';

const BASE_URL = 'https://zijai.themuslim.company';

/* ── Shared entity stubs ─────────────────────────────────── */
const ORG = {
  '@type': 'Organization',
  '@id': `${BASE_URL}/#organization`,
  name: 'Zij Platform Inc',
  legalName: 'Zij Platform Inc™',
  alternateName: 'Zij.AI',
  description:
    'A global technology and AI company building secure, ethical, and intelligent digital platforms. Named after the Zij — the astronomical tables of the Islamic Golden Age.',
  url: BASE_URL,
  logo: `${BASE_URL}/logo.svg?v=20261223i`,
  image: `${BASE_URL}/logo.svg?v=20261223i`,
  email: 'contact@zij.ai',
  foundingDate: '2024',
  sameAs: ['https://twitter.com/ZijPlatform', 'https://www.themuslim.company/'],
  founder: {
    '@type': 'Person',
    '@id': `${BASE_URL}/#founder`,
    name: 'Shariful Islam',
    jobTitle: 'Founder & CEO',
    nationality: 'Bangladeshi',
    email: 'help@themuslim.company',
  },
  parentOrganization: {
    '@type': 'Organization',
    name: 'The Muslim Company',
    url: 'https://www.themuslim.company/',
    description:
      'A Faith-Driven, Civilization-oriented Global Conglomerate built upon Islamic Ethics and the Prophetic Model.',
  },
};

const WEBSITE = {
  '@type': 'WebSite',
  '@id': `${BASE_URL}/#website`,
  url: BASE_URL,
  name: 'Zij Platform Inc',
  alternateName: 'Zij.AI',
  image: `${BASE_URL}/logo.svg?v=20261223i`,
  inLanguage: 'en-US',
  publisher: { '@id': `${BASE_URL}/#organization` },
};

/* ── Per-page schema registry ───────────────────────────── */
const SCHEMAS: Record<string, Record<string, unknown>[]> = {
  home: [
    { '@context': 'https://schema.org', ...WEBSITE },
    { '@context': 'https://schema.org', ...ORG },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        { '@type': 'Question', name: 'What is Zij Platform Inc?', acceptedAnswer: { '@type': 'Answer', text: 'Zij Platform Inc (Zij.AI) is a global ethical AI company and a division of The Muslim Company. Founded by Shariful Islam, it builds secure, privacy-first, and ethically structured AI platforms for individuals, businesses, and governments.' } },
        { '@type': 'Question', name: 'What does "Zij" mean?', acceptedAnswer: { '@type': 'Answer', text: 'Zij (زيج) is derived from the Islamic Golden Age — it refers to the precision astronomical tables created by Muslim scholars like Al-Battani, Al-Khwarizmi, and Ibn Yunus during the 8th–14th centuries. The name symbolises precise, knowledge-driven, and ethically grounded intelligence.' } },
        { '@type': 'Question', name: 'Is Zij AI halal?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Zij Platform is structurally halal. It prohibits interest-based financial calculations, gambling, adult content, and deceptive design. Ethics are baked into the architecture — not added as policies after the fact.' } },
        { '@type': 'Question', name: 'What products does Zij Platform offer?', acceptedAnswer: { '@type': 'Answer', text: 'Zij Platform offers four core products: Zij AI (ethical conversational assistant), Zij Voice (ethical voice AI), Zij Guardian (content protection & safety), and Zij Key (hardware privacy device).' } },
        { '@type': 'Question', name: 'Who founded Zij Platform Inc?', acceptedAnswer: { '@type': 'Answer', text: 'Shariful Islam, a Bangladeshi entrepreneur and visionary, is the Founder and CEO of Zij Platform Inc and The Muslim Company. He founded it to build technology on a foundation of Islamic ethics and universal human values.' } },
      ],
    },
  ],

  about: [
    { '@context': 'https://schema.org', '@type': 'AboutPage', '@id': `${BASE_URL}/about#webpage`, url: `${BASE_URL}/about`, name: 'About Zij Platform Inc', isPartOf: { '@id': `${BASE_URL}/#website` } },
    { '@context': 'https://schema.org', ...ORG },
  ],

  founder: [
    {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      url: `${BASE_URL}/founder`,
      name: 'Shariful Islam — Founder & CEO of Zij Platform Inc',
      mainEntity: {
        '@type': 'Person',
        '@id': `${BASE_URL}/#founder`,
        name: 'Shariful Islam',
        jobTitle: 'Founder & CEO',
        nationality: 'Bangladeshi',
        image: 'https://www.themuslim.company/shariful-islam-ceo.png',
        sameAs: ['https://www.wikidata.org/wiki/Q140819005','https://www.themuslim.company/founder','https://sharifulislam.engineer/'],
        description: 'Shariful Islam is a Bangladeshi entrepreneur, engineer, and ethical visionary. He is the Founder and CEO of The Muslim Company and Zij Platform Inc — building AI and technology on Islamic principles.',
        email: 'help@themuslim.company',
        worksFor: [
          { '@type': 'Organization', name: 'Zij Platform Inc', url: BASE_URL },
          { '@type': 'Organization', name: 'The Muslim Company', url: 'https://www.themuslim.company/' },
        ],
        knowsAbout: ['Ethical AI', 'Islamic Finance', 'Technology Ethics', 'Enterprise AI', 'Islamic Golden Age', 'Privacy Technology'],
      },
    },
  ],

  mission: [
    { '@context': 'https://schema.org', '@type': 'WebPage', url: `${BASE_URL}/mission`, name: 'Mission & Vision — Zij Platform Inc', description: 'The mission and vision of Zij Platform Inc — building AI on trust, fairness, and the principles of the Islamic Golden Age.', isPartOf: { '@id': `${BASE_URL}/#website` }, publisher: { '@id': `${BASE_URL}/#organization` } },
  ],

  ethics: [
    { '@context': 'https://schema.org', '@type': 'WebPage', url: `${BASE_URL}/ethics`, name: 'Ethics & Commitment — Zij Platform Inc', isPartOf: { '@id': `${BASE_URL}/#website` } },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        { '@type': 'Question', name: 'What ethical principles guide Zij AI?', acceptedAnswer: { '@type': 'Answer', text: 'Zij AI is guided by intentionality, justice, trust, and global empathy. Ethics are structural — embedded in the code, database schema, model weights, and business model — not just marketing language.' } },
        { '@type': 'Question', name: 'Does Zij AI sell user data?', acceptedAnswer: { '@type': 'Answer', text: 'No. Zij Platform never sells user data to third parties. Data sovereignty is a core architectural commitment — users retain complete ownership and control over their data.' } },
        { '@type': 'Question', name: 'How does Zij AI handle interest (riba)?', acceptedAnswer: { '@type': 'Answer', text: 'Zij AI financial tools structurally exclude interest-based (riba) calculations. The system either ignores or issues explicit warnings about usury-based financial advice.' } },
        { '@type': 'Question', name: 'Is Zij AI suitable for children and families?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Zij AI includes a Family/Organization Mode with strict hierarchical controls, and Zij Guardian provides content protection, making it safe for all family members.' } },
      ],
    },
  ],

  'why-zij': [
    { '@context': 'https://schema.org', '@type': 'WebPage', url: `${BASE_URL}/why-zij`, name: 'Why Zij AI — Ethical AI vs Big Tech', isPartOf: { '@id': `${BASE_URL}/#website` } },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        { '@type': 'Question', name: 'How is Zij AI different from ChatGPT or other AI platforms?', acceptedAnswer: { '@type': 'Answer', text: 'Unlike mainstream AI platforms that optimise for engagement and data collection, Zij AI optimises for trust, utility, and human dignity. Data is never sold, ethics are structural rather than a PR layer, financial tools are interest-free, and a physical hardware layer (Zij Key) provides offline privacy.' } },
        { '@type': 'Question', name: 'Does Zij AI respect data sovereignty?', acceptedAnswer: { '@type': 'Answer', text: 'Absolutely. Zij Platform is designed for organisations and individuals who require absolute data sovereignty. Your data never leaves your control, and the platform never monetises user behaviour.' } },
        { '@type': 'Question', name: 'Is Zij AI suitable for Muslim users?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Zij AI is built with Islamic ethical principles as its foundation — halal finance tools, no exploitative content, no gambling or addiction loops, and transparent data practices align with Islamic teachings on trust and justice.' } },
      ],
    },
  ],

  features: [
    { '@context': 'https://schema.org', '@type': 'WebPage', url: `${BASE_URL}/features`, name: 'Unique Features — Zij AI Platform', isPartOf: { '@id': `${BASE_URL}/#website` } },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        { '@type': 'Question', name: 'What unique features does Zij AI offer?', acceptedAnswer: { '@type': 'Answer', text: 'Zij AI offers: multilingual support including Arabic and Bengali, Islamic knowledge base, interest-free financial tools, family/organization mode, voice interface via Zij Voice, content protection via Zij Guardian, and offline privacy via Zij Key hardware.' } },
        { '@type': 'Question', name: 'Does Zij AI support Arabic and Islamic content?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Zij AI has a comprehensive Islamic knowledge base covering Quran, Hadith, Islamic history, and jurisprudence, with full Arabic language support and cultural sensitivity.' } },
        { '@type': 'Question', name: 'Can enterprises use Zij AI?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Zij AI offers enterprise-grade document analysis, strategy generation, safe data aggregation, code generation, and architecture planning — all within ethical structural boundaries.' } },
      ],
    },
  ],

  technology: [
    { '@context': 'https://schema.org', '@type': 'WebPage', url: `${BASE_URL}/technology`, name: 'Technology Standards — Zij Platform Inc', isPartOf: { '@id': `${BASE_URL}/#website` } },
  ],

  'products-index': [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      url: `${BASE_URL}/products`,
      name: 'Zij Platform Products — Ethical AI Ecosystem',
      isPartOf: { '@id': `${BASE_URL}/#website` },
      hasPart: [
        { '@type': 'SoftwareApplication', name: 'Zij AI', url: `${BASE_URL}/products/zij-ai`, applicationCategory: 'AI Assistant', operatingSystem: 'Web, iOS, Android' },
        { '@type': 'SoftwareApplication', name: 'Zij Voice', url: `${BASE_URL}/products/zij-voice`, applicationCategory: 'Voice Assistant', operatingSystem: 'Web, iOS, Android' },
        { '@type': 'SoftwareApplication', name: 'Zij Guardian', url: `${BASE_URL}/products/zij-guardian`, applicationCategory: 'Security Software', operatingSystem: 'Web, iOS, Android' },
        { '@type': 'Product', name: 'Zij Key', url: `${BASE_URL}/products/zij-key`, description: 'Hardware privacy verification device' },
      ],
    },
  ],

  'product-ai': [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      '@id': `${BASE_URL}/products/zij-ai#software`,
      name: 'Zij AI',
      alternateName: 'Zij Artificial Intelligence',
      url: `${BASE_URL}/products/zij-ai`,
      applicationCategory: 'AI Assistant, Enterprise Software',
      operatingSystem: 'Web, iOS, Android, Windows, macOS',
      description: 'Ethical conversational AI assistant and enterprise intelligence layer. Structural halal compliance, no data selling, interest-free financial tools.',
      offers: { '@type': 'Offer', availability: 'https://schema.org/PreOrder', priceCurrency: 'USD' },
      publisher: { '@id': `${BASE_URL}/#organization` },
    },
  ],

  'product-voice': [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      '@id': `${BASE_URL}/products/zij-voice#software`,
      name: 'Zij Voice',
      url: `${BASE_URL}/products/zij-voice`,
      applicationCategory: 'Voice Assistant',
      operatingSystem: 'Web, iOS, Android, Smart Devices',
      description: 'Cross-device ethical voice AI with absolute content safeguards. No eavesdropping, no data monetisation.',
      publisher: { '@id': `${BASE_URL}/#organization` },
    },
  ],

  'product-guardian': [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      '@id': `${BASE_URL}/products/zij-guardian#software`,
      name: 'Zij Guardian',
      url: `${BASE_URL}/products/zij-guardian`,
      applicationCategory: 'Security Software, Parental Control',
      operatingSystem: 'Web, iOS, Android',
      description: 'Ethical content filtering, anti-theft, and device protection system. Structurally blocks harmful, haram, and exploitative content.',
      publisher: { '@id': `${BASE_URL}/#organization` },
    },
  ],

  'product-key': [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      '@id': `${BASE_URL}/products/zij-key#product`,
      name: 'Zij Key',
      url: `${BASE_URL}/products/zij-key`,
      description: 'Hardware USB/dongle privacy device providing offline AI identity verification and zero-knowledge proof of identity in the AI era.',
      category: 'Hardware, Cybersecurity',
      brand: { '@id': `${BASE_URL}/#organization` },
    },
  ],

  contact: [
    {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      url: `${BASE_URL}/contact`,
      name: 'Contact Zij Platform Inc',
      isPartOf: { '@id': `${BASE_URL}/#website` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': `${BASE_URL}/#organization`,
      name: 'Zij Platform Inc',
      url: BASE_URL,
      email: 'contact@zij.ai',
      contactPoint: [
        { '@type': 'ContactPoint', email: 'contact@zij.ai', contactType: 'customer support' },
        { '@type': 'ContactPoint', email: 'enterprise@zij.ai', contactType: 'sales' },
        { '@type': 'ContactPoint', email: 'press@zij.ai', contactType: 'public relations' },
        { '@type': 'ContactPoint', email: 'help@themuslim.company', contactType: 'general inquiry' },
      ],
    },
  ],

  legal: [
    { '@context': 'https://schema.org', '@type': 'WebPage', isPartOf: { '@id': `${BASE_URL}/#website` }, publisher: { '@id': `${BASE_URL}/#organization` } },
  ],

  default: [
    { '@context': 'https://schema.org', ...ORG },
  ],
};

/* ── Component ──────────────────────────────────────────── */
export type PageType = keyof typeof SCHEMAS;

interface PageSEOProps {
  title: string;
  exactTitle?: boolean;
  description: string;
  canonicalUrl?: string;
  ogImage?: string;
  keywords?: string[];
  pageType?: PageType;
  schema?: Record<string, unknown> | Record<string, unknown>[];
}

export function PageSEO({
  title,
  exactTitle,
  description,
  canonicalUrl,
  ogImage,
  keywords,
  pageType = 'default',
  schema,
}: PageSEOProps) {
  useSEO({ title, exactTitle, description, canonicalUrl, ogImage, keywords });
  useSchema(schema ?? (SCHEMAS[pageType] as Record<string, unknown>[]));
  return null;
}
