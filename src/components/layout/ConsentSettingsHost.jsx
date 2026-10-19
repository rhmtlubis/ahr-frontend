import { useEffect, useState } from 'react'
import CookieConsentBanner from './CookieConsentBanner.jsx'
import { CONSENT_SETTINGS_EVENT, setConsentPreferences } from '../../lib/consent'
import { initializeAnalytics, trackEvent, trackPageView, updateConsent } from '../../lib/analytics'
import { clearPersonalizationData } from '../../lib/personalization'

/**
 * Membuka ulang bar consent dari link "Pengaturan cookie" di footer, di semua halaman.
 * Alur simpan sama dengan banner halaman: simpan cookie+localStorage → gtag consent update
 * (yang juga memuat/revoke Meta Pixel) → 1 event cookie_consent_updated.
 */
export default function ConsentSettingsHost() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handleOpen = () => {
      // Banner halaman masih tampil (consent belum dipilih): cukup fokuskan, jangan buka bar kedua.
      const existing = document.querySelector('.cookie-consent-banner button')
      if (existing) {
        existing.focus()
        return
      }
      setOpen(true)
    }
    window.addEventListener(CONSENT_SETTINGS_EVENT, handleOpen)
    return () => window.removeEventListener(CONSENT_SETTINGS_EVENT, handleOpen)
  }, [])

  if (!open) {
    return null
  }

  const apply = (nextPreferences) => {
    setConsentPreferences(nextPreferences)
    updateConsent(nextPreferences)

    if (nextPreferences.analytics === 'accepted') {
      initializeAnalytics()
      trackPageView(window.location.pathname + window.location.search)
    }

    if (nextPreferences.personalization === 'rejected') {
      clearPersonalizationData()
    }

    trackEvent('cookie_consent_updated', {
      analytics_consent: nextPreferences.analytics,
      personalization_consent: nextPreferences.personalization,
      personalization_scope: 'footer-cookie-settings',
      source_page: window.location.pathname,
    })
    setOpen(false)
  }

  return (
    <CookieConsentBanner
      onAcceptAll={() => apply({ analytics: 'accepted', personalization: 'accepted' })}
      onAcceptAnalyticsOnly={() => apply({ analytics: 'accepted', personalization: 'rejected' })}
      onAcceptPersonalizationOnly={() => apply({ analytics: 'rejected', personalization: 'accepted' })}
      onRejectAll={() => apply({ analytics: 'rejected', personalization: 'rejected' })}
      onClose={() => setOpen(false)}
      autoFocus
    />
  )
}
