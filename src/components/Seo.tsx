import { createContext, useContext, useEffect } from 'react';
import { siteMeta } from '../data/site';

export interface SeoPayload {
  title: string;
  description: string;
  canonicalPath: string;
  ogImage?: string;
  favicon?: string;
  appleTouchIcon?: string;
  noindex?: boolean;
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
}

export interface SeoHeadCollector {
  head?: SeoPayload;
}

export const SeoHeadContext = createContext<SeoHeadCollector | null>(null);

function upsertMeta(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([key, value]) => {
    el!.setAttribute(key, value);
  });
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function syncFavicons(favicon?: string, appleTouchIcon?: string) {
  const existing = document.head.querySelectorAll(
    'link[rel="icon"], link[rel="shortcut icon"], link[rel="apple-touch-icon"]'
  );
  existing.forEach((node) => node.remove());

  const createLink = (attrs: Record<string, string>) => {
    const link = document.createElement('link');
    Object.entries(attrs).forEach(([k, v]) => link.setAttribute(k, v));
    document.head.appendChild(link);
  };

  if (favicon) {
    createLink({ rel: 'icon', type: 'image/png', href: favicon });
    createLink({
      rel: 'apple-touch-icon',
      sizes: '180x180',
      href: appleTouchIcon ?? favicon,
    });
  } else {
    createLink({ rel: 'icon', href: '/favicon.ico', sizes: 'any' });
    createLink({ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' });
    createLink({ rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' });
    createLink({ rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' });
    createLink({ rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' });
  }
}

export function buildCanonicalUrl(path: string) {
  if (path === '/') {
    return `${siteMeta.domain}/`;
  }
  return `${siteMeta.domain}${path.startsWith('/') ? path : `/${path}`}`;
}

function resolveOgImage(ogImage?: string) {
  if (!ogImage) return siteMeta.ogImage;
  if (ogImage.startsWith('http://') || ogImage.startsWith('https://')) {
    return ogImage;
  }
  return `${siteMeta.domain}${ogImage.startsWith('/') ? ogImage : `/${ogImage}`}`;
}

export function renderSeoHeadTags(payload: SeoPayload): string {
  const canonical = buildCanonicalUrl(payload.canonicalPath);
  const robots = payload.noindex ? 'noindex, follow' : 'index, follow';
  const image = resolveOgImage(payload.ogImage);
  const escape = (str: string) =>
    str
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

  const faviconTags = payload.favicon
    ? [
        `<link rel="icon" type="image/png" href="${escape(payload.favicon)}" />`,
        `<link rel="apple-touch-icon" sizes="180x180" href="${escape(
          payload.appleTouchIcon ?? payload.favicon
        )}" />`,
      ]
    : [
        `<link rel="icon" href="/favicon.ico" sizes="any" />`,
        `<link rel="icon" type="image/svg+xml" href="/favicon.svg" />`,
        `<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />`,
        `<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />`,
        `<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />`,
      ];

  const jsonLdScripts = payload.jsonLd
    ? (Array.isArray(payload.jsonLd) ? payload.jsonLd : [payload.jsonLd])
        .map(
          (schema) =>
            `<script type="application/ld+json" data-seo-jsonld="true">${JSON.stringify(schema)}</script>`
        )
        .join('\n    ')
    : '';

  return [
    `<title>${escape(payload.title)}</title>`,
    `<meta name="description" content="${escape(payload.description)}" />`,
    `<meta name="robots" content="${robots}" />`,
    `<link rel="canonical" href="${escape(canonical)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:site_name" content="${escape(siteMeta.name)}" />`,
    `<meta property="og:title" content="${escape(payload.title)}" />`,
    `<meta property="og:description" content="${escape(payload.description)}" />`,
    `<meta property="og:url" content="${escape(canonical)}" />`,
    `<meta property="og:image" content="${escape(image)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escape(payload.title)}" />`,
    `<meta name="twitter:description" content="${escape(payload.description)}" />`,
    `<meta name="twitter:image" content="${escape(image)}" />`,
    ...faviconTags,
    jsonLdScripts,
  ]
    .filter(Boolean)
    .join('\n    ');
}

export default function Seo({
  title,
  description,
  canonicalPath,
  ogImage,
  favicon,
  appleTouchIcon,
  noindex = false,
  jsonLd,
}: SeoPayload) {
  const collector = useContext(SeoHeadContext);
  if (collector) {
    collector.head = {
      title,
      description,
      canonicalPath,
      ogImage,
      favicon,
      appleTouchIcon,
      noindex,
      jsonLd,
    };
  }

  useEffect(() => {
    const canonical = buildCanonicalUrl(canonicalPath);
    const robots = noindex ? 'noindex, follow' : 'index, follow';
    const image = resolveOgImage(ogImage);

    document.title = title;
    upsertCanonical(canonical);
    syncFavicons(favicon, appleTouchIcon);

    upsertMeta('meta[name="description"]', { name: 'description', content: description });
    upsertMeta('meta[name="robots"]', { name: 'robots', content: robots });

    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: title });
    upsertMeta('meta[property="og:description"]', {
      property: 'og:description',
      content: description,
    });
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonical });
    upsertMeta('meta[property="og:image"]', {
      property: 'og:image',
      content: image,
    });

    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: title });
    upsertMeta('meta[name="twitter:description"]', {
      name: 'twitter:description',
      content: description,
    });
    upsertMeta('meta[name="twitter:image"]', {
      name: 'twitter:image',
      content: image,
    });

    const existingScripts = document.head.querySelectorAll('script[data-seo-jsonld="true"]');
    existingScripts.forEach((node) => node.remove());

    if (jsonLd) {
      const list = Array.isArray(jsonLd) ? jsonLd : [jsonLd];
      list.forEach((item) => {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-seo-jsonld', 'true');
        script.textContent = JSON.stringify(item);
        document.head.appendChild(script);
      });
    }
  }, [title, description, canonicalPath, ogImage, favicon, appleTouchIcon, noindex, jsonLd]);

  return null;
}
