import { useEffect } from 'react'

const DEFAULT_TITLE = 'AHR Corporation'
const DEFAULT_DESCRIPTION =
  'AHR Corporation melayani jersey custom sublimasi, seragam printing, apparel olahraga, dan kebutuhan konveksi custom untuk tim, komunitas, sekolah, dan perusahaan.'
const DEFAULT_KEYWORDS =
  'ahr corporation, jersey custom, jersey sublimasi, seragam printing, konveksi jersey, apparel olahraga, AHR Corporation'
const DEFAULT_SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://ahrcorporation.id').replace(/\/+$/, '')
const DEFAULT_OG_IMAGE = `${DEFAULT_SITE_URL}/og-preview.png`

export function buildPageTitle(pageTitle) {
  const trimmedTitle = String(pageTitle || '').trim()

  if (!trimmedTitle) return DEFAULT_TITLE
  // Jangan tambah suffix bila judul sudah berakhiran brand (mis. "| AHR", "| AHR Printing") → cegah title dobel.
  if (/\|\s*AHR(\s+[A-Za-z]+)?\s*$/.test(trimmedTitle)) return trimmedTitle
  return `${trimmedTitle} | ${DEFAULT_TITLE}`
}

function ensureMetaTag(selector, attributes) {
  let metaTag = document.querySelector(selector)

  if (!metaTag) {
    metaTag = document.createElement('meta')
    Object.entries(attributes).forEach(([key, value]) => {
      metaTag.setAttribute(key, value)
    })
    document.head.appendChild(metaTag)
  }

  return metaTag
}

function ensureLinkTag(selector, attributes) {
  let linkTag = document.querySelector(selector)

  if (!linkTag) {
    linkTag = document.createElement('link')
    Object.entries(attributes).forEach(([key, value]) => {
      linkTag.setAttribute(key, value)
    })
    document.head.appendChild(linkTag)
  }

  return linkTag
}

function clearManagedStructuredData() {
  document.querySelectorAll('script[data-managed-structured-data="true"]').forEach((element) => {
    element.remove()
  })
}

function buildCanonicalUrl(canonicalPath) {
  if (!canonicalPath) {
    return window.location.href
  }

  if (/^https?:\/\//i.test(canonicalPath)) {
    return canonicalPath
  }

  const normalizedPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`
  // Canonical trailing slash (30 Okt 2026): /profil -> /profil/ (kecuali file berekstensi / query / hash)
  const slashPath = /[?#]/.test(normalizedPath) || /\.[a-z0-9]+$/i.test(normalizedPath) || normalizedPath.endsWith('/') ? normalizedPath : `${normalizedPath}/`

  return `${DEFAULT_SITE_URL.replace(/\/+$/, '')}${slashPath}`
}

export default function useDocumentTitle(pageTitle, pageDescription = DEFAULT_DESCRIPTION, options = {}) {
  useEffect(() => {
    const {
      canonicalPath,
      image,
      imageAlt,
      keywords = DEFAULT_KEYWORDS,
      locale = 'id',
      robots = 'index, follow',
      structuredData = [],
      type = 'website',
    } = options
    const title = buildPageTitle(pageTitle)
    const description = String(pageDescription || DEFAULT_DESCRIPTION).trim()
    const canonicalUrl = buildCanonicalUrl(canonicalPath)
    const resolvedImage = image
      ? /^https?:\/\//i.test(image)
        ? image
        : `${DEFAULT_SITE_URL}${image.startsWith('/') ? image : `/${image}`}`
      : DEFAULT_OG_IMAGE
    const normalizedLocale = locale === 'en' ? 'en_US' : 'id_ID'
    const resolvedImageAlt = String(imageAlt || title || DEFAULT_TITLE).trim()

    document.title = title
    document.documentElement.lang = locale

    ensureMetaTag('meta[name="description"]', { name: 'description' }).setAttribute('content', description)
    ensureMetaTag('meta[name="keywords"]', { name: 'keywords' }).setAttribute('content', keywords)
    ensureMetaTag('meta[name="robots"]', { name: 'robots' }).setAttribute('content', robots)
    ensureMetaTag('meta[property="og:site_name"]', { property: 'og:site_name' }).setAttribute('content', DEFAULT_TITLE)
    ensureMetaTag('meta[property="og:locale"]', { property: 'og:locale' }).setAttribute('content', normalizedLocale)
    ensureMetaTag('meta[property="og:type"]', { property: 'og:type' }).setAttribute('content', type)
    ensureMetaTag('meta[property="og:title"]', { property: 'og:title' }).setAttribute('content', title)
    ensureMetaTag('meta[property="og:description"]', { property: 'og:description' }).setAttribute('content', description)
    ensureMetaTag('meta[property="og:url"]', { property: 'og:url' }).setAttribute('content', canonicalUrl)
    ensureMetaTag('meta[property="og:image"]', { property: 'og:image' }).setAttribute('content', resolvedImage)
    ensureMetaTag('meta[property="og:image:alt"]', { property: 'og:image:alt' }).setAttribute('content', resolvedImageAlt)
    ensureMetaTag('meta[name="twitter:card"]', { name: 'twitter:card' }).setAttribute('content', 'summary_large_image')
    ensureMetaTag('meta[name="twitter:title"]', { name: 'twitter:title' }).setAttribute('content', title)
    ensureMetaTag('meta[name="twitter:description"]', { name: 'twitter:description' }).setAttribute('content', description)
    ensureMetaTag('meta[name="twitter:image"]', { name: 'twitter:image' }).setAttribute('content', resolvedImage)
    ensureLinkTag('link[rel="canonical"]', { rel: 'canonical' }).setAttribute('href', canonicalUrl)

    clearManagedStructuredData()

    ;(Array.isArray(structuredData) ? structuredData : [structuredData])
      .filter(Boolean)
      .forEach((payload) => {
        const scriptTag = document.createElement('script')
        scriptTag.type = 'application/ld+json'
        scriptTag.dataset.managedStructuredData = 'true'
        scriptTag.text = JSON.stringify(payload)
        document.head.appendChild(scriptTag)
      })

    return () => {
      clearManagedStructuredData()
    }
  }, [options, pageDescription, pageTitle])
}
