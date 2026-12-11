import { mainMenu, restaurant } from './catalog.mjs';
import { escape, link, siteName } from './layout.mjs';

const lastUpdated = { iso: '2026-12-10', label: 'December 10, 2026' };
const guide = escape(siteName);

export function disclaimerPage(site) {
  const contact = site.contactEmail
    ? '<p><strong>Email</strong> ' + link('mailto:' + site.contactEmail, site.contactEmail, 'text-link') + '</p>'
    : '<p>See the ' + link('/contact/', 'contact page', 'text-link') + ' for available contact options.</p>';

  return {
    path: '/disclaimer/',
    heading: 'Disclaimer',
    title: 'Disclaimer | ' + siteName,
    description: 'Read the independent Chick-fil-A Menu Guide disclaimer on menu prices, information accuracy, external links and restaurant affiliation.',
    body: [
      '<p><strong>Last updated</strong> <time datetime="' + lastUpdated.iso + '">' + lastUpdated.label + '</time></p>',
      '<p>Welcome to ' + guide + '! Our goal is to help visitors find useful and up-to-date information about Chick-fil-A’s menu, prices, and restaurant offerings.</p>',
      '<h2>1. General Information</h2>',
      '<p>All information published on ' + guide + ' is intended for general informational purposes only. We do our best to keep our content accurate, helpful, and up to date. We cannot guarantee that every detail is always complete, correct, or current.</p>',
      '<h2>2. Independent and Unofficial Website</h2>',
      '<p>' + guide + ' is an independent informational website that provides publicly available information about Chick-fil-A’s menu, prices, food items, and related updates. This guide has no affiliation with, sponsorship from, or official endorsement by Chick-fil-A, Inc.</p>',
      '<p>All trademarks, logos, brand names, and other intellectual property belong to their respective owners. References to Chick-fil-A on this website are for informational and descriptive purposes.</p>',
      '<h2>3. Menu Prices and Information Accuracy</h2>',
      '<p>We aim to review and update the information on this website. Please keep the following points in mind.</p>',
      '<ul><li>Menu items, prices, and availability may differ depending on your location.</li><li>Special offers, seasonal items, and promotions may change without prior notice.</li><li>Certain prices and menu details may be based on regional information or publicly available sources.</li></ul>',
      '<p>For current information, visit the ' + link(mainMenu, 'official Chick-fil-A menu', 'text-link') + ' or ' +
        link(restaurant, 'contact your nearest restaurant', 'text-link') + '.</p>',
      '<h2>4. External Links</h2>',
      '<p>Our website may contain links to third-party websites that provide additional information or helpful resources. Those websites control their own content, security, and privacy practices. ' +
        guide + ' accepts no responsibility for issues or losses resulting from their use. Review the terms and privacy policies of any external website you visit.</p>',
      '<h2>5. No Guarantees or Warranties</h2>',
      '<p>The information and resources available on ' + guide + ' are provided on an “as is” and “as available” basis, without warranties of any kind, either express or implied.</p>',
      '<p>We work to provide a smooth browsing experience. We cannot guarantee that our website will always be available, error-free, or free from technical issues. Visitors use the information on this website at their own discretion.</p>',
      '<h2>6. Limitation of Liability</h2>',
      '<p>To the extent permitted by applicable law, ' + guide + ', its owners, authors, and contributors shall not be responsible for any direct, indirect, incidental, or consequential losses or damages resulting from the following.</p>',
      '<ul><li>Using or being unable to access our website.</li><li>Relying on menu prices or other information published on our website.</li><li>Errors, outdated information, or omissions in our content.</li><li>Visiting third-party websites through external links.</li></ul>',
      '<p>Verify important information independently before making purchasing or dining decisions.</p>',
      '<h2>7. Changes to This Disclaimer</h2>',
      '<p>We may revise this disclaimer to reflect changes in our website, content, or applicable requirements. Changes will appear on this page with the revised last updated date.</p>',
      '<h2>8. Contact Us</h2>',
      '<p>For questions, concerns, or feedback about this disclaimer or the information on this website, use the contact options below.</p>',
      contact,
      '<p>Thank you for visiting ' + guide + '. We hope the guide makes finding Chick-fil-A menu information easier.</p>',
    ].join('\n'),
  };
}
