import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useLanguage } from '../../lib/i18n.jsx'

export default function CookieConsentBanner({
  onAcceptAll,
  onAcceptAnalyticsOnly,
  onAcceptPersonalizationOnly,
  onRejectAll,
  onClose,
  autoFocus = false,
}) {
  const { t } = useLanguage()
  const [showPreferences, setShowPreferences] = useState(false)
  const bannerRef = useRef(null)

  // Dibuka ulang dari footer: pindahkan fokus ke bar supaya pengguna keyboard langsung sampai.
  useEffect(() => {
    if (autoFocus) bannerRef.current?.querySelector('button')?.focus()
  }, [autoFocus])

  // Layout bar bawah (non-modal): tandai <html> selama bar tampil supaya sticky CTA halaman tidak bertumpuk.
  useEffect(() => {
    const root = document.documentElement
    root.classList.add('has-cookie-bar')
    return () => root.classList.remove('has-cookie-bar')
  }, [])

  if (typeof document === 'undefined') {
    return null
  }

  return createPortal(
    <div className="cookie-consent-overlay">
      <div
        className="cookie-consent-banner"
        ref={bannerRef}
        role="dialog"
        aria-modal="false"
        aria-live="polite"
        aria-label={t('cookie.ariaLabel')}
      >
        <div className="cookie-consent-copy">
          <span className="cookie-consent-eyebrow">{t('cookie.eyebrow')}</span>
          <strong>{t('cookie.title')}</strong>
          <p>{t('cookie.body')}</p>
        </div>

        <div className="cookie-consent-actions cookie-consent-actions-primary">
          <button className="cookie-consent-button cookie-consent-button-primary" type="button" onClick={onAcceptAll}>
            {t('cookie.acceptAll')}
          </button>
          <button className="cookie-consent-button cookie-consent-button-dark" type="button" onClick={onRejectAll}>
            {t('cookie.rejectAll')}
          </button>
        </div>

        <div className="cookie-consent-footer">
          <button
            className="cookie-consent-link"
            type="button"
            onClick={() => setShowPreferences((current) => !current)}
          >
            {showPreferences ? t('cookie.hidePreferences') : t('cookie.showPreferences')}
          </button>
          {onClose ? (
            <button className="cookie-consent-link cookie-consent-close" type="button" onClick={onClose}>
              Tutup
            </button>
          ) : null}
        </div>

        {showPreferences ? (
          <div className="cookie-consent-preferences">
            <button
              className="cookie-consent-button cookie-consent-button-secondary"
              type="button"
              onClick={onAcceptAnalyticsOnly}
            >
              {t('cookie.analyticsOnly')}
            </button>
            <button
              className="cookie-consent-button cookie-consent-button-secondary"
              type="button"
              onClick={onAcceptPersonalizationOnly}
            >
              {t('cookie.personalizationOnly')}
            </button>
          </div>
        ) : null}
      </div>
    </div>,
    document.body,
  )
}
