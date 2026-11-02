import type { Product } from '../types'

const allowedTags = new Set([
  'A', 'B', 'BLOCKQUOTE', 'BR', 'DD', 'DIV', 'DL', 'DT', 'EM', 'H1', 'H2',
  'H3', 'H4', 'H5', 'H6', 'HR', 'I', 'IMG', 'LI', 'OL', 'P', 'SPAN',
  'STRONG', 'SUB', 'SUP', 'TABLE', 'TBODY', 'TD', 'TFOOT', 'TH', 'THEAD',
  'TR', 'U', 'UL',
])

function isSafeUrl(value: string): boolean {
  try {
    const url = new URL(value, window.location.origin)
    return url.protocol === 'https:' || url.protocol === 'http:'
  } catch {
    return false
  }
}

export function formatProductPrice(product: Product): string {
  if (!product.priceAvailable || product.price <= 0) return 'Contact for price'
  return formatCatalogAmount(product.price, product.currency ?? 'NGN')
}

export function formatCatalogAmount(amount: number, currency = 'NGN'): string {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
  }).format(amount)
}

export function sanitizeProductDescription(html: string): string {
  if (typeof DOMParser === 'undefined') {
    return html.replace(/[&<>"']/g, (character) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    })[character] ?? character)
  }

  const parsed = new DOMParser().parseFromString(html, 'text/html')
  const elements = Array.from(parsed.body.querySelectorAll('*'))

  elements.forEach((element) => {
    if (!allowedTags.has(element.tagName)) {
      element.remove()
      return
    }

    Array.from(element.attributes).forEach((attribute) => {
      const name = attribute.name.toLowerCase()
      if (element.tagName === 'A' && name === 'href' && isSafeUrl(attribute.value)) return
      if (element.tagName === 'A' && name === 'title') return
      if (element.tagName === 'IMG' && name === 'src' && isSafeUrl(attribute.value)) return
      if (element.tagName === 'IMG' && ['alt', 'title', 'width', 'height'].includes(name)) return
      element.removeAttribute(attribute.name)
    })

    if (element.tagName === 'A' && element.hasAttribute('href')) {
      element.setAttribute('rel', 'noopener noreferrer')
    }
  })

  return parsed.body.innerHTML
}
