import { mainMenu, nutrition, official, restaurant, slug } from './catalog.mjs';
import { checkoutPage } from './checkout.mjs';
import { disclaimerPage } from './disclaimer.mjs';
import { menuGuides } from './menu-guides.mjs';
import { escape, footer, header, link, pageSchema, renderDocument, siteName } from './layout.mjs';
import {
  campus, campusBasket, campusMeal, dallasKidsMenu, marylandCatering, matchedPrices, medicalCenter,
  menuReviewDate, money, priceReviewDate,
} from './sources.mjs';

export const priceTitle = 'Chick-fil-A Price Comparison at Two Published Menus';

export const priceLinks = link(campus.url, campus.name, 'text-link') + ' · ' + link(medicalCenter.url, 'Texas Medical Center menu (PDF)', 'text-link');

export function comparisonTable(rows = matchedPrices, root = '/') {
  const data = rows.map(({ category, item, portion, first, second }) =>
    '<tr><th scope="row">' + link(root + '#' + category + '-' + slug(item), item) + '</th><td>' + escape(portion) +
    '</td><td>' + money(first) + '</td><td>' + money(second) + '</td></tr>'
  ).join('\n');
  return '<div class="table-frame"><table><caption class="sr-only">Prices matched by item and serving in two U.S. menus</caption>' +
    '<thead><tr><th scope="col">Item</th><th scope="col">Serving</th><th scope="col">UT Student Union</th><th scope="col">Texas Medical Center</th></tr></thead>' +
    '<tbody>' + data + '</tbody></table></div>';
}

export function comparisonCSV() {
  const csv = (value) => '"' + String(value).replaceAll('"', '""') + '"';
  const data = matchedPrices.map(({ item, portion, first, second }) => [item, portion, first.toFixed(2), second.toFixed(2)]);
  return [
    ['Item', 'Serving', 'UT Student Union (USD)', 'Texas Medical Center (USD)'],
    ...data,
  ].map((row) => row.map(csv).join(',')).join('\r\n') + '\r\n';
}

const amount = (value) => money(Math.round(value * 100) / 100);

function comparisonArticle() {
  const separate = campusBasket.reduce((sum, item) => sum + item.price, 0);
  const differences = matchedPrices.map(({ first, second }) => Math.abs(first - second));
  const basket = campusBasket.map(({ item, portion, price }) =>
    '<li>' + escape(item) + ' (' + escape(portion) + ') <strong>' + money(price) + '</strong></li>'
  ).join('');
  return '<p>We compared ' + matchedPrices.length + ' items with matching names and portions in two published menus. ' +
    'UT Student Union lists the original sandwich for ' + money(matchedPrices[3].first) + ' and Texas Medical Center lists it for ' +
    money(matchedPrices[3].second) + '. Differences in this sample range from ' + amount(Math.min(...differences)) +
    ' to ' + amount(Math.max(...differences)) + ' per item.</p>' + comparisonTable() +
    '<p>' + priceLinks + '</p><p>' + link('/data/chick-fil-a-price-comparison.csv', 'Download the comparison data (CSV)', 'text-link') + '</p>' +
    '<h2>What the sandwich, fries and lemonade cost separately</h2><p>On the UT Student Union menu, these three items total <strong>' +
    amount(separate) + '</strong> before any applicable tax.</p><ul class="basket-list">' + basket + '</ul>' +
    '<p>The same menu posts a chicken sandwich meal for ' + money(campusMeal) + '. That listed meal price is ' +
    amount(separate - campusMeal) + ' below the separate total. Check what side, drink and sizes a meal includes before comparing your own total.</p>' +
    '<h2>How to compare a price near you</h2><p>Select your restaurant and keep the order method, item count and portion the same. ' +
    'Look at the subtotal first, then check for taxes, delivery fees and substitutions. The published examples here describe the two source menus.</p>' +
    '<p>' + link(restaurant, 'Check a restaurant’s menu', 'text-link') + ' · ' + link('/sources/', 'See how we choose sources', 'text-link') + '</p>';
}

