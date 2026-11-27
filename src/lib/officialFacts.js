// Data resmi AHR (MOQ, lama produksi, CS) — satu sumber untuk frontend, prerender, llms.txt.
// Konten CMS (/api/catalog/landing-page, /api/b2b/landing-page) masih memuat klaim lama
// ("mulai 1 pcs", "mulai 10 pcs", "7 hari kerja", "3 Hari Kerja", "2Jt+", "34+", dsb.).
// Sampai CMS dikoreksi, payload CMS dinormalkan di sini agar tidak tampil di halaman / meta / JSON-LD.
// Catatan: produk retail/katalog (field `moq` per produk, "Min. 1 pcs") TIDAK diubah — itu stok retail CS Studio.

export const OFFICIAL_FACTS = {
  moqPcs: 5,
  moqLabel: 'Min. 5 pcs',
  productionLabel: '2–3 hari kerja',
  differentiator: 'Min. 5 pcs, jadi 2–3 hari kerja',
  whatsappNumber: '6287711868290',
  whatsappDisplay: '0877-1186-8290',
  csHours: '08.00–20.00 WIB',
}

// Meta beranda (ditambah penawaran resmi, approve Komisaris 18 Nov 2026 14:57 WIB).
export const OFFICIAL_START_PRICE_LABEL = 'Rp85.000'
export const OFFICIAL_START_PRICE_IDR = 85000
export const OFFICIAL_OFFERS = [
  'Harga mulai Rp85.000/pcs',
  'Minimal 5 pcs, jadi 2–3 hari kerja',
  'Desain dibantu tim, 2x revisi gratis',
]
export const OFFICIAL_OFFER_LINE =
  'Harga mulai Rp85.000/pcs · Minimal 5 pcs · Desain dibantu tim · Produksi 2–3 hari kerja setelah desain final & DP'

export const OFFICIAL_HOME_TITLE =
  'Jersey Custom Sublimasi & Konveksi | Mulai Rp85rb, Min. 5 Pcs'

export const OFFICIAL_HOME_DESCRIPTION =
  'Jersey custom mulai Rp85.000/pcs, desain dibantu tim. Minimal 5 pcs, produksi 2–3 hari kerja setelah desain final & DP. Kirim ke seluruh Indonesia. CS WA 0877-1186-8290 (08.00–20.00 WIB).'

export const OFFICIAL_HOME_HEADLINE =
  'Jersey custom untuk tim dan komunitas, mulai Rp85.000/pcs, minimal 5 pcs, produksi 2–3 hari kerja.'

export const OFFICIAL_HOME_BADGE = 'Mulai Rp85rb · 2x revisi gratis · Min. 5 pcs, 2–3 hari kerja'

export const OFFICIAL_ANNOUNCEMENT =
  'Desain dibantu tim & 2x revisi gratis · Kirim ke seluruh Indonesia · Buka Minggu 08.00–20.00 WIB'

export const OFFICIAL_HOME_STATS = [
  { value: 'Mulai Rp85rb', label: '/pcs' },
  { value: '2x revisi gratis', label: 'desain dibantu tim' },
  { value: 'Min. 5 pcs', label: 'minimal order' },
  { value: '2–3 hari kerja', label: 'estimasi produksi' },
]

const OFFICIAL_MOQ_ANSWER = 'Minimal order jersey custom 5 pcs.'
const OFFICIAL_PRODUCTION_ANSWER =
  'Estimasi 2–3 hari kerja setelah desain final disetujui dan DP diterima. Deadline ketat bisa dikonfirmasi via WhatsApp.'
const OFFICIAL_HOURS_ANSWER = 'CS WhatsApp 0877-1186-8290, pukul 08.00–20.00 WIB.'

const OUTDATED_CLAIM = /(\b(?:1|satu|10)\s*pcs\b|\b7\s*hari\b|\b3\s*hari kerja\b|5\s*-\s*15 menit|\bharga pabrik\b|\b500\+|\b2\s*jt\+|\b34\+)/i

function fixText(value) {
  if (typeof value !== 'string') return value
  return value
    .replace(/mulai\s+(?:1|10)\s*pcs/gi, 'minimal 5 pcs')
    .replace(/(?:dimulai\s+)?dari\s+1\s*pcs/gi, '5 pcs')
    .replace(/\b7\s*hari kerja\b/gi, '2–3 hari kerja')
}

