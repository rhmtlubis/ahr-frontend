import { getConsentPreferences } from './consent'
import { syncMetaPixelEcommerceEvent, syncMetaPixelStandardEvent, syncStoreMetaPixelTracking } from './metaPixel'
import { syncStoreTikTokPixelTracking, trackTikTokWhatsAppClick } from './tiktokPixel'

const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID
const googleAdsId = import.meta.env.VITE_GOOGLE_ADS_ID
const MAX_PENDING_GOOGLE_ADS_CONVERSIONS = 10
const googleAdsDefaultValueIdr = Number(import.meta.env.VITE_GOOGLE_ADS_CONVERSION_DEFAULT_VALUE_IDR) || 150000
const googleAdsConversions = {
  cart_checkout_order_saved: import.meta.env.VITE_GOOGLE_ADS_CONVERSION_CART_CHECKOUT_ORDER_SAVED,
  begin_checkout: import.meta.env.VITE_GOOGLE_ADS_CONVERSION_BEGIN_CHECKOUT,
  purchase: import.meta.env.VITE_GOOGLE_ADS_CONVERSION_PURCHASE,
  product_detail_whatsapp_click: import.meta.env.VITE_GOOGLE_ADS_CONVERSION_PRODUCT_DETAIL_WHATSAPP_CLICK,
  b2b_landing_lead_submitted: import.meta.env.VITE_GOOGLE_ADS_CONVERSION_B2B_LANDING_LEAD_SUBMITTED,
}
// Konversi Google Ads "Klik WhatsApp - produk" (conversion action 7643944705, ONE_PER_CLICK).
// Label dari tag snippet action tersebut (AW-18137970539/5_pMCIGu9bwcEOvu7chD). Approve Komisaris 13 Okt 10.11.
const WHATSAPP_ADS_CONVERSION_SEND_TO = 'AW-18137970539/5_pMCIGu9bwcEOvu7chD'
const WHATSAPP_ADS_CONVERSION_DEDUPE_MS = 1000
const WHATSAPP_URL_PATTERN = /^https?:\/\/(?:wa\.me|api\.whatsapp\.com|(?:web\.)?whatsapp\.com\/send)/i
const WHATSAPP_EVENT_NAMES = new Set(['wa_click', 'product_detail_whatsapp_click', 'nav_wa_click', 'final_cta_wa_click'])
let lastWhatsAppAdsConversionAt = -Infinity
let whatsAppConversionListenersInstalled = false
let analyticsInitialized = false
const pendingGoogleAdsConversions = []
let enhancedConversionData = null

function flushPendingGoogleAdsConversions() {
  if (typeof window === 'undefined' || !window.gtag) {
    return
  }

  while (pendingGoogleAdsConversions.length > 0) {
    const { conversionLabel, params } = pendingGoogleAdsConversions.shift()
    window.gtag('event', 'conversion', buildGoogleAdsConversionParams(conversionLabel, params))
  }
}

function trackGoogleAdsConversion(conversionLabel, params = {}) {
  if (!googleAdsId || !conversionLabel || typeof window === 'undefined') {
    return
  }

  if (!window.gtag) {
    pendingGoogleAdsConversions.push({ conversionLabel, params })

    if (pendingGoogleAdsConversions.length > MAX_PENDING_GOOGLE_ADS_CONVERSIONS) {
      pendingGoogleAdsConversions.shift()
    }

    return
  }

  window.gtag('event', 'conversion', buildGoogleAdsConversionParams(conversionLabel, params))
}

function isWhatsAppEventName(name) {
  return WHATSAPP_EVENT_NAMES.has(name) || /(?:^|_)wa_click$|whatsapp_click$/.test(String(name || ''))
}

function isWhatsAppUrl(url) {
  return WHATSAPP_URL_PATTERN.test(String(url || ''))
}

