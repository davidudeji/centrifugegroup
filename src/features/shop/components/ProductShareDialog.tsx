import React, { useRef, useEffect } from 'react'
import { X, Copy, Check, MessageCircle, Mail, Link2 } from 'lucide-react'
import type { Product } from '../../../types'
import { productShareService } from '../services/productShareService'
import { formatProductPrice } from '../../../utils/productCatalog'

// Minimal inline SVG brand icons (no lucide dependency for Facebook/X)
const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
)

const XIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
)

interface ProductShareDialogProps {
  product: Product
  isOpen: boolean
  onClose: () => void
  isCopied: boolean
  onCopyLink: () => void
}

export const ProductShareDialog: React.FC<ProductShareDialogProps> = ({
  product,
  isOpen,
  onClose,
  isCopied,
  onCopyLink,
}) => {
  const dialogRef = useRef<HTMLDivElement>(null)
  const shareUrl = productShareService.generateProductShareUrl(product)

  // Escape key & lock body scroll
  useEffect(() => {
    if (!isOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose()
  }

  const openExternal = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const socialOptions = [
    {
      label: 'WhatsApp',
      icon: <MessageCircle className="h-5 w-5" />,
      color: 'bg-[#25D366] hover:bg-[#1ebe59] text-white',
      onClick: () => openExternal(productShareService.generateWhatsAppLink(product)),
    },
    {
      label: 'Facebook',
      icon: <FacebookIcon />,
      color: 'bg-[#1877F2] hover:bg-[#166fe5] text-white',
      onClick: () => openExternal(productShareService.generateFacebookLink(product)),
    },
    {
      label: 'X (Twitter)',
      icon: <XIcon />,
      color: 'bg-[#000000] hover:bg-[#1a1a1a] text-white',
      onClick: () => openExternal(productShareService.generateXLink(product)),
    },
    {
      label: 'Email',
      icon: <Mail className="h-5 w-5" />,
      color: 'bg-[#0756A5] hover:bg-[#073B70] text-white',
      onClick: () => { window.location.href = productShareService.generateEmailLink(product) },
    },
  ]

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-dialog-title"
      onClick={handleBackdropClick}
    >
      {/* Backdrop */}
      <div className="fixed inset-0 bg-[#0F2C59]/50 backdrop-blur-sm" aria-hidden="true" />

      {/* Dialog Panel */}
      <div
        ref={dialogRef}
        className="relative w-full max-w-md bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl z-10 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between px-6 pt-6 pb-4 border-b border-[#E2E8F0]">
          <div>
            <h2 id="share-dialog-title" className="text-lg font-bold text-[#1A1A1A]">
              Share this product
            </h2>
            <p className="text-xs text-[#64748B] mt-0.5">Let others discover this product.</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#64748B] hover:text-[#1A1A1A] hover:bg-[#F1F5F9] transition-colors"
            aria-label="Close share dialog"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Product Preview */}
        <div className="px-6 py-4 flex items-center gap-4 bg-[#F5F7FA] border-b border-[#E2E8F0]">
          <div className="h-16 w-16 shrink-0 rounded-xl bg-white border border-[#E2E8F0] flex items-center justify-center overflow-hidden">
            <img
              src={product.images[0]}
              alt={product.name}
              className="h-full w-full object-contain p-1"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = 'none'
              }}
            />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-[#1A1A1A] line-clamp-2 leading-snug">
              {product.name}
            </p>
            <p className="text-xs font-semibold text-[#0756A5] mt-1">
              {formatProductPrice(product)}
            </p>
          </div>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-5">
          {/* URL + Copy */}
          <div>
            <p className="text-xs font-semibold text-[#64748B] mb-2 uppercase tracking-wide">
              Product Link
            </p>
            <div className="flex items-center gap-2">
              <div className="flex-1 flex items-center gap-2 bg-[#F5F7FA] border border-[#E2E8F0] rounded-xl px-3 py-2.5 overflow-hidden">
                <Link2 className="h-3.5 w-3.5 text-[#64748B] shrink-0" aria-hidden="true" />
                <input
                  type="text"
                  value={shareUrl}
                  readOnly
                  className="flex-1 bg-transparent text-xs text-[#1A1A1A] font-mono truncate outline-none select-all"
                  aria-label="Product URL"
                  onClick={(e) => (e.target as HTMLInputElement).select()}
                />
              </div>
              <button
                onClick={onCopyLink}
                className={`shrink-0 flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                  isCopied
                    ? 'bg-[#10B981] text-white'
                    : 'bg-[#0756A5] text-white hover:bg-[#073B70]'
                }`}
                aria-label={isCopied ? 'Link copied' : 'Copy link'}
              >
                {isCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Social options */}
          <div>
            <p className="text-xs font-semibold text-[#64748B] mb-3 uppercase tracking-wide">
              Share via
            </p>
            <div className="grid grid-cols-4 gap-3">
              {socialOptions.map(({ label, icon, color, onClick }) => (
                <button
                  key={label}
                  onClick={onClick}
                  className={`flex flex-col items-center gap-1.5 py-3 rounded-xl text-[10px] font-semibold transition-all duration-200 hover:-translate-y-0.5 active:scale-95 ${color}`}
                  aria-label={`Share on ${label}`}
                >
                  {icon}
                  <span className="leading-none">{label.split(' ')[0]}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductShareDialog
