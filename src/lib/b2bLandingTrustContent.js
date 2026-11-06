/** Shared trust/SEO content for B2B Google Ads landing pages. */

// Tabel harga (mulai Rp 88.000/pcs, tier hemat/komunitas/corporate) belum dikonfirmasi: dikosongkan.
// Section harga di halaman B2B dan blok harga di HTML prerender otomatis tidak tampil bila daftar ini kosong.
export const b2bPricingTiers = []

export const b2bPricingDisclaimer = ''

export const b2bWorkshop = {
  title: 'Workshop Katapang, Bandung',
  line: 'Bumi Ciborerang Indah, Blk. B No.1, Sangkanhurip, Kec. Katapang, Kabupaten Bandung, Jawa Barat 40921',
  mapUrl: 'https://maps.app.goo.gl/1Sy2xoM3Fiutdn25A',
  points: [
    'Produksi 1 atap: desain, printing sublimasi, jahit, QC.',
    'Bisa kirim nasional — termasuk Jabodetabek.',
    'Kunjungi workshop dengan janji temu via WhatsApp.',
  ],
}

export const b2bProcessSteps = [
  {
    title: 'Brief',
    detail: 'Isi form atau chat WA: jumlah, deadline, referensi desain, dan ukuran.',
  },
  {
    title: 'Desain & approval',
    detail: 'Cek mockup desain dan setujui sebelum produksi.',
  },
  {
    title: 'Produksi 2–3 hari kerja',
    detail: 'Setelah desain & DP OK, masuk line printing sublimasi dan jahit.',
  },
  {
    title: 'QC & kirim',
    detail: 'Dicek kualitas, dikemas, lalu dikirim dengan update resi.',
  },
]

export const b2bBaseFaqs = [
  {
    question: 'Minimal order berapa pcs?',
    answer:
      'Minimal order 5 pcs.',
  },
  {
    question: 'Berapa harga jersey custom / printing?',
    answer:
      'Harga tergantung bahan, jumlah, dan detail desain. Kirim brief, penawaran kami kirim via WhatsApp.',
  },
  {
    question: 'Berapa lama estimasi produksi?',
    answer:
      'Umumnya 2–3 hari kerja setelah desain final disetujui dan DP diterima. Deadline ketat bisa dikonfirmasi saat brief.',
  },
  {
    question: 'Bahan dan teknik cetak apa yang dipakai?',
    answer:
      'Full print sublimasi pada bahan dry-fit sport. Warna menyatu ke serat kain.',
  },
  {
    question: 'Bisa kirim ke luar Bandung / Jakarta?',
    answer:
      'Bisa. Produksi di workshop Katapang, Bandung, dengan pengiriman nasional (termasuk Jabodetabek) via ekspedisi.',
  },
  {
    question: 'Bisa lihat hasil produksi dulu?',
    answer:
      'Bisa. Cek portofolio di halaman ini, Instagram @ahr.printingsublimasi, atau TikTok @ahrprintingsublimation.',
  },
  {
    question: 'Bisa kerja sama vendor / reseller / maklon?',
    answer:
      'Bisa. Pilih segmen vendor di form brief — kami follow-up alur partnership, white label, atau produksi berulang.',
  },
]

export const b2bServicesByPath = {
  '/konveksi-jersey-bandung': [
    'Konveksi jersey Bandung full print sublim',
    'Printing jersey Bandung untuk tim & komunitas',
    'Vendor jersey Bandung (MOQ 5 pcs)',
    'Custom nama, nomor, dan logo klub',
  ],
  '/konveksi-jersey-printing': [
    'Order jersey tim dari brief sampai kirim',
    'Desain, jahit, dan QC satu atap',
    'Minimal 5 pcs untuk satu tim',
    'Workshop sendiri di Katapang, Kabupaten Bandung',
  ],
  '/pembuatan-jersey': [
    'Pembuatan jersey custom full print',
    'Jasa buat jersey tim & komunitas',
    'Custom nama, nomor, dan logo',
    'MOQ 5 pcs — produksi 2–3 hari kerja',
  ],
  '/printing-jersey': [
    'Jasa printing jersey full print sublimasi',
    'Warna menyatu ke serat kain dry-fit',
    'Desain penuh, gradasi, dan logo',
    'Dikerjakan di workshop Katapang, Kabupaten Bandung',
  ],
  '/tempat-bikin-jersey': [
    'Tempat bikin jersey di workshop Bandung',
    'Produksi 1 atap: desain, print, jahit, QC',
    'Bisa kunjungi dengan janji temu',
    'Kirim nasional termasuk Jabodetabek',
  ],
  '/jersey-printing-jakarta': [
    'Jersey custom Jakarta & Jabodetabek',
    'Jersey printing Jakarta — kirim via ekspedisi',
    'Tempat bikin jersey untuk tim Jakarta',
    'Vendor jersey Jakarta (produksi Bandung)',
  ],
  '/vendor-jersey-b2b': [
    'Vendor jersey B2B & supplier custom',
    'Partner produksi untuk reseller / brand',
    'Order corporate, sekolah, dan EO',
    'Repeat order untuk tim & brand',
  ],
  '/jersey-tim-komunitas': [
    'Jersey tim futsal, bola, dan komunitas',
    'Jersey seragam untuk satu tim',
    'Custom nama & nomor per pemain',
    'MOQ 5 pcs untuk trial desain',
  ],
  '/kontak-kerja-sama': [
    'Produksi jersey custom untuk perusahaan & sekolah',
    'Kerja sama reseller / brand jersey',
    'Repeat order untuk tim & komunitas',
    'Konsultasi via WhatsApp 08.00–20.00 WIB',
  ],
}

