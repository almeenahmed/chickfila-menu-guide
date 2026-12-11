import { existsSync } from 'node:fs';

const commons = 'https://commons.wikimedia.org/wiki/File:';
const rights = 'https://creativecommons.org/';

const make = (file, name, author, license, licensePath, example = false) => ({
  name, author, license, example,
  source: commons + encodeURIComponent(file.replaceAll(' ', '_')),
  licenseUrl: rights + licensePath,
});

const credited = {
  'sandwich-meal': make('Chick-fil-A chicken sandwich and waffle fries at Willow Grove Park Mall.jpeg', 'Chicken sandwich and waffle fries', 'Dough4872', 'CC BY-SA 4.0', 'licenses/by-sa/4.0/'),
  sandwich: make('ChickFilA-ChickenSandwich.jpg', 'Chick-fil-A chicken sandwich', 'J. Reed', 'CC BY-SA 2.0', 'licenses/by-sa/2.0/'),
  fries: make('2020-06-13 19 51 44 Chick-fil-A Waffle Potato Fries in the Franklin Farm section of Oak Hill, Fairfax County, Virginia.jpg', 'Chick-fil-A waffle potato fries', 'Famartin', 'CC BY-SA 4.0', 'licenses/by-sa/4.0/'),
  nuggets: make('2020-06-13 19 53 02 Chick-fil-A Nuggets in the Franklin Farm section of Oak Hill, Fairfax County, Virginia.jpg', 'Chick-fil-A chicken nuggets', 'Famartin', 'CC BY-SA 4.0', 'licenses/by-sa/4.0/'),
  'sauce-packet': make('Chick-fil-A Sauce Packet.jpg', 'Chick-fil-A Sauce packet', 'TaurusEmerald', 'CC BY-SA 4.0', 'licenses/by-sa/4.0/'),
  parfait: make('Berry Parfait, Chick-fil‐A, Northern Blvd.jpg', 'Chick-fil-A berry parfait', 'Elyaqim Mosheh Adam', 'CC BY-SA 4.0', 'licenses/by-sa/4.0/'),
  shake: make('Chocolate Milkshake.jpg', 'Chocolate milkshake in a glass', 'Sumit Surai', 'CC BY-SA 4.0', 'licenses/by-sa/4.0/', true),
  lemonade: make('LemonadeJuly2006.JPG', 'Glass of lemonade with ice', 'Polylerus', 'CC BY-SA 3.0', 'licenses/by-sa/3.0/', true),
  salad: make('Cobb salad with chicken - Cambridge, MA.jpg', 'Cobb salad with chicken', 'Daderot', 'CC0 1.0', 'publicdomain/zero/1.0/', true),
};

export const photos = Object.fromEntries(Object.entries(credited).filter(([key]) =>
  existsSync(new URL('../public/licensed-food/' + key + '.webp', import.meta.url))
));
export const heroPhoto = photos['sandwich-meal'] ? 'sandwich-meal' : 'sandwich';
