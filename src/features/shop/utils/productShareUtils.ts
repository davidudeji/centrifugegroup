import type { Product } from '../../../types'

const BASE_URL = 'https://www.centrifugegroup.com'

/**
 * Returns the canonical shareable URL for a product.
 * Uses the product's slug — the same path that the router resolves.
 */
export function generateProductShareUrl(product: Product): string {
  return `${BASE_URL}/shop/${product.slug}`
}

export function generateWhatsAppLink(product: Product): string {
  const url = generateProductShareUrl(product)
  const message = `Check out this product from Centrifuge Group:\n\n${product.name}\n\n${url}`
  return `https://wa.me/?text=${encodeURIComponent(message)}`
}

export function generateFacebookLink(product: Product): string {
  const url = generateProductShareUrl(product)
  return `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`
}

export function generateXLink(product: Product): string {
  const url = generateProductShareUrl(product)
  return `https://twitter.com/intent/tweet?text=${encodeURIComponent(product.name)}&url=${encodeURIComponent(url)}`
}

export function generateEmailLink(product: Product): string {
  const url = generateProductShareUrl(product)
  const subject = product.name
  const body = `Check out this product from Centrifuge Group:\n\n${product.name}\n\n${url}`
  return `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

