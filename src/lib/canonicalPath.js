// P0 SEO (2026-11-02): href internal harus memakai bentuk canonical ber-trailing-slash
// supaya tidak memicu 301 (Ahrefs: "Canonical URL has no incoming internal links").
// Hanya path halaman prerender/canonical; rute transaksional (cart/akun/dll) dan URL eksternal tidak disentuh.
const CANONICAL_SLASH_SEGMENTS = new Set([
  'all-products',
  'produk',
  'artikel',
  'kategori',
  'profil',
  'kebijakan-privasi',
  'linktree',
  'oriana-channel',
  'b2b',
  'pembuatan-jersey',
  'printing-jersey',
  'tempat-bikin-jersey',
  'jersey-tim-komunitas',
  'vendor-jersey-b2b',
  'konveksi-jersey-bandung',
  'vendor-jersey-printing-bandung',
  'jersey-printing-jakarta',
  'kontak-kerja-sama',
  'konveksi-jersey-printing',
  'jersey-futsal-custom',
  'jersey-sepak-bola-custom',
  'jersey-lari-custom',
  'jersey-basket-custom-printing',
  'jersey-badminton-custom',
])

export function toCanonicalPath(href) {
  if (typeof href !== 'string' || !href.startsWith('/') || href.startsWith('//')) return href
  const match = href.match(/^([^?#]*)(.*)$/)
  const path = match[1]
  const rest = match[2]
  if (path === '/' || path.endsWith('/')) return href
  const segments = path.split('/').filter(Boolean)
  if (!segments.length || !CANONICAL_SLASH_SEGMENTS.has(segments[0])) return href
  if (/\.[a-z0-9]{2,5}$/i.test(segments[segments.length - 1])) return href
  return `${path.replace(/\/+$/, '')}/${rest}`
}

export default toCanonicalPath
