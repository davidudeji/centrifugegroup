import React, { useEffect } from 'react'

export interface SEOProps {
  title: string
  description?: string
  /** Absolute URL of the primary image (used for OG and Twitter cards) */
  image?: string
  /** OG type — defaults to 'website'; use 'product' for product pages */
  type?: string
}

export const SEO: React.FC<SEOProps> = ({
  title,
  description = 'Centrifuge Group designs and delivers enterprise software, healthcare platforms, logistics systems, and digital solutions that solve complex operational problems.',
  image,
  type = 'website',
}) => {
  useEffect(() => {
    const fullTitle = title.includes('Centrifuge')
      ? title
      : `${title} | Centrifuge Group`
    document.title = fullTitle

    const metaDescription = document.querySelector('meta[name="description"]')
    if (metaDescription) {
      metaDescription.setAttribute('content', description)
    }

    const canonicalUrl = `https://www.centrifugegroup.com${window.location.pathname}`
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = canonicalUrl

    // Helper: set or create a meta tag by property (og:*) or name (twitter:*)
    const setMeta = (attr: 'property' | 'name', key: string, content: string) => {
      let meta = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
      if (!meta) {
        meta = document.createElement('meta')
        meta.setAttribute(attr, key)
        document.head.appendChild(meta)
      }
      meta.content = content
    }

    // Open Graph
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', canonicalUrl)
    setMeta('property', 'og:type', type)
    setMeta('property', 'og:site_name', 'Centrifuge Group')
    if (image) setMeta('property', 'og:image', image)

    // Twitter / X Cards
    setMeta('name', 'twitter:card', image ? 'summary_large_image' : 'summary')
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', description)
    if (image) setMeta('name', 'twitter:image', image)
  }, [title, description, image, type])

  return null
}
