import { PRIVACY_POLICY_PATH } from './legalLinks.js'
import {
  b2bPricingDisclaimer,
  b2bPricingTiers,
  b2bProcessSteps,
  b2bWorkshop,
  getB2bFaqsForPath,
  b2bServicesByPath,
} from './b2bLandingTrustContent.js'
import { seoLandingPages } from './seoLandingPages.js'

const sharedKeywords = 'ahr corporation, jersey custom, konveksi jersey, printing jersey, vendor jersey, jersey tim, jersey komunitas, b2b apparel'

// Hanya data terkonfirmasi Komisaris (8 Okt 2026). Harga "mulai Rp 88rb" & "500+ proyek" belum dikonfirmasi.
const sharedStats = [
  { value: '5 pcs', label: 'minimal order' },
  { value: '2–3 hari kerja', label: 'estimasi produksi' },
  { value: 'Katapang', label: 'workshop Kab. Bandung' },
  { value: '08.00–20.00', label: 'jam CS WhatsApp (WIB)' },
]

const sharedTrustBar = [
  'MOQ 5 pcs',
  'Produksi 2–3 hari kerja',
  'Full print sublimasi',
  'Workshop Katapang, Kabupaten Bandung',
]

export const b2bPortfolioItems = [
  {
    src: 'https://media.ahrcorporation.id/cms-media/dsc06564.webp',
    alt: 'Proses jahit jersey di workshop AHR',
    caption: 'Proses produksi jersey custom di workshop Katapang',
  },
  {
    src: 'https://media.ahrcorporation.id/cms-media/produksi.webp',
    alt: 'Hasil print jersey sublim AHR',
    caption: 'Hasil jersey full print sublim untuk tim',
  },
  {
    src: 'https://media.ahrcorporation.id/cms-media/argentina-1.jpg',
    alt: 'Detail jersey custom printing AHR',
    caption: 'Detail warna printing yang tajam dan rapi',
  },
]

export const b2bEmbedLinks = {
  instagramProfile: 'https://www.instagram.com/ahr.printingsublimasi/',
  instagramEmbed: 'https://www.instagram.com/ahr.printingsublimasi/embed',
  tiktokProfile: 'https://www.tiktok.com/@ahrprintingsublimation',
}

export const b2bSocialLinks = [
  {
    platform: 'instagram',
    label: 'Instagram AHR',
    handle: '@ahr.printingsublimasi',
    href: 'https://www.instagram.com/ahr.printingsublimasi/',
    description: 'Portfolio hasil produksi, review pelanggan, dan update jersey terbaru.',
  },
  {
    platform: 'tiktok',
    label: 'TikTok AHR',
    handle: '@ahrprintingsublimation',
    href: 'https://www.tiktok.com/@ahrprintingsublimation',
    description: 'Video proses produksi, hasil printing, dan behind the scenes workshop.',
  },
]

// Testimoni anonim dihapus (belum dikonfirmasi). Isi testimonials varian dengan testimoni ber-izin bila ada.

const sharedHighlights = [
  { title: 'Produksi satu atap', detail: 'Printing, jahit, dan QC di workshop Katapang, Kabupaten Bandung.' },
  { title: 'Full print sublim', detail: 'Hasil warna tajam, nyaman dipakai, cocok untuk tim & komunitas.' },
  { title: 'MOQ 5 pcs', detail: 'Cocok untuk tim kecil, komunitas, hingga order bulk corporate.' },
  { title: 'Produksi cepat', detail: 'Estimasi 2–3 hari kerja setelah desain disetujui.' },
]

const sharedCtas = {
  primaryCta: 'Kirim Brief Order',
  secondaryCta: 'Chat WhatsApp Sekarang',
}

