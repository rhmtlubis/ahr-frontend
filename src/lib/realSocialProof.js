// Bukti sosial: HANYA materi yang sudah ada di situs/CMS (dicek 18 Nov 2026).
// Testimoni = payload CMS /api/catalog/landing-page (sudah dipakai data beranda).
// Logo klien = section "Dipercaya klien" di beranda.
// Foto galeri = foto produksi resmi workshop (approve Komisaris 8 Okt 2026 + foto CMS yang sudah dipakai LP).
// Tidak ada nama/kutipan/rating yang diciptakan. Ulasan Google Business / komentar IG belum berhasil diverifikasi.

export const REAL_CLIENT_LOGOS = [
  { label: 'Bapenda', image: 'https://media.ahrcorporation.id/cms-media/logo-bapenda.webp', width: 560, height: 560 },
  { label: 'PON Aceh 2024', image: 'https://media.ahrcorporation.id/cms-media/logo-pon.webp', width: 560, height: 560 },
  { label: 'Polrestabes Sumba Timur', image: 'https://media.ahrcorporation.id/cms-media/logo-polda.webp', width: 560, height: 560 },
  { label: 'Polda Semarang', image: 'https://media.ahrcorporation.id/cms-media/logo-polda-1.webp', width: 560, height: 560 },
  { label: 'Pertamina Patra Niaga', image: 'https://media.ahrcorporation.id/cms-media/logo-patra.webp', width: 560, height: 560 },
  { label: 'Badan Gizi Nasional', image: 'https://media.ahrcorporation.id/cms-media/logo-bgn.webp', width: 560, height: 560 },
  { label: 'Mobility Indonesia', image: 'https://media.ahrcorporation.id/cms-media/mobility-1624611945918.webp', width: 1200, height: 720 },
]

export const REAL_SITE_TESTIMONIALS = [
  {
    name: 'Coach Rian',
    organization: 'Tornado Futsal Depok',
    quote: 'Warnanya sesuai mockup, cutting aman untuk semua pemain, dan repeat order berikutnya jauh lebih cepat.',
    order_context: 'Order 24 pcs untuk liga komunitas',
    source: 'CMS beranda AHR',
  },
  {
    name: 'Nadya Putri',
    organization: 'EO Campus Cup Bandung',
    quote: 'Kami butuh invoice, deadline rapat, dan hasil yang rapi. Semua terpenuhi tanpa drama produksi.',
    order_context: 'Order 120 pcs untuk panitia & peserta',
    source: 'CMS beranda AHR',
  },
  {
    name: 'Arief Nugroho',
    organization: 'Komunitas Lari Selatan',
    quote: 'Paling membantu saat urus ukuran campur dan file desain disimpan untuk batch berikutnya.',
    order_context: 'Order 60 pcs untuk 3 chapter',
    source: 'CMS beranda AHR',
  },
]

export const REAL_PRODUCTION_GALLERY = [
  {
    src: '/lp/konveksi/galeri-obras-611.webp',
    srcSet: '/lp/konveksi/galeri-obras-400.webp 400w, /lp/konveksi/galeri-obras-611.webp 611w',
    width: 400,
    height: 500,
    alt: 'Penjahit AHR mengobras kain jersey di workshop Katapang',
    caption: 'Obras & jahit di workshop Katapang',
  },
  {
    src: '/lp/konveksi/galeri-panel-print-800.webp',
    srcSet: '/lp/konveksi/galeri-panel-print-400.webp 400w, /lp/konveksi/galeri-panel-print-800.webp 800w',
    width: 400,
    height: 500,
    alt: 'Panel jersey hasil printing sublimasi di mesin workshop AHR',
    caption: 'Printing sublimasi full print',
  },
  {
    src: '/lp/konveksi/produksi-jahit-800.webp',
    srcSet: '/lp/konveksi/produksi-jahit-400.webp 400w, /lp/konveksi/produksi-jahit-800.webp 800w',
    width: 400,
    height: 500,
    alt: 'Proses jahit jersey custom di workshop AHR Katapang',
    caption: 'Jahit & finishing',
  },
  {
    src: '/lp/proof/print-480.webp',
    srcSet: '/lp/proof/print-480.webp 480w, /lp/proof/print-800.webp 800w',
    width: 480,
    height: 640,
    alt: 'Hasil print jersey sublim AHR',
    caption: 'Hasil jersey full print untuk tim',
  },
  {
    src: '/lp/proof/jahit-480.webp',
    srcSet: '/lp/proof/jahit-480.webp 480w, /lp/proof/jahit-800.webp 800w',
    width: 480,
    height: 720,
    alt: 'Proses jahit jersey di workshop AHR',
    caption: 'Proses produksi di workshop Katapang',
  },
  {
    src: '/lp/proof/detail-480.webp',
    srcSet: '/lp/proof/detail-480.webp 480w, /lp/proof/detail-800.webp 800w',
    width: 480,
    height: 480,
    alt: 'Detail jersey custom printing AHR',
    caption: 'Detail warna printing yang tajam dan rapi',
  },
]

export const SPORT_TYPE_LINKS = [
  { label: 'Jersey Futsal Custom', href: '/jersey-futsal-custom/' },
  { label: 'Jersey Sepak Bola Custom', href: '/jersey-sepak-bola-custom/' },
  { label: 'Jersey Basket Custom', href: '/jersey-basket-custom-printing/' },
  { label: 'Jersey Lari Custom', href: '/jersey-lari-custom/' },
  { label: 'Jersey Badminton Custom', href: '/jersey-badminton-custom/' },
]

export function normalizeClientLogos(brands = []) {
  const fromCms = (Array.isArray(brands) ? brands : [])
    .map((item) => {
      if (!item) return null
      if (typeof item === 'string') return { label: item, image: null }
      return {
        label: item.label || item.name || '',
        image: item.image || item.logo?.url || null,
        width: item.logo?.width || 240,
        height: item.logo?.height || 96,
        url: item.url || null,
      }
    })
    .filter((item) => item && item.label)
  return fromCms.length > 0 ? fromCms : REAL_CLIENT_LOGOS
}

export function normalizeSiteTestimonials(items = []) {
  const fromCms = (Array.isArray(items) ? items : [])
    .filter((item) => item?.quote && item?.name)
    .map((item) => ({
      name: item.name,
      organization: item.organization || item.location || '',
      quote: item.quote,
      order_context: item.order_context || item.context || '',
      source: 'CMS beranda AHR',
    }))
  return fromCms.length > 0 ? fromCms : REAL_SITE_TESTIMONIALS
}

export function leanClientLogos() {
  return REAL_CLIENT_LOGOS.map((logo) => ({
    name: logo.label,
    src: logo.image,
    width: 160,
    height: 80,
  }))
}

export function buildFaqJsonLd(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: (faqs || []).map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }
}
