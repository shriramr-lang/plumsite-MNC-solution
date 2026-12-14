// JSON-LD for the page, one @graph. Organization and WebSite reuse the
// homepage's @ids so search engines merge them into one entity. Every claim
// here must also be visible on the page. Add a type that fits the page
// (Service, Product, Article, Report, Event...) where the content supports it.
import { ORIGIN, ENTITY, SOCIAL, ORG_NAME, canonical, CTA_URL } from './site';
import { PAGE, HERO, FAQ, text } from './content';
import versions from './asset-versions.json';

export function graph() {
  const url = canonical('');
  const id = (frag: string) => `${url}#${frag}`;
  // Same versioned URL as og:image.
  const image = `${canonical('/og/share.jpg')}?v=${(versions as Record<string, string>)['og/share.jpg'] ?? '0'}`;
  const nodes: object[] = [
    {
      '@type': 'Organization',
      '@id': ENTITY.organization,
      name: ORG_NAME,
      legalName: ENTITY.legalName,
      description: ENTITY.description,
      url: ORIGIN,
      ...(ENTITY.logo ? { logo: { '@type': 'ImageObject', url: ENTITY.logo } } : {}),
      ...(SOCIAL.sameAs.length ? { sameAs: SOCIAL.sameAs } : {}),
    },
    { '@type': 'WebSite', '@id': ENTITY.website, url: ORIGIN, name: ORG_NAME, publisher: { '@id': ENTITY.organization } },
    {
      '@type': 'WebPage',
      '@id': id('webpage'),
      url,
      name: PAGE.title,
      headline: text(HERO.headline),
      description: PAGE.description,
      inLanguage: 'en-IN',
      isPartOf: { '@id': ENTITY.website },
      breadcrumb: { '@id': id('breadcrumb') },
      primaryImageOfPage: { '@id': id('primaryimage') },
      datePublished: PAGE.datePublished,
      dateModified: PAGE.dateModified,
      publisher: { '@id': ENTITY.organization },
      potentialAction: { '@type': 'Action', name: text(HERO.cta), target: CTA_URL },
    },
    { '@type': 'ImageObject', '@id': id('primaryimage'), url: image, contentUrl: image, width: 1200, height: 630, caption: PAGE.ogAlt },
    {
      '@type': 'BreadcrumbList',
      '@id': id('breadcrumb'),
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: ORG_NAME, item: ORIGIN },
        { '@type': 'ListItem', position: 2, name: PAGE.crumb, item: url },
      ],
    },
  ];
  // The service the page describes, in the page's own words.
  nodes.push({
    '@type': 'Service',
    '@id': id('service'),
    name: 'Employee benefits in India for global companies',
    serviceType: 'Group health insurance and employee benefits brokerage',
    description: text(HERO.lede[0]),
    provider: { '@id': ENTITY.organization },
    areaServed: { '@type': 'Country', name: 'India' },
    audience: { '@type': 'BusinessAudience', name: 'Global companies, multinational subsidiaries and GCCs in India' },
    mainEntityOfPage: { '@id': id('webpage') },
  });
  // FAQPage only for FAQs the page actually shows, word for word.
  if (FAQ.items.length) {
    nodes.push({
      '@type': 'FAQPage',
      '@id': id('faq'),
      isPartOf: { '@id': id('webpage') },
      mainEntity: FAQ.items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': nodes };
}

/** JSON for a <script type="application/ld+json">, safe inside HTML. */
export const serialize = (g: object) => JSON.stringify(g).replace(/</g, '\\u003c');