export const b2bLandingVariants = {
  '/vendor-jersey-b2b': {
    canonicalPath: '/vendor-jersey-b2b',
    title: 'Vendor Jersey B2B Custom | MOQ 5 Pcs | AHR Corporation',
    description:
      'Vendor jersey B2B & supplier jersey custom untuk tim, komunitas, dan corporate. MOQ 5 pcs, produksi 2–3 hari kerja dari workshop Bandung. Chat WhatsApp AHR.',
    keywords: `${sharedKeywords}, vendor jersey, supplier jersey, jasa konveksi jersey`,
    hero: {
      eyebrow: 'Vendor Jersey B2B',
      title: 'Vendor jersey B2B — MOQ 5 pcs, produksi 2–3 hari kerja.',
      body: 'Supplier jersey custom untuk tim, corporate, dan reseller. Full print sublimasi, produksi 2–3 hari kerja dari workshop Bandung.',
      ...sharedCtas,
    },
    formTitle: 'Brief vendor / supplier',
    formSubtitle: 'Isi singkat — kami balas via WhatsApp dengan estimasi & opsi desain.',
    waContext: 'vendor jersey B2B',
    stats: sharedStats,
    trustBar: sharedTrustBar,
    testimonials: [],
    highlights: sharedHighlights,
    socialLinks: b2bSocialLinks,
  },
  '/konveksi-jersey-printing': {
    // LP v2 (layout "lean") untuk ad group "Konveksi", kampanye "AHR - Search B2B". Approve live Komisaris 8 Okt 2026.
    // Data terkonfirmasi: CS 0877-1186-8290 (08.00–20.00 WIB), MOQ 5 pcs, produksi 2–3 hari kerja, alamat workshop.
    // Klaim lain (harga, promo, angka proyek, testimoni, gratis desain, klien) SENGAJA tidak ditampilkan.
    layout: 'lean',
    canonicalPath: '/konveksi-jersey-printing',
    title: 'Konveksi Jersey Custom & Printing Jersey Full Print – Workshop Bandung',
    description:
      'Konveksi jersey custom & printing jersey full print sublimasi untuk tim, sekolah, dan perusahaan. Pembuatan jersey MOQ 5 pcs, produksi 2–3 hari kerja di workshop Katapang, Kabupaten Bandung. Chat WhatsApp 0877-1186-8290.',
    keywords: `${sharedKeywords}, konveksi jersey custom, konveksi jersey printing, printing jersey, pembuatan jersey, jersey full print, jersey custom printing`,
    hero: {
      eyebrow: 'Konveksi Jersey Custom',
      title: 'Konveksi Jersey Custom & Printing Jersey Full Print',
      body: 'Pembuatan jersey full print sublimasi untuk tim, sekolah, dan perusahaan: MOQ 5 pcs, produksi 2–3 hari kerja.',
      primaryCta: 'Isi Form Penawaran',
      secondaryCta: 'Chat WhatsApp',
    },
    formTitle: 'Form penawaran konveksi jersey',
    formSubtitle: 'Minimal 5 pcs. Kami balas via WhatsApp di jam kerja 08.00–20.00 WIB.',
    waContext: 'konveksi jersey custom',
    tracking: {
      utmSource: 'google',
      utmMedium: 'cpc',
      utmCampaign: 'ahr_search_b2b',
      utmContent: 'lp_konveksi',
      waIntro: 'Halo AHR, saya mau minta penawaran konveksi jersey custom.',
    },
    // true hanya untuk mockup: menampilkan penanda data yang belum ada. Live: false.
    draftMarkers: false,
    // Konten prerender/SEO & FAQ JSON-LD untuk varian ini (tanpa harga/promo yang belum dikonfirmasi).
    prerender: {
      priceLead: 'MOQ 5 pcs · Produksi 2–3 hari kerja · CS WhatsApp 0877-1186-8290 (08.00–20.00 WIB)',
      hidePricing: true,
    },
    stats: [
      { value: '5 pcs', label: 'minimal order' },
      { value: '2–3 hari kerja', label: 'estimasi produksi' },
    ],
    trustBar: ['MOQ 5 pcs', 'Produksi 2–3 hari kerja', 'Full print sublimasi', 'Workshop Katapang, Kabupaten Bandung'],
    testimonials: [],
    highlights: [
      { title: 'MOQ 5 pcs', detail: 'Cocok untuk tim kecil sampai order sekolah dan perusahaan.' },
      { title: 'Produksi 2–3 hari kerja', detail: 'Estimasi setelah desain disetujui.' },
      { title: 'Full print sublimasi', detail: 'Warna menyatu ke serat kain dry-fit.' },
      { title: 'Produksi satu atap', detail: 'Printing, jahit, dan QC di workshop Katapang, Bandung.' },
    ],
    processSteps: [
      { title: 'Kirim brief', detail: 'Chat WhatsApp atau isi form: jumlah, ukuran, dan deadline.' },
      { title: 'Setujui desain', detail: 'Cek mockup desain dan setujui sebelum produksi.' },
      { title: 'Produksi & kirim', detail: 'Produksi 2–3 hari kerja, lalu dikirim via ekspedisi.' },
    ],
    faqs: [
      { question: 'Minimal order berapa pcs?', answer: 'Minimal order 5 pcs.' },
      { question: 'Berapa lama produksinya?', answer: 'Estimasi 2–3 hari kerja setelah desain disetujui.' },
      {
        question: 'Berapa harga jersey custom?',
        answer: 'Harga tergantung bahan, jumlah, dan detail desain. Kirim brief, penawaran kami kirim via WhatsApp.',
      },
      {
        question: 'Di mana lokasi workshop AHR?',
        answer:
          'Bumi Ciborerang Indah, Blk. B No.1, Sangkanhurip, Kec. Katapang, Kabupaten Bandung, Jawa Barat 40921. Kunjungan dengan janji temu via WhatsApp.',
      },
      { question: 'Jam berapa CS bisa dihubungi?', answer: 'Pukul 08.00–20.00 WIB via WhatsApp 0877-1186-8290.' },
    ],
    intentBlocks: [],
    lean: {
      brand: { name: 'AHR Printing', logo: '/lp/konveksi/ahr-logo-96.webp' },
      contact: {
        whatsappNumber: '6287711868290',
        whatsappDisplay: '0877-1186-8290',
        hours: '08.00–20.00 WIB',
        // Alamat resmi (keputusan Komisaris 8 Okt 10:47, sama dengan alamat CMS) + Google place "AHR Corporation".
        address: 'Bumi Ciborerang Indah, Blk. B No.1, Sangkanhurip, Kec. Katapang, Kabupaten Bandung, Jawa Barat 40921',
        mapUrl: 'https://maps.app.goo.gl/1Sy2xoM3Fiutdn25A',
      },
      nav: [
        { label: 'Keunggulan', href: '#keunggulan' },
        { label: 'Galeri', href: '#galeri' },
        { label: 'Alur', href: '#alur' },
        { label: 'FAQ', href: '#faq' },
      ],
      hero: {
        eyebrow: 'Workshop Katapang · Kab. Bandung',
        titleStrong: 'Konveksi Jersey Custom',
        titleLight: '& printing jersey full print',
        subtitle: 'Pembuatan jersey untuk tim, sekolah, dan perusahaan: MOQ 5 pcs, produksi 2–3 hari kerja.',
        primaryCta: 'Chat WhatsApp',
        secondaryCta: 'Isi Form Penawaran',
        // Form singkat di hero (draft-hero-form). Field dipetakan ke payload form bawah:
        // name → name, phone → phone, qty → quantity_estimate. Hapus objek ini = hero kembali ke 2 tombol.
        form: {
          title: 'Minta penawaran — dibalas via WhatsApp',
          nameLabel: 'Nama *',
          phoneLabel: 'No. WhatsApp *',
          qtyLabel: 'Estimasi qty (pcs) *',
          segmentLabel: 'Kebutuhan *',
          segments: [
            { value: 'team-order', label: 'Tim / komunitas' },
            { value: 'school-corporate', label: 'Sekolah / perusahaan' },
          ],
          submitLabel: 'Kirim & Minta Penawaran',
          waLabel: 'atau Chat WhatsApp langsung',
        },
        badgeStrong: 'Full print',
        badgeLight: 'sublimasi',
        // Foto asli dari Komisaris (8 Okt 2026): mesin printing sublim mencetak panel jersey di workshop.
        // Sumber 701×1020 px → varian maksimal 701w (tidak di-upscale).
        image: {
          src: '/lp/konveksi/hero-sublim-m-701.webp',
          mobileSrcSet: '/lp/konveksi/hero-sublim-m-480.webp 480w, /lp/konveksi/hero-sublim-m-701.webp 701w',
          width: 701,
          height: 526,
          desktopSrc: '/lp/konveksi/hero-sublim-d-701.webp',
          desktopSrcSet: '/lp/konveksi/hero-sublim-d-560.webp 560w, /lp/konveksi/hero-sublim-d-701.webp 701w',
          desktopWidth: 701,
          desktopHeight: 876,
          alt: 'Mesin printing sublimasi mencetak panel jersey di workshop AHR, Katapang',
        },
      },
      benefits: {
        title: 'Kenapa konveksi jersey di AHR',
        lead: 'Order kecil tetap dilayani, dikerjakan di workshop sendiri.',
        items: [
          { icon: 'moq', value: '5 pcs', title: 'Minimal order', detail: 'Cocok untuk tim kecil sampai order instansi.' },
          { icon: 'time', value: '2–3 hari kerja', title: 'Estimasi produksi', detail: 'Dihitung setelah desain disetujui.' },
          { icon: 'print', value: 'Full print', title: 'Sublimasi', detail: 'Warna menyatu ke serat kain dry-fit.' },
          { icon: 'factory', value: 'Satu atap', title: 'Printing, jahit, QC', detail: 'Di workshop Katapang, Kabupaten Bandung.' },
        ],
      },
      gallery: {
        title: 'Hasil & proses produksi',
        lead: 'Foto asli dari workshop AHR di Katapang.',
        // Slot kosong hanya tampil bila flag true DAN draftMarkers true (mockup). Live: false.
        showPlaceholderSlots: false,
        showClientSlots: false,
        photos: [
          {
            // Foto asli dari Komisaris (8 Okt 2026): penjahit dengan mesin obras, kain jersey.
            src: '/lp/konveksi/galeri-obras-611.webp',
            srcSet: '/lp/konveksi/galeri-obras-400.webp 400w, /lp/konveksi/galeri-obras-611.webp 611w',
            width: 400,
            height: 500,
            alt: 'Penjahit AHR mengobras kain jersey di workshop Katapang',
            caption: 'Obras & jahit',
          },
          {
            src: '/lp/konveksi/galeri-panel-print-800.webp',
            srcSet: '/lp/konveksi/galeri-panel-print-400.webp 400w, /lp/konveksi/galeri-panel-print-800.webp 800w',
            width: 400,
            height: 500,
            alt: 'Panel jersey hasil printing sublimasi di mesin workshop AHR',
            caption: 'Printing sublimasi',
          },
          {
            src: '/lp/konveksi/produksi-jahit-800.webp',
            srcSet: '/lp/konveksi/produksi-jahit-400.webp 400w, /lp/konveksi/produksi-jahit-800.webp 800w',
            width: 400,
            height: 500,
            alt: 'Proses jahit jersey custom di workshop AHR Katapang',
            caption: 'Jahit & finishing',
          },
        ],
        // Slot foto tambahan (mis. hasil jadi, press, QC & packing) — kosong sampai foto Owner masuk.
        slots: [],
        clientsTitle: 'Klien kami',
        // Logo klien (dengan izin): { name, src, width, height }. Kosong = section "Klien kami" beserta judulnya tidak tampil.
        clients: [],
        clientSlots: 5,
        clientSlotLabel: 'Logo klien',
      },
      // Bukti produksi: cuplikan video asli (Komisaris, 8 Okt 2026). Poster + klik untuk putar;
      // elemen <video> baru dibuat setelah diklik, jadi tidak ada request video saat halaman dibuka.
      proof: {
        kicker: 'Bukti produksi',
        title: 'Printing sublimasi di workshop sendiri',
        lead: 'Cuplikan mesin printing AHR mencetak panel jersey di Katapang.',
        video: {
          title: 'Mesin printing sublimasi mencetak panel jersey',
          poster: '/lp/konveksi/video-printing-poster-720.webp',
          posterSrcSet: '/lp/konveksi/video-printing-poster-360.webp 360w, /lp/konveksi/video-printing-poster-720.webp 720w',
          mp4: '/lp/konveksi/video-printing-720.mp4',
          webm: '/lp/konveksi/video-printing-720.webm',
          width: 720,
          height: 1280,
          duration: '0:07',
        },
      },
      process: { title: 'Order dalam 3 langkah', lead: 'Dari brief sampai jersey dikirim.' },
      faq: { title: 'Pertanyaan umum' },
      cta: {
        title: 'Minta penawaran konveksi jersey',
        lead: 'Isi form singkat atau chat WhatsApp, kami balas di jam kerja 08.00–20.00 WIB.',
      },
      legal: {
        termsHref: '/syarat-ketentuan',
        // Diisi '/kebijakan-privasi' oleh patch Kebijakan Privasi (lihat akhir file).
        privacyHref: '',
        privacyLabel: 'Kebijakan Privasi',
      },
    },
    socialLinks: b2bSocialLinks,
  },
  '/pembuatan-jersey': {
    canonicalPath: '/pembuatan-jersey',
    title: 'Pembuatan Jersey Custom Full Print | MOQ 5 Pcs | AHR',
    description:
      'Pembuatan jersey custom full print sublim untuk tim & komunitas. MOQ 5 pcs, produksi 2–3 hari kerja di workshop Bandung. Chat WhatsApp AHR.',
    keywords: `${sharedKeywords}, pembuatan jersey, jasa pembuatan jersey, buat jersey custom, order pembuatan jersey`,
    hero: {
      eyebrow: 'Pembuatan Jersey Custom',
      title: 'Pembuatan jersey custom — MOQ 5 pcs.',
      body: 'Jasa pembuatan jersey full print sublimasi dari brief desain sampai produksi siap kirim. MOQ 5 pcs, estimasi 2–3 hari kerja dari workshop Bandung.',
      primaryCta: 'Kirim Brief Pembuatan',
      secondaryCta: 'Chat WhatsApp Sekarang',
    },
    formTitle: 'Brief pembuatan jersey',
    formSubtitle: 'Isi jumlah (min. 5 pcs), deadline, dan referensi desain — kami balas via WA.',
    waContext: 'pembuatan jersey',
    stats: sharedStats,
    trustBar: [
      'Pembuatan jersey full print',
      'MOQ 5 pcs',
      'Produksi 2–3 hari kerja',
      'Workshop Bandung',
    ],
    testimonials: [],
    highlights: [
      {
        title: 'Dari ide ke jersey jadi',
        detail: 'Brief → mockup desain → approve → produksi → QC & kirim.',
      },
      {
        title: 'Custom nama & nomor',
        detail: 'Setiap pcs bisa beda nama/nomor pemain tanpa ribet file.',
      },
      {
        title: 'MOQ 5 pcs',
        detail: 'Cocok trial desain sebelum order full tim.',
      },
      {
        title: 'Produksi 2–3 hari kerja',
        detail: 'Estimasi setelah desain final disetujui.',
      },
    ],
    intentBlocks: [
      {
        title: 'Apa yang termasuk di pembuatan jersey AHR?',
        body: 'Konsultasi singkat, mockup desain untuk disetujui, full print sublimasi, jahit, QC, dan update resi pengiriman.',
      },
      {
        title: 'Siapa yang cocok order pembuatan jersey di sini?',
        body: 'Tim futsal/bola, komunitas, sekolah, EO, dan corporate yang butuh seragam cepat tanpa MOQ ratusan pcs.',
      },
      {
        title: 'Berapa lama pembuatan jersey selesai?',
        body: 'Umumnya 2–3 hari kerja setelah desain final dan DP. Deadline ketat bisa dikonfirmasi saat brief WhatsApp.',
      },
    ],
    socialLinks: b2bSocialLinks,
  },
  '/printing-jersey': {
    canonicalPath: '/printing-jersey',
    title: 'Printing Jersey Full Print Sublimasi | MOQ 5 Pcs | AHR',
    description:
      'Printing jersey full print sublimasi warna tajam. MOQ 5 pcs, produksi 2–3 hari kerja. Chat WhatsApp AHR Bandung.',
    keywords: `${sharedKeywords}, printing jersey, jasa printing jersey, jersey custom printing, full print sublimasi`,
    hero: {
      eyebrow: 'Printing Jersey Full Print',
      title: 'Printing jersey full print — MOQ 5 pcs.',
      body: 'Jasa printing jersey sublimasi untuk desain full body, logo klub, dan motif kompleks. Warna tajam, MOQ 5 pcs, produksi 2–3 hari kerja dari workshop Bandung.',
      primaryCta: 'Kirim Brief Printing',
      secondaryCta: 'Chat WhatsApp Sekarang',
    },
    formTitle: 'Brief printing jersey',
    formSubtitle: 'Kirim referensi desain & jumlah — kami balas estimasi printing via WA.',
    waContext: 'printing jersey',
    stats: sharedStats,
    trustBar: [
      'Printing jersey full print',
      'Full print sublimasi',
      'MOQ 5 pcs',
      'Produksi 2–3 hari kerja',
    ],
    testimonials: [],
    highlights: [
      {
        title: 'Full print sublimasi',
        detail: 'Warna menyatu ke serat kain dry-fit.',
      },
      {
        title: 'Desain kompleks OK',
        detail: 'Gradient, motif full body, dan branding klub tetap tajam.',
      },
      {
        title: 'Produksi 2–3 hari kerja',
        detail: 'Estimasi setelah desain disetujui.',
      },
      {
        title: 'MOQ 5 pcs',
        detail: 'Tidak perlu volume besar untuk mulai printing.',
      },
    ],
    intentBlocks: [
      {
        title: 'Kenapa pilih printing jersey sublimasi?',
        body: 'Cocok untuk desain full print, gradient, dan motif kompleks, karena warna menyatu ke serat kain.',
      },
      {
        title: 'File apa yang dibutuhkan untuk printing jersey?',
        body: 'Boleh AI/PSD/PNG resolusi tinggi, atau cukup referensi foto — tim AHR siapkan mockup untuk disetujui sebelum produksi.',
      },
      {
        title: 'Printing jersey untuk tim berulang',
        body: 'Cocok untuk klub yang ganti nama/nomor tiap musim — kirim daftar nama & nomor terbaru saat order ulang.',
      },
    ],
    socialLinks: b2bSocialLinks,
  },
  '/tempat-bikin-jersey': {
    canonicalPath: '/tempat-bikin-jersey',
    title: 'Tempat Bikin Jersey Custom Bandung | MOQ 5 Pcs | AHR',
    description:
      'Tempat bikin jersey custom di Bandung (Katapang). MOQ 5 pcs, produksi 2–3 hari kerja, kirim nasional. Chat WhatsApp.',
    keywords: `${sharedKeywords}, tempat bikin jersey, tempat buat jersey, bikin jersey custom, workshop jersey bandung`,
    hero: {
      eyebrow: 'Tempat Bikin Jersey',
      title: 'Tempat bikin jersey custom — workshop Katapang, Bandung.',
      body: 'Workshop AHR di Katapang, Bandung: desain, printing sublimasi, jahit, dan QC satu atap. MOQ 5 pcs, produksi 2–3 hari kerja, kirim nasional termasuk Jabodetabek.',
      primaryCta: 'Kirim Brief Order',
      secondaryCta: 'Chat WhatsApp Sekarang',
    },
    formTitle: 'Brief tempat bikin jersey',
    formSubtitle: 'Lokal Bandung atau kirim luar kota — isi brief, kami balas via WA.',
    waContext: 'tempat bikin jersey',
    stats: [
      { value: 'Bandung', label: 'workshop Katapang' },
      { value: '08.00–20.00', label: 'jam CS WhatsApp (WIB)' },
      { value: '5 pcs', label: 'minimal order' },
      { value: '2–3 hari kerja', label: 'estimasi produksi' },
    ],
    trustBar: [
      'Tempat bikin jersey di Bandung',
      'Produksi 2–3 hari kerja',
      'MOQ 5 pcs',
      'Produksi 1 atap',
      'Kirim nasional',
    ],
    testimonials: [],
    highlights: [
      {
        title: 'Workshop nyata, bukan dropship',
        detail: 'Kunjungi dengan janji temu — lihat proses printing & jahit.',
      },
      {
        title: 'Satu atap',
        detail: 'Desain, print, jahit, QC di lokasi yang sama.',
      },
      {
        title: 'MOQ 5 pcs',
        detail: 'Cocok untuk tim kecil sampai order instansi.',
      },
      {
        title: 'Kirim ke luar kota',
        detail: 'Bandung produksi, Jabodetabek & nasional via ekspedisi.',
      },
    ],
    intentBlocks: [
      {
        title: 'Di mana tempat bikin jersey AHR?',
        body: 'Bumi Ciborerang Indah, Blk. B No.1, Sangkanhurip, Kec. Katapang, Kabupaten Bandung. Bisa janji temu via WhatsApp sebelum berkunjung.',
      },
      {
        title: 'Harus datang ke workshop?',
        body: 'Tidak wajib. Mayoritas order via WhatsApp + brief online; datang hanya jika ingin lihat proses langsung.',
      },
      {
        title: 'Bisa bikin jersey lalu kirim ke luar Bandung?',
        body: 'Bisa. Produksi di Katapang, lalu kirim nasional — termasuk Jakarta dan kota lain.',
      },
    ],
    socialLinks: b2bSocialLinks,
  },
  '/jersey-tim-komunitas': {
    canonicalPath: '/jersey-tim-komunitas',
    title: 'Jersey Tim & Komunitas Custom | MOQ 5 Pcs | AHR',
    description:
      'Buat baju jersey tim, klub bola, dan komunitas custom full print. MOQ 5 pcs, produksi 2–3 hari kerja. Chat WhatsApp AHR.',
    keywords: `${sharedKeywords}, jersey tim, jersey komunitas, buat baju jersey, custom jersey murah, jersey klub bola`,
    hero: {
      eyebrow: 'Jersey Tim & Komunitas',
      title: 'Buat baju jersey tim & komunitas — MOQ 5 pcs.',
      body: 'Jersey custom untuk futsal, bola, sekolah, dan komunitas. Full print sublimasi, MOQ 5 pcs, produksi 2–3 hari kerja. Konsultasi via WhatsApp.',
      ...sharedCtas,
    },
    formTitle: 'Brief jersey tim / komunitas',
    formSubtitle: 'Isi jumlah anggota tim — kami bantu desain & estimasi via WA.',
    waContext: 'jersey tim komunitas',
    stats: sharedStats,
    trustBar: [
      'Buat baju jersey custom',
      'MOQ 5 pcs',
      'Produksi 2–3 hari kerja',
      'Full print sublimasi',
    ],
    testimonials: [],
    highlights: [
      { title: 'Untuk tim & klub', detail: 'Nama, nomor, dan logo klub bisa dikustom per pemain.' },
      { title: 'Produksi 2–3 hari kerja', detail: 'Estimasi setelah desain disetujui.' },
      { title: 'MOQ 5 pcs', detail: 'Cocok trial desain sebelum order full squad.' },
      { title: 'Chat WhatsApp', detail: 'Kirim referensi desain ke CS 0877-1186-8290 (08.00–20.00 WIB).' },
    ],
    socialLinks: b2bSocialLinks,
  },
  '/konveksi-jersey-bandung': {
    canonicalPath: '/konveksi-jersey-bandung',
    title: 'Konveksi Jersey Bandung | MOQ 5 Pcs | AHR',
    description:
      'Konveksi jersey Bandung & printing jersey Bandung. Workshop Katapang, MOQ 5 pcs, produksi 2–3 hari kerja, kirim nasional.',
    keywords: `${sharedKeywords}, konveksi jersey bandung, jersey murah bandung, printing jersey bandung, vendor jersey bandung`,
    hero: {
      eyebrow: 'Konveksi Jersey Bandung',
      title: 'Konveksi jersey Bandung — workshop Katapang, MOQ 5 pcs.',
      body: 'Workshop di Katapang, Bandung. Printing jersey Bandung full print sublim. MOQ 5 pcs, produksi 2–3 hari kerja, kirim nasional.',
      ...sharedCtas,
    },
    formTitle: 'Brief order Bandung',
    formSubtitle: 'Lokal Bandung atau kirim luar kota — isi brief, kami balas via WA.',
    waContext: 'konveksi jersey bandung',
    stats: [
      { value: 'Bandung', label: 'workshop Katapang' },
      { value: '08.00–20.00', label: 'jam CS WhatsApp (WIB)' },
      { value: '2–3 hari kerja', label: 'estimasi produksi' },
      { value: '5 pcs', label: 'minimal order' },
    ],
    trustBar: [
      'Workshop Bandung (Katapang)',
      'Printing jersey Bandung',
      'MOQ 5 pcs',
      'Produksi 2–3 hari kerja',
    ],
    testimonials: [],
    highlights: sharedHighlights,
    socialLinks: b2bSocialLinks,
  },
  '/jersey-printing-jakarta': {
    canonicalPath: '/jersey-printing-jakarta',
    title: 'Jersey Custom Jakarta | MOQ 5 Pcs | AHR',
    description:
      'Jersey custom Jakarta & jersey printing Jakarta. Produksi Bandung, kirim Jabodetabek, MOQ 5 pcs, produksi 2–3 hari kerja.',
    keywords: `${sharedKeywords}, jersey printing jakarta, konveksi jersey jakarta, vendor jersey jakarta, jersey custom jakarta, tempat bikin jersey jakarta`,
    hero: {
      eyebrow: 'Jersey Printing Jakarta',
      title: 'Jersey custom Jakarta — MOQ 5 pcs, kirim Jabodetabek.',
      body: 'Tempat bikin jersey untuk tim Jabodetabek. Produksi workshop Bandung, dikirim ke Jakarta via ekspedisi. MOQ 5 pcs, produksi 2–3 hari kerja.',
      ...sharedCtas,
    },
    formTitle: 'Brief order Jakarta',
    formSubtitle: 'Isi kebutuhan tim Jakarta — kami balas estimasi + opsi kirim via WA.',
    waContext: 'jersey printing jakarta',
    stats: [
      { value: 'Jakarta', label: 'kirim Jabodetabek' },
      { value: '08.00–20.00', label: 'jam CS WhatsApp (WIB)' },
      { value: '2–3 hari kerja', label: 'estimasi produksi' },
      { value: '5 pcs', label: 'minimal order' },
    ],
    trustBar: [
      'Kirim ke Jabodetabek',
      'MOQ 5 pcs',
      'Produksi 2–3 hari kerja',
      'Full print sublimasi',
    ],
    testimonials: [],
    highlights: [
      { title: 'Fokus Jakarta', detail: 'Alur order jelas untuk tim, komunitas, dan corporate Jabodetabek.' },
      { title: 'Kirim ke Jakarta', detail: 'Produksi di Bandung, dikirim ke Jabodetabek via ekspedisi.' },
      { title: 'MOQ 5 pcs', detail: 'Cocok trial sebelum order full tim.' },
      { title: 'Produksi 2–3 hari kerja', detail: 'Estimasi setelah desain disetujui.' },
    ],
    socialLinks: b2bSocialLinks,
  },
}

