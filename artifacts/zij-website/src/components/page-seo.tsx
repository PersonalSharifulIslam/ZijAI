import { useSEO, useSchema } from '@/hooks/use-seo';

const ORG_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Zij Platform Inc',
  legalName: 'Zij Platform Inc™',
  alternateName: 'Zij.AI',
  description:
    'A global technology and AI company building secure, ethical, and intelligent digital platforms.',
  url: 'https://zij.ai',
  logo: 'https://zij.ai/favicon.svg',
  sameAs: ['https://twitter.com/ZijPlatform'],
  founder: {
    '@type': 'Person',
    name: 'Shariful Islam',
    jobTitle: 'Founder & CEO',
    nationality: 'Bangladeshi',
  },
  parentOrganization: {
    '@type': 'Organization',
    name: 'The Muslim Company',
    description: 'A Prophetic Model Business Group',
  },
};

interface PageSEOProps {
  title: string;
  description: string;
  canonicalUrl?: string;
  ogImage?: string;
  schema?: Record<string, unknown>;
}

export function PageSEO({ title, description, canonicalUrl, ogImage, schema }: PageSEOProps) {
  useSEO({ title, description, canonicalUrl, ogImage });
  useSchema(schema ?? ORG_SCHEMA);
  return null;
}
