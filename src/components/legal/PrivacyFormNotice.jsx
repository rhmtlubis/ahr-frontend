import { PRIVACY_POLICY_PATH } from '../../lib/legalLinks'
import { toCanonicalPath } from '../../lib/canonicalPath.js'

/** Kalimat persetujuan singkat di dekat tombol kirim form lead (field & endpoint form tidak berubah). */
export default function PrivacyFormNotice({ className = '' }) {
  return (
    <p className={`privacy-form-notice${className ? ` ${className}` : ''}`}>
      Dengan mengirim form, Anda setuju dihubungi via WhatsApp sesuai <a href={toCanonicalPath(PRIVACY_POLICY_PATH)}>Kebijakan Privasi</a>.
    </p>
  )
}
