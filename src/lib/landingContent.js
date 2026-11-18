import { normalizeCategoryHref } from './categorySeo.js'
import {
  filterB2cNavGroups,
  filterB2cStoreLinks,
  getStoreBrandName,
  isB2cOnlyStore,
  isCssStore,
} from './storeConfig.js'
import { CSS_WHATSAPP_NUMBER } from './cssStoreConfig.js'

const localeDefaults = {
  id: {
    brand: {
      name: 'AHR',
      lockup: 'CV AHR Printing',
      tagline: '',
      whatsapp_number: '6287711868290',
      response_time: '',
    },
  },
  en: {
    brand: {
      name: 'AHR',
      lockup: 'CV AHR Printing',
      tagline: '',
      whatsapp_number: '6287711868290',
      response_time: '',
    },
  },
}

function getArticleLinkLabel(locale) {
  return locale === 'en' ? 'Articles' : 'Artikel'
}

function prefixHashHref(href, hashPrefix) {
  if (!href || !hashPrefix || !href.startsWith('#')) {
    return normalizeCategoryHref(href)
  }

  return `${hashPrefix}${href}`
}

function normalizeLinks(links = [], hashPrefix = '') {
  return links
    .filter((link) => typeof link === 'string' || (link?.label && link?.href))
    .map((link) =>
      typeof link === 'string'
        ? { label: link, href: hashPrefix ? `${hashPrefix}#products` : '#products' }
        : { label: link.label, href: prefixHashHref(link.href, hashPrefix) || '#' },
    )
}

function normalizeFooterGroups(groups = [], hashPrefix = '') {
  return groups
    .filter((group) => group?.title)
    .map((group) => ({
      ...group,
      links: normalizeLinks(group.links, hashPrefix),
    }))
}

function appendArticleShortcut(links = [], locale = 'id') {
  const hasArticleLink = links.some((link) => String(link?.href || '').includes('/artikel'))

  if (hasArticleLink) {
    return links
  }

  return [...links, { label: getArticleLinkLabel(locale), href: '/artikel' }]
}

function appendArticleFooterGroup(groups = [], locale = 'id') {
  const alreadyHasArticleGroup = groups.some((group) =>
    String(group?.title || '').toLowerCase().includes(locale === 'en' ? 'article' : 'artikel'),
  )

  if (alreadyHasArticleGroup) {
    return groups
  }

  return [
    ...groups,
    {
      title: getArticleLinkLabel(locale),
      links: [{ label: getArticleLinkLabel(locale), href: '/artikel' }],
    },
  ]
}

// Tautan internal ke LP SEO organik (approve Komisaris 29 Okt 2026; dilengkapi jenis jersey 18 Nov 2026).
const SPORT_TYPE_LINKS = [
  { label: 'Konveksi Jersey Printing', href: '/konveksi-jersey-printing/' },
  { label: 'Jersey Futsal Custom', href: '/jersey-futsal-custom/' },
  { label: 'Jersey Sepak Bola Custom', href: '/jersey-sepak-bola-custom/' },
  { label: 'Jersey Basket Custom', href: '/jersey-basket-custom-printing/' },
  { label: 'Jersey Lari Custom', href: '/jersey-lari-custom/' },
  { label: 'Jersey Badminton Custom', href: '/jersey-badminton-custom/' },
]

function upsertLinks(existing = [], extras = []) {
  const seen = new Set(existing.map((link) => String(link?.href || '')))
  const next = [...existing]
  for (const link of extras) {
    if (!link?.href || seen.has(link.href)) continue
    seen.add(link.href)
    next.push(link)
  }
  return next
}

function appendSportLandingFooterGroup(groups = []) {
  if (isCssStore()) {
    return groups
  }
  let found = false
  const next = groups.map((group) => {
    const links = group.links || []
    const isSportGroup = links.some((link) =>
      /jersey-(futsal|lari|basket|sepak-bola|badminton)-custom/.test(String(link?.href || '')),
    )
    if (!isSportGroup) return group
    found = true
    return { ...group, links: upsertLinks(links, SPORT_TYPE_LINKS) }
  })
  if (found) return next
  return [
    ...groups,
    {
      title: 'Jersey Custom',
      links: SPORT_TYPE_LINKS,
    },
  ]
}

function appendSportTypeNavColumn(groups = []) {
  if (isCssStore()) return groups
  return groups.map((group) => {
    if (group.id !== 'custom-jersey') return group
    const typeLinks = SPORT_TYPE_LINKS.filter((link) => link.href !== '/konveksi-jersey-printing/')
    let upserted = false
    const columns = (group.columns || []).map((column) => {
      const hasType = (column.links || []).some((link) =>
        /jersey-(futsal|lari|basket|sepak-bola|badminton)-custom/.test(String(link?.href || '')),
      )
      if (!hasType) return column
      upserted = true
      return { ...column, links: upsertLinks(column.links || [], typeLinks) }
    })
    if (upserted) return { ...group, columns }
    if ((group.columns || []).some((column) => (column.links || []).some((link) => String(link?.href || '').includes('jersey-sepak-bola-custom')))) {
      return group
    }
    return {
      ...group,
      columns: [...(group.columns || []), { title: 'Jenis Jersey', links: typeLinks }],
    }
  })
}

