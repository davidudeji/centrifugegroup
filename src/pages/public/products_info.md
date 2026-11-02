# Product Catalogue Migration & Implementation Specification
## Centrifuge Group — Existing Shop to New Website

### 1. Project Objective

Update the product catalogue on the new Centrifuge Group website using the existing live shop as the authoritative source of product information.

**Source website:** https://www.centrifugegroup.com/shop/

The new website must contain accurate product information, including:

- Product names
- Product descriptions
- Product photographs
- Selling prices
- Product categories
- Technical specifications
- Product variations, where applicable
- Product detail information

The goal is to ensure that customers browsing the new website see the same products and accurate information as customers browsing the existing shop.

This is an implementation task, not a design proposal.

You are expected to inspect the existing codebase, retrieve the product information, update the application, and verify the results.

---

### 2. Non-Negotiable Instructions

1. Do not invent product names, descriptions, specifications, prices, or images.
2. Do not use AI-generated product photographs or generic stock images as substitutes for actual product photographs.
3. Do not use an image of a similar product when the exact product image is unavailable.
4. Do not assume that two products with similar names are identical.
5. Preserve the existing website's design direction, branding, layout, typography, spacing, and navigation.
6. Do not redesign the entire website.
7. Do not remove existing functionality.
8. Do not overwrite unrelated website content.
9. Do not silently omit products.
10. Flag missing or conflicting information rather than fabricating it.

The existing shop is the primary source of truth. Manufacturer documentation may be used to verify technical specifications, but it must not override actual shop pricing.

---

### 3. Phase One: Inspect the New Website

Before making any modifications:

1. Inspect the complete project structure.
2. Identify the framework, language, styling system, and application architecture.
3. Locate the current shop/product catalogue implementation.
4. Identify product listing components.
5. Identify product detail pages.
6. Identify existing product data sources.
7. Identify image storage and asset management conventions.
8. Identify category filters, search, pagination, and shopping interactions.
9. Identify existing responsive design patterns.

Understand how the existing implementation works before changing it.

Do not replace an existing functional architecture with a new one without a demonstrated technical reason.

Deliverable: A short internal implementation map identifying the files, components, data sources, and integrations involved.

Proceed with implementation after inspection.

---

### 4. Phase Two: Extract the Existing Product Catalogue

Source:

https://www.centrifugegroup.com/shop/

Inspect all available product listing pages and individual product detail pages.

The existing shop has previously been observed to expose approximately 117 products. Verify the current count rather than assuming it is unchanged.

For every product, extract:

| Field | Requirement |
|---|---|
| Product ID | Existing identifier, if available |
| Product name | Exact displayed name |
| Slug | Existing product URL slug |
| Price | Actual listed selling price |
| Original price | If a discount is displayed |
| Currency | Nigerian Naira (NGN) |
| Short description | Original short description |
| Full description | Complete product description |
| Main image | Original product photograph |
| Additional images | All available gallery images |
| Category | Actual product category |
| Specifications | Verified technical details |
| Variations | Available options and configurations |
| Availability | Stock status, if displayed |
| Source URL | Original product detail URL |

Do not rely exclusively on search-engine snippets or category listing pages.

Open individual product pages to retrieve complete descriptions and image galleries.

Where the website exposes a public product API, structured data, sitemap, or downloadable catalogue, investigate those sources as well.

Do not bypass authentication, access controls, or website restrictions.

---

### 5. Phase Three: Product Image Collection

Images are a critical part of this migration.

For each product:

1. Retrieve the actual product photograph from the existing shop.
2. Identify the primary product image.
3. Retrieve additional gallery images where available.
4. Preserve the relationship between the image and its product.
5. Use suitable image resolutions for the new website.
6. Preserve aspect ratios.
7. Avoid stretching, cropping important product details, or distorting product proportions.

Image quality requirements:

- Clear and recognisable product photographs.
- Consistent image presentation across product cards.
- Appropriate image sizing.
- Optimised file sizes.
- Descriptive filenames or meaningful asset references.
- Appropriate alternative text.

Do not use one image for multiple unrelated products.

If an image cannot be retrieved, flag that product for manual review.

Do not substitute a placeholder and mark it as complete.

---

### 6. Phase Four: Price and Description Accuracy

#### Pricing

Capture prices exactly as displayed on the source website.

Requirements:

- Preserve the actual selling price.
- Distinguish regular prices from discounted prices.
- Use NGN consistently.
- Do not calculate or invent discounts.
- Do not accidentally remove decimal values.
- Do not hardcode prices separately in product cards and product detail pages.

Prices should come from one authoritative product data source.

#### Descriptions

Preserve the original product descriptions and their technical meaning.

Descriptions may be cleaned up for formatting and readability, but:

- Do not remove important technical information.
- Do not invent performance specifications.
- Do not change model numbers.
- Do not invent warranty periods.
- Do not claim compatibility without evidence.
- Do not add unsupported marketing claims.

