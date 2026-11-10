import type { Product } from '../../../types'
import {
  generateProductShareUrl,
  generateWhatsAppLink,
  generateFacebookLink,
  generateXLink,
  generateEmailLink,
} from '../utils/productShareUtils'

export const productShareService = {
  /**
   * Attempts the native Web Share API first; returns true if it was used,
   * false if the caller should open the custom share dialog instead.
   */
  async shareProduct(product: Product): Promise<boolean> {
    const url = generateProductShareUrl(product)
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: `Check out ${product.name} at Centrifuge Group.`,
          url,
        })
        return true
      } catch (err) {
        // User cancelled or share failed — fall through to dialog
        if ((err as DOMException)?.name !== 'AbortError') {
          console.warn('Web Share API error:', err)
        }
        return false
      }
    }
    return false
  },

  /**
   * Copies the canonical product URL to clipboard.
   * Returns true on success, false on failure.
   */
  async copyProductLink(product: Product): Promise<boolean> {
    const url = generateProductShareUrl(product)
    // Modern Clipboard API
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(url)
        return true
      } catch (err) {
        console.warn('Clipboard API failed, falling back:', err)
      }
    }
    // Fallback for older browsers
    try {
      const textarea = document.createElement('textarea')
      textarea.value = url
      textarea.setAttribute('readonly', '')
      textarea.style.cssText = 'position:fixed;left:-9999px;top:-9999px'
      document.body.appendChild(textarea)
      textarea.focus()
      textarea.select()
      const success = document.execCommand('copy')
      document.body.removeChild(textarea)
      return success
    } catch (err) {
      console.error('Copy fallback failed:', err)
      return false
    }
  },

  generateWhatsAppLink,
  generateFacebookLink,
  generateXLink,
  generateEmailLink,
  generateProductShareUrl,
}

