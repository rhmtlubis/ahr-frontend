import { openConsentSettings } from '../../lib/consent'

/** Link footer untuk membuka ulang / menarik pilihan cookie. */
export default function CookieSettingsLink({ className = 'cookie-settings-link', label = 'Pengaturan cookie' }) {
  return (
    <button type="button" className={className} onClick={openConsentSettings}>
      {label}
    </button>
  )
}
