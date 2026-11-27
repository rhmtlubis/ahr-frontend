import { buildFaqJsonLd } from './realSocialProof.js'

const OFFER =
  'Mulai Rp85.000/pcs, minimal 5 pcs, desain dibantu tim, produksi 2–3 hari kerja setelah desain final dan DP. Kirim ke seluruh Indonesia.'

function wa(campaign, srcLabel) {
  const text = encodeURIComponent(
    `Halo AHR, saya mau konsultasi ${srcLabel} custom. Jumlah ___ pcs, butuh jadi tanggal ___.`,
  )
  return `https://wa.me/6287711868290?text=${text}&utm_source=seo&utm_medium=organic&utm_campaign=${campaign}`
}

const PROCESS_STEPS = [
  { title: 'Kirim brief via WhatsApp', body: 'Sebutkan cabang olahraga, jumlah, ukuran, deadline, dan referensi desain jika ada.' },
  { title: 'Dapat mockup & penawaran', body: 'Tim desain merapikan layout (gratis). Kami kirim perkiraan harga sesuai bahan dan jumlah.' },
  { title: 'Produksi 2–3 hari kerja', body: 'Setelah DP dan desain disetujui, kami print, jahit, dan QC di workshop Katapang, Bandung.' },
  { title: 'Kirim atau ambil', body: 'Barang dicek ulang sebelum dikirim. Repeat order memakai file yang sudah kami simpan.' },
]