// Satu-satunya titik kirim konversi "Klik WhatsApp - produk". Beberapa jalur (wa_click, listener link,
// window.open) bisa terpicu oleh klik yang sama; dedupe memastikan tepat 1 konversi per klik.
// Memakai gtag + consent mode yang sudah ada; tanpa gtag = no-op. Tidak menahan pembukaan link WA.
export function reportWhatsAppAdsConversion() {
  if (typeof window === 'undefined') {
    return false
  }

  const now = typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now()
  if (now - lastWhatsAppAdsConversionAt < WHATSAPP_ADS_CONVERSION_DEDUPE_MS) {
    return false
  }
  lastWhatsAppAdsConversionAt = now

  // TikTok Contact + ClickButton (hanya jika consent analytics + pixel AHR). Tidak menahan buka WA.
  trackTikTokWhatsAppClick({
    page_path: window.location.pathname,
    content_name: 'WhatsApp CS AHR',
  })

  if (typeof window.gtag === 'function') {
    window.gtag('event', 'conversion', {
      send_to: WHATSAPP_ADS_CONVERSION_SEND_TO,
      value: 1.0,
      currency: 'IDR',
    })
  }

  return true
}

function installWhatsAppConversionListeners() {
  if (whatsAppConversionListenersInstalled || typeof window === 'undefined' || typeof document === 'undefined') {
    return
  }
  whatsAppConversionListenersInstalled = true

  // Link <a href="wa.me/..."> di seluruh situs (termasuk hero statis di luar #root, footer, floating).
  document.addEventListener(
    'click',
    (event) => {
      const link = event.target?.closest?.('a[href]')
      if (link && isWhatsAppUrl(link.href)) {
        reportWhatsAppAdsConversion()
      }
    },
    true,
  )

  // Tombol yang membuka WA lewat window.open(...) langsung di handler klik. Pembukaan WA otomatis
  // setelah submit form (async, bukan di dalam event klik) TIDAK dihitung, supaya form tidak memicu konversi WA.
  const originalOpen = window.open
  if (typeof originalOpen === 'function') {
    window.open = function patchedOpen(url, ...rest) {
      try {
        const currentEvent = window.event
        const isDirectClick =
          currentEvent?.type === 'click' && !currentEvent.target?.closest?.('button[type="submit"], input[type="submit"]')
        if (isDirectClick && isWhatsAppUrl(url)) {
          reportWhatsAppAdsConversion()
        }
      } catch {
        // abaikan: jangan pernah menghalangi pembukaan WA
      }
      return originalOpen.call(window, url, ...rest)
    }
  }
}

function normalizeEnhancedEmail(email) {
  if (!email || typeof email !== 'string') {
    return null
  }

  const trimmed = email.trim().toLowerCase()

  return trimmed.includes('@') ? trimmed : null
}

function normalizeEnhancedPhone(phone) {
  if (!phone || typeof phone !== 'string') {
    return null
  }

  const digits = phone.replace(/\D/g, '')

  if (!digits) {
    return null
  }

  if (digits.startsWith('0')) {
    return `+62${digits.slice(1)}`
  }

  if (digits.startsWith('62')) {
    return `+${digits}`
  }

  return `+${digits}`
}

async function sha256Hex(value) {
  if (!value || typeof window === 'undefined' || !window.crypto?.subtle) {
    return null
  }

  const encoded = new TextEncoder().encode(value)
  const digest = await window.crypto.subtle.digest('SHA-256', encoded)

  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('')
}

export async function setEnhancedConversionUserData({ email, phone } = {}) {
  const normalizedEmail = normalizeEnhancedEmail(email)
  const normalizedPhone = normalizeEnhancedPhone(phone)

  if (!normalizedEmail && !normalizedPhone) {
    return
  }

  const userData = {}

  if (normalizedEmail) {
    userData.email = await sha256Hex(normalizedEmail)
  }

  if (normalizedPhone) {
    userData.phone_number = await sha256Hex(normalizedPhone)
  }

  enhancedConversionData = userData

  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('set', 'user_data', userData)
  }
}

function applyEnhancedConversionUserData() {
  if (!enhancedConversionData || typeof window === 'undefined' || !window.gtag) {
    return
  }

  window.gtag('set', 'user_data', enhancedConversionData)
}

// Landing B2B (iklan Search): file gtag.js (~360 KB untuk GA4 + Ads) tidak lagi berebut bandwidth/CPU
// dengan render pertama. Semua perintah gtag tetap masuk antrean window.dataLayer sejak awal
// (consent default, config, page_view, conversion), lalu diproses begitu script dimuat:
// pada interaksi pertama (pointerdown/keydown/scroll/touchstart) atau paling lambat 3,5 detik
// setelah event load. Halaman non-B2B tetap memuat gtag seketika seperti sebelumnya.
const B2B_GTAG_DEFER_PATTERN = /^\/(b2b|kontak-kerja-sama|vendor-jersey-b2b|konveksi-jersey-printing|pembuatan-jersey|printing-jersey|tempat-bikin-jersey|jersey-tim-komunitas|konveksi-jersey-bandung|vendor-jersey-printing-bandung|jersey-printing-jakarta|jersey-futsal-custom|jersey-sepak-bola-custom|jersey-lari-custom|jersey-basket-custom-printing|jersey-badminton-custom)(\/|$)/i
const B2B_GTAG_DEFER_MS = 3500