// ---------------------------------------------------------------------------
// DRAFT QS 22 Okt 2026 — kampanye "AHR - Search Konveksi B2B" (4 landing page).
// H1 sesuai tema ad group, pembeda di atas fold, WA ber-UTM + prefill relevan, foto produksi asli,
// FAQ singkat (MOQ, lama produksi, cara order, area kirim). Hanya data resmi: MOQ 5 pcs,
// produksi 2–3 hari kerja, CS 0877-1186-8290 (08.00–20.00 WIB). Tanpa harga/angka proyek/testimoni.
// ---------------------------------------------------------------------------
const QS_CAMPAIGN = 'ahr-search-konveksi-b2b'
const QS_DIFFERENTIATOR = 'Min. 5 pcs, jadi 2–3 hari kerja'

function qsTracking(slug, waIntro) {
  return { utmSource: 'google', utmMedium: 'cpc', utmCampaign: QS_CAMPAIGN, utmContent: slug, waIntro }
}

// Foto produksi asli yang sudah ada di situs (/lp/konveksi, dari Komisaris 8 Okt 2026), versi 400–800w webp.
export const b2bProductionPhotos = [
  {
    src: '/lp/konveksi/galeri-panel-print-400.webp',
    alt: 'Panel jersey hasil printing sublimasi di mesin workshop AHR, Katapang',
    caption: 'Printing sublimasi di workshop Katapang',
    width: 400,
    height: 500,
  },
  {
    src: '/lp/konveksi/galeri-obras-400.webp',
    alt: 'Penjahit AHR mengobras kain jersey di workshop Katapang',
    caption: 'Obras & jahit jersey',
    width: 400,
    height: 500,
  },
  {
    src: '/lp/konveksi/produksi-jahit-400.webp',
    alt: 'Proses jahit jersey custom di workshop AHR Katapang',
    caption: 'Jahit & finishing',
    width: 400,
    height: 500,
  },
]

