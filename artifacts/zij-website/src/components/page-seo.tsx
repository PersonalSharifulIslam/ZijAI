import { useSEO, useSchema } from '@/hooks/use-seo';

interface PageSEOProps {
  title: string;
  description: string;
  canonicalUrl?: string;
  schema?: any;
}

export function PageSEO({ title, description, canonicalUrl, schema }: PageSEOProps) {
  useSEO({ title, description, canonicalUrl });
  useSchema(schema || {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Zij Platform Inc™",
    "alternateName": "Zij.AI",
    "description": "A global technology and AI company building secure, ethical, and intelligent digital platforms.",
    "url": "https://zij.ai",
    "founder": {
      "@type": "Person",
      "name": "Shariful Islam"
    },
    "parentOrganization": {
      "@type": "Organization",
      "name": "The Muslim Company",
      "description": "A Prophetic Model Business Group"
    }
  });

  return null;
}