function appendGtagScript(script) {
  const shouldDefer =
    typeof window !== 'undefined' && B2B_GTAG_DEFER_PATTERN.test(window.location?.pathname || '')

  if (!shouldDefer) {
    document.head.appendChild(script)
    return
  }

  const interactionEvents = ['pointerdown', 'keydown', 'scroll', 'touchstart']
  let appended = false
  let timerId = null

  const append = () => {
    if (appended) {
      return
    }

    appended = true
    window.clearTimeout(timerId)
    interactionEvents.forEach((eventName) => window.removeEventListener(eventName, append, true))
    document.head.appendChild(script)
  }

  interactionEvents.forEach((eventName) =>
    window.addEventListener(eventName, append, { capture: true, once: true, passive: true }),
  )

  const startTimer = () => {
    timerId = window.setTimeout(append, B2B_GTAG_DEFER_MS)
  }

  if (document.readyState === 'complete') {
    startTimer()
  } else {
    window.addEventListener('load', startTimer, { once: true })
  }
}

export function initializeAnalytics() {
  if ((!measurementId && !googleAdsId) || typeof window === 'undefined') {
    return false
  }

  window.dataLayer = window.dataLayer || []
  window.gtag =
    window.gtag ||
    function gtag() {
      window.dataLayer.push(arguments)
    }

  const scriptDatasetKey = measurementId || googleAdsId
  const existingScript =
    document.querySelector(`script[data-google-analytics="${scriptDatasetKey}"]`) ||
    document.querySelector(`script[src*="googletagmanager.com/gtag/js?id=${scriptDatasetKey}"]`)

  if (!existingScript) {
    window.gtag('consent', 'default', {
      ad_storage: 'denied',
      analytics_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      wait_for_update: 500,
    })

    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId || googleAdsId}`
    script.dataset.googleAnalytics = scriptDatasetKey
    appendGtagScript(script)
  }

  if (analyticsInitialized) {
    return true
  }

  window.gtag('js', new Date())
  if (measurementId) {
    window.gtag('config', measurementId, {
      send_page_view: false,
    })
  }

  if (googleAdsId) {
    window.gtag('config', googleAdsId)
  }

  analyticsInitialized = true
  installWhatsAppConversionListeners()
  updateConsent(getConsentPreferences())
  applyEnhancedConversionUserData()

  return true
}

export function updateConsent(preferences = {}) {
  if (typeof window === 'undefined' || !window.gtag) {
    return
  }

  window.gtag('consent', 'update', {
    ad_storage: preferences.analytics === 'accepted' ? 'granted' : 'denied',
    analytics_storage: preferences.analytics === 'accepted' ? 'granted' : 'denied',
    ad_user_data: preferences.analytics === 'accepted' ? 'granted' : 'denied',
    ad_personalization: preferences.analytics === 'accepted' ? 'granted' : 'denied',
  })

  // Google Ads conversion pings can still be sent under Consent Mode
  // (storage denied) for modeled reporting.
  flushPendingGoogleAdsConversions()

  syncStoreMetaPixelTracking(preferences)
  syncStoreTikTokPixelTracking(preferences)
}

function buildGoogleAdsConversionParams(conversionLabel, params = {}) {
  const conversionParams = {
    send_to: `${googleAdsId}/${conversionLabel}`,
    currency: params.currency || 'IDR',
  }

  if (params.value !== undefined && params.value !== null) {
    conversionParams.value = params.value
  } else {
    conversionParams.value = googleAdsDefaultValueIdr
  }

  if (params.transaction_id) {
    conversionParams.transaction_id = params.transaction_id
  }

  return conversionParams
}

function normalizeEcommerceValue(amountMinor, currency) {
  if (!Number.isFinite(amountMinor)) {
    return null
  }

  return String(currency || 'IDR').toUpperCase() === 'USD' ? amountMinor / 100 : amountMinor
}

export function getGaClientId() {
  if (typeof document === 'undefined') {
    return ''
  }

  const match = document.cookie.match(/(?:^|; )_ga=GA\d\.\d\.([^;]+)/)

  return match?.[1] || ''
}

export function buildGa4ItemFromProduct(product, quantity = 1) {
  if (!product) {
    return null
  }

  const currency = String(product?.pricing?.currency || 'IDR').toUpperCase()
  const amountMinor =
    product?.pricing?.final_amount_minor ??
    product?.pricing?.unit_net_amount_minor ??
    product?.base_price_amount_idr

  return {
    item_id: product.slug,
    item_name: product.name,
    item_category: product.category || undefined,
    quantity: Number(quantity) || 1,
    price: normalizeEcommerceValue(amountMinor, currency) ?? undefined,
  }
}

export function trackEcommerceEvent(eventName, params = {}) {
  if (typeof window === 'undefined') {
    return
  }

  const payload = {
    currency: params.currency || 'IDR',
    ...params,
  }

  if (window.gtag) {
    window.gtag('event', eventName, payload)
  }

  if (window.dataLayer) {
    window.dataLayer.push({ event: eventName, ...payload })
  }

  syncMetaPixelEcommerceEvent(eventName, payload)
}

export function trackPurchaseConversion(context = {}) {
  if (!context?.transaction_id) {
    return
  }

  applyEnhancedConversionUserData()

  const params = {
    transaction_id: context.transaction_id,
    currency: context.currency || 'IDR',
    value: context.value ?? undefined,
    items: Array.isArray(context.items) ? context.items : undefined,
    source_page: '/payment/success',
    value_source: context.value_source || undefined,
  }

  trackEvent('purchase', params)
  trackEcommerceEvent('purchase', params)
}

export function trackEvent(name, params = {}) {
  if (typeof window === 'undefined') {
    return
  }

  if (window.gtag) {
    const conversionLabel = googleAdsConversions[name]

    if (isWhatsAppEventName(name)) {
      // Klik WA: hanya konversi "Klik WhatsApp - produk" (1x per klik), tidak pernah "Lead form B2B".
      reportWhatsAppAdsConversion()
    } else if (googleAdsId && conversionLabel) {
      trackGoogleAdsConversion(conversionLabel, params)
    }

    if (measurementId || !conversionLabel) {
      window.gtag('event', name, params)
    }
  }

  if (window.dataLayer) {
    window.dataLayer.push({ event: name, ...params })
  }

  syncMetaPixelStandardEvent(name, params)
}

export function sanitizeAnalyticsPath(pathname, search = '') {
  if (!search) {
    return pathname
  }

  const params = new URLSearchParams(search)
  ;['token', 'auth', 'needs_phone', 'password', 'code'].forEach((key) => {
    params.delete(key)
  })

  const sanitizedSearch = params.toString()

  return sanitizedSearch ? `${pathname}?${sanitizedSearch}` : pathname
}

// GA4 fix 3 Nov 2026 (approve Komisaris): page_view dikirim eksplisit sebagai event (bukan config ulang),
// dengan page_location/page_title yang benar, hanya sekali per load (route change via Enhanced Measurement). Consent Mode v2 advanced: gtag dimuat untuk semua
// pengunjung dengan default denied (ping tanpa cookie), update ke granted hanya saat accept.
let lastTrackedPagePath = null

export function trackPageView(path = sanitizeAnalyticsPath(window.location.pathname, window.location.search)) {
  if (typeof window === 'undefined' || !window.gtag || !measurementId) {
    return
  }

  // Hanya page_view awal (landing) dikirim manual. Perpindahan route SPA sudah dihitung oleh GA4
  // Enhanced Measurement "page changes based on browser history events" (aktif di stream, title sudah benar);
  // mengirim manual juga = double count (terverifikasi Playwright 3 Nov 2026).
  const pagePath = path || '/'
  if (lastTrackedPagePath !== null) {
    return
  }
  lastTrackedPagePath = pagePath

  window.gtag('event', 'page_view', {
    send_to: measurementId,
    page_location: `${window.location.origin}${pagePath.startsWith('/') ? '' : '/'}${pagePath}`,
    page_path: pagePath,
    page_title: document.title,
  })
}

export function initializeAnalyticsAndTrackCurrentPage(
  path = sanitizeAnalyticsPath(window.location.pathname, window.location.search),
) {
  if (!initializeAnalytics()) {
    return false
  }

  updateConsent(getConsentPreferences())
  trackPageView(path)

  return true
}
