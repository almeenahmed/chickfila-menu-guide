import { samplePriceFor } from './sources.mjs';

export const official = 'https://www.chick-fil-a.com';
export const mainMenu = official + '/menu';
export const restaurant = official + '/locations';
export const nutrition = official + '/nutrition-allergens';
export const order = 'https://order.chick-fil-a.com/';
export const breakfastHours = official + '/customer-support/who-we-are/our-restaurants/what-time-does-chick-fil-a-stop-serving-breakfast';
export const lunchHours = official + '/customer-support/who-we-are/our-restaurants/when-do-chick-fil-a-restaurants-start-serving-lunch';

export const slug = (value) => value.toLowerCase().replace(/[®’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const itemPhotos = {
  'Original Chicken Sandwich': 'sandwich',
  'Chick-fil-A Nuggets': 'nuggets',
  'Waffle Potato Fries': 'fries',
  'Berry Parfait': 'parfait',
  'Chick-fil-A Sauce': 'sauce-packet',
};
const item = (name, description, servings) => ({
  name, description, image: itemPhotos[name],
  portions: servings.map(([size, calories, basis]) => {
    const { amount, source } = samplePriceFor(name, size);
    return [size, calories, amount, basis, source];
  }),
});
const one = (size, calories) => [[size, calories]];

export const categories = [
  {
    id: 'breakfast', name: 'Breakfast', title: 'Chick-fil-A Breakfast Menu', image: "parfait",
    description: 'Compare biscuits, breakfast sandwiches and hash brown scrambles. Breakfast generally ends at 10:30 a.m. local time.',
    url: mainMenu + '/breakfast', layout: 'breakfast',
    items: [
      item("Chicken Biscuit", "A breaded chicken filet on a buttermilk biscuit.", one("1 biscuit", 460)),
      item("Chick-n-Minis", "Breaded nuggets tucked into small rolls brushed with honey butter.", [["4 pieces", 360], ["10 pieces", 910]]),
      item("Hash Brown Scramble Burrito", "Chicken nuggets, eggs, potatoes and a blend of cheeses in a tortilla.", one("1 burrito", 700)),
      item("Egg White Grill", "Grilled chicken, egg whites and American cheese on an English muffin.", one("1 sandwich", 300)),
      item("Spicy Chicken Biscuit", "A spicy breaded chicken filet served on a biscuit.", one("1 biscuit", 450)),
      item("Hash Brown Scramble Bowl", "The nugget, egg, cheese and hash brown combination served in a bowl.", one("1 bowl", 470)),
      item("Chicken, Egg & Cheese Biscuit", "Breaded chicken, folded egg and cheese on a buttermilk biscuit.", one("1 biscuit", 550)),
      item("Bacon, Egg & Cheese Biscuit", "Bacon, folded egg and cheese on a buttermilk biscuit.", one("1 biscuit", 420)),
      item("Sausage, Egg & Cheese Biscuit", "A pork sausage patty, egg and cheese on a biscuit.", one("1 biscuit", 620)),
      item("Chicken, Egg & Cheese Muffin", "Breaded chicken filet, egg and cheese on an English muffin.", one("1 muffin", 410)),
      item("Bacon, Egg & Cheese Muffin", "Bacon, folded egg and American cheese on an English muffin.", one("1 muffin", 300)),
      item("Sausage, Egg & Cheese Muffin", "Pork sausage, egg and cheese on an English muffin.", one("1 muffin", 490)),
      item("Hash Browns", "Small rounds of crispy shredded potatoes.", [["Small", 270], ["Large", 420]]),
      item("Berry Parfait", "Yogurt layered with berries and granola.", one("1 cup", 270)),
    ],
  },
  {
    id: 'kids', name: 'Kids’ Meals', title: 'Chick-fil-A Kids’ Menu', image: "nuggets",
    description: 'Kids’ meals come with a choice of side and drink. The calories below are for the entrée before adding those choices.',
    url: mainMenu + '/kidsmeals', layout: 'kids',
    items: [
      item("Nuggets Kids’ Meal", "Hand-breaded chicken nuggets, with a side and kids’ drink.", one("5 nuggets", 160)),
      item("Grilled Nuggets Kids’ Meal", "Grilled bite-sized chicken, with a side and kids’ drink.", one("5 grilled nuggets", 80)),
      item("Chick-n-Strips Kids’ Meal", "Two chicken strips, with a side and kids’ drink.", one("2 strips", 200)),
      item("Mac & Cheese Kids’ Meal", "Macaroni topped with a baked cheese blend, with a side and kids’ drink.", one("Entrée serving", 450)),
    ],
  },
  {
    id: 'sides', name: 'Sides & Soups', title: 'Chick-fil-A Sides & Soup Prices', image: "fries",
    description: 'Compare fries, mac and cheese, fruit and soup by size. The numbers refer to the side on its own.',
    url: mainMenu + '/sides', layout: 'sides',
    items: [
      item("Waffle Potato Fries", "Waffle-cut potatoes with sea salt.", [["Small", 320], ["Medium", 420], ["Large", 600]]),
      item("Mac & Cheese", "Baked macaroni with cheddar, Parmesan and Romano cheeses.", [["Small", 270], ["Medium", 450], ["Large", 840]]),
      item("Chicken Noodle Soup", "Chicken, egg noodles, carrots and celery in broth.", [["Cup", 190], ["Bowl", 320]]),
      item("Fruit Cup", "Apples, strawberries, blueberries and mandarin oranges.", [["Small", 60], ["Medium", 70]]),
      item("Waffle Potato Chips", "Packaged waffle-cut potato chips.", one("1 bag", 220)),
      item("Buddy Fruits Apple Sauce", "A squeezable apple sauce pouch.", one("1 pouch", 45)),
      item("Kale Crunch Side", "Kale and cabbage with vinaigrette and roasted almonds.", one("With toppings", 170)),
      item("Side Salad", "Mixed greens, tomatoes and cheese with dressing and toppings.", one("With toppings and dressing", 470)),
    ],
  },
  {
    id: 'entrees', name: 'Sandwiches & Entrées', title: 'Chick-fil-A Sandwiches & Entrées', image: "sandwich",
    description: 'Compare breaded and grilled sandwiches, nuggets, strips and the Cool Wrap. Entrée prices here refer to the item on its own.',
    url: mainMenu + '/entrees', layout: 'entrees',
    items: [
      item("Original Chicken Sandwich", "Breaded chicken breast and dill pickles on a toasted bun.", one("1 sandwich", 420)),
      item("Spicy Chicken Sandwich", "A spicy breaded chicken filet with dill pickle chips.", one("1 sandwich", 450)),
      item("Chick-fil-A Nuggets", "Bite-sized pieces of boneless breaded chicken.", [["8 pieces", 250], ["12 pieces", 380], ["30 pieces", 950]]),
      item("Grilled Chicken Sandwich", "Grilled chicken, lettuce and tomato on a multigrain bun.", one("1 sandwich", 390)),
      item("Deluxe Sandwich", "Breaded chicken, lettuce, tomato, pickles and American cheese.", one("With American cheese", 490)),
      item("Spicy Deluxe Sandwich", "A spicy breast filet with lettuce, tomato, pickles and Pepper Jack.", one("With Pepper Jack", 540)),
      item("Grilled Nuggets", "Bite-sized chicken pieces cooked on the grill.", [["8 pieces", 130], ["12 pieces", 200]]),
      item("Chick-n-Strips", "Seasoned chicken strips with a crisp breading.", [["2 pieces", 200], ["3 pieces", 310], ["4 pieces", 410]]),
      item("Grilled Chicken Club", "Grilled chicken with Colby Jack, bacon, lettuce and tomato.", one("1 sandwich", 520)),
      item("Chick-fil-A Cool Wrap", "Grilled chicken, greens and shredded cheese in a flaxseed wrap.", one("With dressing", 660)),
    ],
  },
  {
    id: 'family', name: 'Family Meals', title: 'Chick-fil-A Family Style Meals', image: "sandwich-meal",
    description: 'Family meals pair a shared main with four sides, four treats and sauces. Listed calories cover the shared main and can change with the selections.',
    url: mainMenu + '/family-style-meals', layout: 'family',
    items: [
      item("Nuggets Family Style Meal", "A tray of hand-breaded nuggets plus your choice of sides and treats.", one("30 nuggets", 950)),
      item("Grilled Nuggets Family Style Meal", "Grilled nuggets with shareable sides and treats.", one("30 grilled nuggets", 510)),
      item("Chick-n-Strips Family Style Meal", "Breaded strips with sides, treats and sauces for the group.", one("10 strips", 1020)),
    ],
  },
  {
    id: 'treats', name: 'Treats & Shakes', title: 'Chick-fil-A Treats, Ice Cream & Shakes', image: "shake",
    description: 'Browse hand-spun milkshakes, frosted drinks, soft serve and baked desserts.',
    url: mainMenu + '/treats', layout: 'treats',
    items: [
      item("Chocolate Milkshake", "Chocolate shake topped with whipped cream and a cherry.", one("1 shake", 600)),
      item("Cookies & Cream Milkshake", "Icedream blended with cookie pieces.", one("1 shake", 630)),
      item("Frosted Lemonade", "Lemonade blended with Icedream soft serve.", one("1 drink", 350)),
      item("Icedream Cone", "Vanilla Icedream in a crisp cone.", one("1 cone", 180)),
      item("Strawberry Milkshake", "Icedream blended with strawberries.", one("1 shake", 560)),
      item("Vanilla Milkshake", "A hand-spun vanilla shake.", one("1 shake", 580)),
      item("Frosted Coffee", "Cold coffee blended with Icedream.", one("Standard frosted coffee", 260)),
      item("Icedream Cup", "Vanilla Icedream soft serve in a cup.", one("1 cup", 140)),
      item("Chocolate Chunk Cookie", "A cookie with dark and milk chocolate chunks.", one("1 cookie", 370)),
      item("Chocolate Fudge Brownie", "A chocolate brownie with fudge chunks.", one("1 brownie", 370)),
    ],
  },
  {
    id: 'beverages', name: 'Drinks', title: 'Chick-fil-A Drinks & Coffee Menu', image: "lemonade",
    description: 'Look up a drink by size or compare lemonade, tea and the four Sunjoy blends. Additional coffee flavors and fountain drinks vary by restaurant.',
    url: mainMenu + '/beverages', layout: 'drinks',
    items: [
      item("Chick-fil-A Lemonade", "Classic lemonade with lemon juice, sugar and water.", [["Small", 190], ["Medium", 260], ["Large", 380]]),
      item("Diet Lemonade", "Chick-fil-A lemonade sweetened without sugar.", [["Small", 40], ["Medium", 60], ["Large", 80]]),
      item("Sweet Iced Tea", "Freshly brewed black tea sweetened with sugar.", [["Small", 90], ["Medium", 120], ["Large", 170]]),
      item("Unsweetened Iced Tea", "Brewed black tea served over ice.", [["Small", 0], ["Medium", 0], ["Large", 0]]),
      item("Sunjoy", "Equal parts sweet tea and regular lemonade.", [["Small", 180], ["Medium", 240], ["Large", 350]]),
      item("Sunjoy with Diet Lemonade", "Sweet tea blended with diet lemonade.", one("Medium", 110)),
      item("Unsweet Tea & Lemonade Sunjoy", "Unsweetened iced tea blended with regular lemonade.", one("Medium", 160)),
      item("Unsweet Tea & Diet Lemonade Sunjoy", "Unsweetened iced tea blended with diet lemonade.", one("Medium", 35)),
      item("Coca-Cola", "Classic cola served over ice.", one("Medium", 170)),
      item("Dr Pepper", "A fountain soft drink served over ice.", one("Medium", 170)),
      item("Iced Coffee", "Chilled coffee with milk and cane syrup.", one("Classic iced coffee", 110)),
      item("Hot Coffee", "Brewed coffee served plain.", one("Black", 0)),
      item("1% Milk", "A bottle of low-fat white milk.", one("1 bottle", 90)),
      item("1% Chocolate Milk", "A bottle of low-fat chocolate milk.", one("1 bottle", 140)),
      item("Simply Orange Juice", "Bottled orange juice.", one("1 bottle", 160)),
      item("Honest Kids Apple Juice", "An apple juice box for kids.", one("1 box", 35)),
      item("Dasani Bottled Water", "Still drinking water.", one("1 bottle", 0)),
    ],
  },
  {
    id: 'salads', name: 'Salads', title: 'Chick-fil-A Salad Menu', image: "salad",
    description: 'Calories shown include the standard chicken, toppings and dressing. Changing the protein or dressing changes the total.',
    url: mainMenu + '/salads', layout: 'salads',
    items: [
      item("Cobb Salad", "Nuggets, corn, bacon, egg, tomatoes and cheese over mixed greens.", one("With toppings and dressing", 830)),
      item("Spicy Southwest Salad", "Spicy grilled chicken with corn, black beans and peppers.", one("With toppings and dressing", 680)),
      item("Market Salad", "Grilled chicken with apples, berries, blue cheese and greens.", one("With toppings and dressing", 550)),
    ],
  },
  {
    id: 'sauces', name: 'Sauces', title: 'Chick-fil-A Sauces & Dressings', image: "sauce-packet",
    description: 'Calories refer to a single dipping packet. Bottled sauces are listed separately by size.',
    url: mainMenu + '/dipping-sauces-and-dressings', layout: 'sauces',
    items: [
      item("Chick-fil-A Sauce", "A smoky, mustard-forward sauce.", [["1 packet", 140], ["8 oz bottle", null]]),
      item("Polynesian Sauce", "A sweet and tangy dipping sauce.", [["1 packet", 110], ["8 oz bottle", null]]),
      item("Garden Herb Ranch", "A creamy buttermilk and herb sauce.", [["1 packet", 100], ["8 oz bottle", null]]),
      item("Barbeque Sauce", "A smoky tomato-based dipping sauce.", [["1 packet", 45], ["8 oz bottle", null]]),
      item("Honey Mustard Sauce", "Honey and mustard with a mild spice finish.", [["1 packet", 50], ["8 oz bottle", null]]),
    ],
  },
  {
    id: 'catering', name: 'Catering', title: 'Chick-fil-A Catering Menu & Tray Prices', image: 'nuggets',
    description: 'Compare popular tray sizes for a group order. Choose a restaurant to confirm quantities, pickup times and local catering prices.',
    url: official + '/catering', layout: 'catering',
    items: [
      item("Hot Nugget Tray", "Bite-sized breaded chicken served hot.", [["Small · 64 pieces", 30, "per nugget"], ["Medium · 120 pieces", 30, "per nugget"], ["Large · 200 pieces", 30, "per nugget"]]),
      item("Chilled Nugget Tray", "A chilled tray to reheat before serving.", [["Small to large", 30, "per nugget"]]),
      item("Hot Chick-n-Strips Tray", "Breaded chicken strips for sharing.", [["Small · 24 pieces", 110, "per strip"], ["Medium · 45 pieces", 110, "per strip"], ["Large · 75 pieces", 110, "per strip"]]),
      item("Chilled Chick-n-Strips Tray", "A chilled strip tray with reheating instructions.", [["Small to large", 110, "per strip"]]),
      item("Cool Wrap Tray", "Grilled-chicken wraps cut for serving.", one("Small to large", null)),
      item("Fruit Tray", "Assorted fruit for a group.", one("Small or large", null)),
      item("Mac & Cheese Tray", "Baked mac and cheese in a shareable tray.", one("Small or large", null)),
      item("Garden Salad Tray", "Mixed greens with vegetable toppings for a group.", one("Small or large", null)),
      item("Chocolate Chunk Cookie Tray", "Chocolate chunk cookies packed for sharing.", [["Small or large", 370, "per cookie"]]),
      item("Chocolate Fudge Brownie Tray", "Pieces of chocolate fudge brownie for sharing.", one("Small or large", null)),
      item("Gallon Lemonade", "Classic Chick-fil-A lemonade for a group.", one("1 gallon", null)),
      item("Gallon Sweet Iced Tea", "Sweetened brewed tea to serve over ice.", one("1 gallon", null)),
    ],
  },
];

export const popular = [
  ['entrees', 0, 0], ['entrees', 2, 0], ['sides', 0, 1], ['breakfast', 13, 0],
];

export const questions = [
  ['How much is a Chick-fil-A Chicken Sandwich?', 'The published UT Student Union menu lists the original sandwich at $5.39 and the Texas Medical Center menu lists $5.25. Check your own restaurant and ordering method for your price.'],
  ['What time does Chick-fil-A stop serving breakfast?', 'Breakfast generally ends at 10:30 a.m. local time. Check your restaurant for its opening time and holiday schedule.'],
  ['Can I order lunch during breakfast?', 'Lunch typically starts at 10:30 a.m. Some locations may offer selected lunch items earlier. Check the menu for your chosen restaurant.'],
  ['Is Chick-fil-A open on Sundays?', 'Chick-fil-A restaurants are closed on Sundays. Monday through Saturday and holiday hours vary by location.'],
  ['What comes with a Chick-fil-A Kids’ Meal?', 'A Kids’ Meal pairs your selected entrée with a side, a kid-sized drink and a prize. Check the restaurant menu for substitution options.'],
  ['Are the listed prices the same everywhere?', 'The prices are examples from published counter, delivery and catering menus. Each category identifies its source. Your restaurant, order method and fees can change the total.'],
  ['Where can I check ingredients and allergens?', 'Use the official Chick-fil-A Nutrition & Allergens guide and check the serving and customization. The guide includes ingredients and allergen information for individual menu items.'],
  ['How do I order Chick-fil-A catering?', 'Choose your restaurant from the catering menu, select trays or packaged meals, and confirm available pickup or delivery times with that restaurant.'],
];
