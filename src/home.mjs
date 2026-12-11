import {
  breakfastHours, categories, lunchHours, mainMenu, nutrition, official, order,
  popular, questions, restaurant, slug,
} from './catalog.mjs';
import { absolute, escape, footer, header, link, renderDocument, siteName } from './layout.mjs';
import { priceGraphic } from './checkout.mjs';
import { menuGuideLinks } from './menu-guides.mjs';
import { comparisonTable, priceLinks } from './pages.mjs';
import { heroPhoto, photos } from './photos.mjs';
import { campus, matchedPrices, menuReviewDate, money } from './sources.mjs';

export const title = 'Chick-fil-A Menu with Prices & Calories | U.S. Menu Guide';
export const description = 'Browse Chick-fil-A’s U.S. menu with serving sizes, calories and sourced price examples for breakfast, sandwiches, drinks, kids’ meals and catering.';
const heroPath = '/assets/food/' + heroPhoto;
const heroSources = heroPath + '-small.webp 480w, ' + heroPath + '.webp 900w';
const heroSizes = '(min-width: 1100px) 540px, (min-width: 760px) 48vw, 92vw';
const itemId = (category, item) => category.id + '-' + slug(item.name);
const calorieText = (amount, basis) => amount + ' cal' + (basis ? ' ' + basis : '');
const image = (key, alt = '') => photos[key]
  ? '<img src="/assets/food/' + (key === heroPhoto ? key + '-small' : key) + '.webp" alt="' + escape(alt) + '" width="500" height="338" loading="lazy" decoding="async">'
  : '';

const priceCell = (price, source) => price === null
  ? '<span class="local-price">Check locally</span>'
  : '<strong class="menu-price">' + money(price) + '</strong>' +
    (source && source !== campus ? '<small class="price-attribution">' + escape(source.short) + '</small>' : '');

function itemTable(category, items, label) {
  const rows = items.map((item) => {
    const header = '<th scope="rowgroup" rowspan="' + item.portions.length + '"><div class="table-item">' +
      (item.image ? image(item.image) : '') + '<div><span data-menu-item-name>' + escape(item.name) + '</span><p>' + escape(item.description) + '</p></div></div></th>';
    const hasPrice = item.portions.some(([, , price]) => price !== null);
    return '<tbody id="' + itemId(category, item) + '" data-menu-item="' + escape(item.name + ' ' + item.description) +
      '" data-priced="' + hasPrice + '">' + item.portions.map(([size, cal, price, basis, source], index) =>
      '<tr>' + (index === 0 ? header : '') + '<td>' + escape(size) + '</td><td>' +
      (cal === null ? '<span aria-label="Calories unavailable">—</span>' : calorieText(cal, basis)) + '</td><td>' +
      priceCell(price, source) + '</td></tr>'
    ).join('') + '</tbody>';
  }).join('\n');
  return '<div class="table-frame"><table><caption class="sr-only">' + escape(label) +
    '</caption><thead><tr><th scope="col">Menu item</th><th scope="col">Serving</th><th scope="col">Calories</th><th scope="col">Sample price</th></tr></thead>' +
    rows + '</table></div>';
}

const related = {
  breakfast: [['beverages', 'Hot Coffee'], ['sides', 'Fruit Cup'], ['beverages', 'Simply Orange Juice']],
  kids: [['sides', 'Fruit Cup'], ['sides', 'Mac & Cheese'], ['beverages', 'Honest Kids Apple Juice']],
  sides: [['entrees', 'Original Chicken Sandwich'], ['entrees', 'Chick-fil-A Nuggets'], ['sauces', 'Chick-fil-A Sauce']],
  entrees: [['sides', 'Waffle Potato Fries'], ['beverages', 'Chick-fil-A Lemonade'], ['sauces', 'Polynesian Sauce']],
  family: [['sides', 'Mac & Cheese'], ['treats', 'Chocolate Chunk Cookie'], ['catering', 'Gallon Sweet Iced Tea']],
  treats: [['beverages', 'Hot Coffee'], ['beverages', 'Chick-fil-A Lemonade'], ['entrees', 'Original Chicken Sandwich']],
  beverages: [['breakfast', 'Chicken Biscuit'], ['entrees', 'Spicy Chicken Sandwich'], ['treats', 'Chocolate Fudge Brownie']],
  salads: [['sides', 'Chicken Noodle Soup'], ['sides', 'Fruit Cup'], ['beverages', 'Unsweetened Iced Tea']],
  sauces: [['entrees', 'Chick-fil-A Nuggets'], ['entrees', 'Chick-n-Strips'], ['sides', 'Waffle Potato Fries']],
  catering: [['catering', 'Fruit Tray'], ['catering', 'Gallon Lemonade'], ['catering', 'Chocolate Chunk Cookie Tray']],
};

