# Chick-fil-A Menu Guide

Static U.S. menu guide with Tailwind CSS. The homepage and its structured data come from the menu servings in src/catalog.mjs and the published price examples in src/sources.mjs. Editorial pages are generated from src/pages.mjs.

## Local development

    npm ci
    npm run build
    npm run preview

Open http://127.0.0.1:4321/. Run the build again after editing the source, then refresh the browser. The output for a static host is dist/.

## GitHub Pages

Set the repository's Pages publishing source to GitHub Actions. The workflow builds and publishes the site on pushes to `main` and can also run manually from the Actions tab.

The workflow uses the site's GitHub Pages URL, including the repository path, for links, assets and canonical URLs. The GitHub Pages copy includes `noindex` as a preview.

## Public launch and search

Set the following variables in the terminal or your hosting build environment before building for production.

| Variable | Value |
| --- | --- |
| SITE_URL | The public HTTPS site address, including its project path when it is hosted in a subdirectory. It sets canonical links, social previews, structured data and the sitemap. |
| SITE_NOINDEX | Set to `true` to keep a preview build out of search results. |
| SITE_CONTACT_EMAIL | The public inbox readers should use for corrections and publisher inquiries. |
| GOOGLE_SITE_VERIFICATION | The content value from a Search Console HTML verification tag, if using URL-prefix verification. For a Domain property, use the DNS verification record from Search Console. |
| ADSENSE_PUBLISHER_ID | The eligible publisher account's public ID in the form pub- followed by 16 digits. It generates the AdSense verification meta tag and ads.txt. |

The default build uses the private staging origin and includes a noindex directive. An explicit public site address enables indexing and advertises the sitemap in robots.txt when SITE_NOINDEX is omitted. Set the public inbox before launch. The preview Contact page shows its setup status when the inbox is unset.

On the public host, check the homepage, Privacy Policy, Contact page and sitemap in a signed-out browser. Verify the public domain in Search Console and submit /sitemap.xml. URL Inspection can check the homepage and /price-comparison/ when the public deployment is reachable.

## SEO checklist

### On-page and crawl readiness

- [x] Eleven HTML pages, including dedicated Breakfast, Kids’ Meals and Catering guides, have distinct titles, meta descriptions, canonical URLs and social metadata.
- [x] Menu sections have portion and calorie tables, descriptive photo alt text, image credits and links to related items.
- [x] The price infographic shows its data and source. The checkout guide has a four-step infographic, a payment-method table and links to Chick-fil-A support.
- [x] Structured data covers menu items, breadcrumbs and the two articles. The sitemap includes the payment guide and each main page.
- [x] Internal links and anchors resolve, and the tables and infographics fit mobile and desktop widths.
- [x] Homepage filters support item search, category and published-price availability. The full HTML menu is available before filter interaction.
- [ ] Publish to the final HTTPS domain and configure the public contact inbox. Private staging uses noindex.
- [ ] On the final domain, verify that each canonical page returns HTTP 200 without sign-in and uses the public canonical and index directive.

### Off-page and indexing

- [x] The price comparison has a shareable URL, a source methodology page and a downloadable CSV that other sites can cite.
- [ ] Verify the final domain in Search Console and submit the production sitemap.
- [ ] Inspect the public homepage, price comparison and payment guide for indexing. Use Search Console to monitor impressions and links once Google has data.
- [ ] Share the original comparison with relevant dining or budget-food publishers and track earned links. The build provides the resource and metadata for sharing.

## AdSense

AdSense's account holder must be at least 18. A parent or legal guardian can apply through their own Google account for someone under 18. The build supports ownership verification and the authorized seller record. Ad serving remains inactive and is enabled separately after Google's review and the required privacy and consent configuration. Keep Privacy Policy disclosures in sync with the policy and the site's actual setup.

## Sources and promotion

The [official U.S. menu](https://www.chick-fil-a.com/menu) and [nutrition guide](https://www.chick-fil-a.com/nutrition-allergens) are the starting points for food and serving information. The site compares published counter, delivery and campus catering prices with location and order-channel labels. The Sources page gives the matching rules and credits the licensed food photos. Cropped and resized photo variants retain their credited licenses.

Once the site is public, use /price-comparison/ and its downloadable CSV as the shareable research. Good opportunities to earn relevant links include a campus dining guide or a local budget-food resource where the comparison is genuinely relevant. Share the public research URL and explain which individual portions and sources it compares. Track referring sites and search impressions in Search Console.

Google references: [AdSense site connection](https://support.google.com/adsense/answer/7584263), [privacy disclosures](https://support.google.com/publisherpolicies/answer/10437794), [Search Console verification](https://support.google.com/webmasters/answer/9008080) and [SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide).
