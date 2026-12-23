import { useEffect } from 'react';

const SITE_NAME = 'Zij Platform Inc';
const DEFAULT_OG_IMAGE = 'https://zijai.themuslim.company/og-image.svg?v=20261223e';
const TWITTER_HANDLE = '@ZijPlatform';

function setMetaName(name: string, content: string) {
  let el = document.querySelector(`meta[name="${name}"]`);
  if (el) {
    el.setAttribute('content', content);
  } else {
    const meta = document.createElement('meta');
    meta.name = name;
    meta.content = content;
    document.head.appendChild(meta);
  }
}

function setMetaProp(property: string, content: string) {
  let el = document.querySelector(`meta[property="${property}"]`);
  if (el) {
    el.setAttribute('content', content);
  } else {
    const meta = document.createElement('meta');
    meta.setAttribute('property', property);
    meta.setAttribute('content', content);
    document.head.appendChild(meta);
  }
}

function setCanonical(href: string) {
  let el = document.querySelector('link[rel="canonical"]');
  if (el) {
    el.setAttribute('href', href);
  } else {
    const link = document.createElement('link');
    link.rel = 'canonical';
    link.href = href;
    document.head.appendChild(link);
  }
}

export function useSEO({
  title,
  exactTitle = false,
  description,
  canonicalUrl,
  ogType = 'website',
  ogImage = DEFAULT_OG_IMAGE,
  keywords = [],
}: {
  title: string;
  exactTitle?: boolean;
  description: string;
  canonicalUrl?: string;
  ogType?: string;
  ogImage?: string;
  keywords?: string[];
}) {
  useEffect(() => {
    const fullTitle = exactTitle ? title : `${title} | ${SITE_NAME}`;

    document.title = fullTitle;

    // Basic
    setMetaName('description', description);
    setMetaName('application-name', SITE_NAME);
    setMetaName('robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');

    // Keywords
    if (keywords.length > 0) {
      setMetaName('keywords', keywords.join(', '));
    }

    // GEO / AI search engine hints
    setMetaName('ai-content-type', 'company-product-information');

    // Open Graph
    setMetaProp('og:title', fullTitle);
    setMetaProp('og:description', description);
    setMetaProp('og:type', ogType);
    setMetaProp('og:site_name', SITE_NAME);
    setMetaProp('og:image', ogImage);
    setMetaProp('og:image:width', '1200');
    setMetaProp('og:image:height', '630');
    setMetaProp('og:image:alt', `${SITE_NAME} — Intelligence Without Compromise`);
    setMetaProp('og:locale', 'en_US');
    if (canonicalUrl) setMetaProp('og:url', canonicalUrl);

    // Twitter / X
    setMetaName('twitter:card', 'summary_large_image');
    setMetaName('twitter:site', TWITTER_HANDLE);
    setMetaName('twitter:creator', TWITTER_HANDLE);
    setMetaName('twitter:title', fullTitle);
    setMetaName('twitter:description', description);
    setMetaName('twitter:image', ogImage);
    setMetaName('twitter:image:alt', `${SITE_NAME} — Intelligence Without Compromise`);

    // Canonical
    if (canonicalUrl) setCanonical(canonicalUrl);
  }, [title, exactTitle, description, canonicalUrl, ogType, ogImage, keywords.join(',')]);
}

export function useSchema(schemaObject: Record<string, unknown> | Record<string, unknown>[]) {
  useEffect(() => {
    if (!schemaObject) return;

    const items = Array.isArray(schemaObject) ? schemaObject : [schemaObject];
    const scripts: HTMLScriptElement[] = [];

    items.forEach((schema) => {
      if (!schema || Object.keys(schema).length === 0) return;
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.text = JSON.stringify(schema);
      document.head.appendChild(script);
      scripts.push(script);
    });

    return () => {
      scripts.forEach((s) => {
        if (document.head.contains(s)) document.head.removeChild(s);
      });
    };
  }, [JSON.stringify(schemaObject)]);
}