Where manufacturer documentation is available, use it to verify technical details and record the verification source.

If the original description is incomplete, retain what is available and flag the missing information.

---

### 7. Phase Five: Build a Structured Product Catalogue

Avoid scattering product names, images, and prices throughout individual React components.

Use a centralised product data structure compatible with the existing architecture.

Example TypeScript model:

```typescript
export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;

  price: number;
  originalPrice?: number;
  currency: "NGN";

  shortDescription: string;
  description: string;

  images: {
    url: string;
    alt: string;
    isPrimary: boolean;
  }[];

  specifications: {
    label: string;
    value: string;
  }[];

  variations?: {
    name: string;
    options: string[];
  }[];

  availability?: string;

  sourceUrl: string;
  lastVerifiedAt?: string;
}
```

This is a suggested starting model. Adapt it to the existing application architecture.

Do not force all products into identical specification fields when their technical characteristics differ.

The catalogue should support:

- Multiple product categories.
- Multiple product images.
- Optional specifications.
- Optional product variations.
- Discounted prices.
- Product search.
- Category filtering.
- Future product updates.

Use the existing database if the website already has one. Do not introduce an unnecessary database or CMS.

If the project currently uses static product data, a structured JSON or TypeScript catalogue may be appropriate.

---

### 8. Phase Six: Update the New Website

Update the existing product catalogue implementation.

#### Product listing page

Ensure:

- All verified products appear.
- Product names are accurate.
- Images match their products.
- Prices are correct.
- Currency formatting is consistent.
- Product categories are accurate.
- Existing filters and search continue working.
- Product cards link to the correct detail pages.

#### Product detail pages

Each product detail page should display:

- Product name.
- Primary product image.
- Additional images where available.
- Selling price.
- Original price, where applicable.
- Full description.
- Technical specifications.
- Available variations.
- Availability information, where available.
- Relevant enquiry or purchase action.

#### Existing design preservation

The new website's existing visual identity must be preserved.

Do not introduce:

- Unnecessary cards.
- Decorative gradients.
- Unrelated icons.
- New typography systems.
- Unrequested animations.
- Unnecessary page redesigns.

Focus on accurate content integration and consistency.

---

### 9. Phase Seven: Quality Assurance

After implementation, perform actual verification.

#### Data integrity

- Compare the new catalogue against the source shop.
- Verify the total number of products.
- Check for duplicate products.
- Verify every product name.
- Compare every price.
- Confirm every image belongs to the correct product.
- Check descriptions against their original pages.
- Verify categories and product variations.

#### Functionality

Test:

- Product listing.
- Product detail navigation.
- Search.
- Category filtering.
- Pagination or load-more functionality.
- Image galleries.
- Responsive layouts.
- Enquiry and purchase interactions.

#### Technical verification

Run the appropriate commands for the existing project:

- Install dependencies only when necessary.
- Run linting.
- Run relevant tests.
- Run the production build.
- Resolve errors introduced by your changes.

Do not claim successful verification unless the relevant commands have actually executed successfully.

---

### 10. Required Deliverables

At completion, provide:

**A. Updated website**
- Actual product catalogue implemented.
- Correct product images.
- Correct descriptions.
- Correct prices.
- Working product pages.

**B. Structured catalogue**
- Product data stored in the appropriate centralised location.
- Images properly organised or referenced.
- Product source URLs retained.

**C. Migration report**

Include:

| Metric | Result |
|---|---|
| Products discovered | Actual count |
| Products successfully migrated | Actual count |
| Products with verified images | Actual count |
| Products with verified descriptions | Actual count |
| Products with verified prices | Actual count |
| Products requiring manual review | Actual count |
| Duplicate products identified | Actual count |

**D. Outstanding issues**

List products with:
- Missing photographs.
- Missing descriptions.
- Conflicting prices.
- Unverified specifications.
- Unavailable source pages.

**E. Verification report**

Document:
- Files created.
- Files modified.
- Tests executed.
- Build results.
- Remaining errors.

---

### 11. Execution Instructions

Work autonomously within the available project permissions.

Follow this sequence:

**Inspect → Extract → Verify → Structure → Implement → Test → Report.**

Do not stop after producing a plan.

Do not return a list of instructions for me to execute manually.

Do not ask for confirmation after every implementation phase.

Make reasonable technical decisions based on the existing architecture.

If you encounter an obstacle, investigate available alternatives and continue with the work that can be completed safely.

If source information is unavailable, record the missing information and continue with the remaining products.

Never fabricate missing information to achieve an apparently complete catalogue.

### Definition of Done

The task is complete when the new Centrifuge Group website contains the verified products from the existing shop, with their correct photographs, descriptions, categories and prices, and the existing website functionality remains intact.

The final implementation must be running, tested, and ready for review.

**Your job is to deliver the updated website, not just explain how to build it.**