const qsFaqMoq = { question: 'Minimal order berapa pcs?', answer: 'Minimal order 5 pcs per desain.' }
const qsFaqTime = {
  question: 'Berapa lama produksinya?',
  answer: 'Estimasi 2–3 hari kerja setelah desain final disetujui dan DP diterima.',
}
const qsFaqHow = {
  question: 'Bagaimana cara order?',
  answer:
    'Chat WhatsApp 0877-1186-8290 (08.00–20.00 WIB) atau isi form: kirim jumlah, ukuran, deadline, dan referensi desain. Setelah mockup disetujui dan DP masuk, jersey diproduksi.',
}
const qsFaqShip = (answer) => ({ question: 'Bisa kirim ke mana saja?', answer })

const qsOverrides = {
  '/konveksi-jersey-bandung': {
    title: 'Konveksi Jersey Bandung | Min. 5 Pcs, 2–3 Hari Kerja | AHR',
    heroTitle: 'Konveksi Jersey Bandung — Workshop Sendiri di Katapang',
    heroBody: 'Printing jersey full print sublimasi, jahit, dan QC dalam satu workshop di Katapang, Kabupaten Bandung. Kirim ke seluruh Indonesia.',
    secondaryCta: 'Chat WhatsApp Konveksi Bandung',
    waIntro: 'Halo AHR, saya mau tanya konveksi jersey di Bandung (min. 5 pcs).',
    ship: 'Ke seluruh Indonesia via ekspedisi. Untuk area Bandung, bisa ambil di workshop Katapang dengan janji temu.',
  },
  '/jersey-printing-jakarta': {
    title: 'Jersey Printing Jakarta | Min. 5 Pcs, 2–3 Hari Kerja | AHR',
    heroTitle: 'Jersey Printing Jakarta — Kirim ke Jabodetabek',
    heroBody: 'Jersey printing full print sublimasi untuk tim, komunitas, dan kantor di Jakarta. Diproduksi di workshop Bandung, dikirim ke Jabodetabek via ekspedisi.',
    secondaryCta: 'Chat WhatsApp Jersey Jakarta',
    waIntro: 'Halo AHR, saya mau order jersey printing untuk dikirim ke Jakarta (min. 5 pcs).',
    ship: 'Jakarta dan Jabodetabek via ekspedisi, juga ke kota lain di Indonesia. Produksi di workshop Katapang, Bandung.',
  },
  '/vendor-jersey-b2b': {
    title: 'Vendor Jersey B2B | Min. 5 Pcs, 2–3 Hari Kerja | AHR',
    heroTitle: 'Vendor Jersey B2B untuk Tim, Sekolah & Perusahaan',
    heroBody: 'Supplier jersey custom full print sublimasi untuk perusahaan, sekolah, EO, dan reseller. Produksi di workshop sendiri di Katapang, Bandung.',
    secondaryCta: 'Chat WhatsApp Vendor B2B',
    waIntro: 'Halo AHR, saya mencari vendor jersey untuk kebutuhan perusahaan/instansi (min. 5 pcs).',
    ship: 'Ke seluruh Indonesia via ekspedisi, termasuk Jabodetabek. Bisa kirim ke beberapa alamat sesuai kesepakatan.',
  },
  '/kontak-kerja-sama': {
    title: 'Kontak Kerja Sama Produksi Jersey | AHR',
    heroTitle: 'Kontak Kerja Sama Produksi Jersey AHR',
    heroBody: 'Untuk vendor, reseller, sekolah, dan perusahaan yang ingin bekerja sama produksi jersey custom. Hubungi CS via WhatsApp 0877-1186-8290, jam 08.00–20.00 WIB.',
    secondaryCta: 'Chat WhatsApp Kerja Sama',
    waIntro: 'Halo AHR, saya ingin diskusi kerja sama produksi jersey (min. 5 pcs).',
    ship: 'Ke seluruh Indonesia via ekspedisi, termasuk Jabodetabek. Produksi di workshop Katapang, Bandung.',
  },
}