const links = categories.map((category) =>
  '<a class="jump-link" href="#' + category.id + '">' + image(category.image) + '<span>' + escape(category.name) + '</span></a>'
).join('\n');

const guides = '<section class="shell menu-guides" aria-labelledby="menu-guides-title"><h2 id="menu-guides-title">Plan your order</h2>' +
  '<div class="menu-guides-grid">' + Object.values(menuGuideLinks).map(({ path, label, details }) =>
    '<article><h3>' + link(path, label, 'text-link') + '</h3><p>' + escape(details) + '</p></article>'
  ).join('') + '</div></section>';

const filters = '<form class="shell menu-filters" role="search" aria-label="Search menu items" data-menu-filters hidden>' +
  '<div class="menu-filter-fields"><div class="menu-filter-field menu-query-field"><label for="menu-query">Search menu items</label>' +
  '<input id="menu-query" type="search" name="q" autocomplete="off" placeholder="Try nuggets or lemonade" aria-controls="menu-search-results">' +
  '<nav id="menu-search-results" class="menu-search-results" aria-label="Matching menu items" hidden><ul data-menu-results></ul></nav></div>' +
  '<div class="menu-filter-field"><label for="menu-category">Category</label><select id="menu-category" name="category"><option value="">All categories</option>' +
  categories.map(({ id, name }) => '<option value="' + id + '">' + escape(name) + '</option>').join('') +
  '</select></div><label class="menu-priced"><input type="checkbox" name="priced"> Items with a published price</label>' +
  '<button class="button button-light" type="reset">Clear filters</button></div><p role="status" data-menu-status></p></form>';

const popularCards = popular.map(([id, index, portion]) => {
  const category = categories.find((entry) => entry.id === id);
  const item = category.items[index];
  const [size, cal, price] = item.portions[portion];
  const photo = image(item.image);
  return '<article class="popular-card"><a href="#' + itemId(category, item) + '">' +
    (photo ? '<div class="popular-photo">' + photo + '</div>' : '') + '<div class="popular-copy"><h3>' + escape(item.name) + '</h3><p>' + escape(size) +
    ' <span aria-hidden="true">·</span> ' + cal + ' cal</p>' + priceCell(price) + '</div></a></article>';
}).join('\n');

function categorySection(category) {
  const photo = photos[category.image];
  const photoLabel = category.id === 'catering' ? 'Nuggets shown. Tray sizes are listed below.'
    : category.id === 'family' ? 'Sandwich and fries shown. Family meal choices vary.'
    : photo?.example ? 'Illustrative photo.' : photo?.name;
  const heading = '<header class="category-heading"><div><h2 id="' + category.id + '-title">' +
    escape(category.title) + '</h2><p>' + escape(category.description) + '</p>' +
    link(category.url, 'Official ' + category.name.toLowerCase() + ' menu', 'text-link') + '</div>' +
    (photo ? '<figure class="category-photo">' + image(category.image, photo.name) + '<figcaption>' +
      escape(photoLabel) + ' · ' + link('/sources/#photo-credits', 'Photo credits', 'text-link') + '</figcaption></figure>' : '') +
    '</header>';
  const table = itemTable(category, category.items, category.title + ' with servings, calories and sample prices');
  const categoryGuide = menuGuideLinks[category.id];
  const guideLink = categoryGuide ? '<p class="category-note">' + link(categoryGuide.path, categoryGuide.label, 'text-link') + '</p>' : '';
  const source = category.items.flatMap(({ portions }) => portions).find(([, , price]) => price !== null)?.[4];
  const pricing = '<p class="category-pricing">' + (source
    ? 'Price examples from ' + link(source.url, source.name, 'text-link') + (source.edition ? ' (' + escape(source.edition) + ')' : '') + '. '
    : '') + link(restaurant, 'Check your restaurant’s prices', 'text-link') + '.</p>';
  const picks = '<aside class="menu-picks" aria-label="Related menu items"><span>Related picks</span>' +
    related[category.id].map(([group, name]) => link('#' + group + '-' + slug(name), name)).join('') + '</aside>';
  const extra = {
    breakfast: '<p class="category-note">' + link(breakfastHours, 'Check breakfast hours', 'text-link') + ' before you visit. Breakfast choices can differ by restaurant.</p>',
    kids: '<p class="category-note">Side choices can include fries, fruit, mac and cheese, or apple sauce. Drinks can include milk, apple juice or other kids’ sizes.</p>',
    family: '<p class="category-note">Availability, sides and treats are selected when you choose a participating restaurant.</p>',
    sauces: '<p class="category-note">' + link(mainMenu + '/8oz-sauces/bottled-sauces', 'See official 8 oz bottled sauces', 'text-link') + '</p>',
    catering: '<div class="catering-choices"><div><h3>Hot or chilled trays</h3><p>Choose hot nuggets or strips for immediate serving, or order a chilled tray with reheating instructions.</p></div>' +
      '<div><h3>Sides &amp; drinks</h3><p>Add fruit, desserts or drinks by the gallon to your group order.</p></div></div>',
  };
  const before = category.layout === 'catering';
  return '<section class="category-block category-' + category.layout + '" id="' + category.id + '" aria-labelledby="' + category.id +
    '-title" data-menu-section data-menu-label="' + escape(category.name) + '"><div class="shell">' + heading +
    (before ? extra[category.layout] : '') + pricing + table + guideLink +
    (!before ? extra[category.layout] ?? '' : '') + picks + '</div></section>';
}

