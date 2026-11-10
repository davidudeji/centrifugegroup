# CENTRIFUGE GROUP SHOP — PRODUCT SHARE FUNCTIONALITY

## 1. OBJECTIVE

Implement a complete product-sharing feature in the existing Centrifuge Group ecommerce store.

Customers should be able to share any product with another person through a unique URL.

When the recipient opens the shared URL, they must see the exact product that was shared, including its:

- Product name
- Product images
- Price
- Description
- Specifications
- Availability
- Variants, if applicable
- Product information

The feature must work across mobile devices, desktop browsers, WhatsApp, social media, and messaging applications.

Do not build a separate sharing website or require recipients to log in before viewing a public product.

## 2. PRODUCT URL STRUCTURE

Every product must have a unique, permanent URL.

Recommended format:

https://www.centrifugegroup.com/shop/products/{product-slug}

Example:

https://www.centrifugegroup.com/shop/products/solar-inverter-5kva

Alternatively, preserve the existing product URL structure if the application already has one.

Requirements:

- Each product must have a unique slug.
- Product URLs must resolve directly to the correct product.
- URLs must remain stable when product descriptions or prices change.
- Do not use temporary client-side state to identify products.
- Support direct navigation and browser refresh.
- Ensure shared URLs work even when opened in a new browser or device.

If the application already uses product IDs, maintain a stable ID-to-product lookup.

## 3. SHARE BUTTON

Add a Share button to:

1. Product detail page.
2. Product cards in the shop listing.
3. Featured product sections, where appropriate.

The button should use a Lucide React share icon.

Suggested appearance:

Share icon + "Share"

On smaller screens, an icon-only button is acceptable, but provide an accessible label and tooltip.

Placement:

Product detail:
Near the Add to Cart and Wishlist actions.

Product card:
Near the product actions without overcrowding the card.

Ensure sharing does not accidentally trigger the product card's navigation or Add to Cart action.

## 4. SHARE INTERACTION

When the user clicks Share:

First, generate the product's canonical URL using the existing product routing system.

Then use the Web Share API when supported.

Example:

if (navigator.share) {
  await navigator.share({
    title: product.name,
    text: `Check out ${product.name} at Centrifuge Group.`,
    url: productUrl,
  });
}

If the Web Share API is unavailable, open a custom share dialog.

The dialog should contain:

- Product thumbnail
- Product name
- Product URL
- Copy Link button
- WhatsApp sharing
- Facebook sharing
- X sharing
- Email sharing

Do not require authentication to share a public product.

## 5. COPY LINK

When the customer clicks Copy Link:

1. Copy the exact canonical product URL to the clipboard.
2. Display a success toast:

"Product link copied successfully."

3. Update the button label temporarily to:

"Copied!"

4. Allow the user to copy the link again.

Use the Clipboard API with a graceful fallback for unsupported browsers.

Handle clipboard errors without crashing the application.

## 6. WHATSAPP SHARING

Implement WhatsApp sharing using a URL-encoded message.

Suggested message:

"Check out this product from Centrifuge Group:

{product.name}

{product.url}"

Use:

https://wa.me/?text={encoded-message}

Open the WhatsApp link in a new tab or hand it to the native sharing flow.

The shared URL must point directly to the product.

## 7. SOCIAL SHARING

Provide the following sharing options:

WhatsApp:
https://wa.me/?text={encoded-message}

Facebook:
https://www.facebook.com/sharer/sharer.php?u={encoded-product-url}

X:
https://twitter.com/intent/tweet?text={encoded-product-name}&url={encoded-product-url}

Email:
mailto:?subject={encoded-product-name}&body={encoded-message}

Use URL encoding correctly.

Open external sharing destinations safely.

Do not expose customer information in shared links.

## 8. SHARE DIALOG DESIGN

Create a clean, premium modal or popover consistent with the Centrifuge design system.

Title:

"Share this product"

Supporting text:

"Let others discover this product."

Content:

- Product thumbnail
- Product title
- Product price
- Shareable URL input
- Copy Link button

Below the link, display social sharing options.

Design requirements:

- White surface.
- Navy typography.
- Brand accent for the primary action.
- Subtle border.
- 12–16px corner radius.
- Clear close button.
- Keyboard accessibility.
- Mobile-friendly layout.

