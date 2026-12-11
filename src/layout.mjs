import { heroPhoto, photos } from './photos.mjs';

export const siteName = 'Chick-fil-A Menu Guide';

export const escape = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

export const link = (url, label, classes = '') =>
  '<a href="' + escape(url) + '"' + (classes ? ' class="' + classes + '"' : '') + '>' + escape(label) + '</a>';

export const absolute = (site, pathname) => new URL(site.canonicalPath + pathname, site.origin).href;

export function header(restaurant) {
  return '<header class="site-header"><div class="shell flex flex-wrap items-center justify-between gap-x-6">' +
    '<a class="wordmark" href="/"><span>Chick-fil-A</span> <small>MENU GUIDE</small></a>' +
    '<nav class="main-nav flex items-center gap-5" aria-label="Main navigation">' +
    link('/#browse', 'Menu') + link('/price-comparison/', 'Prices') + link('/#hours', 'Hours') +
    link('/#nutrition', 'Nutrition') + link('/how-to-pay-online/', 'Pay online') + link('/#faq', 'FAQs') + link('/contact/', 'Contact') + '</nav>' +
    link(restaurant, 'Find a location', 'button location-button') + '</div></header>';
}

export function footer(mainMenu) {
  return '<footer class="site-footer"><div class="shell footer-inner"><div><p class="footer-brand">' + siteName + '</p>' +
    '<p>An independent U.S. menu guide with no affiliation with Chick-fil-A, Inc.</p></div>' +
    '<nav class="flex flex-wrap gap-x-5 gap-y-2" aria-label="Footer navigation">' +
    link('/about/', 'About') + link('/sources/', 'Sources & photo credits') + link('/contact/', 'Contact') +
    link('/privacy/', 'Privacy policy') + link('/disclaimer/', 'Disclaimer') + link(mainMenu, 'Official menu') + '</nav></div></footer>';
}

export function renderDocument(site, page, body) {
  const canonical = absolute(site, page.path);
  const image = absolute(site, '/assets/food/' + heroPhoto + '-social.webp');
  const imageAlt = escape(photos[heroPhoto].name);
  const robots = site.indexable && page.indexable !== false ? 'index,follow,max-image-preview:large' : 'noindex,follow';
  const structured = page.schema ? '<script type="application/ld+json">' +
    JSON.stringify(page.schema).replace(/</g, '\\u003c') + '</script>' : '';
  const html = [
    '<!doctype html>', '<html lang="en-US"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">',
    '<title>' + escape(page.title) + '</title><meta name="description" content="' + escape(page.description) + '">',
    '<meta name="theme-color" content="#fffdf8"><meta name="robots" content="' + robots + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="icon" href="/assets/favicon.png" type="image/png">',
    '<link rel="stylesheet" href="/assets/site.css?v=2">', page.preload ?? '',
    '<meta property="og:type" content="' + (page.kind === 'Article' ? 'article' : 'website') + '">',
    '<meta property="og:locale" content="en_US"><meta property="og:site_name" content="' + siteName + '">',
    '<meta property="og:title" content="' + escape(page.title) + '"><meta property="og:description" content="' + escape(page.description) + '">',
    '<meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + image + '">',
    '<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">',
    '<meta property="og:image:alt" content="' + imageAlt + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="' + escape(page.title) + '">',
    '<meta name="twitter:description" content="' + escape(page.description) + '"><meta name="twitter:image" content="' + image + '">',
    '<meta name="twitter:image:alt" content="' + imageAlt + '">',
    page.path === '/' && site.searchToken ? '<meta name="google-site-verification" content="' + escape(site.searchToken) + '">' : '',
    page.path === '/' && site.publisherId ? '<meta name="google-adsense-account" content="ca-' + escape(site.publisherId) + '">' : '',
    '</head><body>', '<a class="skip-link" href="#main">Skip to content</a>',
    body, structured, '</body></html>',
  ].filter(Boolean).join('\n');

  if (!site.basePath) return html;
  return html.replace(/\b(href|src|srcset|imagesrcset)="([^"]+)"/g, (_, name, value) => {
    const path = name.endsWith('srcset')
      ? value.replace(/(^|,\s*)\/(?!\/)/g, '$1' + site.basePath + '/')
      : value.replace(/^\/(?!\/)/, site.basePath + '/');
    return name + '="' + path + '"';
  });
}

export function pageSchema(site, page) {
  const url = absolute(site, page.path);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': page.kind && page.kind !== 'Article' ? page.kind : 'WebPage',
        '@id': url + '#webpage', url, name: page.title, description: page.description, inLanguage: 'en-US',
        isPartOf: { '@id': absolute(site, '/#website') }, breadcrumb: { '@id': url + '#breadcrumbs' },
        ...(page.kind === 'Article' ? { mainEntity: { '@id': url + '#article' } } : {}),
      },
      {
        '@type': 'BreadcrumbList', '@id': url + '#breadcrumbs',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Menu guide', item: absolute(site, '/') },
          { '@type': 'ListItem', position: 2, name: page.heading, item: url },
        ],
      },
      ...(page.kind === 'Article' ? [{
        '@type': 'Article', '@id': url + '#article', headline: page.heading, description: page.description,
        author: { '@type': 'Organization', name: siteName, url: absolute(site, '/about/') },
        mainEntityOfPage: { '@id': url + '#webpage' },
        ...(page.published && { datePublished: page.published.iso }),
        ...(page.citations && { citation: page.citations }),
      }] : []),
    ],
  };
}