function appendInternationalShippingFooterLink(groups = [], locale = 'id') {
  if (isCssStore()) {
    return groups
  }

  const href = locale === 'en' ? '/international-shipping' : '/pengiriman-internasional'
  const label = locale === 'en' ? 'International Shipping' : 'Pengiriman Internasional'
  const infoKeywords = locale === 'en' ? ['information', 'info', 'legal'] : ['informasi', 'info', 'legal']
  const hasLink = groups.some((group) =>
    (group.links || []).some((link) => {
      const linkHref = String(link?.href || '')
      return linkHref.includes('pengiriman-internasional') || linkHref.includes('international-shipping')
    }),
  )

  if (hasLink) {
    return groups
  }

  const infoGroupIndex = groups.findIndex((group) =>
    infoKeywords.some((keyword) => String(group?.title || '').toLowerCase().includes(keyword)),
  )

  if (infoGroupIndex >= 0) {
    const group = groups[infoGroupIndex]

    return groups.map((entry, index) =>
      index === infoGroupIndex
        ? {
            ...entry,
            links: [...(group.links || []), { label, href }],
          }
        : entry,
    )
  }

  return [
    ...groups,
    {
      title: locale === 'en' ? 'Information' : 'Informasi',
      links: [{ label, href }],
    },
  ]
}

function normalizeNavGroups(groups = [], hashPrefix = '') {
  return groups
    .filter((group) => group?.id && group?.label)
    .map((group) => ({
      ...group,
      columns: Array.isArray(group.columns)
        ? group.columns.map((column) => ({
            ...column,
            links: normalizeLinks(column.links, hashPrefix),
          }))
        : [],
      feature: group.feature || { title: '', body: '' },
    }))
}

export function normalizeCompanyProfile(profile = {}) {
  return {
    about: '',
    history: '',
    commitment: '',
    reasons: Array.isArray(profile.reasons) ? profile.reasons : [],
    vision: '',
    missions: Array.isArray(profile.missions) ? profile.missions : [],
    ...profile,
    address: {
      label: '',
      line: '',
      mapUrl: '#contact',
      ...(profile.address || {}),
    },
  }
}

export function getLandingChromeContent(payload = {}, options = {}) {
  const { hashPrefix = '', locale = 'id' } = options
  const defaults = localeDefaults[locale] || localeDefaults.id
  const normalizedUtilityLinks = filterB2cStoreLinks(
    normalizeLinks(
      Array.isArray(payload.utility_links) && payload.utility_links.length > 0 ? payload.utility_links : [],
      hashPrefix,
    ),
  )
  const normalizedFooterGroups =
    Array.isArray(payload.footer_groups) && payload.footer_groups.length > 0
      ? normalizeFooterGroups(payload.footer_groups, hashPrefix).map((group) => ({
          ...group,
          links: filterB2cStoreLinks(group.links),
        }))
      : []

  const brandDefaults = {
    ...defaults.brand,
    ...(isCssStore()
      ? {
          name: getStoreBrandName(),
          lockup: getStoreBrandName(),
          tagline: isB2cOnlyStore()
            ? 'Streetwear & apparel fantasy — pesan online di CS Studio.'
            : defaults.brand.tagline,
          whatsapp_number: CSS_WHATSAPP_NUMBER,
        }
      : {}),
  }

  return {
    brand: {
      ...brandDefaults,
      ...(payload.brand || {}),
      ...(isCssStore()
        ? {
            name: getStoreBrandName(),
            lockup: getStoreBrandName(),
            whatsapp_number: CSS_WHATSAPP_NUMBER,
          }
        : {}),
    },
    utilityLinks: isCssStore()
      ? []
      : appendArticleShortcut(normalizedUtilityLinks, locale),
    footerGroups: appendSportLandingFooterGroup(
      appendInternationalShippingFooterLink(appendArticleFooterGroup(normalizedFooterGroups, locale), locale),
    ),
    navGroups: isCssStore()
      ? []
      : Array.isArray(payload.nav_groups) && payload.nav_groups.length > 0
        ? appendSportTypeNavColumn(filterB2cNavGroups(normalizeNavGroups(payload.nav_groups, hashPrefix)))
        : [],
    utilityMessage: isCssStore() ? '' : payload.utility_message || '',
    ticker: isCssStore() ? '' : payload.ticker || '',
    companyProfile: normalizeCompanyProfile(payload.company_profile || {}),
    decorativeMedia: payload.decorative_media || {},
    sectionContent: payload.section_content || {},
    qualityHighlights:
      Array.isArray(payload.quality_highlights) && payload.quality_highlights.length > 0
        ? payload.quality_highlights
        : [],
    footerBottomText: payload.footer_bottom_text || '',
  }
}

export const defaultBrand = localeDefaults.id.brand
export const defaultFooterBottomText = ''
export const defaultQualityHighlights = []
export const defaultSectionContent = {}