Close the dialog when:
- The close button is clicked.
- The user presses Escape.
- The user clicks outside, where appropriate.

Do not close it when the user interacts with the URL input or Copy button.

## 9. DIRECT PRODUCT PAGE ACCESS

This is the most important requirement.

When someone opens a shared product URL:

1. Read the product slug or ID from the route.
2. Retrieve the matching product from the product service.
3. Fetch the latest product information.
4. Render the product detail page.
5. Handle loading and error states correctly.

The shared link must work:

- On a new browser tab.
- On a different device.
- After browser refresh.
- When sent through WhatsApp.
- When opened by someone who has never visited the website.

Do not depend on the previous browsing session or Zustand store.

The product detail page must be independently loadable.

## 10. OPEN GRAPH AND LINK PREVIEWS

Implement metadata for shared product URLs.

When a product link is shared on WhatsApp, Facebook, or another platform that supports link previews, aim to display:

- Product name as the preview title.
- Product short description.
- Product image.
- Centrifuge Group as the website name.
- Canonical product URL.

Example metadata:

<meta property="og:type" content="product" />
<meta property="og:title" content="Solar Inverter 5KVA" />
<meta property="og:description" content="Product short description" />
<meta property="og:image" content="Absolute product image URL" />
<meta property="og:url" content="Canonical product URL" />

Also implement:

- Twitter/X card metadata.
- Canonical URL.
- Appropriate page title.
- Meta description.

IMPORTANT:

A client-side React application may not provide product-specific metadata to social crawlers if it only updates the DOM after JavaScript loads.

If necessary, implement server-side rendering, prerendering, or a backend-generated metadata endpoint so that social platforms can retrieve the correct product title, description, and image.

Do not assume that changing React Helmet metadata alone guarantees WhatsApp previews.

## 11. PRODUCT AVAILABILITY AND PRIVACY

Product sharing should work for public products.

Rules:

- Active products can be shared.
- Draft products must not be publicly accessible.
- Archived products should follow the store's visibility policy.
- Out-of-stock products may still be viewable, but clearly display their availability.
- Deleted products should return a proper 404 page.
- Never expose internal product cost, admin notes, supplier information, or private inventory data.

If a product is unavailable, show an informative message and relevant alternatives where possible.

## 12. ARCHITECTURE

Keep the implementation reusable.

Create a reusable sharing utility or service.

Suggested structure:

src/
  features/
    shop/
      components/
        ProductShareButton.tsx
        ProductShareDialog.tsx
      hooks/
        useProductShare.ts
      services/
        productShareService.ts
      utils/
        productShareUtils.ts

Suggested function:

generateProductShareUrl(product)

It should return the canonical URL for the selected product.

Suggested service methods:

shareProduct(product)
copyProductLink(product)
generateWhatsAppLink(product)
generateFacebookLink(product)
generateXLink(product)
generateEmailLink(product)

Use the existing product model and router.

Do not duplicate product data.

## 13. ERROR HANDLING

Handle:

- Clipboard permission denied.
- Unsupported Web Share API.
- Invalid product URL.
- Product not found.
- Product image unavailable.
- Network failure.
- Missing product slug.

Provide clear user feedback.

Never report that a link was copied or shared when the operation failed.

## 14. ANALYTICS — OPTIONAL

If the store already has analytics infrastructure, optionally track:

- Share button clicks.
- Copy link actions.
- WhatsApp shares.
- Other social sharing actions.

Do not collect personal information or message contents.

Do not introduce a new analytics dependency just for this feature.

## 15. ACCEPTANCE TESTS

Verify the following:

1. A customer can share a product from its detail page.
2. A customer can share a product from a product card.
3. Copy Link copies the correct product URL.
4. WhatsApp opens with the correct product link.
5. Facebook and X receive the correct URL.
6. The recipient opens the exact product.
7. Product sharing works in a new browser session.
8. Product sharing works after refreshing the page.
9. Product sharing works on mobile and desktop.
10. Product-specific metadata is available to social crawlers.
11. Draft and deleted products are not publicly exposed.
12. Existing cart, wishlist, and navigation functionality remains intact.

FINAL EXPECTATION:

A customer browsing the Centrifuge Group Shop should be able to select any public product, click Share, copy or send its link, and have another person open that exact product directly.

The experience should be simple, fast, reliable, and consistent with the Centrifuge brand.