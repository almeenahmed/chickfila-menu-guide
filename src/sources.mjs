export const campus = {
  name: 'University of Tennessee Student Union',
  short: 'UT Student Union',
  url: 'https://dining.utk.edu/locations-and-menus/chick-fil-a-menu/',
};

export const priceReviewDate = { iso: '2026-12-09', label: 'December 9, 2026' };
export const menuReviewDate = { iso: '2026-12-10', label: 'December 10, 2026' };

export const marylandCatering = {
  name: 'University of Maryland College Park catering',
  short: 'Maryland catering',
  edition: 'Spring 2026',
  url: 'https://dining.umd.edu/sites/default/files/2026-01/Food%20Court%20Catering%20Guide_spring%202026_booklet_v2.pdf#page=4',
};

export const dallasKidsMenu = {
  name: 'Uber Eats delivery menu for 6176 Retail Rd, Dallas',
  short: 'Dallas delivery',
  url: 'https://www.ubereats.com/store/chick-fil-a-6176-retail-rd-ste-100/mIRYimtoTfiAafwzD7-PhA',
};

export const fm120KidsMenu = {
  name: 'Uber Eats delivery menu for 2801 W FM 120, Texas',
  short: 'FM 120 delivery',
  url: 'https://www.ubereats.com/store/chick-fil-a-2801-w-fm-120/CmbhpUWlTjaiYe8kjnxiig',
};

export const medicalCenter = {
  name: 'Texas Medical Center dining menu',
  short: 'Texas Medical Center',
  url: 'https://www.tmc.edu/clinical-research/wp-content/uploads/sites/5/2026/01/CFA-Menu_6550.pdf',
};

// Captures of listed item prices in USD. Keys match the printed serving in catalog.mjs.
export const campusPrices = {
  'Chicken Biscuit': { '1 biscuit': 3.89 },
  'Chick-n-Minis': { '4 pieces': 4.99 },
  'Spicy Chicken Biscuit': { '1 biscuit': 4.15 },
  'Bacon, Egg & Cheese Biscuit': { '1 biscuit': 4.25 },
  'Hash Browns': { Small: 1.75 },
  'Berry Parfait': { '1 cup': 4.99 },
  'Waffle Potato Fries': { Medium: 2.69, Large: 3.15 },
  'Kale Crunch Side': { 'With toppings': 4.35 },
  'Side Salad': { 'With toppings and dressing': 4.39 },
  'Original Chicken Sandwich': { '1 sandwich': 5.39 },
  'Spicy Chicken Sandwich': { '1 sandwich': 5.79 },
  'Chick-fil-A Nuggets': { '8 pieces': 5.45, '12 pieces': 7.41, '30 pieces': 18.45 },
  'Grilled Chicken Sandwich': { '1 sandwich': 6.85 },
  'Deluxe Sandwich': { 'With American cheese': 6.19 },
  'Spicy Deluxe Sandwich': { 'With Pepper Jack': 6.59 },
  'Grilled Nuggets': { '8 pieces': 6.25, '12 pieces': 8.85 },
  'Grilled Chicken Club': { '1 sandwich': 8.75 },
  'Chick-fil-A Cool Wrap': { 'With dressing': 8.55 },
  'Cobb Salad': { 'With toppings and dressing': 9.89 },
  'Spicy Southwest Salad': { 'With toppings and dressing': 10.09 },
  'Market Salad': { 'With toppings and dressing': 10.09 },
  'Chocolate Milkshake': { '1 shake': 4.99 },
  'Cookies & Cream Milkshake': { '1 shake': 4.99 },
  'Frosted Lemonade': { '1 drink': 4.79 },
  'Strawberry Milkshake': { '1 shake': 4.99 },
  'Vanilla Milkshake': { '1 shake': 4.99 },
  'Frosted Coffee': { 'Standard frosted coffee': 4.75 },
  'Chocolate Chunk Cookie': { '1 cookie': 1.79 },
  'Chocolate Fudge Brownie': { '1 brownie': 2.29 },
  'Chick-fil-A Lemonade': { Medium: 2.79, Large: 3.29 },
  'Diet Lemonade': { Medium: 2.79, Large: 3.29 },
  'Sweet Iced Tea': { Medium: 2.45, Large: 2.85 },
  'Unsweetened Iced Tea': { Medium: 2.45, Large: 2.85 },
  Sunjoy: { Medium: 2.79, Large: 3.29 },
  'Iced Coffee': { 'Classic iced coffee': 4.19 },
  'Hot Coffee': { Black: 2.29 },
  'Simply Orange Juice': { '1 bottle': 3.19 },
  'Dasani Bottled Water': { '1 bottle': 2.49 },
};

const marylandPrices = {
  'Hot Nugget Tray': { 'Small · 64 pieces': 37, 'Medium · 120 pieces': 65, 'Large · 200 pieces': 107 },
  'Hot Chick-n-Strips Tray': { 'Small · 24 pieces': 37, 'Medium · 45 pieces': 65, 'Large · 75 pieces': 107 },
  'Gallon Lemonade': { '1 gallon': 12.25 },
  'Gallon Sweet Iced Tea': { '1 gallon': 6.50 },
};

export const kidsPrices = {
  'Nuggets Kids’ Meal': { portion: '5 nuggets', dallas: 8.05, fm120: 7.85 },
  'Grilled Nuggets Kids’ Meal': { portion: '5 grilled nuggets', dallas: 8.79, fm120: 8.55 },
  'Chick-n-Strips Kids’ Meal': { portion: '2 strips', dallas: 8.79, fm120: 8.49 },
  'Mac & Cheese Kids’ Meal': { portion: 'Entrée serving', dallas: 8.79, fm120: 8.55 },
};

export function samplePriceFor(item, portion) {
  const campusPrice = campusPrices[item]?.[portion];
  if (campusPrice !== undefined) return { amount: campusPrice, source: campus };
  const cateringPrice = marylandPrices[item]?.[portion];
  if (cateringPrice !== undefined) return { amount: cateringPrice, source: marylandCatering };
  const kidsPrice = kidsPrices[item];
  if (kidsPrice?.portion === portion) return { amount: kidsPrice.dallas, source: dallasKidsMenu };
  return { amount: null, source: null };
}

export const matchedPrices = [
  ['breakfast', 'Chicken Biscuit', '1 biscuit', 3.85],
  ['breakfast', 'Spicy Chicken Biscuit', '1 biscuit', 4.09],
  ['breakfast', 'Chick-n-Minis', '4 pieces', 4.95],
  ['entrees', 'Original Chicken Sandwich', '1 sandwich', 5.25],
  ['entrees', 'Spicy Chicken Sandwich', '1 sandwich', 5.55],
  ['entrees', 'Chick-fil-A Nuggets', '8 pieces', 5.35],
  ['treats', 'Chocolate Chunk Cookie', '1 cookie', 1.69],
  ['treats', 'Chocolate Fudge Brownie', '1 brownie', 2.29],
].map(([category, item, portion, second]) => ({
  category, item, portion, first: campusPrices[item][portion], second,
}));

export const campusMeal = 9.59;
export const campusBasket = [
  ['Original Chicken Sandwich', '1 sandwich'],
  ['Waffle Potato Fries', 'Medium'],
  ['Chick-fil-A Lemonade', 'Medium'],
].map(([item, portion]) => ({ item, portion, price: campusPrices[item][portion] }));

export const money = (amount) => '$' + amount.toFixed(2);
