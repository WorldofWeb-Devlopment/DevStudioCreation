import { PREFERRED_DOMAIN, type ServicePageData } from './seoData.ts';

export function serviceSeo(service: ServicePageData) {
  const pageUrl = `${PREFERRED_DOMAIN}/${service.slug}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${PREFERRED_DOMAIN}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Services',
            item: `${PREFERRED_DOMAIN}/#services`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: service.title,
            item: pageUrl,
          },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: service.h1,
        serviceType: service.title,
        url: pageUrl,
        description: service.metaDescription,
        provider: {
          '@id': `${PREFERRED_DOMAIN}/#organization`,
        },
        areaServed: {
          '@type': 'Country',
          name: 'India',
        },
      },
      ...(!['video-editing', 'graphic-design'].includes(service.slug) ? [{
        '@type': 'FAQPage',
        mainEntity: service.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      }] : []),
    ],
  };

  return {
    title: service.seoTitle,
    description: service.metaDescription,
    canonicalPath: `/${service.slug}`,
    jsonLd,
  };
}