function privacy(site) {
  const contact = site.contactEmail ?
    'For questions about this policy, email ' + link('mailto:' + site.contactEmail, site.contactEmail, 'text-link') + '.' :
    'The ' + link('/contact/', 'contact page', 'text-link') + ' lists the available contact options.';
  return '<h2>Information from a visit</h2><p>This guide serves static pages. The hosting service can process IP addresses, ' +
    'browser details, timestamps and requested URLs to deliver the site and protect it from abuse. The host also handles sign-in for restricted previews.</p>' +
    '<h2>Messages to the guide</h2><p>If you email the publisher, the message and your reply address are used to respond and investigate corrections. ' +
    'Share the page address and the correction you suggest. Keep payment details, passwords and order numbers out of messages to the guide.</p>' +
    '<h2>Google advertising and cookies</h2><p>Advertising is currently inactive on this build. If Google ads are enabled, ' +
    'Google and its partners may use cookies, web beacons, IP addresses and other identifiers to serve and measure ads, prevent fraud and, where allowed, personalize ads.</p>' +
    '<p>When a consent prompt applies, use it to review or change your choices. You can also manage Google ad personalization through ' +
    link('https://myadcenter.google.com/', 'My Ad Center', 'text-link') + '. ' +
    link('https://policies.google.com/technologies/partner-sites', 'How Google uses information from sites and apps that use its services', 'text-link') + '.</p>' +
    '<h2>External websites</h2><p>Links to menus, ordering, Wikimedia Commons and other sources take you to websites with their own privacy policies.</p>' +
    '<h2>Questions and updates</h2><p>' + contact + ' Changes to site data use will be described on this page.</p>';
}

function contacts(site) {
  const publisher = site.contactEmail
    ? '<p>Publisher email ' + link('mailto:' + site.contactEmail, site.contactEmail, 'text-link') + '.</p><p>' +
      link('mailto:' + site.contactEmail + '?subject=Menu%20guide%20correction', 'Email a correction', 'button') + '</p>'
    : '<p>The public publisher inbox is pending setup.</p><p>' + link('/sources/', 'Check menu sources and photo credits', 'text-link') + '.</p>';
  return '<p>Choose the contact route for a correction to this guide, a publisher inquiry, or help with a Chick-fil-A order.</p>' +
    '<div class="contact-grid"><section class="contact-card"><h2>Contact the publisher</h2>' +
    '<p>Use this route for an item, price, calorie figure, broken link, or photo credit that needs a correction.</p>' + publisher +
    '</section><section class="contact-card"><h2>Get restaurant or order help</h2>' +
    '<p>For an order, refund, gift card, account, or restaurant-hours question, use Chick-fil-A’s official support or select the restaurant.</p><p>' +
    link(official + '/customer-support', 'Chick-fil-A customer support', 'text-link') + ' · ' +
    link(restaurant, 'Find a restaurant', 'text-link') + '.</p></section></div>' +
    '<h2>What to include in a correction</h2><ul><li>The page address and exact item or section.</li>' +
    '<li>The value you expect and a link to a published source, when available.</li>' +
    '<li>For price corrections, include the restaurant, date, serving size, and pickup, counter, or delivery channel.</li></ul>' +
    '<p>Keep payment details and order numbers out of publisher inquiries. See the ' + link('/privacy/', 'Privacy Policy', 'text-link') + ' for email and data-use information.</p>';
}

function sources(site) {
  const credits = Object.values(site.photos).map(({ name, author, license, source, licenseUrl, example }) =>
    '<li>' + link(source, name, 'text-link') + ' by ' + escape(author) + ' · ' +
    link(licenseUrl, license, 'text-link') + (example ? ' · illustrative photo' : '') + '</li>'
  ).join('');
  return '<h2>Menu names and nutrition</h2><p>We use the ' + link(mainMenu, 'official U.S. menu', 'text-link') +
    ' and ' + link(nutrition, 'nutrition and allergen guide', 'text-link') +
    ' to match items to their serving sizes and standard recipes. Some salad values include dressing and toppings. ' +
    'Catering values can refer to a piece or a serving, as labeled. Check the current official information for allergies and custom orders.</p>' +
    '<h2>Price sources and matching</h2><p>The homepage uses sample counter-menu prices from ' +
    link(campus.url, campus.name, 'text-link') + ', rates from the ' + link(marylandCatering.url, 'Spring 2026 Maryland campus catering guide', 'text-link') +
    ', and Kids’ Meal listings from the ' + link(dallasKidsMenu.url, 'Retail Rd delivery menu in Dallas', 'text-link') +
    '. Sources checked <time datetime="' + menuReviewDate.iso + '">' + menuReviewDate.label + '</time>. We match the listed item and serving before adding a price. ' +
    'A price that needs a restaurant lookup is labeled “Check locally.” ' +
    'The ' + link('/price-comparison/', 'two-menu comparison', 'text-link') + ' also uses the ' + link(medicalCenter.url, medicalCenter.name, 'text-link') +
    '. These are published menu prices before any applicable taxes or fees.</p>' +
    '<h2 id="photo-credits">Photo credits</h2><p>The photos below were cropped, resized and converted to WebP. Each adapted image is shared under its credited license. General food photos are marked as illustrative.</p>' +
    '<ul>' + credits + '</ul><p>' + link('/contact/', 'Report a correction or rights issue', 'text-link') + '.</p>';
}

