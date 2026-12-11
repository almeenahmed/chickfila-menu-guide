import { breakfastHours, categories, mainMenu, nutrition, official, restaurant } from './catalog.mjs';
import { escape, link } from './layout.mjs';
import {
  campus, campusPrices, dallasKidsMenu, fm120KidsMenu, kidsPrices, marylandCatering, menuReviewDate, money, samplePriceFor,
} from './sources.mjs';

export const menuGuideLinks = {
  breakfast: { path: '/breakfast-menu/', label: 'Breakfast hours and prices', details: 'Check breakfast hours and compare biscuit, minis and side prices.' },
  kids: { path: '/kids-meals/', label: 'Kids’ Meals and prices', details: 'See what comes with a meal and compare two delivery menus.' },
  catering: { path: '/catering-menu/', label: 'Catering sizes and prices', details: 'Compare tray sizes, headcounts and a campus catering price list.' },
};

const kidsSupport = official + '/customer-support/our-food/our-menu/does-chick-fil-a-offer-kids-meals';
const cateringQuantities = official + '/customer-support/ordering-and-payment/catering-orders/how-many-people-does-chick-fil-a-catering-serve';
const chilledNuggets = official + '/catering/trays/chilled-chick-fil-a-nugget-trays';

function guideTable(caption, headings, rows) {
  return '<div class="table-frame guide-data"><table><caption class="sr-only">' + escape(caption) + '</caption><thead><tr>' +
    headings.map((heading) => '<th scope="col">' + escape(heading) + '</th>').join('') +
    '</tr></thead><tbody>' + rows.map(([label, ...cells]) =>
      '<tr><th scope="row">' + escape(label) + '</th>' + cells.map((cell) => '<td>' + escape(cell) + '</td>').join('') + '</tr>'
    ).join('') + '</tbody></table></div>';
}

function breakfastGuide() {
  const menu = categories.find(({ id }) => id === 'breakfast');
  const prices = menu.items.flatMap((item) => item.portions
    .filter(([, , price]) => price !== null)
    .map(([size, calories, price]) => [item.name, size, calories + ' cal', money(price)]));
  const single = campusPrices['Chicken Biscuit']['1 biscuit'];
  const hash = campusPrices['Hash Browns'].Small;
  const coffee = campusPrices['Hot Coffee'].Black;
  const meal = 7.35;

  return {
    path: menuGuideLinks.breakfast.path,
    heading: 'Chick-fil-A breakfast menu, prices and hours',
    title: 'Chick-fil-A Breakfast Menu, Prices & Breakfast Hours',
    description: 'Compare Chick-fil-A breakfast biscuit, minis and side prices from a published campus menu. Check breakfast hours and see a sample meal total.',
    kind: 'Article',
    published: menuReviewDate,
    citations: [breakfastHours, campus.url, nutrition],
    body: '<p>Chick-fil-A generally serves breakfast until <strong>10:30 a.m. local time</strong>. Check your restaurant for its opening time, holiday schedule and mobile pickup times.</p>' +
      '<h2>Published breakfast prices at UT Student Union</h2>' +
      guideTable('U.S. breakfast price examples from UT Student Union', ['Breakfast item', 'Serving', 'Calories', 'Published price'], prices) +
      '<p>These are sample counter-menu prices. Taxes and orders placed through other channels can change the total. ' +
      link(campus.url, 'UT Student Union menu', 'text-link') + '.</p>' +
      '<h2>Build a breakfast order</h2><p>A chicken biscuit (' + money(single) + '), small hash browns (' + money(hash) +
      ') and black coffee (' + money(coffee) + ') add up to <strong>' + money(single + hash + coffee) +
      '</strong> at the listed individual prices. UT also lists a chicken biscuit meal at ' + money(meal) +
      '. Check which side and drink are included before comparing your own order.</p>' +
      '<h2>Before you order</h2><p>If you’re ordering close to 10:30 a.m., select the restaurant first and check the breakfast options shown for your chosen time. Use the official nutrition guide if you change a portion or ingredient.</p>' +
      '<p>' + link(breakfastHours, 'Official breakfast hours', 'text-link') + ' · ' +
      link('/#breakfast', 'Full breakfast table', 'text-link') + ' · ' + link(restaurant, 'Find a restaurant', 'text-link') + '</p>',
  };
}

