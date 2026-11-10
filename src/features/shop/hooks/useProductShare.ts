import { useState, useCallback } from 'react'
import type { Product } from '../../../types'
import { productShareService } from '../services/productShareService'
import { useUIStore } from '../../../stores/uiStore'

export function useProductShare(product: Product) {
  const { addToast } = useUIStore()
  const [isShareDialogOpen, setIsShareDialogOpen] = useState(false)
  const [isCopied, setIsCopied] = useState(false)

  const handleShare = useCallback(async () => {
    // Try native share sheet first
    const nativeShareUsed = await productShareService.shareProduct(product)
    if (!nativeShareUsed) {
      // Fall back to our custom share dialog
      setIsShareDialogOpen(true)
    }
  }, [product])

  const handleCopyLink = useCallback(async () => {
    const success = await productShareService.copyProductLink(product)
    if (success) {
      setIsCopied(true)
      addToast({
        title: 'Link Copied',
        description: 'Product link copied successfully.',
        type: 'success',
      })
      setTimeout(() => setIsCopied(false), 2500)
    } else {
      addToast({
        title: 'Copy Failed',
        description: 'Unable to copy the link. Please copy it manually.',
        type: 'error',
      })
    }
  }, [product, addToast])

  const closeShareDialog = useCallback(() => setIsShareDialogOpen(false), [])

  return {
    isShareDialogOpen,
    isCopied,
    handleShare,
    handleCopyLink,
    closeShareDialog,
  }
}