export function editorialPages(site) {
  return [
    checkoutPage(),
    disclaimerPage(site),
    ...menuGuides(),
    {
      path: '/price-comparison/', heading: 'Chick-fil-A price comparison',
      title: priceTitle, kind: 'Article', citations: [campus.url, medicalCenter.url], published: priceReviewDate,
      description: 'Compare eight Chick-fil-A menu prices from UT Student Union and Texas Medical Center. See a sandwich meal cost example and download the price data.',
      body: comparisonArticle(),
    },
    {
      path: '/sources/', heading: 'Sources and photo credits', title: 'Sources and Photo Credits | ' + siteName,
      description: 'See where this independent Chick-fil-A menu guide gets its prices and nutrition values, how it compares portions, and the licenses for its food photography.',
      body: sources(site),
    },
    {
      path: '/about/', heading: 'About this menu guide', title: 'About the Independent Chick-fil-A Menu Guide', kind: 'AboutPage',
      description: 'Learn who publishes the independent Chick-fil-A Menu Guide and how it checks U.S. menu items, calories and sample prices.',
      body: '<p>Chick-fil-A Menu Guide is an independent resource for checking U.S. menu items, serving sizes, calorie counts and sample prices before you order. ' +
        'The site has no affiliation with Chick-fil-A, Inc.</p><h2>Editorial responsibility</h2><p>The publisher of Chick-fil-A Menu Guide maintains the menu data and the published comparisons. Each guide links to the sources used and records its source review date.</p>' +
        '<h2>How we check a price</h2><p>We compare the same item and portion, then record the restaurant, order channel and menu edition when available. We link to Chick-fil-A’s nutrition information for calorie and allergen references. Product availability and the order total depend on your restaurant and order method.</p>' +
        '<h2>Corrections</h2><p>To flag a price, source, nutrition value or photo credit, go to the Contact page and include the page link and the source you checked.</p><p>' + link('/sources/', 'Read the source methodology', 'text-link') +
        ' · ' + link('/price-comparison/', 'See the price comparison', 'text-link') + ' · ' + link('/contact/', 'Contact the guide', 'text-link') + '</p>',
    },
    {
      path: '/contact/', heading: 'Contact the menu guide', title: 'Contact and Menu Corrections | ' + siteName, kind: 'ContactPage',
      description: 'Find contact options for menu corrections and guidance on where to get help with Chick-fil-A orders, restaurant hours and refunds.',
      body: contacts(site),
    },
    {
      path: '/privacy/', heading: 'Privacy policy', title: 'Privacy Policy | ' + siteName,
      description: 'Read how the independent Chick-fil-A Menu Guide handles site visits, email inquiries and Google advertising disclosures.',
      body: privacy(site),
    },
  ];
}

export function renderEditorial(site, page) {
  const breadcrumb = '<nav class="page-breadcrumb" aria-label="Breadcrumb">' + link('/', 'Menu guide', 'text-link') +
    '<span aria-hidden="true"> / </span><span aria-current="page">' + escape(page.heading) + '</span></nav>';
  const byline = page.published ? '<p class="editorial-byline">Sources checked <time datetime="' + page.published.iso + '">' +
    page.published.label + '</time> · ' + link('/about/', siteName, 'text-link') + '</p>' : '';
  const content = header(restaurant) + '<main id="main" class="shell editorial-page">' + breadcrumb +
    '<h1>' + escape(page.heading) + '</h1>' + byline + '<div class="editorial-copy">' + page.body +
    '</div></main>' + footer(mainMenu);
  return renderDocument(site, { ...page, schema: pageSchema(site, page) }, content);
}