export const extraSportLandingPages = {
  '/jersey-sepak-bola-custom': {
    slug: 'jersey-sepak-bola-custom',
    short: 'sepak bola',
    breadcrumb: 'Jersey Sepak Bola Custom',
    key: 'jersey-sepak-bola-custom',
    path: '/jersey-sepak-bola-custom',
    serviceType: 'Jasa pembuatan jersey sepak bola custom',
    title: 'Jersey Sepak Bola Custom Bandung | Mulai Rp85rb, Min. 5 Pcs | AHR',
    description: `Bikin jersey sepak bola custom full print untuk klub, sekolah, dan komunitas. ${OFFER} Produksi di workshop Bandung. Konsultasi gratis via WhatsApp.`,
    h1: 'Jersey Sepak Bola Custom untuk Klub, Sekolah, dan Komunitas',
    heroEyebrow: 'Jersey sepak bola custom',
    heroTitle: 'Jersey sepak bola custom untuk klub dan komunitas',
    heroLead: `Full print sublimasi, desain sesuai identitas tim. ${OFFER} Produksi di workshop Katapang, Bandung.`,
    badgeStrong: 'Mulai Rp85rb',
    badgeLight: '2x revisi gratis',
    articleTitle: 'Cara bikin jersey sepak bola custom yang nyaman dipakai 90 menit',
    articleHtml: `
      <p>Halaman ini untuk klub, sekolah, dan komunitas yang butuh <strong>jersey sepak bola custom</strong> — bukan katalog satuan retail. Produksi di workshop AHR, Katapang, Bandung. ${OFFER}</p>
      <h2>Bahan dan opsi printing untuk sepak bola</h2>
      <p>Untuk sepak bola kami sarankan bahan jersey sport yang ringan dan cukup menyerap keringat, biasanya polyester milano atau milano grade yang dipakai tim. Printing memakai sublimasi full print: warna, sponsor, dan nomor meresap ke serat kain, tidak mudah retak seperti sablon karet.</p>
      <p>Nama dan nomor punggung, kapten, dan sponsor bisa berbeda per pemain. Celana, kaus kaki, dan jaket resmi bisa diselaraskan dalam satu paket, sesuai brief.</p>
      <h2>Alur pemesanan singkat</h2>
      <ol>
        <li>Kirim brief ke WhatsApp: jumlah, ukuran, deadline, dan referensi desain.</li>
        <li>Kami kirim mockup dan penawaran. Desain dan konsultasi gratis.</li>
        <li>Setelah DP dan desain disetujui, produksi 2–3 hari kerja, lalu dikirim atau diambil.</li>
      </ol>
      <p>Lihat juga <a href="/konveksi-jersey-printing/">konveksi jersey custom</a>, <a href="/jersey-futsal-custom/">jersey futsal custom</a>, dan <a href="/all-products/">katalog jersey</a>. Kategori produk: <a href="/all-products?category=sepak-bola">sepak bola</a>.</p>
    `,
    processTitle: 'Dari brief sampai jersey klub siap pakai',
    processSteps: PROCESS_STEPS,
    waHref: wa('jersey-sepak-bola-custom', '[SEO-sepakbola] jersey sepak bola'),
    waLabel: 'Konsultasi jersey sepak bola via WhatsApp',
    faqTitle: 'Pertanyaan umum jersey sepak bola custom',
    faqs: [
      { question: 'Berapa harga jersey sepak bola custom?', answer: OFFER + ' Harga final tergantung bahan, jumlah, dan detail desain. Kirim brief, penawaran kami kirim via WhatsApp.' },
      { question: 'Berapa minimal order jersey sepak bola?', answer: 'Minimal 5 pcs. Desain dibantu tim, produksi 2–3 hari kerja setelah desain final dan DP. Kirim ke seluruh Indonesia.' },
      { question: 'Berapa lama produksi jersey sepak bola custom?', answer: 'Setelah desain dan DP disetujui, produksi biasa 2–3 hari kerja. Jadwal padat akan kami sampaikan di awal.' },
      { question: 'Bahan apa yang dipakai untuk jersey sepak bola?', answer: 'Kami sarankan polyester milano atau bahan jersey sport yang nyaman dipakai 90 menit. Pilihan final menyesuaikan budget dan cuaca lapangan.' },
      { question: 'Apakah nama dan nomor pemain bisa berbeda-beda?', answer: 'Bisa. Kami susun roster (nama, nomor, ukuran) sebelum print. Sponsor dan logo klub bisa masuk di mockup yang sama.' },
      { question: 'Bagaimana cara mulai order?', answer: 'Kirim brief ke WhatsApp: jumlah, ukuran, deadline, dan referensi desain. Mockup dan konsultasi gratis.' },
    ],
    faqJsonLd: null,
    relatedTitle: 'Halaman terkait jersey custom',
    relatedLinks: [
      { label: 'Konveksi jersey custom', href: '/konveksi-jersey-printing/' },
      { label: 'Jersey futsal custom', href: '/jersey-futsal-custom/' },
      { label: 'Jersey basket custom', href: '/jersey-basket-custom-printing/' },
      { label: 'Katalog jersey', href: '/all-products/' },
    ],
  },
  '/jersey-badminton-custom': {
    slug: 'jersey-badminton-custom',
    short: 'badminton',
    breadcrumb: 'Jersey Badminton Custom',
    key: 'jersey-badminton-custom',
    path: '/jersey-badminton-custom',
    serviceType: 'Jasa pembuatan jersey badminton custom',
    title: 'Jersey Badminton Custom Bandung | Mulai Rp85rb, Min. 5 Pcs | AHR',
    description: `Bikin jersey badminton custom yang ringan dan breathable untuk klub dan event. ${OFFER} Produksi di workshop Bandung. Konsultasi gratis via WhatsApp.`,
    h1: 'Jersey Badminton Custom untuk Klub, Event, dan Komunitas',
    heroEyebrow: 'Jersey badminton custom',
    heroTitle: 'Jersey badminton custom yang ringan di lapangan',
    heroLead: `Bahan ringan, full print, cocok untuk pertandingan dan event. ${OFFER} Produksi di workshop Katapang, Bandung.`,
    badgeStrong: 'Mulai Rp85rb',
    badgeLight: '2x revisi gratis',
    articleTitle: 'Jersey badminton custom: ringan, breathable, desain sesuai klub',
    articleHtml: `
      <p>Halaman ini untuk klub, event, dan komunitas yang butuh <strong>jersey badminton custom</strong>. Ini halaman pemesanan, berbeda dari <a href="/artikel/jersey-badminton-custom/">artikel panduan jersey badminton</a>. Produksi di workshop AHR, Katapang, Bandung. ${OFFER}</p>
      <h2>Bahan dan opsi printing untuk badminton</h2>
      <p>Badminton butuh kain yang ringan dan cepat kering agar ayunan tangan tidak terasa berat. Kami biasanya memakai polyester sport ringan atau milano thin, di-print sublimasi full print agar motif, sponsor, dan nama meresap merata tanpa menambah ketebalan sablon.</p>
      <p>Model kaus dan kaos berkerah (polo) bisa disesuaikan. Rok, celana, dan jaket tim bisa diselaraskan dalam satu desain.</p>
      <h2>Alur pemesanan singkat</h2>
      <ol>
        <li>Kirim brief ke WhatsApp: jumlah, ukuran, deadline, dan referensi desain.</li>
        <li>Kami kirim mockup dan penawaran. Desain dan konsultasi gratis.</li>
        <li>Setelah DP dan desain disetujui, produksi 2–3 hari kerja, lalu dikirim atau diambil.</li>
      </ol>
      <p>Lihat juga <a href="/konveksi-jersey-printing/">konveksi jersey custom</a>, <a href="/jersey-lari-custom/">jersey lari custom</a>, <a href="/artikel/jersey-badminton-custom/">artikel jersey badminton custom</a>, dan <a href="/all-products/">katalog jersey</a>. Kategori produk: <a href="/all-products?category=badminton">badminton</a>.</p>
    `,
    processTitle: 'Dari brief sampai jersey klub siap pakai',
    processSteps: PROCESS_STEPS,
    waHref: wa('jersey-badminton-custom', '[SEO-badminton] jersey badminton'),
    waLabel: 'Konsultasi jersey badminton via WhatsApp',
    faqTitle: 'Pertanyaan umum jersey badminton custom',
    faqs: [
      { question: 'Berapa harga jersey badminton custom?', answer: OFFER + ' Harga final tergantung bahan, jumlah, dan detail desain. Kirim brief, penawaran kami kirim via WhatsApp.' },
      { question: 'Berapa minimal order jersey badminton?', answer: 'Minimal 5 pcs. Desain dibantu tim, produksi 2–3 hari kerja setelah desain final dan DP. Kirim ke seluruh Indonesia.' },
      { question: 'Berapa lama produksi jersey badminton custom?', answer: 'Setelah desain dan DP disetujui, produksi biasa 2–3 hari kerja. Jadwal padat akan kami sampaikan di awal.' },
      { question: 'Bahan apa yang nyaman untuk badminton?', answer: 'Kami sarankan polyester sport yang ringan dan cepat kering. Pilihan final menyesuaikan model (kaus atau polo) dan budget.' },
      { question: 'Apakah bisa pakai model polo, bukan kaus?', answer: 'Bisa. Model kaus atau polo, plus celana/rok dan jaket, bisa diselaraskan dalam satu mockup.' },
      { question: 'Bagaimana cara mulai order?', answer: 'Kirim brief ke WhatsApp: jumlah, ukuran, deadline, dan referensi desain. Mockup dan konsultasi gratis.' },
    ],
    faqJsonLd: null,
    relatedTitle: 'Halaman terkait jersey custom',
    relatedLinks: [
      { label: 'Artikel jersey badminton custom', href: '/artikel/jersey-badminton-custom/' },
      { label: 'Konveksi jersey custom', href: '/konveksi-jersey-printing/' },
      { label: 'Jersey lari custom', href: '/jersey-lari-custom/' },
      { label: 'Katalog jersey', href: '/all-products/' },
    ],
  },
}

for (const page of Object.values(extraSportLandingPages)) {
  page.faqJsonLd = buildFaqJsonLd(page.faqs)
}
