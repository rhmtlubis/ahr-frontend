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
import { extraSportLandingPages } from './seoSportLandingPages.js'
import { buildFaqJsonLd } from './realSocialProof.js'
import { OFFICIAL_OFFERS, OFFICIAL_OFFER_LINE } from './officialFacts.js'
export { sportLinkCards, priceGuideLink } from './homeSportLinks.js'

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
    src: '/lp/proof/jahit-480.webp',
    srcSet: '/lp/proof/jahit-480.webp 480w, /lp/proof/jahit-800.webp 800w',
    width: 480,
    height: 720,
    alt: 'Proses jahit jersey di workshop AHR',
    caption: 'Proses produksi jersey custom di workshop Katapang',
  },
  {
    src: '/lp/proof/print-480.webp',
    srcSet: '/lp/proof/print-480.webp 480w, /lp/proof/print-800.webp 800w',
    width: 480,
    height: 640,
    alt: 'Hasil print jersey sublim AHR',
    caption: 'Hasil jersey full print sublim untuk tim',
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
    title: 'Konveksi Jersey Custom untuk Order Tim, Minimal 5 Pcs | AHR',
    description:
      'Konveksi jersey untuk order tim, dari brief sampai kirim. Desain, jahit, dan QC di workshop sendiri Katapang, Kabupaten Bandung. Minimal 5 pcs. WhatsApp 0877-1186-8290.',
    keywords: `${sharedKeywords}, konveksi jersey custom, order jersey tim, workshop jersey bandung, minimal 5 pcs`,
    hero: {
      eyebrow: 'Konveksi Jersey Custom',
      title: 'Konveksi Jersey Custom untuk Order Tim, Minimal 5 Pcs',
      body: 'Order tim dikerjakan satu atap di workshop sendiri Katapang, Kabupaten Bandung: konsultasi, mockup, full print sublimasi, jahit, QC, lalu kirim. Minimal 5 pcs. Teknik cetaknya dijelaskan di halaman printing jersey.',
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
      {
        question: 'Apa bedanya halaman ini dengan printing jersey?',
        answer:
          'Halaman ini untuk order tim dari brief sampai jersey dikirim, minimal 5 pcs. Halaman printing jersey menjelaskan teknik full print sublimasi pada bahan dry-fit.',
      },
      { question: 'Minimal order berapa pcs?', answer: 'Minimal order 5 pcs untuk satu order tim.' },
      { question: 'Berapa lama produksinya?', answer: 'Estimasi 2–3 hari kerja setelah desain disetujui dan DP diterima.' },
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
        titleLight: 'untuk Order Tim, Minimal 5 Pcs',
        subtitle: 'Dari brief sampai jersey jadi di workshop sendiri Katapang, Kabupaten Bandung. Minimal order 5 pcs.',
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
    title: 'Printing Jersey Sublimasi Full Print Dry-Fit | AHR',
    description:
      'Jasa printing jersey: teknik full print sublimasi pada bahan dry-fit. Warna menyatu ke serat kain, dikerjakan di workshop sendiri Katapang, Kabupaten Bandung. WhatsApp 0877-1186-8290.',
    keywords:
      'printing jersey, jasa printing jersey, sublimasi jersey, full print sublimasi, dry-fit, printing jersey bandung, ahr corporation',
    serviceType: 'Printing jersey full print sublimasi dry-fit',
    schemaName: 'Printing Jersey Sublimasi Full Print Dry-Fit',
    hero: {
      eyebrow: 'Jasa Printing Jersey',
      title: 'Printing Jersey Sublimasi Full Print Dry-Fit',
      body: 'Halaman ini menjelaskan teknik printing jersey: full print sublimasi pada bahan dry-fit, dengan warna yang menyatu ke serat kain. Pengerjaan di workshop sendiri Katapang, Kabupaten Bandung. Order tim dari brief sampai jersey jadi (minimal 5 pcs) ada di halaman konveksi jersey printing.',
      primaryCta: 'Kirim Referensi Desain',
      secondaryCta: 'Chat WhatsApp Printing',
    },
    formTitle: 'Brief file printing',
    formSubtitle: 'Kirim file atau referensi motif. Untuk order tim utuh, sebut jumlah (minimal 5 pcs).',
    waContext: 'printing jersey sublimasi',
    stats: sharedStats,
    trustBar: ['Full print sublimasi', 'Bahan dry-fit', 'Workshop Katapang, Kabupaten Bandung', 'Minimal cetak 5 pcs'],
    testimonials: [],
    highlights: [
      {
        title: 'Full print sublimasi',
        detail: 'Desain dicetak ke seluruh permukaan. Warna menyatu ke serat kain dry-fit, bukan lapisan tinta yang menumpuk.',
      },
      {
        title: 'Bukan halaman order tim',
        detail: 'Yang dijelaskan di sini adalah teknik cetaknya. Jalur order tim dari brief sampai kirim ada di konveksi jersey printing.',
      },
      {
        title: 'File desain',
        detail: 'AI, PSD, atau PNG resolusi tinggi. Belum punya file? Kirim referensi foto untuk mockup.',
      },
      {
        title: 'Workshop sendiri',
        detail: 'Printing dikerjakan di Katapang, Kabupaten Bandung, lalu panel dijahit dan dicek di tempat yang sama.',
      },
    ],
    intentBlocks: [
      {
        title: 'Apa itu printing jersey sublimasi?',
        body: 'Full print sublimasi mencetak desain ke bahan dry-fit sehingga warna menjadi bagian dari serat kain. Gradasi, motif penuh, dan logo bisa masuk ke seluruh permukaan jersey.',
      },
      {
        title: 'Apa bedanya dengan konveksi jersey printing?',
        body: 'Printing jersey adalah penjelasan teknik cetaknya. Konveksi jersey printing adalah jalur order tim: konsultasi, mockup, jahit, QC, dan kirim, dengan minimal 5 pcs.',
      },
      {
        title: 'Di mana printing dikerjakan?',
        body: 'Di workshop sendiri AHR, Bumi Ciborerang Indah Blk. B No.1, Sangkanhurip, Kec. Katapang, Kabupaten Bandung. Kunjungan dengan janji temu via WhatsApp 0877-1186-8290.',
      },
    ],
    processSteps: [
      { title: 'Kirim file atau referensi', detail: 'AI, PSD, PNG resolusi tinggi, atau foto motif yang ingin dicetak.' },
      { title: 'Cek mockup', detail: 'Tim AHR siapkan mockup sebelum desain masuk ke kain.' },
      { title: 'Full print sublimasi', detail: 'Desain dicetak ke bahan dry-fit. Warna menyatu ke serat kain.' },
      { title: 'Jahit dan QC', detail: 'Panel yang sudah dicetak dijahit dan dicek di workshop Katapang, lalu dikirim.' },
    ],
    faqs: [
      {
        question: 'Printing jersey AHR memakai teknik apa?',
        answer:
          'Full print sublimasi pada bahan dry-fit. Warna menyatu ke serat kain, sehingga desain bisa memenuhi seluruh permukaan jersey.',
      },
      {
        question: 'Apa bedanya halaman ini dengan konveksi jersey printing?',
        answer:
          'Halaman ini menjelaskan teknik cetaknya. Halaman konveksi jersey printing untuk order tim dari brief, desain, jahit, QC, sampai kirim, dengan minimal 5 pcs.',
      },
      {
        question: 'File apa yang perlu dikirim?',
        answer:
          'AI, PSD, atau PNG resolusi tinggi. Jika belum ada file, kirim referensi foto. Tim kami siapkan mockup sebelum produksi.',
      },
      {
        question: 'Di mana printing dikerjakan?',
        answer:
          'Di workshop sendiri AHR: Bumi Ciborerang Indah Blk. B No.1, Sangkanhurip, Kec. Katapang, Kabupaten Bandung, Jawa Barat 40921.',
      },
      {
        question: 'Apakah bisa dicetak di bawah 5 pcs?',
        answer: 'Tidak. Minimal 5 pcs, sama dengan ketentuan order jersey custom AHR.',
      },
      {
        question: 'Bagaimana mulai konsultasi printing?',
        answer: 'Chat WhatsApp 0877-1186-8290, pukul 08.00–20.00 WIB.',
      },
    ],
    prerender: {
      priceLead: 'Full print sublimasi dry-fit · workshop Katapang, Kabupaten Bandung · minimal 5 pcs',
      hidePricing: true,
    },
    relatedLinks: [
      { label: 'Konveksi jersey printing — order tim, minimal 5 pcs', href: '/konveksi-jersey-printing/' },
      { label: 'Jersey basket custom untuk tim basket', href: '/jersey-basket-custom-printing/' },
      { label: 'Vendor jersey printing Bandung', href: '/vendor-jersey-printing-bandung/' },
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
  { label: 'Jersey Sepak Bola Custom', href: '/jersey-sepak-bola-custom/' },
  { label: 'Jersey Lari Custom', href: '/jersey-lari-custom/' },
  { label: 'Jersey Basket Custom Printing', href: '/jersey-basket-custom-printing/' },
  { label: 'Jersey Badminton Custom', href: '/jersey-badminton-custom/' },
  { label: 'Katalog jersey custom', href: '/all-products/' },
  { label: 'Vendor Jersey Printing Bandung', href: '/vendor-jersey-printing-bandung/' },
  { label: 'Panduan harga jersey printing 2026', href: '/artikel/harga-bikin-jersey-custom-2026/' },
  { label: 'Cara memilih bahan jersey', href: '/artikel/cara-memilih-bahan-jersey-untuk-komunitas-dan-event/' },
  { label: 'Tips desain jersey custom', href: '/artikel/tips-menyusun-desain-jersey-custom-agar-hasil-print-lebih-maksimal/' },
]
b2bLandingVariants['/konveksi-jersey-printing'].relatedLinks = seoRelatedLinks
// Tautan olahraga ada di homeSportLinks.js supaya beranda tidak ikut mengunduh modul ini.
const allSeoLandingPages = { ...seoLandingPages, ...extraSportLandingPages }
Object.entries(allSeoLandingPages).forEach(([path, page]) => {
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
  { label: 'Printing jersey — teknik sublimasi dry-fit', href: '/printing-jersey/' },
  ...seoRelatedLinks.filter((link) => link.href !== '/konveksi-jersey-printing/'),
]

// Pembedaan intent (Nov 2026), setelah clone halaman SEO.
// /vendor-jersey-printing-bandung/ sudah ter-clone sebelum blok ini, jadi tidak ikut berubah.
const konveksiTeamOrder = b2bLandingVariants['/konveksi-jersey-printing']
konveksiTeamOrder.serviceType = 'Konveksi jersey custom untuk order tim'
konveksiTeamOrder.schemaName = 'Konveksi Jersey Custom untuk Order Tim, Minimal 5 Pcs'
konveksiTeamOrder.omitSchemaOffer = true
konveksiTeamOrder.prerender = {
  ...konveksiTeamOrder.prerender,
  priceLead: 'Order tim · minimal 5 pcs · produksi 2–3 hari kerja · workshop Katapang · WhatsApp 0877-1186-8290',
}
konveksiTeamOrder.highlights = [
  { title: 'Order tim satu atap', detail: 'Dari brief, mockup, printing, jahit, QC, sampai kirim.' },
  { title: 'Minimal 5 pcs', detail: 'Cukup untuk tim kecil, sekolah, dan komunitas.' },
  { title: 'Workshop sendiri', detail: 'Katapang, Kabupaten Bandung. Bukan halaman teknik cetak.' },
  { title: 'Produksi 2–3 hari kerja', detail: 'Estimasi setelah desain disetujui dan DP diterima.' },
]
konveksiTeamOrder.lean.hero.badgeStrong = 'Order tim'
konveksiTeamOrder.lean.hero.badgeLight = 'min. 5 pcs'
konveksiTeamOrder.lean.benefits = {
  ...konveksiTeamOrder.lean.benefits,
  title: 'Kenapa order tim lewat konveksi AHR',
  lead: 'Desain, printing, jahit, dan QC dalam satu workshop. Tim kecil tetap dilayani, mulai 5 pcs.',
  items: [
    { icon: 'moq', value: '5 pcs', title: 'Minimal order tim', detail: 'Cukup untuk satu tim kecil. Tidak perlu ratusan pcs.' },
    { icon: 'time', value: '2–3 hari kerja', title: 'Estimasi produksi', detail: 'Dihitung setelah desain disetujui dan DP diterima.' },
    { icon: 'print', value: 'Full print', title: 'Sublimasi dry-fit', detail: 'Warna menyatu ke serat kain. Detail teknik ada di halaman Printing Jersey.' },
    { icon: 'factory', value: 'Satu atap', title: 'Desain, jahit, QC', detail: 'Di workshop sendiri Katapang, Kabupaten Bandung.' },
  ],
}
konveksiTeamOrder.lean.proof = {
  ...konveksiTeamOrder.lean.proof,
  title: 'Produksi order tim di workshop sendiri',
  lead: 'Cuplikan mesin sublimasi di Katapang, bagian dari pengerjaan order tim.',
}
konveksiTeamOrder.lean.process = {
  title: 'Alur order tim',
  lead: 'Dari brief sampai jersey dikirim. Minimal 5 pcs.',
}
konveksiTeamOrder.lean.cta = {
  title: 'Minta penawaran order tim',
  lead: 'Sebut jumlah (minimal 5 pcs) atau chat WhatsApp. Kami balas pukul 08.00–20.00 WIB.',
}

const printingTechnique = b2bLandingVariants['/printing-jersey']
printingTechnique.omitSchemaOffer = true

const basketTeam = b2bLandingVariants['/jersey-basket-custom-printing']
basketTeam.serviceType = 'Jersey basket custom untuk tim basket'
basketTeam.schemaName = 'Jersey Basket Custom untuk Tim Basket'
basketTeam.omitSchemaOffer = true
basketTeam.lean.hero.subtitle =
  'Full print sublimasi dry-fit untuk tim basket, minimal 5 pcs. Workshop sendiri di Katapang, Kabupaten Bandung.'
basketTeam.lean.benefits = {
  ...basketTeam.lean.benefits,
  title: 'Kenapa tim basket order di AHR',
  lead: 'Mulai 5 pcs untuk satu tim basket. Full print sublimasi dry-fit, dikerjakan di workshop sendiri.',
}
basketTeam.lean.process = {
  title: 'Alur order jersey basket custom',
  lead: 'Dari daftar pemain tim basket sampai jersey dikirim.',
}
basketTeam.lean.cta = {
  title: 'Minta penawaran jersey basket custom',
  lead: 'Sebut jumlah pemain (minimal 5 pcs) atau chat WhatsApp. Kami balas pukul 08.00–20.00 WIB.',
}
basketTeam.relatedLinks = [
  { label: 'Printing jersey — teknik sublimasi dry-fit', href: '/printing-jersey/' },
  { label: 'Konveksi jersey printing — order tim dari brief sampai kirim', href: '/konveksi-jersey-printing/' },
  ...seoRelatedLinks.filter(
    (link) => link.href !== '/jersey-basket-custom-printing/' && link.href !== '/konveksi-jersey-printing/',
  ),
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

// Relevansi LP iklan Search B2B (approve Owner 18 Nov 2026 10:12 WIB).
// Hanya klaim terverifikasi: MOQ 5 pcs, jadi 2–3 hari kerja, workshop sendiri Katapang. Tanpa harga/promo/gratis desain.
{
  const k = b2bLandingVariants['/konveksi-jersey-printing']
  k.title = 'Konveksi & Printing Jersey Custom Tim | Min. 5 Pcs, 2–3 Hari Kerja | AHR'
  k.description =
    'Tempat bikin jersey custom untuk tim: printing sublimasi, jahit, dan QC di workshop sendiri Katapang, Kabupaten Bandung. Minimal 5 pcs, jadi 2–3 hari kerja. WhatsApp 0877-1186-8290.'
  k.schemaName = 'Konveksi & Printing Jersey Custom untuk Tim, Minimal 5 Pcs'
  k.hero = {
    ...k.hero,
    title: 'Konveksi & Printing Jersey Custom untuk Tim, Minimal 5 Pcs',
    body: 'Tempat bikin jersey custom untuk tim: konsultasi, mockup, printing sublimasi, jahit, dan QC satu atap di workshop sendiri Katapang, Kabupaten Bandung. Minimal 5 pcs, jadi 2–3 hari kerja setelah desain disetujui.',
  }
  k.lean.hero = {
    ...k.lean.hero,
    titleStrong: 'Konveksi & Printing Jersey Custom',
    titleLight: 'untuk Tim, Minimal 5 Pcs',
    subtitle:
      'Tempat bikin jersey untuk tim: printing sublimasi, jahit, dan QC di workshop sendiri Katapang, Kabupaten Bandung. Jadi 2–3 hari kerja setelah desain disetujui.',
    badgeStrong: 'Min. 5 pcs',
    badgeLight: 'jadi 2–3 hari kerja',
  }
  k.highlights = k.highlights.map((h) =>
    h.title === 'Workshop sendiri'
      ? { ...h, detail: 'Katapang, Kabupaten Bandung. Kunjungi dengan janji temu via WhatsApp.' }
      : h,
  )
  k.lean.benefits = {
    ...k.lean.benefits,
    items: k.lean.benefits.items.map((i) =>
      i.icon === 'print' ? { ...i, detail: 'Warna menyatu ke serat kain dry-fit, dicetak di workshop sendiri.' } : i,
    ),
  }
  k.faqs = k.faqs.map((f) =>
    f.question.startsWith('Apa bedanya')
      ? {
          question: 'Apakah printing jersey dikerjakan sendiri?',
          answer:
            'Ya. Printing full print sublimasi, jahit, dan QC dikerjakan di workshop sendiri Katapang, Kabupaten Bandung, lalu dikirim via ekspedisi.',
        }
      : f,
  )
  k.prerender = {
    ...k.prerender,
    priceLead: 'Minimal 5 pcs · jadi 2–3 hari kerja · printing sublimasi di workshop Katapang · WhatsApp 0877-1186-8290',
  }

  const t = b2bLandingVariants['/tempat-bikin-jersey']
  t.heroBadge = QS_DIFFERENTIATOR
  t.tracking = {
    utmSource: 'google',
    utmMedium: 'cpc',
    utmCampaign: 'ahr_search_b2b',
    utmContent: 'lp_tempat_bikin_jersey',
    waIntro: 'Halo AHR, saya mau bikin jersey custom (min. 5 pcs).',
  }
  t.portfolioItems = b2bProductionPhotos
  t.prerender = {
    ...(t.prerender || {}),
    priceLead: `${QS_DIFFERENTIATOR} · CS WhatsApp 0877-1186-8290 (08.00–20.00 WIB)`,
  }
}

// Harga & ketentuan resmi (update 27 Nov 2026): mulai Rp85.000/pcs, min. 5 pcs, desain dibantu tim & 2x revisi gratis.
export const OWNER_OFFERS_20261118 = ['Harga mulai Rp85.000/pcs', 'Minimal 5 pcs, jadi 2–3 hari kerja', 'Desain dibantu tim, 2x revisi gratis']
{
  const k = b2bLandingVariants['/konveksi-jersey-printing']
  k.lean.hero = { ...k.lean.hero, offers: OWNER_OFFERS_20261118 }
  k.faqs = k.faqs.map((f) =>
    /berapa harga/i.test(f.question)
      ? {
          ...f,
          answer:
            'Harga mulai Rp85.000/pcs; harga final tergantung bahan, jumlah, dan detail desain. Desain dibantu tim, konsultasi gratis. Kirim brief, penawaran kami kirim via WhatsApp.',
        }
      : f,
  )
  k.prerender = { ...k.prerender, priceLead: `${OWNER_OFFERS_20261118.join(' · ')} · ${k.prerender.priceLead}` }

  const t = b2bLandingVariants['/tempat-bikin-jersey']
  t.heroOffers = OWNER_OFFERS_20261118
  t.prerender = { ...(t.prerender || {}), priceLead: `${OWNER_OFFERS_20261118.join(' · ')} · ${t.prerender.priceLead}` }
}


// SEO-FIX-20261118 (approve Komisaris 18 Nov 14:57 WIB): samakan penawaran resmi,
// bedakan kata kunci utama antar LP, dan perkuat tautan internal. Tabel paket i18n tidak diubah.
const OFFER_META =
  'Mulai Rp85.000/pcs, minimal 5 pcs, desain dibantu tim, produksi 2–3 hari kerja setelah desain final dan DP. Kirim ke seluruh Indonesia.'

const CROSS_LINKS = [
  { label: 'Konveksi jersey custom untuk tim', href: '/konveksi-jersey-printing/' },
  { label: 'Tempat bikin jersey di Bandung', href: '/tempat-bikin-jersey/' },
  { label: 'Konveksi jersey Bandung', href: '/konveksi-jersey-bandung/' },
  { label: 'Printing jersey sublimasi', href: '/printing-jersey/' },
  { label: 'Pembuatan jersey custom', href: '/pembuatan-jersey/' },
  { label: 'Jersey futsal custom', href: '/jersey-futsal-custom/' },
  { label: 'Jersey sepak bola custom', href: '/jersey-sepak-bola-custom/' },
  { label: 'Jersey lari custom', href: '/jersey-lari-custom/' },
  { label: 'Jersey basket custom', href: '/jersey-basket-custom-printing/' },
  { label: 'Jersey badminton custom', href: '/jersey-badminton-custom/' },
  { label: 'Katalog jersey custom', href: '/all-products/' },
  { label: 'Jersey printing Jakarta', href: '/jersey-printing-jakarta/' },
  { label: 'Vendor jersey printing Bandung', href: '/vendor-jersey-printing-bandung/' },
]

function withCrossLinks(path, extras = []) {
  const self = `${path}/`
  const seen = new Set()
  const out = []
  for (const link of [...extras, ...CROSS_LINKS]) {
    if (!link?.href || link.href === self || seen.has(link.href)) continue
    seen.add(link.href)
    out.push(link)
  }
  return out
}

function applyOfficialOfferToVariant(path, { title, description, heroTitle, badgeStrong = 'Mulai Rp85rb', badgeLight = '2x revisi gratis' } = {}) {
  const v = b2bLandingVariants[path]
  if (!v) return
  if (title) v.title = title
  if (description) v.description = description
  v.omitSchemaOffer = false
  v.heroOffers = OFFICIAL_OFFERS
  if (v.hero) {
    v.hero = {
      ...v.hero,
      ...(heroTitle ? { title: heroTitle } : {}),
    }
  }
  v.heroBadge = `${badgeStrong} · ${badgeLight}`
  if (v.lean?.hero) {
    v.lean.hero = { ...v.lean.hero, offers: OFFICIAL_OFFERS, badgeStrong, badgeLight }
  }
  v.prerender = {
    ...(v.prerender || {}),
    priceLead: `${OFFICIAL_OFFER_LINE} · Minimal 5 pcs · jadi 2–3 hari kerja · WhatsApp 0877-1186-8290`,
  }
  const hasPriceFaq = Array.isArray(v.faqs) && v.faqs.some((f) => /berapa harga/i.test(f.question || ''))
  if (Array.isArray(v.faqs) && !hasPriceFaq) {
    v.faqs = [
      {
        question: 'Berapa harga jersey custom?',
        answer:
          'Harga mulai Rp85.000/pcs; harga final tergantung bahan, jumlah, dan detail desain. Desain dibantu tim, konsultasi gratis. Kirim brief, penawaran kami kirim via WhatsApp.',
      },
      ...v.faqs,
    ]
  }
}

applyOfficialOfferToVariant('/konveksi-jersey-printing', {
  title: 'Konveksi Jersey Custom Tim | Mulai Rp85rb, Min. 5 Pcs | AHR',
  description: `Konveksi jersey custom untuk order tim, dari brief sampai kirim di workshop Katapang. ${OFFER_META} WhatsApp 0877-1186-8290.`,
})
applyOfficialOfferToVariant('/tempat-bikin-jersey', {
  title: 'Tempat Bikin Jersey Custom Bandung | Mulai Rp85rb | AHR',
  description: `Tempat bikin jersey custom di workshop Katapang, Bandung. ${OFFER_META} Chat WhatsApp.`,
})
applyOfficialOfferToVariant('/konveksi-jersey-bandung', {
  title: 'Konveksi Jersey Bandung | Mulai Rp85rb, Min. 5 Pcs | AHR',
  description: `Konveksi jersey Bandung di workshop sendiri Katapang. ${OFFER_META} Kirim nasional.`,
  heroTitle: 'Konveksi Jersey Bandung — Workshop Sendiri di Katapang',
})
applyOfficialOfferToVariant('/jersey-futsal-custom', {
  title: 'Jersey Futsal Custom Bandung | Mulai Rp85rb, Min. 5 Pcs | AHR',
  description: `Bikin jersey futsal custom full print untuk tim dan komunitas di Bandung. ${OFFER_META} Chat WhatsApp AHR.`,
  heroTitle: 'Bikin Jersey Futsal Custom untuk Tim dan Komunitas di Bandung',
})
applyOfficialOfferToVariant('/pembuatan-jersey', {
  title: 'Pembuatan Jersey Custom | Min. 5 Pcs, Jadi 2–3 Hari | AHR',
  description: 'Pembuatan jersey custom untuk tim: minimal 5 pcs, desain dibantu tim, produksi 2–3 hari kerja setelah desain final dan DP. Kirim ke seluruh Indonesia.',
  heroTitle: 'Pembuatan jersey custom — mulai Rp85.000, MOQ 5 pcs.',
})
applyOfficialOfferToVariant('/printing-jersey', {
  title: 'Printing Jersey Sublimasi Full Print | Mulai Rp85rb | AHR',
  description: `Jasa printing jersey sublimasi full print dry-fit di workshop sendiri. ${OFFER_META}`,
})
applyOfficialOfferToVariant('/jersey-lari-custom', {
  title: 'Jersey Lari Custom Bandung | Mulai Rp85rb, Min. 5 Pcs | AHR',
  description: `Jersey lari custom untuk running club dan event, produksi Bandung. ${OFFER_META}`,
  heroTitle: 'Jersey Lari Custom untuk Running Club dan Event, Produksi Bandung',
})
applyOfficialOfferToVariant('/jersey-basket-custom-printing', {
  title: 'Jersey Basket Custom Bandung | Mulai Rp85rb, Min. 5 Pcs | AHR',
  description: `Jersey basket custom printing untuk tim basket, produksi Bandung. ${OFFER_META}`,
  heroTitle: 'Jersey Basket Custom untuk Tim Basket, Produksi Bandung',
})
applyOfficialOfferToVariant('/jersey-sepak-bola-custom', {
  title: 'Jersey Sepak Bola Custom Bandung | Mulai Rp85rb, Min. 5 Pcs | AHR',
  description: `Bikin jersey sepak bola custom full print untuk klub, sekolah, dan komunitas di Bandung. ${OFFER_META}`,
  heroTitle: 'Jersey Sepak Bola Custom untuk Klub, Sekolah, dan Komunitas',
})
applyOfficialOfferToVariant('/jersey-badminton-custom', {
  title: 'Jersey Badminton Custom Bandung | Mulai Rp85rb, Min. 5 Pcs | AHR',
  description: `Bikin jersey badminton custom yang ringan untuk klub dan event, produksi Bandung. ${OFFER_META}`,
  heroTitle: 'Jersey Badminton Custom untuk Klub, Event, dan Komunitas',
})
applyOfficialOfferToVariant('/jersey-tim-komunitas', {
  title: 'Jersey Tim & Komunitas Custom | Mulai Rp85rb, MOQ 5 Pcs | AHR',
  description: `Buat jersey tim dan komunitas custom. ${OFFER_META}`,
})
applyOfficialOfferToVariant('/jersey-printing-jakarta', {
  title: 'Jersey Printing Jakarta | Mulai Rp85rb, Kirim Jabodetabek | AHR',
  description: `Jersey printing untuk tim Jakarta/Jabodetabek, diproduksi di Bandung. ${OFFER_META}`,
  heroTitle: 'Jersey Printing Jakarta — Kirim ke Jabodetabek',
})
applyOfficialOfferToVariant('/vendor-jersey-printing-bandung', {
  title: 'Vendor Jersey Printing Bandung | Mulai Rp85rb, MOQ 5 Pcs | AHR',
  description: `Vendor jersey printing Bandung, workshop sendiri Katapang. ${OFFER_META}`,
})
applyOfficialOfferToVariant('/vendor-jersey-b2b', {
  title: 'Vendor Jersey B2B | Mulai Rp85rb, Min. 5 Pcs | AHR',
  description: `Vendor jersey B2B untuk perusahaan, sekolah, dan reseller. ${OFFER_META}`,
})


for (const path of Object.keys(b2bLandingVariants)) {
  const v = b2bLandingVariants[path]
  if (v) v.relatedLinks = withCrossLinks(path, v.relatedLinks || [])
}

// SEO-FIX 18 Nov 2026 16:46 WIB: perkuat 3 LP jenis + 2 LP baru, bukti sosial nyata, FAQ 5–6 + FAQPage.
const SPORT_TYPE_PATHS = [
  '/jersey-futsal-custom',
  '/jersey-sepak-bola-custom',
  '/jersey-lari-custom',
  '/jersey-basket-custom-printing',
  '/jersey-badminton-custom',
]

const SPORT_TYPE_FAQS = {
  '/jersey-futsal-custom': [
    { question: 'Berapa harga jersey futsal custom?', answer: 'Harga mulai Rp85.000/pcs; harga final tergantung bahan, jumlah, dan detail desain. Desain dibantu tim, konsultasi gratis. Kirim brief, penawaran kami kirim via WhatsApp.' },
    { question: 'Berapa minimal order untuk bikin jersey futsal custom?', answer: 'Minimal order 5 pcs, cocok untuk tim inti futsal maupun tim dengan pemain cadangan. Desain dibantu tim, produksi 2–3 hari kerja setelah desain final dan DP.' },
    { question: 'Berapa lama proses pembuatan jersey futsal?', answer: 'Setelah desain final disetujui dan DP diterima, produksi biasa 2–3 hari kerja. Jadwal padat akan kami sampaikan di awal.' },
    { question: 'Apakah tim kami harus punya desain sendiri?', answer: 'Tidak harus. Cukup kirim logo tim dan referensi warna; desain dibantu tim kami sampai mockup siap disetujui. Desain dan konsultasi gratis.' },
    { question: 'Apakah nama dan nomor punggung tiap pemain bisa berbeda?', answer: 'Bisa. Kirim daftar nama, nomor punggung, dan ukuran setiap pemain, lalu semuanya kami sesuaikan pada desain full print.' },
    { question: 'Bagaimana cara mulai order jersey futsal custom?', answer: 'Kirim brief ke WhatsApp: jumlah, ukuran, deadline, dan referensi desain. Mockup dan konsultasi gratis.' },
  ],
  '/jersey-lari-custom': [
    { question: 'Berapa harga jersey lari custom?', answer: 'Harga mulai Rp85.000/pcs; harga final tergantung bahan, jumlah, dan detail desain. Desain dibantu tim, konsultasi gratis. Kirim brief, penawaran kami kirim via WhatsApp.' },
    { question: 'Berapa minimal order jersey lari custom?', answer: 'Minimal 5 pcs. Untuk event atau club dengan peserta banyak, rekap ukuran bisa dikirim bertahap. Desain dibantu tim, produksi 2–3 hari kerja setelah desain final dan DP.' },
    { question: 'Berapa lama produksi jersey lari custom?', answer: 'Setelah desain dan DP disetujui, produksi biasa 2–3 hari kerja. Untuk race pack, sampaikan tanggal event di awal.' },
    { question: 'Bahan apa yang dipakai untuk jersey lari?', answer: 'Kami sarankan bahan jersey sport yang ringan dan cepat kering agar nyaman dipakai long run maupun race. Pilihan final menyesuaikan budget dan cuaca.' },
    { question: 'Apakah nama, bib, atau logo sponsor bisa berbeda per peserta?', answer: 'Bisa. Kirim daftar nama atau nomor, ukuran, dan kebutuhan sponsor. Kami sesuaikan di mockup sebelum print.' },
    { question: 'Bagaimana cara mulai order jersey lari custom?', answer: 'Kirim brief ke WhatsApp: jumlah, ukuran, deadline event, dan referensi desain. Mockup dan konsultasi gratis.' },
  ],
  '/jersey-basket-custom-printing': [
    { question: 'Berapa harga jersey basket custom?', answer: 'Harga mulai Rp85.000/pcs; harga final tergantung bahan, jumlah, dan detail desain. Desain dibantu tim, konsultasi gratis. Kirim brief, penawaran kami kirim via WhatsApp.' },
    { question: 'Berapa minimal order jersey basket custom?', answer: 'Minimal 5 pcs. Desain dibantu tim, produksi 2–3 hari kerja setelah desain final dan DP. Kirim ke seluruh Indonesia.' },
    { question: 'Berapa lama produksi jersey basket custom?', answer: 'Setelah desain dan DP disetujui, produksi biasa 2–3 hari kerja. Sisakan waktu kirim sebelum jadwal pertandingan.' },
    { question: 'Bahan dan printing apa yang dipakai untuk jersey basket?', answer: 'Printing memakai sublimasi full print agar nomor, nama, dan sponsor meresap ke kain. Bahan jersey sport dipilih agar nyaman saat lari dan lompat; ukuran pemain basket sering lebih besar, jadi rekap ukuran tiap pemain penting.' },
    { question: 'Apakah nomor dan nama pemain bisa berbeda-beda?', answer: 'Bisa. Nomor harus kontras agar mudah dibaca wasit. Kirim daftar nama, nomor, dan ukuran sebelum desain final.' },
    { question: 'Bagaimana cara mulai order jersey basket custom?', answer: 'Kirim brief ke WhatsApp: jumlah, ukuran, deadline, dan referensi desain. Mockup dan konsultasi gratis.' },
  ],
}

const SPORT_ARTICLE_LINKS = `
<p><strong>Penawaran resmi:</strong> Mulai Rp85.000/pcs, minimal 5 pcs, desain dibantu tim &amp; 2x revisi gratis, produksi 2–3 hari kerja setelah desain final disetujui dan DP diterima. Sample fisik opsional, garansi cetak ulang, kirim ke seluruh Indonesia. Buka Minggu 08.00–20.00 WIB. Produksi di workshop Katapang, Bandung.</p>
<p>Lihat juga <a href="/konveksi-jersey-printing/">konveksi jersey custom</a>, <a href="/jersey-futsal-custom/">jersey futsal custom</a>, <a href="/jersey-sepak-bola-custom/">jersey sepak bola custom</a>, <a href="/jersey-basket-custom-printing/">jersey basket custom</a>, <a href="/jersey-lari-custom/">jersey lari custom</a>, <a href="/jersey-badminton-custom/">jersey badminton custom</a>, dan <a href="/all-products/">katalog jersey</a>.</p>
`

for (const path of SPORT_TYPE_PATHS) {
  const v = b2bLandingVariants[path]
  if (!v) continue
  v.showSportLinks = true
  v.showSocialProof = true
  if (SPORT_TYPE_FAQS[path]) {
    v.faqs = SPORT_TYPE_FAQS[path]
  }
  if (Array.isArray(v.faqs) && v.faqs.length > 6) {
    v.faqs = v.faqs.slice(0, 6)
  }
  v.faqJsonLd = buildFaqJsonLd(v.faqs)
  if (v.seoArticle?.html && !v.seoArticle.html.includes('Penawaran resmi:')) {
    v.seoArticle = { ...v.seoArticle, html: `${v.seoArticle.html}${SPORT_ARTICLE_LINKS}` }
  }
  if (v.hero && v.hero.title) {
    const words = v.hero.title.split(' ')
    const cut = Math.max(1, words.findIndex((w) => /^untuk$/i.test(w)))
    if (v.lean?.hero) {
      v.lean.hero = {
        ...v.lean.hero,
        titleStrong: words.slice(0, cut).join(' '),
        titleLight: words.slice(cut).join(' '),
      }
    }
  }
}

b2bLandingVariants['/konveksi-jersey-printing'].showSportLinks = true
