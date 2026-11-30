import { getConsentPreferences } from './consent'
import { isCssStore } from './storeConfig'

// TikTok Pixel HANYA untuk toko AHR (ahrcorporation.id), tidak pernah untuk CSS/albaaits.id.
// Dimuat setelah consent kategori "analytics", pola yang sama dengan Meta Pixel / GA4 Consent Mode.
const TIKTOK_PIXEL_SCRIPT = 'https://analytics.tiktok.com/i18n/pixel/events.js'
const TIKTOK_COOKIE_NAMES = ['_ttp', '_tt_enable_cookie', 'ttcsid']
let pixelLoaded = false
let pixelRevoked = false
let lastPageKey = null

export function hasTikTokPixelConsent(preferences = getConsentPreferences()) {
  return preferences?.analytics === 'accepted'
}

export function getAhrTikTokPixelCode() {
  if (isCssStore()) {
    return ''
  }

  return String(import.meta.env.VITE_TIKTOK_PIXEL_AHR_ID || '').trim()
}

function currentPageKey() {
  return `${window.location.pathname}${window.location.search}`
}

function clearTikTokCookies() {
  if (typeof document === 'undefined') {
    return
  }

  const host = window.location.hostname
  const domains = ['', host, `.${host.replace(/^www\./, '')}`]
  const names = [...TIKTOK_COOKIE_NAMES]
  const pixelCode = getAhrTikTokPixelCode()

  if (pixelCode) {
    names.push(`ttcsid_${pixelCode}`)
  }

  document.cookie.split(';').forEach((part) => {
    const name = part.trim().split('=')[0]
    if (name && (name.startsWith('ttcsid') || name.startsWith('_tt'))) {
      names.push(name)
    }
  })

  Array.from(new Set(names)).forEach((name) => {
    domains.forEach((domain) => {
      document.cookie = `${name}=; path=/; max-age=0${domain ? `; domain=${domain}` : ''}`
    })
  })
}

export function revokeTikTokPixel() {
  if (typeof window === 'undefined') {
    return
  }

  if (typeof window.ttq === 'function' && pixelLoaded && !pixelRevoked) {
    try {
      window.ttq.disableCookie?.()
      window.ttq.revokeConsent?.()
    } catch {
      // no-op: pencabutan consent tidak boleh mengganggu halaman
    }
    pixelRevoked = true
    lastPageKey = null
  }

  clearTikTokCookies()
}

function loadTikTokPixelScript(pixelCode) {
  if (window.ttq) {
    return
  }

  /* eslint-disable */
  ;(function (w, d, t) {
    w.TiktokAnalyticsObject = t
    var ttq = (w[t] = w[t] || [])
    ttq.methods = [
      'page',
      'track',
      'identify',
      'instances',
      'debug',
      'on',
      'off',
      'once',
      'ready',
      'alias',
      'group',
      'enableCookie',
      'disableCookie',
      'holdConsent',
      'revokeConsent',
      'grantConsent',
    ]
    ttq.setAndDefer = function (target, method) {
      target[method] = function () {
        target.push([method].concat(Array.prototype.slice.call(arguments, 0)))
      }
    }
    for (var i = 0; i < ttq.methods.length; i++) {
      ttq.setAndDefer(ttq, ttq.methods[i])
    }
    ttq.instance = function (id) {
      var inst = ttq._i[id] || []
      for (var n = 0; n < ttq.methods.length; n++) {
        ttq.setAndDefer(inst, ttq.methods[n])
      }
      return inst
    }
    ttq.load = function (e, n) {
      var i = TIKTOK_PIXEL_SCRIPT
      ttq._i = ttq._i || {}
      ttq._i[e] = []
      ttq._i[e]._u = i
      ttq._t = ttq._t || {}
      ttq._t[e] = +new Date()
      ttq._o = ttq._o || {}
      ttq._o[e] = n || {}
      var script = document.createElement('script')
      script.type = 'text/javascript'
      script.async = true
      script.src = i + '?sdkid=' + e + '&lib=' + t
      var first = document.getElementsByTagName('script')[0]
      first.parentNode.insertBefore(script, first)
    }
  })(window, document, 'ttq')
  /* eslint-enable */

  window.ttq.load(pixelCode)
  window.ttq.page()
}

export function initializeTikTokPixel() {
  if (typeof window === 'undefined') {
    return false
  }

  const pixelCode = getAhrTikTokPixelCode()
  if (!pixelCode) {
    return false
  }

  if (!hasTikTokPixelConsent()) {
    return false
  }

  if (pixelLoaded) {
    return false
  }

  loadTikTokPixelScript(pixelCode)

  if (pixelRevoked && typeof window.ttq?.grantConsent === 'function') {
    window.ttq.grantConsent()
    window.ttq.enableCookie?.()
    pixelRevoked = false
  }

  pixelLoaded = true
  lastPageKey = currentPageKey()

  return true
}

function ensureTikTokPixelReady() {
  if (!getAhrTikTokPixelCode() || typeof window === 'undefined' || !hasTikTokPixelConsent()) {
    return false
  }

  initializeTikTokPixel()

  return Boolean(window.ttq)
}

export function trackTikTokPixelEvent(eventName, params = {}) {
  if (!eventName || !ensureTikTokPixelReady()) {
    return
  }

  window.ttq.track(eventName, params)
}

// Klik tombol/tautan WhatsApp AHR: Contact (niat chat/konsultasi) + ClickButton (aksi tombol).
export function trackTikTokWhatsAppClick(params = {}) {
  if (!ensureTikTokPixelReady()) {
    return
  }

  const payload = {
    content_type: 'product',
    content_name: params.content_name || 'WhatsApp CS AHR',
    content_id: 'whatsapp_cs',
  }

  if (params.page_path) {
    payload.content_category = params.page_path
  }

  window.ttq.track('Contact', payload)
  window.ttq.track('ClickButton', payload)
}

export function syncStoreTikTokPixelTracking(consentPreferences = {}) {
  if (typeof window === 'undefined') {
    return false
  }

  if (!hasTikTokPixelConsent(consentPreferences) || !getAhrTikTokPixelCode()) {
    revokeTikTokPixel()
    return false
  }

  if (pixelRevoked && typeof window.ttq?.grantConsent === 'function') {
    window.ttq.grantConsent()
    window.ttq.enableCookie?.()
    pixelRevoked = false
  }

  initializeTikTokPixel()

  if (pixelLoaded && typeof window.ttq?.page === 'function' && lastPageKey !== currentPageKey()) {
    window.ttq.page()
    lastPageKey = currentPageKey()
  }

  return pixelLoaded
}
