In the Centrifuge Group website, update the shop page to match the dark indigo branding and layout used by the detailed pages. Use the existing dark-page styles (such as `.dark-page`, `.dark-section-hero`, and `.dark-section-b`) as the reference: dark hero and catalog backgrounds, matching typography and spacing, dark product cards, and orange accents. Keep the existing shop functionality intact.

Also remove the duplicate inverter category filter: normalize “Inventer” and “inverter” into one “Inverter” filter, ensure products assigned to either source category appear under it, and update the displayed count.

Inspect the existing implementation before editing, make focused changes, and verify with the project build and ESLint. The main page is `src/pages/shop/ShopPage.tsx`; category normalization belongs in `src/data/shopCatalog.ts`.
