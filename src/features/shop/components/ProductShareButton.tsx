import React from 'react'
import { Share2 } from 'lucide-react'
import type { Product } from '../../../types'
import { useProductShare } from '../hooks/useProductShare'
import { ProductShareDialog } from './ProductShareDialog'

interface ProductShareButtonProps {
  product: Product
  /**
   * 'full'  — icon + "Share" label (default, for detail pages)
   * 'icon'  — icon only (for product cards, with tooltip)
   */
  variant?: 'full' | 'icon'
  className?: string
}

export const ProductShareButton: React.FC<ProductShareButtonProps> = ({
  product,
  variant = 'full',
  className = '',
}) => {
  const { isShareDialogOpen, isCopied, handleShare, handleCopyLink, closeShareDialog } =
    useProductShare(product)

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    handleShare()
  }

  return (
    <>
      {variant === 'full' ? (
        <button
          onClick={handleClick}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-[8px] border border-[#E2E8F0] text-xs font-semibold text-[#64748B] hover:text-[#0756A5] hover:border-[#0756A5]/40 hover:bg-[#EAF3FC] transition-all duration-200 ${className}`}
          aria-label={`Share ${product.name}`}
        >
          <Share2 className="h-4 w-4" />
          <span>Share</span>
        </button>
      ) : (
        <button
          onClick={handleClick}
          className={`group relative p-2 rounded-[8px] border border-[#E2E8F0] text-[#64748B] hover:text-[#0756A5] hover:border-[#0756A5]/40 hover:bg-[#EAF3FC] transition-all duration-200 ${className}`}
          aria-label={`Share ${product.name}`}
          title={`Share ${product.name}`}
        >
          <Share2 className="h-4 w-4" />
          {/* Tooltip */}
          <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#1A1A1A] px-2 py-1 text-[10px] font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity duration-150">
            Share
          </span>
        </button>
      )}

      <ProductShareDialog
        product={product}
        isOpen={isShareDialogOpen}
        onClose={closeShareDialog}
        isCopied={isCopied}
        onCopyLink={handleCopyLink}
      />
    </>
  )
}

export default ProductShareButton

