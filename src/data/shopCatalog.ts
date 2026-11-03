import rawProducts from './centrifugeShopProducts.json'
import rawCategories from './centrifugeShopCategories.json'
import type { Category, Product } from '../types'

interface SourceImage {
  src: string
  name: string
  alt: string
}

interface SourceCategory {
  id: number
  name: string
  slug: string
  link: string
}

interface SourceProduct {
  id: number
  name: string
  slug: string
  sourceUrl: string
  sku: string
  shortDescription: string
  description: string
  priceMinor: number
  regularPriceMinor: number
  salePriceMinor: number
  currency: string
  currencyMinorUnit: number
  images: SourceImage[]
  categories: SourceCategory[]
  attributes: { name: string; terms: string[] }[]
  variations: { id: number; attributes: unknown[] }[]
  brands: string[]
  isPurchasable: boolean
  isInStock: boolean
  isOnBackorder: boolean
  stockAvailability: string
  lowStockRemaining: number | null
  weight: string
  dimensions: string
  productType: string
  hasOptions: boolean
  verifiedAt: string
}

interface SourceCategoryRecord {
  id: number
  name: string
  slug: string
  description: string
  count: number
  sourceUrl: string
}

function getPlainText(html: string): string {
  if (typeof DOMParser === 'undefined') {
    return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
  }
  return new DOMParser().parseFromString(html, 'text/html').body.textContent?.replace(/\s+/g, ' ').trim() ?? ''
}

function getDescriptionExcerpt(product: SourceProduct): string {
  const text = getPlainText(product.shortDescription || product.description)
  if (product.shortDescription || text.length <= 200) return text
  return `${text.slice(0, 200).trimEnd()}…`
}

function extractSpecifications(html: string): Record<string, string> {
  if (typeof DOMParser === 'undefined') return {}
  const document = new DOMParser().parseFromString(html, 'text/html')
  const specifications: Record<string, string> = {}

  document.querySelectorAll('tr').forEach((row) => {
    const cells = Array.from(row.querySelectorAll('th, td'))
    if (cells.length < 2) return
    const label = cells[0].textContent?.trim()
    const value = cells.slice(1).map((cell) => cell.textContent?.trim()).filter(Boolean).join(' ')
    if (label && value) specifications[label] = value
  })

  document.querySelectorAll('li').forEach((item) => {
    const text = item.textContent?.trim() ?? ''
    const separator = text.indexOf(':')
    if (separator <= 0) return
    const label = text.slice(0, separator).trim()
    const value = text.slice(separator + 1).trim()
    if (label && value && !specifications[label]) specifications[label] = value
  })

  return specifications
}

const sourceProducts = rawProducts as SourceProduct[]
const sourceCategories = rawCategories as SourceCategoryRecord[]

const inverterCategoryIds = new Set(['37', '39'])

export function normalizeShopCategoryId(id: string): string {
  return inverterCategoryIds.has(id) ? '37' : id
}

function normalizeShopCategoryName(name: string | undefined): string {
  return name?.trim().toLowerCase() === 'inventer' || name?.trim().toLowerCase() === 'inverter'
    ? 'Inverter'
    : name ?? 'Uncategorized'
}

export const shopProducts: Product[] = sourceProducts.map((source) => {
  const primaryCategory = source.categories[0]
  const primaryCategoryId = primaryCategory ? normalizeShopCategoryId(String(primaryCategory.id)) : 'uncategorized'
  const divisor = 10 ** source.currencyMinorUnit
  const price = source.priceMinor / divisor
  const regularPrice = source.regularPriceMinor / divisor
  const specifications = extractSpecifications(source.description)
  source.attributes.forEach((attribute) => {
    if (attribute.terms.length > 0) {
      specifications[attribute.name] = attribute.terms.join(', ')
    }
  })

  return {
    id: `prod-${source.id}`,
    name: source.name,
    slug: source.slug,
    description: source.description,
    shortDescription: getDescriptionExcerpt(source),
    sku: source.sku,
    price,
    priceAvailable: source.priceMinor > 0,
    purchasable: source.isPurchasable && source.isInStock,
    currency: source.currency === 'NGN' ? 'NGN' : undefined,
    compareAtPrice: source.priceMinor > 0 && regularPrice > price ? regularPrice : undefined,
    categoryId: primaryCategoryId,
    categoryIds: [...new Set(source.categories.map((category) => normalizeShopCategoryId(String(category.id))))],
    categoryName: normalizeShopCategoryName(primaryCategory?.name),
    brand: source.brands[0] ?? specifications.Brand ?? '',
    images: source.images.map((image) => image.src).filter(Boolean),
    imageAlts: source.images.map((image) => image.alt),
    stockQuantity: source.lowStockRemaining ?? 0,
    stockQuantityKnown: false,
    lowStockThreshold: 0,
    availability: source.stockAvailability || (
      source.isOnBackorder ? 'Available on backorder' : source.isInStock ? 'In stock' : 'Out of stock'
    ),
    weight: source.weight && source.weight !== 'N/A' ? source.weight : undefined,
    dimensions: source.dimensions && source.dimensions !== 'N/A' ? source.dimensions : undefined,
    status: 'active',
    featured: false,
    specifications,
    sourceUrl: source.sourceUrl,
    sourceVerifiedAt: source.verifiedAt,
    createdAt: source.verifiedAt,
    updatedAt: source.verifiedAt,
  }
})

export const shopCategories: Category[] = sourceCategories
  .filter((category) => category.id !== 39)
  .map((category) => {
    const isInverterCategory = inverterCategoryIds.has(String(category.id))
    return {
      id: normalizeShopCategoryId(String(category.id)),
      name: normalizeShopCategoryName(category.name),
      slug: isInverterCategory ? 'inverter' : category.slug,
      description: category.description,
      productCount: isInverterCategory
        ? sourceProducts.filter((product) =>
          product.categories.some((item) => inverterCategoryIds.has(String(item.id))),
        ).length
        : category.count,
      createdAt: sourceProducts[0]?.verifiedAt ?? '',
    }
  })