export function getB2bFaqsForPath(pathname = '') {
  const path = pathname.replace(/\/$/, '') || '/kontak-kerja-sama'
  const extras = {
    '/konveksi-jersey-bandung': [
      {
        question: 'Workshop AHR di mana di Bandung?',
        answer:
          'Workshop di Bumi Ciborerang Indah, Blk. B No.1, Sangkanhurip, Kec. Katapang, Kabupaten Bandung. Bisa kunjungi dengan janji temu via WhatsApp.',
      },
    ],
    '/jersey-printing-jakarta': [
      {
        question: 'Produksi di Jakarta atau Bandung?',
        answer:
          'Produksi di workshop Bandung (Katapang), lalu dikirim ke Jakarta/Jabodetabek via ekspedisi. Order bisa lewat WhatsApp tanpa harus ke Bandung.',
      },
    ],
    '/vendor-jersey-b2b': [
      {
        question: 'Apa bedanya jalur vendor B2B?',
        answer:
          'Fokus partnership berulang: brief jelas dan opsi white label/reseller sesuai kesepakatan.',
      },
    ],
    '/pembuatan-jersey': [
      {
        question: 'Apa saja tahapan pembuatan jersey di AHR?',
        answer:
          'Brief kebutuhan → mockup desain → approve → produksi full print → QC → kirim dengan update resi.',
      },
    ],
    '/printing-jersey': [
      {
        question: 'Printing jersey AHR pakai teknik apa?',
        answer:
          'Full print sublimasi pada bahan dry-fit sport. Warna menyatu ke serat kain, cocok untuk desain full body dan gradient.',
      },
    ],
    '/tempat-bikin-jersey': [
      {
        question: 'Di mana alamat tempat bikin jersey AHR?',
        answer:
          'Workshop di Bumi Ciborerang Indah, Blk. B No.1, Sangkanhurip, Kec. Katapang, Kabupaten Bandung. Bisa kunjungi dengan janji temu via WhatsApp, atau order penuh online.',
      },
    ],
  }

  return [...b2bBaseFaqs, ...(extras[path] || [])]
}

export function buildB2bPrerenderPayload(pathname, variant) {
  const path = pathname.replace(/\/$/, '') || '/kontak-kerja-sama'
  const faqs = variant?.faqs || getB2bFaqsForPath(path)
  const services = b2bServicesByPath[path] || b2bServicesByPath['/kontak-kerja-sama']
  const prerender = variant?.prerender || {}

  return stripPrerenderDraftMarkers({
    title: variant?.hero?.title || variant?.title || 'Kontak & Kerja Sama AHR',
    intro: variant?.hero?.body || '',
    priceLead: prerender.priceLead ?? 'MOQ 5 pcs · Produksi 2–3 hari kerja',
    trustBar: variant?.trustBar || [],
    highlights: variant?.highlights || [],
    intentBlocks: variant?.intentBlocks || [],
    services,
    pricingTiers: prerender.hidePricing ? [] : b2bPricingTiers,
    pricingDisclaimer: prerender.hidePricing ? '' : b2bPricingDisclaimer,
    processSteps: variant?.processSteps || b2bProcessSteps,
    // FAQ yang masih memuat penanda draft tidak ikut ke HTML prerender / FAQ JSON-LD.
    faqs: faqs.filter((faq) => !DRAFT_MARKER_TEST.test(`${faq.question} ${faq.answer}`)),
    workshop: b2bWorkshop,
    testimonials: (variant?.testimonials || []).slice(0, 4),
  })
}

const DRAFT_MARKER_TEST = /\[(?:KONFIRMASI OWNER|PERLU DATA OWNER)[^\]]*\]/

// Penanda draft ([KONFIRMASI OWNER] / [PERLU DATA OWNER]) tidak boleh ikut ke HTML prerender/SEO.
function stripPrerenderDraftMarkers(value) {
  if (typeof value === 'string') {
    return value.replace(/\s*\[(?:KONFIRMASI OWNER|PERLU DATA OWNER)[^\]]*\]/g, '').trim()
  }
  if (Array.isArray(value)) {
    return value.map(stripPrerenderDraftMarkers)
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, stripPrerenderDraftMarkers(item)]))
  }
  return value
}
