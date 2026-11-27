import { Link } from 'react-router-dom'
import { OFFICIAL_HOME_BADGE, OFFICIAL_FACTS } from './lib/officialFacts'
import useDocumentTitle from './lib/useDocumentTitle'

const LINKS = [
  { href: '/', label: 'Beranda AHR' },
  { href: '/konveksi-jersey-printing/', label: 'Konveksi jersey custom untuk tim' },
  { href: '/tempat-bikin-jersey/', label: 'Tempat bikin jersey di Bandung' },
  { href: '/konveksi-jersey-bandung/', label: 'Konveksi jersey Bandung' },
  { href: '/jersey-futsal-custom/', label: 'Jersey futsal custom' },
  { href: '/jersey-sepak-bola-custom/', label: 'Jersey sepak bola custom' },
  { href: '/jersey-lari-custom/', label: 'Jersey lari custom' },
  { href: '/jersey-basket-custom-printing/', label: 'Jersey basket custom' },
  { href: '/jersey-badminton-custom/', label: 'Jersey badminton custom' },
  { href: '/printing-jersey/', label: 'Printing jersey sublimasi' },
  { href: '/artikel/', label: 'Artikel jersey custom' },
  { href: '/all-products/', label: 'Katalog produk' },
]

export default function NotFoundPage() {
  useDocumentTitle(
    'Halaman tidak ditemukan',
    'Halaman yang Anda cari tidak ditemukan. Lihat layanan jersey custom AHR atau chat WhatsApp kami.',
    { robots: 'noindex, follow', canonicalPath: '/404.html' },
  )

  return (
    <main style={{ maxWidth: 720, margin: '0 auto', padding: '48px 20px 80px' }}>
      <p style={{ display: 'inline-block', margin: '0 0 20px', padding: '8px 12px', background: '#022554', color: '#fff', borderRadius: 999, fontSize: '0.9rem' }}>
        {OFFICIAL_HOME_BADGE}
      </p>
      <h1 style={{ color: '#022554' }}>Halaman tidak ditemukan</h1>
      <p>Maaf, alamat ini tidak ada di situs AHR Corporation. Silakan kembali ke halaman utama atau pilih layanan di bawah.</p>
      <ul>
        {LINKS.map((link) => (
          <li key={link.href} style={{ margin: '8px 0' }}>
            <Link to={link.href}>{link.label}</Link>
          </li>
        ))}
      </ul>
      <p>Harga mulai Rp85.000/pcs, desain dibantu tim. Minimal 5 pcs, produksi 2–3 hari kerja setelah desain final & DP. Kirim ke seluruh Indonesia.</p>
      <a
        href={`https://wa.me/${OFFICIAL_FACTS.whatsappNumber}?text=${encodeURIComponent('Halo AHR, saya mau tanya jersey custom.')}`}
        style={{ display: 'inline-block', marginTop: 12, padding: '12px 18px', background: '#128c7e', color: '#fff', textDecoration: 'none', borderRadius: 8, fontWeight: 700 }}
      >
        Chat WhatsApp {OFFICIAL_FACTS.whatsappDisplay}
      </a>
    </main>
  )
}
