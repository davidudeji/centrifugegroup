import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { SEO } from '../../components/ui/SEO'
import { productService } from '../../services/productService'
import { useCartStore } from '../../stores/cartStore'
import { useUIStore } from '../../stores/uiStore'
import type { Product } from '../../types'
import { shopCategories } from '../../data/shopCatalog'
import { ArrowRight, Search, ShoppingBag } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { formatProductPrice } from '../../utils/productCatalog'
import { ProductShareButton } from '../../features/shop/components/ProductShareButton'

export const ShopPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [sortBy, setSortBy] = useState<string>('featured')
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [loadError, setLoadError] = useState('')

  const { addItem } = useCartStore()
  const { addToast } = useUIStore()

  useEffect(() => {
    let active = true
    productService.getProducts()
      .then((data) => {
        if (active) setProducts(data)
      })
      .catch((error: unknown) => {
        console.error('Unable to load the product catalogue:', error)
        if (active) setLoadError('The product catalogue could not be loaded. Please try again later.')
      })
      .finally(() => {
        if (active) setIsLoading(false)
      })
    return () => { active = false }
  }, [])

  const normalizeSearchTerm = (value: string) =>
    value.toLocaleLowerCase().replace(/\binventer\b/g, 'inverter')

  // Filter and sort
  const filteredProducts = products
    .filter((p) => {
      const matchesCategory =
        selectedCategory === 'all' ||
        p.categoryIds?.includes(selectedCategory) ||
        p.categoryId === selectedCategory
      const query = normalizeSearchTerm(searchQuery.trim())
      const categoryNames = (p.categoryIds ?? [p.categoryId])
        .map((id) => shopCategories.find((category) => category.id === id)?.name ?? '')
      const searchableText = normalizeSearchTerm([
        p.name,
        p.sku,
        p.shortDescription,
        p.description,
        p.categoryName ?? '',
        ...categoryNames,
      ].join(' '))
      const matchesSearch = !query || searchableText.includes(query)
      return matchesCategory && matchesSearch
    })
    .sort((a, b) => {
      if (sortBy === 'price-low' || sortBy === 'price-high') {
        if (a.priceAvailable !== b.priceAvailable) return a.priceAvailable ? -1 : 1
        return sortBy === 'price-low' ? a.price - b.price : b.price - a.price
      }
      if (sortBy === 'name') return a.name.localeCompare(b.name)
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0)
    })

  const categoriesWithCounts = shopCategories.map((category) => ({
    ...category,
    count: products.filter((product) =>
      product.categoryIds?.includes(category.id) || product.categoryId === category.id
    ).length,
  }))

  const handleAddToCart = (product: Product, e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addItem(product, 1)
    addToast({
      title: 'Added to Cart',
      description: `${product.name} has been added to your hardware cart.`,
      type: 'success',
    })
  }

  return (
    <div className="dark-page w-full text-left">
      <SEO
        title="Centrifuge Hardware Store | Inverters, UPS & Solar Systems"
        description="Industrial pure sine wave inverters, online UPS backup systems, and MPPT solar charge controllers."
      />

      {/* Header Banner */}
      <section className="dark-section-hero pb-16 pt-32 text-white sm:pb-20 sm:pt-36">
        <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-[34px] font-bold leading-[1.08] tracking-[-0.04em] text-[#F0F4FF] sm:text-[48px]">
              Technology for the way you work.
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-[#8BA4C8] sm:text-base">
              Browse products listed by Centrifuge. Contact us for current pricing where a price is not published.
            </p>
          </div>
        </div>
      </section>

      {/* Store Container */}
      <section className="dark-section-b py-10 sm:py-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          {/* Controls Bar: Search, Category Filter, and Sorting */}
          <div className="mb-8 flex flex-col gap-5 border-b border-white/[0.09] pb-6 xl:flex-row xl:items-center xl:justify-between">
            {/* Category tabs */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`dark-pill ${
                  selectedCategory === 'all'
                    ? 'is-active'
                    : ''
                }`}
              >
                All Products ({products.length})
              </button>
              {categoriesWithCounts.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`dark-pill ${
                    selectedCategory === cat.id
                      ? 'is-active'
                      : ''
                  }`}
                >
                  {cat.name} ({cat.count})
                </button>
              ))}
            </div>

            {/* Search and Sort Controls */}
            <div className="flex w-full flex-col gap-3 sm:flex-row xl:w-auto">
              <label className="relative block w-full sm:min-w-[280px] xl:w-[320px]">
                <span className="sr-only">Search products and SKUs</span>
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8BA4C8]" />
                <input
                  type="search"
                  placeholder="Search products & SKUs..."
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  className="dark-input h-10 pl-10 pr-4"
                />
              </label>

              <div className="w-full sm:w-auto">
                <label className="sr-only" htmlFor="shop-sort">Sort products</label>
                <select
                  id="shop-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="dark-select h-10 w-full py-2 sm:min-w-[190px]"
                >
                  <option value="featured">Featured First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="name">Name A-Z</option>
                </select>
              </div>
            </div>
          </div>

          <div className="mb-5 flex items-center justify-between gap-4 text-xs text-[#8BA4C8]">
            <p>{filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}</p>
            {(selectedCategory !== 'all' || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all')
                  setSearchQuery('')
                }}
                className="font-semibold text-[#FDBA74] transition-colors hover:text-white"
              >
                Clear filters
              </button>
            )}
          </div>

          {/* Product Grid */}
          {isLoading ? (
            <div className="py-20 text-center text-sm text-[#8BA4C8]" aria-live="polite">
              Loading commercial catalog...
            </div>
          ) : loadError ? (
            <div role="alert" className="dark-card space-y-3 p-8 text-center">
              <p className="text-sm font-semibold text-[#F0F4FF]">{loadError}</p>
              <Button variant="secondary" size="sm" onClick={() => window.location.reload()}>
                Reload catalogue
              </Button>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="dark-card space-y-3 p-8 py-16 text-center">
              <p className="text-base font-semibold text-[#F0F4FF]">No products found</p>
              <p className="text-sm text-[#8BA4C8]">Try clearing your search query or selecting a different category.</p>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setSelectedCategory('all')
                  setSearchQuery('')
                }}
              >
                Reset Filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
              {filteredProducts.map((prod) => (
                <Link
                  key={prod.id}
                  to={`/shop/${prod.slug}`}
                  className="dark-card group flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    {/* Image Area */}
                    <div className="relative flex h-52 items-center justify-center overflow-hidden border-b border-white/[0.08] bg-white/[0.035] p-5">
                      <img
                        src={prod.images[0]}
                        alt={prod.imageAlts?.[0] || prod.name}
                        loading="lazy"
                        className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute top-2.5 left-2.5 flex flex-col gap-1">
                        <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold ${
                          prod.availability?.toLowerCase().includes('out of stock')
                            ? 'border-red-300/20 bg-red-500/10 text-red-200'
                            : 'border-emerald-300/20 bg-emerald-500/10 text-emerald-200'
                        }`}>
                          <span className={`h-1.5 w-1.5 rounded-full ${
                            prod.availability?.toLowerCase().includes('out of stock') ? 'bg-red-400' : 'bg-emerald-400'
                          }`} aria-hidden="true" />
                          {prod.availability || 'Availability not specified'}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <div className="flex items-center justify-between gap-3 font-mono text-[11px] text-[#8BA4C8]">
                        <span>{prod.categoryName}</span>
                        {prod.sku && <span className="truncate text-right">{prod.sku}</span>}
                      </div>

                      <h3 className="mt-2 line-clamp-2 font-heading text-[15px] font-bold leading-snug text-[#F0F4FF] transition-colors group-hover:text-[#FDBA74]">
                        {prod.name}
                      </h3>

                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#8BA4C8]">
                        {prod.shortDescription || 'View product details for the full description and specifications.'}
                      </p>
                    </div>
                  </div>

                  {/* Price & Add to Cart Footer */}
                  <div className="p-5 pt-0">
                    <div className="flex items-center justify-between gap-3 border-t border-white/[0.09] pt-4">
                      <div>
                        <div className="font-heading text-base font-extrabold text-[#F0F4FF]">
                          {formatProductPrice(prod)}
                        </div>
                        {prod.compareAtPrice && (
                          <div className="font-mono text-[10px] text-[#8BA4C8] line-through">
                            {formatProductPrice({ ...prod, price: prod.compareAtPrice, priceAvailable: true })}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <ProductShareButton product={prod} variant="icon" className="border-white/10 text-[#8BA4C8] hover:text-white hover:bg-white/[0.08] hover:border-white/20" />
                        {prod.priceAvailable && prod.purchasable !== false ? (
                          <Button
                            variant="secondary"
                            size="sm"
                            className="shrink-0"
                            onClick={(e) => handleAddToCart(prod, e)}
                            leftIcon={<ShoppingBag className="h-3.5 w-3.5" />}
                          >
                            Add to Cart
                          </Button>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#FDBA74]">
                            Enquiry only <ArrowRight className="h-3 w-3" />
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
export default ShopPage
