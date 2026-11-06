import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { getAttributionParams } from '../../lib/attribution'
import { trackEvent } from '../../lib/analytics'
import { isCssStore } from '../../lib/storeConfig'
import './FloatingWhatsApp.css'
import { toCanonicalPath } from '../../lib/canonicalPath.js'

// Tombol WA mengambang di semua halaman publik (approve 30 Okt 2026; template+GA4 params 5 Nov 2026).
const WHATSAPP_NUMBER = '6287711868290'
const CTA_CONTEXT = 'floating-wa'
const HIDDEN_PREFIXES = ['/admin', '/cart', '/akun', '/payment']
// Bar fixed di bawah layar yang tidak boleh tertutup tombol (cookie bar, sticky CTA mobile).
const BOTTOM_BARS = '.cookie-consent-overlay, .lv2-sticky:not(.is-hidden), .b2b-sticky-contact.is-visible'

function buildFloatingWhatsAppUrl() {
  const utm = getAttributionParams()
  const message = [
    'Halo AHR, saya ingin konsultasi/order jersey custom.',
    '',
    'Jenis jersey: (futsal / lari / basket / lainnya)',
    'Jumlah pcs:',
    'Deadline:',
    'Kota:',
  ].join('\n')
  const body = [
    message,
    `Sumber: ${utm.utm_source || 'direct'} / ${utm.utm_medium || 'none'}`,
    `Konteks CTA: ${CTA_CONTEXT}`,
  ].join('\n\n')
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(body)}`
}

function measureBottomOffset() {
  let offset = 0
  document.querySelectorAll(BOTTOM_BARS).forEach((el) => {
    const rect = el.getBoundingClientRect()
    if (rect.height > 0 && rect.top < window.innerHeight) {
      offset = Math.max(offset, window.innerHeight - rect.top)
    }
  })
  return Math.round(offset)
}

export default function FloatingWhatsApp() {
  const { pathname } = useLocation()
  const [href, setHref] = useState(() => `https://wa.me/${WHATSAPP_NUMBER}`)
  const hidden = isCssStore() || HIDDEN_PREFIXES.some((prefix) => pathname.startsWith(prefix))

  useEffect(() => {
    setHref(buildFloatingWhatsAppUrl())
  }, [pathname])

  useEffect(() => {
    if (hidden) {
      return undefined
    }
    const root = document.documentElement
    let lastOffset = -1
    const update = () => {
      const offset = measureBottomOffset()
      if (offset === lastOffset) {
        return
      }
      lastOffset = offset
      root.style.setProperty('--ahr-float-bar', `${offset}px`)
    }
    update()
    const observed = new Set()
    const observer =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => update())
        : null
    const watchBars = () => {
      document.querySelectorAll(BOTTOM_BARS).forEach((el) => {
        if (observed.has(el)) {
          return
        }
        observed.add(el)
        observer?.observe(el)
      })
    }
    watchBars()
    const mutation =
      typeof MutationObserver !== 'undefined'
        ? new MutationObserver(() => {
            watchBars()
            update()
          })
        : null
    mutation?.observe(document.body, { childList: true, subtree: true })
    window.addEventListener('resize', update)
    root.classList.add('has-wa-float')
    return () => {
      observer?.disconnect()
      mutation?.disconnect()
      window.removeEventListener('resize', update)
      root.classList.remove('has-wa-float')
      root.style.removeProperty('--ahr-float-bar')
    }
  }, [hidden])

  if (hidden) {
    return null
  }

  return (
    <a
      className="ahr-wa-float"
      href={toCanonicalPath(href)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp AHR"
      onClick={() => {
        trackEvent('wa_click', {
          page_location: typeof window !== 'undefined' ? window.location.href : '',
          button_position: 'sticky_bottom_right',
          page_path: pathname,
          location: CTA_CONTEXT,
        })
      }}
    >
      <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" focusable="false">
        <path
          fill="currentColor"
          d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.5h-.01a9.43 9.43 0 0 1-4.8-1.32l-.35-.2-3.57.93.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.89.99 6.67 2.77a9.37 9.37 0 0 1 2.76 6.68c0 5.21-4.24 9.44-9.44 9.44zm8.04-17.48A11.3 11.3 0 0 0 12.05.69C5.78.69.68 5.79.68 12.06c0 2 .52 3.96 1.52 5.68L.58 23.31l5.7-1.5a11.33 11.33 0 0 0 5.77 1.47h.01c6.27 0 11.37-5.1 11.37-11.37 0-3.04-1.18-5.89-3.34-8.04z"
        />
      </svg>
    </a>
  )
}
