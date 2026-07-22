import { useEffect } from 'react';

const SITE_NAME = 'Zij Platform Inc';
const DEFAULT_OG_IMAGE = 'https://zij.ai/og-image.svg';
const TWITTER_HANDLE = '@ZijPlatform';

function setMeta(selector: string, attr: string, value: string, attrKey = 'content') {
  const el = document.querySelector(selector);
  if (el) {
    el.setAttribute(attrKey, value);
  } else {
    const meta = document.createElement('meta');
    meta.setAttribute(attr, selector.replace(/.*["'](.+)["']\]/, '$1'));
    meta.setAttribute(attrKey, value);
    document.head.appendChild(meta);
  }
}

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
  description,
  canonicalUrl,
  ogType = 'website',
  ogImage = DEFAULT_OG_IMAGE,
}: {
  title: string;
  description: string;
  canonicalUrl?: string;
  ogType?: string;
  ogImage?: string;
}) {
  useEffect(() => {
    const fullTitle = `${title} | ${SITE_NAME}`;

    // Document title
    document.title = fullTitle;

    // Basic meta
    setMetaName('description', description);
    setMetaName('application-name', SITE_NAME);

    // Open Graph / Facebook
    setMetaProp('og:title', fullTitle);
    setMetaProp('og:description', description);
    setMetaProp('og:type', ogType);
    setMetaProp('og:site_name', SITE_NAME);
    setMetaProp('og:image', ogImage);
    setMetaProp('og:image:width', '1200');
    setMetaProp('og:image:height', '630');
    setMetaProp('og:image:alt', `${SITE_NAME} — Intelligence Without Compromise`);
    setMetaProp('og:locale', 'en_US');
    if (canonicalUrl) {
      setMetaProp('og:url', canonicalUrl);
    }

    // Twitter / X
    setMetaName('twitter:card', 'summary_large_image');
    setMetaName('twitter:site', TWITTER_HANDLE);
    setMetaName('twitter:creator', TWITTER_HANDLE);
    setMetaName('twitter:title', fullTitle);
    setMetaName('twitter:description', description);
    setMetaName('twitter:image', ogImage);
    setMetaName('twitter:image:alt', `${SITE_NAME} — Intelligence Without Compromise`);

    // Canonical
    if (canonicalUrl) {
      setCanonical(canonicalUrl);
    }
  }, [title, description, canonicalUrl, ogType, ogImage]);
}

export function useSchema(schemaObject: Record<string, unknown>) {
  useEffect(() => {
    if (!schemaObject || Object.keys(schemaObject).length === 0) return;

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schemaObject);
    document.head.appendChild(script);

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, [JSON.stringify(schemaObject)]);
}