function structuredData(config) {
  const url = (fragment) => absolute(config, '/' + fragment);
  const site = { '@type': 'WebSite', '@id': url('#website'), url: absolute(config, '/'), name: siteName, inLanguage: 'en-US' };
  const menu = {
    '@type': 'Menu', '@id': url('#menu'), name: 'Chick-fil-A U.S. menu', inLanguage: 'en-US',
    hasMenuSection: categories.map((category) => ({
      '@type': 'MenuSection', '@id': url('#' + category.id), name: category.name, description: category.description,
      hasMenuItem: category.items.map((item) => {
        const servings = item.portions.filter(([, calories]) => Number.isFinite(calories)).map(([size, calories, , basis]) => ({
          '@type': 'NutritionInformation', calories: calories + ' calories', servingSize: basis ?? size,
        }));
        return {
          '@type': 'MenuItem', '@id': url('#' + itemId(category, item)), name: item.name, description: item.description,
          ...(photos[item.image] && { image: absolute(config, '/assets/food/' + item.image + '.webp') }),
          ...(servings.length && { nutrition: servings }),
        };
      }),
    })),
  };
  const faq = {
    '@type': 'FAQPage', '@id': url('#faq'), inLanguage: 'en-US', name: 'Chick-fil-A menu FAQs',
    mainEntity: questions.map(([question, answer]) => ({
      '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };
  const page = {
    '@type': 'WebPage', '@id': url('#webpage'), name: title, description, url: absolute(config, '/'), inLanguage: 'en-US',
    primaryImageOfPage: { '@type': 'ImageObject', url: absolute(config, heroPath + '-social.webp'), width: 1200, height: 630 },
    isPartOf: { '@id': site['@id'] }, mainEntity: { '@id': menu['@id'] }, hasPart: { '@id': faq['@id'] },
  };
  return { '@context': 'https://schema.org', '@graph': [site, page, menu, faq] };
}

const hero = '<section class="hero shell" aria-labelledby="hero-title"><div class="hero-copy">' +
  '<p class="eyebrow">Independent U.S. menu guide</p><h1 id="hero-title">Chick-fil-A Menu <span>Prices &amp; Calories</span></h1>' +
  '<p>Browse the U.S. menu by category, from the original chicken sandwich and waffle fries to breakfast, shakes and catering trays. Compare portions, calories and published price examples before you order.</p>' +
  '<div class="hero-actions flex flex-wrap items-center gap-3">' + link('#browse', 'Browse the menu', 'button') +
  link('#prices', 'See sample prices', 'button button-light') + '</div></div><div class="hero-visual">' +
  '<img src="' + heroPath + '.webp" srcset="' + heroSources + '" sizes="' + heroSizes + '" width="900" height="610" alt="' +
  escape(photos[heroPhoto].name) + '" fetchpriority="high" decoding="async"></div></section>';

const browse = '<section class="shell browse" id="browse" aria-labelledby="browse-title"><div class="section-heading">' +
  '<h2 id="browse-title">Explore the menu</h2><p>Jump to a section for menu items, serving sizes and prices.</p></div>' +
  '<nav class="jump-grid" aria-label="Menu categories">' + links + '</nav></section>';

const prices = '<section class="price-section" id="prices" aria-labelledby="prices-title"><div class="shell">' +
  '<div class="section-heading"><div><h2 id="prices-title">Popular Chick-fil-A items &amp; prices</h2>' +
  '<p>These four prices are examples from ' + escape(campus.name) + '. Sources checked <time datetime="' + menuReviewDate.iso + '">' +
  escape(menuReviewDate.label) + '</time>. Your restaurant and ordering method can change the total.</p></div>' +
  link(order, 'Order on Chick-fil-A', 'button button-light') + '</div>' +
  '<div class="popular-grid">' + popularCards + '</div><div class="price-compare"><div><h3>Compare two price sources</h3>' +
  '<p>See item prices at UT Student Union and Texas Medical Center.</p><p>' + link('/price-comparison/', 'Full comparison and meal cost breakdown', 'text-link') + '</p></div>' +
  comparisonTable(matchedPrices.slice(3, 6), '') + '</div><p class="source-note">' + priceLinks + '</p>' +
  priceGraphic() + '</div></section>';

const guide = '<section class="guide shell" id="hours" aria-labelledby="hours-title">' +
  '<div class="section-heading"><h2 id="hours-title">Chick-fil-A hours &amp; ordering</h2><p>Check the hours at the restaurant you plan to visit, especially around holidays.</p></div>' +
  '<div class="guide-grid"><div class="hours-panel"><table><caption>Typical U.S. menu hours</caption><tbody>' +
  '<tr><th scope="row">Breakfast</th><td>From opening until 10:30 a.m.</td></tr>' +
  '<tr><th scope="row">Lunch and dinner</th><td>From 10:30 a.m. until the restaurant closes</td></tr>' +
  '<tr><th scope="row">Sunday</th><td>Closed</td></tr></tbody></table><p>' +
  link(breakfastHours, 'Breakfast hours', 'text-link') + ' · ' + link(lunchHours, 'Lunch hours', 'text-link') + '</p></div>' +
  '<article class="order-panel"><h3>How to order</h3><ol><li>Choose a restaurant for its menu and prices.</li><li>Order at the counter, use the drive-thru, or select pickup or delivery online.</li><li>Check the available time and confirm your order.</li></ol>' +
  link('/how-to-pay-online/', 'How to pay online', 'button') + '</article></div></section>' +
  '<div class="help-band"><div class="shell help-grid"><section class="help-card" id="nutrition" aria-labelledby="nutrition-title"><h2 id="nutrition-title">Nutrition &amp; allergens</h2>' +
  '<p>Serving size, toppings and sauces affect calories. Chick-fil-A’s nutrition guide lists ingredients and allergens, including milk, egg, soy, wheat and sesame for the original chicken sandwich.</p>' +
  link(nutrition, 'View the official nutrition guide', 'text-link') + '</section><section class="help-card"><h2>Rewards &amp; offers</h2>' +
  '<p>Check Chick-fil-A One or the app for points, rewards and offers available to your account and restaurant.</p>' +
  link(official + '/one', 'Chick-fil-A One', 'text-link') + '</section><section class="help-card"><h2>Locations &amp; support</h2>' +
  '<p>Use the store locator for the menu, contact details and hours. For order or account questions, visit Chick-fil-A’s help center.</p>' +
  link(restaurant, 'Find a location', 'text-link') + ' · ' + link(official + '/customer-support', 'Customer support', 'text-link') + '</section></div></div>';

function faq() {
  return '<section class="faq shell" id="faq" aria-labelledby="faq-title"><div class="section-heading"><h2 id="faq-title">Chick-fil-A menu FAQs</h2></div>' +
    '<div class="accordion">' + questions.map(([question, answer]) =>
      '<details><summary>' + escape(question) + '</summary><p>' + escape(answer) + '</p></details>'
    ).join('') + '</div></section>';
}

export function render(site) {
  const page = {
    path: '/', title, description, schema: structuredData(site),
    preload: '<link rel="preload" as="image" imagesrcset="' + heroSources + '" imagesizes="' + heroSizes + '" fetchpriority="high">',
  };
  const body = [
    header(restaurant), '<main id="main">', hero, browse, prices, guides, '<div class="catalog" id="menu">', filters, ...categories.map(categorySection),
    '</div>', guide, faq(), '</main>', footer(mainMenu), '<script src="/assets/menu-filter.js?v=2" defer></script>',
  ].join('\n');
  return renderDocument(site, page, body);
}