function fixFaq(faq) {
  const q = String(faq?.question || '')
  if (/minimal order|moq/i.test(q)) return { ...faq, answer: OFFICIAL_MOQ_ANSWER }
  if (/lama|estimasi produksi|berapa hari/i.test(q)) return { ...faq, answer: OFFICIAL_PRODUCTION_ANSWER }
  if (/jam (?:berapa|operasional|kerja)|cs bisa/i.test(q)) return { ...faq, answer: OFFICIAL_HOURS_ANSWER }
  return { ...faq, question: fixText(faq.question), answer: fixText(faq.answer) }
}

// Stat hero: buang angka yang belum terverifikasi; produksi/MOQ dipaksa ke data resmi.
function fixStats(stats) {
  if (!Array.isArray(stats)) return stats
  const out = []
  for (const stat of stats) {
    const label = String(stat?.label || '')
    const value = String(stat?.value || '')
    if (/produksi/i.test(label)) out.push({ ...stat, value: OFFICIAL_FACTS.productionLabel })
    else if (/minimal|moq/i.test(label)) out.push({ ...stat, value: `${OFFICIAL_FACTS.moqPcs} pcs` })
    else if (/\d.*\+|jt\+/i.test(value)) continue // "2Jt+", "34+", "500+": belum terverifikasi
    else out.push(stat)
  }
  if (!out.some((s) => /minimal|moq/i.test(String(s.label)))) {
    out.unshift({ value: `${OFFICIAL_FACTS.moqPcs} pcs`, label: 'minimal order' })
  }
  return out
}

const TICKER_PLACEHOLDER = /AHR Unified Homepage|Bulk order consultation and retail collection/i

const SECTION_PLACEHOLDERS = {
  unified_direction_eyebrow: [/unified direction/i, 'Arah layanan AHR'],
  process_eyebrow: [/^bulk order process$/i, 'Proses pemesanan'],
  final_cta_eyebrow: [/^final cta$/i, 'Siap order'],
  quality_panel_title: [/^we offer quality$/i, 'Kualitas yang kami jaga'],
  client_brands_eyebrow: [/^our client brands?$/i, 'Dipercaya klien'],
}

function sanitizeSectionContent(section) {
  const out = { ...section }
  for (const [key, [pattern, replacement]] of Object.entries(SECTION_PLACEHOLDERS)) {
    if (pattern.test(String(out[key] || ''))) {
      out[key] = replacement
    }
  }
  return out
}

export function applyOfficialFacts(data) {

  if (!data || typeof data !== 'object') return data
  const next = { ...data }
  if (next.hero) {
    const headline = String(next.hero.headline || '')
    next.hero = {
      ...next.hero,
      headline: OUTDATED_CLAIM.test(headline) ? OFFICIAL_HOME_HEADLINE : headline,
      stats: fixStats(next.hero.stats),
    }
  }
  if (next.brand) {
    next.brand = {
      ...next.brand,
      whatsapp_number: OFFICIAL_FACTS.whatsappNumber,
      response_time: `CS WhatsApp ${OFFICIAL_FACTS.csHours}`,
    }
  }
  if (Array.isArray(next.faqs)) next.faqs = next.faqs.map(fixFaq)
  if (TICKER_PLACEHOLDER.test(String(next.ticker || ''))) {
    next.ticker = OFFICIAL_ANNOUNCEMENT
  }
  if (next.section_content && typeof next.section_content === 'object') {
    next.section_content = sanitizeSectionContent(next.section_content)
  }
  if (Array.isArray(next.pricing_packages)) {
    // Paket "1 pcs" bertentangan dengan MOQ 5 pcs. Harga paket tidak diubah (perlu konfirmasi Owner).
    next.pricing_packages = next.pricing_packages
      .map((pkg) =>
        /^\s*[1-4]\s*pcs\s*$/i.test(String(pkg?.quantity || '')) ? { ...pkg, quantity: `${OFFICIAL_FACTS.moqPcs} pcs` } : pkg,
      )
      // "Mulai 180/pcs" belum terverifikasi (Komisaris 29 Okt 2026): teks harga itu saja yang dikosongkan.
      .map((pkg) => (/mulai\s*180\s*\/\s*pcs/i.test(String(pkg?.price || '')) ? { ...pkg, price: '' } : pkg))
  }
  return next
}

// Untuk payload `{ data: {...} }` dari API.
export function applyOfficialFactsToResponse(payload) {
  if (payload && typeof payload === 'object' && payload.data) {
    return { ...payload, data: applyOfficialFacts(payload.data) }
  }
  return payload
}
