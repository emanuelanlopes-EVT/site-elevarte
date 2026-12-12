// Usado só no build: gera o HTML pronto de cada página (ver prerender.mjs).
import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { PAGES, NOT_FOUND, SITE, SERVICES, POSTS, PageMeta, normalizePath } from './site';
import { ITAJAI_FAQ } from './components/ItajaiPage';

export { PAGES, NOT_FOUND, SITE };

export function render(path: string): string {
  return renderToString(<App path={path} />);
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// JSON dentro de <script>: impede que "</script>" feche a tag antes da hora.
const jsonLd = (data: unknown) =>
  `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

const ORG_ID = `${SITE.url}/#empresa`;

const organization = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': ORG_ID,
  name: SITE.name,
  alternateName: ['Elevarte', 'Elevarte Marketing', 'Elevarte Agência 360'],
  description:
    'Agência 360° de marketing digital em Itajaí (SC): tráfego pago, social media, branding, SEO, CRM e analytics.',
  url: `${SITE.url}/`,
  logo: `${SITE.url}/imagens/logo.png.png`,
  image: `${SITE.url}${SITE.ogImage}`,
  telephone: SITE.phoneE164,
  email: SITE.email,
  address: {
    '@type': 'PostalAddress',
    addressLocality: SITE.city,
    addressRegion: SITE.state,
    addressCountry: 'BR',
  },
  areaServed: SITE.areaServed.map((name) => ({ '@type': 'City', name })),
  sameAs: [SITE.instagram],
  knowsAbout: SERVICES.map((s) => s.title),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Serviços de marketing',
    itemListElement: SERVICES.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.title, url: `${SITE.url}/servicos/${s.slug}/` },
    })),
  },
};

const faqPage = (items: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

const breadcrumb = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: `${SITE.url}${it.path}`,
  })),
});

function structuredData(page: PageMeta): string[] {
  const path = normalizePath(page.path);
  const out: unknown[] = [];

  if (path === '/') {
    out.push(organization, {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE.name,
      url: `${SITE.url}/`,
      inLanguage: 'pt-BR',
      publisher: { '@id': ORG_ID },
    });
  } else {
    out.push({ ...organization, hasOfferCatalog: undefined });
  }

  if (path === '/agencia-de-marketing-itajai/') {
    out.push(faqPage(ITAJAI_FAQ));
    out.push(breadcrumb([{ name: 'Início', path: '/' }, { name: 'Agência de marketing em Itajaí', path }]));
  }

  const service = SERVICES.find((s) => path === `/servicos/${s.slug}/`);
  if (service) {
    out.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.headline,
      serviceType: service.title,
      description: service.seoDescription,
      url: `${SITE.url}${path}`,
      provider: { '@id': ORG_ID },
      areaServed: SITE.areaServed.map((name) => ({ '@type': 'City', name })),
    });
    out.push(faqPage(service.faq));
    out.push(
      breadcrumb([
        { name: 'Início', path: '/' },
        { name: 'Serviços', path: '/#services' },
        { name: service.title, path },
      ]),
    );
  }

  const post = POSTS.find((p) => path === `/blog/${p.slug}/`);
  if (post) {
    out.push({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      inLanguage: 'pt-BR',
      url: `${SITE.url}${path}`,
      author: { '@id': ORG_ID },
      publisher: { '@id': ORG_ID },
    });
  }

  return out.map(jsonLd);
}

export function head(page: PageMeta): string {
  const url = `${SITE.url}${page.path === '/404/' ? '/' : page.path}`;
  const image = `${SITE.url}${SITE.ogImage}`;
  const tags = [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}">`,
    page.noindex
      ? `<meta name="robots" content="noindex, follow">`
      : `<link rel="canonical" href="${url}">`,
    `<meta property="og:type" content="${page.type ?? 'website'}">`,
    `<meta property="og:locale" content="pt_BR">`,
    `<meta property="og:site_name" content="${esc(SITE.name)}">`,
    `<meta property="og:title" content="${esc(page.title)}">`,
    `<meta property="og:description" content="${esc(page.description)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${image}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="geo.region" content="BR-${SITE.state}">`,
    `<meta name="geo.placename" content="${esc(SITE.city)}">`,
    ...structuredData(page),
  ];
  return tags.join('\n    ');
}
