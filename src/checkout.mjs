import { official, order } from './catalog.mjs';
import { escape, link } from './layout.mjs';
import { campus, campusBasket, campusMeal, money } from './sources.mjs';

const paymentHelp = official + '/customer-support/ordering-and-payment/digital-ordering-and-payment/';
const deliveryHelp = official + '/customer-support/ordering-and-payment/delivery/how-do-i-place-a-delivery-order';
const giftCardHelp = official + '/customer-support/ordering-and-payment/gift-cards/how-do-i-transfer-a-gift-card-onto-the-chick-fil-a-app';
const firstPartyCheckout = {
  guest: paymentHelp + 'is-an-account-required-to-order-online',
  balance: paymentHelp + 'how-can-i-use-my-chick-fil-a-balance-toward-my-mobile-order',
  appleApp: paymentHelp + 'can-i-use-apple-pay-to-pay-for-chick-fil-a-orders-in-the-chick-fil-a-app',
  appleWeb: paymentHelp + 'can-i-use-apple-pay-to-pay-for-chick-fil-a-orders',
  googleApp: paymentHelp + 'how-do-i-use-google-pay-in-the-app',
  googleWeb: paymentHelp + 'can-i-use-google-pay-to-pay-for-chick-fil-a-orders',
  refund: paymentHelp + 'how-do-i-request-a-refund-for-a-mobile-or-online-order',
  history: official + '/customer-support/chick-fil-a-one-membership-program/creating-and-managing-your-account/can-i-see-my-transaction-history-for-my-account',
};

const checkoutSteps = [
  ['Choose your restaurant', 'Start on the official ordering page or in the Chick-fil-A app. Pick an available pickup or delivery option.'],
  ['Build your order', 'Add food, choose sizes and review the restaurant, time, and total in your bag.'],
  ['Choose how to pay', 'Sign in or use Guest Checkout when shown. Select a payment option offered on your device.'],
  ['Submit and check confirmation', 'Review the final total, then complete the order. Use the confirmation details for pickup, delivery or order help.'],
];

function stepGraphic() {
  return '<figure class="checkout-graphic" aria-labelledby="checkout-graphic-title">' +
    '<figcaption id="checkout-graphic-title"><h2>Four steps to online checkout</h2></figcaption>' +
    '<ol class="checkout-steps" role="list">' + checkoutSteps.map(([title, detail], index) =>
      '<li><span class="step-number" aria-hidden="true">' + (index + 1) + '</span><div><h3>' +
      escape(title) + '</h3><p>' + escape(detail) + '</p></div></li>'
    ).join('') + '</ol></figure>';
}

function paymentTable() {
  const rows = [
    ['Card', 'Choose the card option shown at checkout.', 'Choose the card option shown in the app.'],
    ['Chick-fil-A One Card', 'Choose your One Card balance for eligible orders.', 'Choose your One Card balance for eligible orders.'],
    ['Apple Pay', 'Unavailable on the website, including catering orders.', 'Available for mobile orders with Apple Pay set up.'],
    ['Google Pay', 'Unavailable on the website, including catering orders.', 'Available for mobile orders with Google Pay set up.'],
  ];
  return '<div class="table-frame payment-table"><table><caption class="sr-only">Payment options by ordering channel</caption>' +
    '<thead><tr><th scope="col">Payment method</th><th scope="col">Website</th><th scope="col">Chick-fil-A app</th></tr></thead><tbody>' +
    rows.map(([method, web, app]) => '<tr><th scope="row">' + method + '</th><td>' + web + '</td><td>' + app + '</td></tr>').join('') +
    '</tbody></table></div>';
}

export function checkoutPage() {
  const sources = [
    [deliveryHelp, 'Official online ordering steps'], [firstPartyCheckout.guest, 'Guest Checkout'],
    [firstPartyCheckout.balance, 'Chick-fil-A One Card balance'], [firstPartyCheckout.appleApp, 'Apple Pay in the app'],
    [firstPartyCheckout.appleWeb, 'Apple Pay on the website'], [firstPartyCheckout.googleApp, 'Google Pay in the app'],
    [firstPartyCheckout.googleWeb, 'Google Pay on the website'],
  ];
  return {
    path: '/how-to-pay-online/',
    heading: 'How to pay for Chick-fil-A online',
    title: 'How to Pay for Chick-fil-A Online | Website, App and Gift Cards',
    description: 'See how to order and pay for Chick-fil-A online. Compare website and app payment options, learn how to use a gift card, and find order history or refund help.',
    kind: 'Article',
    published: { iso: '2026-12-09', label: 'December 9, 2026' },
    citations: [...sources.map(([url]) => url), giftCardHelp, firstPartyCheckout.history, firstPartyCheckout.refund],
    body: '<p>Pay for pickup or delivery at the official Chick-fil-A checkout. You can sign in or choose Guest Checkout when available. ' +
      'A guest order requires an email address and phone number for the restaurant to contact you about your order.</p>' +
      '<p>' + link(order, 'Open official Chick-fil-A ordering', 'button') + '</p>' +
      stepGraphic() + '<h2 id="payment-options">Website and app payment options</h2>' + paymentTable() +
      '<p>For catering, check the payment methods shown for your own order. If a delivery order sends you to a delivery partner, use that provider’s checkout and order history.</p>' +
      '<h2>Using a Chick-fil-A gift card online</h2><p>Transfer a Chick-fil-A Gift Card or eGift Card to your Chick-fil-A One account using the official app or website. ' +
      'Select the Chick-fil-A One Card as your payment method for an eligible order. The balance must cover the full order total.</p>' +
      '<p>' + link(giftCardHelp, 'Official gift card transfer instructions', 'text-link') + '</p>' +
      '<h2>Finding an order or requesting a refund</h2><p>For a Chick-fil-A One order, open Transaction History in your profile and select the order. ' +
      'For an order placed with a delivery partner, check the partner’s order history and support. Guest orders can be traced using the confirmation details and the restaurant’s contact information.</p>' +
      '<p>' + link(firstPartyCheckout.history, 'View order history instructions', 'text-link') + ' · ' +
      link(firstPartyCheckout.refund, 'Official refund instructions', 'text-link') + '</p>' +
      '<h2>Official payment sources</h2><ul>' + sources.map(([url, label]) => '<li>' + link(url, label, 'text-link') + '</li>').join('') +
      '</ul><p>' + link('/#menu', 'Browse menu sizes and calories', 'text-link') + ' · ' + link('/price-comparison/', 'Compare published prices', 'text-link') + '</p>',
  };
}

export function priceGraphic() {
  const basketTotal = campusBasket.reduce((sum, item) => sum + item.price, 0);
  const rows = [
    ['Sandwich + medium fries + medium lemonade', basketTotal],
    ['Published chicken sandwich meal', campusMeal],
  ];
  const ceiling = Math.ceil(Math.max(...rows.map(([, amount]) => amount)));
  return '<figure class="price-graphic" aria-labelledby="price-graphic-title">' +
    '<figcaption id="price-graphic-title"><h3>Ordering separately vs. the listed meal</h3>' +
    '<p>Published ' + escape(campus.short) + ' prices before any applicable tax.</p></figcaption><ul role="list">' +
    rows.map(([label, amount]) =>
      '<li><div><span>' + escape(label) + '</span><strong>' + money(amount) + '</strong></div>' +
      '<span class="price-meter" aria-hidden="true"><span style="--portion:' + (amount / ceiling * 100).toFixed(2) + '%"></span></span></li>'
    ).join('') + '</ul><p class="graphic-note">Check the side, drink and sizes included with the meal before comparing your order.</p></figure>';
}
