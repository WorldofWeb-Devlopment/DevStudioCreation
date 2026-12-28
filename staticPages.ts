import { redesignGuide } from './src/data/redesignGuide.ts';
import { trimly } from './src/data/trimly.ts';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Plugin } from 'vite';
import { PREFERRED_DOMAIN, SERVICE_LIST, type ServicePageData } from './src/data/seoData.ts';
import { serviceSeo } from './src/data/serviceSeo.ts';

function escapeHtml(text: string) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

// Plain HTML remains usable if the React bundle cannot run. React replaces it on mount.
function content(service?: ServicePageData) {
  const links = SERVICE_LIST.map(({ slug, title }) =>
    `<li><a href="/${slug}">${escapeHtml(title)}</a></li>`).join('');
  const body = service
    ? `<h1>${escapeHtml(service.h1)}</h1>
       <p>${escapeHtml(service.subtitle)}</p>
       ${service.overview.map(text => `<p>${escapeHtml(text)}</p>`).join('')}
       <h2>Deliverables</h2><ul>${service.deliverables.map(item =>
          `<li>${escapeHtml(item)}</li>`).join('')}</ul>
       ${service.slug === 'website-redesign' ? `<article id="redesign-checklist">
         <h2>Website redesign checklist for small businesses</h2>
         <ol>${redesignGuide.map(step => `<li><h3>${escapeHtml(step.title)}</h3><p>${escapeHtml(step.body)}</p></li>`).join('')}</ol>
       </article>` : ''}
       ${service.slug === 'landing-page-development' ? `<section id="campaign-brief">
         <h2>Plan your campaign page</h2>
         <p>Write down the exact promise in your ad, one example that supports it and the question a customer needs answered before contacting you.</p>
         <a href="https://github.com/WorldofWeb-Devlopment/DevStudioCreation/blob/main/campaign-brief.md">Open the free campaign brief with a worked example</a>
       </section>` : ''}
       <h2>Frequently asked questions</h2>
       ${service.faqs.map(({question, answer}) =>
          `<h3>${escapeHtml(question)}</h3><p>${escapeHtml(answer)}</p>`).join('')}`
    : `<h1>DevStudioCreations</h1>
       <p>We edit videos, design graphics and build websites and custom web apps
       in Dindigul, Tamil Nadu, for businesses across India.</p>`;
  return `<main style="max-width:46rem;margin:auto;padding:2rem;line-height:1.65">
    <a href="/">DevStudioCreations</a>${body}
    <a href="${trimly.canonicalPath}">Trimly salon booking app case study</a>
    <nav id="services"><h2>Services</h2><ul>${links}</ul></nav>
    <p id="contact"><a href="https://wa.me/919360108256">Enquire on WhatsApp · +91 93601 08256</a></p>
  </main>`;
}

function replace(html: string, pattern: RegExp, value: string) {
  if (!pattern.test(html)) throw new Error(`Missing SEO template field: ${pattern}`);
  return html.replace(pattern, () => value);
}

export function staticPages(): Plugin {
  return {
    name: 'static-service-pages',
    // The React analytics utility owns initialization and route tracking.
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html.replace(/<!-- Google Analytics 4 \(GA4\) Integration Container -->\s*<script async src="https:\/\/www\.googletagmanager\.com\/gtag\/js\?id=[^"]+"><\/script>\s*<script>[^<]*<\/script>/, '');
      },
    },
    writeBundle({ dir }) {
      if (!dir) throw new Error('Expected an HTML output directory');
      const template = readFileSync(join(dir, 'index.html'), 'utf8');
      const save = (file: string, html: string) => writeFileSync(join(dir, file), html);
      const render = (html: string, body: string) =>
        replace(html, /<div id="root"><\/div>/, `<div id="root">${body}</div>`);
      save('index.html', render(template, content()));
      save('404.html', render(template.replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex" />'),
        '<main><h1>Page not found</h1><a href="/">Return to DevStudioCreations</a></main>'));
      mkdirSync(join(dir, 'projects'), { recursive: true });
      for (const service of [...SERVICE_LIST, null]) {
        const seo = service ? serviceSeo(service) : {
          ...trimly,
          jsonLd: { '@context': 'https://schema.org', '@type': 'Article', headline: trimly.title,
            description: trimly.description, url: PREFERRED_DOMAIN + trimly.canonicalPath },
        };
        const url = PREFERRED_DOMAIN + seo.canonicalPath;
        const title = escapeHtml(seo.title);
        const description = escapeHtml(seo.description);
        let html = replace(template, /<title>.*?<\/title>/, `<title>${title}</title>`);
        html = replace(html, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`);
        for (const [key, value] of Object.entries({
          description, 'og:title': title, 'og:description': description, 'og:url': url,
          'twitter:title': title, 'twitter:description': description,
        })) {
          const attr = key.startsWith('og:') ? 'property' : 'name';
          html = replace(html, new RegExp(`<meta\\s+${attr}="${key}"[^>]*>`),
            `<meta ${attr}="${key}" content="${value}" />`);
        }
        const json = JSON.stringify(seo.jsonLd).replaceAll('<', '\\u003c');
        html = replace(html, /<\/head>/,
          `<script id="dynamic-route-jsonld" type="application/ld+json">${json}</script></head>`);
        const body = service ? content(service) : `<main><a href="/#trimly">DevStudioCreations</a>
          <h1>Trimly salon booking app</h1><p>${escapeHtml(trimly.description)}</p>
          <a href="${trimly.demo}">Live demo</a> <a href="${trimly.enquiry}">Get a free consultation</a></main>`;
        save(seo.canonicalPath.slice(1) + '.html', render(html, body));
      }
      const paths = ['/', trimly.canonicalPath, ...SERVICE_LIST.map(s => '/' + s.slug)];
      save('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map(path => `  <url><loc>${PREFERRED_DOMAIN}${path}</loc></url>`).join('\n')}
</urlset>\n`);
    },
  };
}