// /kontak-kerja-sama sebelumnya tanpa varian → hero, stats, dan trust bar diambil dari CMS
// ("mulai 10 pcs, produksi 7 hari kerja", "2Jt+", "34+", "Garansi Akurasi"). Sekarang varian sendiri.
b2bLandingVariants['/kontak-kerja-sama'] = {
  canonicalPath: '/kontak-kerja-sama',
  description:
    'Kontak kerja sama produksi jersey custom AHR untuk vendor, reseller, sekolah, dan perusahaan. Min. 5 pcs, produksi 2–3 hari kerja. CS WhatsApp 0877-1186-8290 (08.00–20.00 WIB).',
  keywords: `${sharedKeywords}, kontak ahr, kerja sama produksi jersey, vendor jersey, reseller jersey`,
  hero: { eyebrow: 'Kontak & Kerja Sama', primaryCta: 'Kirim Brief Kerja Sama' },
  formTitle: 'Brief kerja sama',
  formSubtitle: 'Isi singkat — kami balas via WhatsApp pada jam 08.00–20.00 WIB.',
  waContext: 'kontak kerja sama',
  stats: sharedStats,
  trustBar: sharedTrustBar,
  testimonials: [],
  highlights: sharedHighlights,
  socialLinks: b2bSocialLinks,
}