function kidsGuide() {
  const menu = categories.find(({ id }) => id === 'kids');
  const rows = menu.items.map(({ name, portions }) => {
    const entry = kidsPrices[name];
    return [name, portions[0][1] + ' cal', money(entry.dallas), money(entry.fm120)];
  });

  return {
    path: menuGuideLinks.kids.path,
    heading: 'Chick-fil-A Kids’ Meals and delivery prices',
    title: 'Chick-fil-A Kids’ Meals | Delivery Prices & What’s Included',
    description: 'Compare four Chick-fil-A Kids’ Meals in two Texas delivery menus. See what comes with each meal and how side and drink choices affect the order.',
    kind: 'Article',
    published: menuReviewDate,
    citations: [kidsSupport, dallasKidsMenu.url, fm120KidsMenu.url],
    body: '<p>A Kids’ Meal includes an entrée, a side, a kids’ drink and a prize. The usual choices include five breaded nuggets, five grilled nuggets, two Chick-n-Strips or Mac &amp; Cheese.</p>' +
      '<h2>Two published delivery menus</h2>' +
      guideTable('Kids’ Meal delivery price comparison for two Texas stores', ['Meal', 'Entrée calories', 'Retail Rd', 'W FM 120'], rows) +
      '<p>These listings are for 6176 Retail Rd in Dallas and 2801 W FM 120 in Texas on Uber Eats. Prices are for the listed meal before fees or tax. Calories are for the entrée before the side and drink are added.</p>' +
      '<p>' + link(dallasKidsMenu.url, 'Retail Rd delivery listing', 'text-link') + ' · ' +
      link(fm120KidsMenu.url, 'W FM 120 delivery listing', 'text-link') + '</p>' +
      '<h2>Check side choices before adding a meal</h2><p>Both listings show fruit, fries and apple sauce on several meals. The Mac &amp; Cheese meal lists waffle potato chips as a side choice in these examples. Check the options for the meal and restaurant you select.</p>' +
      '<p>' + link(kidsSupport, 'Official Kids’ Meal details', 'text-link') + ' · ' +
      link('/#kids', 'Full Kids’ Meals table', 'text-link') + ' · ' + link('/how-to-pay-online/', 'Online checkout guide', 'text-link') + '</p>',
  };
}

function cateringGuide() {
  const sizes = [['Small · 64 pieces', 8], ['Medium · 120 pieces', 15], ['Large · 200 pieces', 25]];
  const rows = sizes.map(([size, people]) => {
    const { amount } = samplePriceFor('Hot Nugget Tray', size);
    return [size, String(people), money(amount), money(amount / people)];
  });
  const drink = samplePriceFor('Gallon Lemonade', '1 gallon').amount;
  const medium = samplePriceFor('Hot Nugget Tray', 'Medium · 120 pieces').amount;

  return {
    path: menuGuideLinks.catering.path,
    heading: 'Chick-fil-A catering menu, tray sizes and prices',
    title: 'Chick-fil-A Catering Menu | Tray Sizes & Sample Prices',
    description: 'Compare Chick-fil-A nugget tray sizes for 8, 15 or 25 people. See Maryland campus catering price examples and plan tray and drink quantities.',
    kind: 'Article',
    published: menuReviewDate,
    citations: [cateringQuantities, marylandCatering.url, chilledNuggets],
    body: '<p>Choose a tray based on how many people you’re serving and when you’ll serve it. Chick-fil-A lists hot and chilled nuggets in small, medium and large trays.</p>' +
      '<h2>Nugget trays by group size</h2>' +
      guideTable('Nugget tray sizes and historical Maryland campus catering prices', ['Tray', 'Serves', 'Tray price', 'Price per person'], rows) +
      '<p>Sizes are from Chick-fil-A. USD prices are published in the University of Maryland College Park Spring 2026 catering guide. The price per person divides the tray price by its listed headcount. Confirm current prices and applicable fees with the caterer.</p>' +
      '<p>' + link(marylandCatering.url, 'Maryland catering guide (PDF)', 'text-link') + ' · ' +
      link(cateringQuantities, 'Official tray serving guide', 'text-link') + '</p>' +
      '<h2>Example order for 15 guests</h2><p>A medium tray serves 15 at the listed portion. Chick-fil-A lists 12 servings per gallon beverage, so two gallons supply 24 published servings. Using the campus guide’s medium tray and gallon lemonade prices gives an example total of <strong>' +
      money(medium + 2 * drink) + '</strong> before sides, tax or delivery charges.</p>' +
      '<h2>When to choose a chilled tray</h2><p>For food you plan to reheat later, check the chilled option and its preparation instructions. The official chilled nugget tray page specifies at least six hours of advance notice.</p>' +
      '<p>' + link(chilledNuggets, 'Official chilled tray details', 'text-link') + ' · ' +
      link('/#catering', 'Full catering table', 'text-link') + ' · ' + link(official + '/catering', 'Official catering menu', 'text-link') + '</p>',
  };
}

export function menuGuides() {
  return [breakfastGuide(), kidsGuide(), cateringGuide()];
}
