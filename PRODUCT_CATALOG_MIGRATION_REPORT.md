# Product Catalogue Migration Report

## Source and method

Catalogue snapshot: 2026-11-02, collected from the public WooCommerce Store API for `centrifugegroup.com`. The snapshot retains source product IDs, product URLs, original description HTML, listed image URLs, all category assignments, price fields, and source availability flags. Product photos remain hosted by the source shop; no substitute images were added.

## Migration metrics

| Metric | Result |
|---|---:|
| Products discovered | 117 |
| Products migrated | 117 |
| Products with source image URLs | 117 |
| Products with full source descriptions | 117 |
| Products with a listed price | 42 |
| Products requiring manual review | 92 |
| Duplicate products identified | 0 |

Products requiring manual review includes the 75 products without a listed price and the 92 products without an original short description. Full descriptions are present for all products; when a short description is absent, the shop displays a short excerpt from the original full description. Product IDs, slugs, and names are unique in the snapshot. All 117 products have blank SKUs in the source; none were invented. The API reports simple products and provides no variations.

## Outstanding review

### Products without a listed price

These 75 products display **Contact for price** and are not offered for online purchase until a price is confirmed:

WH62 Portable; WH62; WH63; WH66; WH67; WH64; WH64 Hybrid; BH76 PLUS; BH76; BH71; BH70; MB-Demokit; MB-Cart; CS-BlackCover; CM-MountKIT; AVHub; MShare E2; UVC30 Content Camera; MShare; MVC-BYOD-Extender; VCH51; RCH40; WPP30; MTouch Plus-EXT; MTouch Plus; MB-Remote; VCM34; VCM35; VCM36-W; VCM38; CS10; CM20; CMKit-121; RoomCast; RoomPanel; RoomSensor; RoomPanel Plus; RoomSensor Pro; RoomPanel Microsoft Teams Panels; RoomPanel Zoom Rooms Scheduling Display; UVC30-CP900-BYOD; UVC40-BYOD; UVC84-BYOD; UVC30 Room; UVC34; UVC40; UVC84; ZVC S90 Zoom Rooms Systems; SIP-T58W (Pro) with Camera Elite desktop phone for executives and professionals; UVC86; SmartVision 60; SmartVision 40; UVC40 E2; ZVC860 (Base-kit) Zoom Rooms Systems; RoomCast for Zoom Rooms; MeetingBar A30 Zoom Rooms Appliances; MeetingBar A20 Zoom Rooms Appliances; MeetingBar A10 Zoom Rooms Appliances; DeskVision A24 Zoom Rooms Appliance; MeetingEye500; MCoreKit-C5-ZR (Base-kit) Zoom Rooms Systems; MeetingBoard Zoom Rooms Appliance; ZVC860 Zoom Rooms Systems; DeskVision A24 Microsoft Teams Display; MP45 Microsoft Teams Edition; MeetingBar A10 Microsoft Teams Rooms on Android; MeetingBar A30 Microsoft Teams Rooms on Android; MeetingBar A20 Microsoft Teams Rooms on Android; MVC340 Microsoft Teams Rooms on Windows; MVC860 Microsoft Teams Rooms on Windows; MVC940 Microsoft Teams Rooms on Windows; MVC S90 Microsoft Teams Rooms on Windows; MVC S60 Microsoft Teams Rooms on Windows; MVC S40 Microsoft Teams Rooms on Windows; MeetingBoard Microsoft Teams Rooms on Android.

### Other source limitations

- **Short descriptions:** 92 products have no original short description; each has a full description and uses an excerpt of it in the listing.
- **Stock quantities:** The source supplies availability flags but no exact quantities for these products. The site does not display invented stock counts; the admin inventory view requires a physical count.
- **Specifications:** Values are extracted from source descriptions and attributes. They were not independently checked against manufacturer documentation.
- **Images and source pages:** All 117 records contain at least one source image URL and a product URL. Image URLs and descriptions were checked in the API snapshot; a manual visual inspection of every individual product page/image was not performed.

## Implementation and verification

Created:

- `src/data/centrifugeShopProducts.json`
- `src/data/centrifugeShopCategories.json`
- `src/data/shopCatalog.ts`
- `src/utils/productCatalog.ts`

Updated the product model, JSON module configuration, product service, shop and product-detail pages, cart persistence, cart presentation, and related admin catalogue, category, dashboard, product-form, and inventory views.

API snapshot integrity checks confirmed 117 unique IDs, names, and slugs, 117 products with descriptions and source image URLs, 42 listed prices, and no variation records.

### Verification

- `npm run build` — passed, including TypeScript project checks and the Vite production build. Vite reported that the main JavaScript chunk exceeds 500 kB after minification.
- Focused ESLint on the modified shop and admin files — failed with 23 lint errors, including unused imports, `any` types, and synchronous state updates in effects. These lint errors remain unresolved.
- Browser smoke checks — `/shop` displayed 117 products; searching for `WH62` returned two matches; selecting `Headset` returned the two headset products. The `WH62` detail showed **Contact for price** and no add-to-cart action. The priced HP 59A toner detail showed ₦234,000.00; adding it updated the cart to one item, and removing it returned the cart to zero.
- Automated test script — none is defined in `package.json`.

The browser checks verify representative product images and details rendered in the new site, not a manual visual inspection of all 117 source images or product pages. Source availability and technical details have not been independently verified beyond the captured shop data.