Object.entries(qsOverrides).forEach(([path, o]) => {
  const variant = b2bLandingVariants[path]
  const slug = path.replace(/^\//, '')
  variant.title = o.title
  variant.heroBadge = QS_DIFFERENTIATOR
  variant.hero = { ...variant.hero, title: o.heroTitle, body: o.heroBody, secondaryCta: o.secondaryCta }
  variant.tracking = qsTracking(slug, o.waIntro)
  variant.portfolioItems = b2bProductionPhotos
  variant.faqs = [qsFaqMoq, qsFaqTime, qsFaqHow, qsFaqShip(o.ship)]
  variant.prerender = { ...(variant.prerender || {}), priceLead: `${QS_DIFFERENTIATOR} · CS WhatsApp 0877-1186-8290 (08.00–20.00 WIB)` }
})

// SEO LP organik (draft final Marketing 29 Okt 2026, approve Komisaris 29 Okt 12.00 WIB).
// Template = layout "lean" /konveksi-jersey-printing; konten, FAQ, JSON-LD, dan link WA persis dari draft.
export const seoRelatedLinks = [
  { label: 'Konveksi Jersey Printing', href: '/konveksi-jersey-printing/' },
  { label: 'Jersey Futsal Custom', href: '/jersey-futsal-custom/' },
  { label: 'Jersey Lari Custom', href: '/jersey-lari-custom/' },
  { label: 'Jersey Basket Custom Printing', href: '/jersey-basket-custom-printing/' },
  { label: 'Vendor Jersey Printing Bandung', href: '/vendor-jersey-printing-bandung/' },
  { label: 'Panduan harga jersey printing 2026', href: '/artikel/harga-bikin-jersey-custom-2026/' },
  { label: 'Cara memilih bahan jersey', href: '/artikel/cara-memilih-bahan-jersey-untuk-komunitas-dan-event/' },
  { label: 'Tips desain jersey custom', href: '/artikel/tips-menyusun-desain-jersey-custom-agar-hasil-print-lebih-maksimal/' },
]
b2bLandingVariants['/konveksi-jersey-printing'].relatedLinks = seoRelatedLinks
// Internal link per olahraga + panduan harga (approve Komisaris 30 Okt 2026). Dipakai beranda & /konveksi-jersey-printing/.
export const sportLinkCards = [
  { label: 'Jersey Futsal Custom', href: '/jersey-futsal-custom/' },
  { label: 'Jersey Lari Custom', href: '/jersey-lari-custom/' },
  { label: 'Jersey Basket Custom Printing', href: '/jersey-basket-custom-printing/' },
]
export const priceGuideLink = { label: 'Panduan harga jersey printing 2026', href: '/artikel/harga-bikin-jersey-custom-2026/' }
Object.entries(seoLandingPages).forEach(([path, page]) => {
  const base = structuredClone(b2bLandingVariants['/konveksi-jersey-printing'])
  const words = page.h1.split(' ')
  const cut = Math.max(1, words.findIndex((w) => /^untuk$/i.test(w)))
  base.canonicalPath = path
  base.exactTitle = true
  base.title = page.title
  base.description = page.description
  base.keywords = `${sharedKeywords}, ${page.breadcrumb.toLowerCase()}`
  base.hero = { ...base.hero, eyebrow: page.breadcrumb, title: page.h1, body: page.description }
  base.waContext = page.breadcrumb.toLowerCase()
  base.waHref = page.waHref
  base.tracking = {
    utmSource: 'seo',
    utmMedium: 'organic',
    utmCampaign: page.slug,
    utmContent: page.slug,
    waIntro: decodeURIComponent(page.waHref.split('text=')[1].split('&')[0]),
  }
  base.faqs = page.faqs
  base.faqJsonLd = page.faqJsonLd
  base.seoArticle = { html: page.articleHtml, closingHtml: page.closingHtml }
  base.relatedLinks = seoRelatedLinks.filter((link) => link.href !== `${path}/`)
  base.lean.hero = {
    ...base.lean.hero,
    titleStrong: words.slice(0, cut).join(' '),
    titleLight: words.slice(cut).join(' '),
    subtitle: 'Full print sublimasi: minimal order 5 pcs, produksi 2–3 hari kerja, kirim ke seluruh Indonesia.',
  }
  base.lean.nav = [
    { label: 'Info', href: '#info' },
    ...base.lean.nav,
  ]
  base.lean.faq = { title: page.faqTitle }
  b2bLandingVariants[path] = base
})

export function getB2bLandingVariant(pathname) {
  const normalized = pathname.replace(/\/$/, '') || '/kontak-kerja-sama'
  const variant = b2bLandingVariants[normalized]
  if (!variant) {
    return null
  }

  return {
    ...variant,
    socialLinks: b2bSocialLinks,
    portfolioItems: variant.portfolioItems || b2bPortfolioItems,
    embedLinks: b2bEmbedLinks,
    pricingTiers: b2bPricingTiers,
    pricingDisclaimer: b2bPricingDisclaimer,
    processSteps: variant.processSteps || b2bProcessSteps,
    workshop: b2bWorkshop,
    faqs: variant.faqs || getB2bFaqsForPath(normalized),
    services: b2bServicesByPath[normalized] || b2bServicesByPath['/kontak-kerja-sama'],
    intentBlocks: variant.intentBlocks || [],
  }
}

// Kebijakan Privasi: layout "lean" (LP iklan v2) menautkan halaman privasi resmi, menggantikan slot sementara.
// Sengaja ditulis terpisah di akhir file agar patch privasi tetap bisa digabung dengan patch LP v2 dalam urutan apa pun.
Object.values(b2bLandingVariants).forEach((variant) => {
  if (variant.lean?.legal && !variant.lean.legal.privacyHref) {
    variant.lean.legal.privacyHref = PRIVACY_POLICY_PATH
  }
})

// Hanya /konveksi-jersey-printing/ (approve Komisaris 30 Okt 2026): section 'Jersey Custom per Olahraga' + link panduan harga.
b2bLandingVariants['/konveksi-jersey-printing'].showSportLinks = true
b2bLandingVariants['/konveksi-jersey-printing'].relatedLinks = [
  ...seoRelatedLinks.filter((link) => link.href !== '/konveksi-jersey-printing/'),
]

// Vendor Jersey Printing Bandung (permintaan Komisaris 5 Nov 2026): tautan keluar dari /konveksi-jersey-bandung/ + LocalBusiness JSON-LD.
b2bLandingVariants['/konveksi-jersey-bandung'].relatedLinks = [
  { label: 'Vendor Jersey Printing Bandung', href: '/vendor-jersey-printing-bandung/' },
  { label: 'Printing Jersey', href: '/printing-jersey/' },
  { label: 'Jersey Futsal Custom', href: '/jersey-futsal-custom/' },
  { label: 'Jersey Lari Custom', href: '/jersey-lari-custom/' },
]
b2bLandingVariants['/vendor-jersey-printing-bandung'].localBusinessJsonLd = true
b2bLandingVariants['/vendor-jersey-printing-bandung'].relatedLinks = [
  { label: 'Konveksi Jersey Bandung', href: '/konveksi-jersey-bandung/' },
  { label: 'Printing Jersey', href: '/printing-jersey/' },
  ...seoRelatedLinks.filter((link) => link.href !== '/vendor-jersey-printing-bandung/'),
]
