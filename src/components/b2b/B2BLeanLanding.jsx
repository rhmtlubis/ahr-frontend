import { useEffect, useRef, useState } from 'react'
import { LEAN_DRAFT_MARKER, buildLeanTopHtml, leanIcon } from '../../lib/b2bLeanLanding.js'
import './B2BLeanLanding.css'
import CookieSettingsLink from '../layout/CookieSettingsLink.jsx'
import { sportLinkCards, priceGuideLink } from '../../lib/homeSportLinks.js'
import { toCanonicalPath } from '../../lib/canonicalPath.js'
import SocialProofSection from '../social/SocialProofSection.jsx'
import '../social/SocialProofSection.css'

const BENEFIT_ICONS = {
  moq: 'M4 7h16M4 12h16M4 17h10',
  time: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v4l3 2',
  print: 'M7 8V3h10v5M7 17H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M7 14h10v7H7z',
  factory: 'M3 21V10l6 4V10l6 4V6l6 3v12H3Zm4-4h2m4 0h2',
}

function SvgIcon({ path }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={path} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function InlineIcon({ name }) {
  // Ikon statis milik kita sendiri (bukan input pengguna).
  return <span className="lv2-ico-wrap" style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: leanIcon(name) }} />
}

/** Tampilkan penanda draft [PERLU DATA OWNER] sebagai highlight yang mencolok. */
function Marked({ text }) {
  const split = new RegExp(`(${LEAN_DRAFT_MARKER.source})`)
  return String(text)
    .split(split)
    .map((part, index) =>
      LEAN_DRAFT_MARKER.test(part) ? (
        <mark className="lv2-ph" key={index}>
          {part}
        </mark>
      ) : (
        part
      ),
    )
}

/**
 * Video bukti produksi: poster + klik untuk putar. Elemen <video> baru dibuat setelah diklik,
 * jadi saat halaman dibuka tidak ada request video sama sekali. Poster pun baru dimuat saat
 * section mendekati viewport (IntersectionObserver), ukuran kotak tetap (aspect-ratio) → CLS 0.
 */
function ClickToPlayVideo({ video }) {
  const [playing, setPlaying] = useState(false)
  // Tanpa IntersectionObserver (browser lama): langsung tampilkan poster (tetap lazy).
  const [near, setNear] = useState(() => typeof IntersectionObserver === 'undefined')
  const boxRef = useRef(null)

  useEffect(() => {
    const target = boxRef.current
    if (!target || typeof IntersectionObserver === 'undefined') {
      return undefined
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true)
          observer.disconnect()
        }
      },
      { rootMargin: '300px 0px' },
    )
    observer.observe(target)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="lv2-video" ref={boxRef}>
      {playing ? (
        <video
          className="lv2-video-media"
          width={video.width}
          height={video.height}
          poster={video.poster}
          preload="none"
          controls
          autoPlay
          muted
          playsInline
        >
          <source src={video.webm} type="video/webm" />
          <source src={video.mp4} type="video/mp4" />
        </video>
      ) : (
        <button type="button" className="lv2-video-btn" onClick={() => setPlaying(true)}>
          {near ? (
            <img
              className="lv2-video-media"
              src={video.poster}
              srcSet={video.posterSrcSet}
              sizes="(min-width: 900px) 340px, 300px"
              width={video.width}
              height={video.height}
              alt=""
              loading="lazy"
              decoding="async"
            />
          ) : (
            <span className="lv2-video-media" />
          )}
          <span className="lv2-video-play" aria-hidden="true">
            <svg viewBox="0 0 24 24" focusable="false">
              <path d="M8 5v14l11-7z" fill="currentColor" />
            </svg>
          </span>
          <span className="lv2-video-label">
            Putar video ({video.duration})<span className="lv2-sr"> – {video.title}</span>
          </span>
        </button>
      )}
    </div>
  )
}

export default function B2BLeanLanding({
  variant,
  whatsappHref,
  onWhatsAppClick,
  form,
  setForm,
  status,
  onSubmit,
  children,
}) {
  const lean = variant.lean
  // Header + hero sudah dirender statis oleh prerender (di luar #root) supaya LCP tidak menunggu JS.
  // Saat `vite dev` (tanpa prerender) hero dirender di sini dari HTML builder yang sama.
  const [hasStaticTop] = useState(() => typeof document !== 'undefined' && Boolean(document.getElementById('lv2-top')))
  const [stickyHidden, setStickyHidden] = useState(false)
  const formRef = useRef(null)

  // Semua link WA (statis maupun React) memakai data-wa="<location>": update href dengan atribusi runtime
  // dan kirim GA4 wa_click. Klik WA TIDAK memicu konversi "Lead form B2B".
  useEffect(() => {
    const links = document.querySelectorAll('a[data-wa]')
    links.forEach((link) => {
      link.setAttribute('href', whatsappHref)
    })
  })

  useEffect(() => {
    const handleClick = (event) => {
      const link = event.target.closest?.('a[data-wa]')
      if (link) {
        onWhatsAppClick(link.getAttribute('data-wa') || 'unknown')
      }
    }
    document.addEventListener('click', handleClick, true)
    return () => document.removeEventListener('click', handleClick, true)
  }, [onWhatsAppClick])

  // Form singkat di hero: HTML-nya statis (prerender, di luar #root), jadi submit ditangani lewat listener.
  // Memakai onSubmit (handleSubmit) yang sama dengan form bawah → 1 POST + 1 konversi "Lead form B2B" per
  // submit yang berhasil; tidak ada data-wa di form, jadi konversi WA tidak ikut terpicu.
  const onSubmitRef = useRef(onSubmit)
  useEffect(() => {
    onSubmitRef.current = onSubmit
  })
  useEffect(() => {
    const heroForm = document.getElementById('lv2-hero-form')
    if (!heroForm) {
      return undefined
    }
    const statusEl = heroForm.querySelector('.lv2-hero-form-status')
    const button = heroForm.querySelector('button[type="submit"]')
    const label = button?.querySelector('.lv2-hf-label')
    const idleLabel = label?.textContent || ''
    const input = (key) => heroForm.querySelector(`[data-hf="${key}"]`)
    let busy = false

    const setHeroStatus = ({ state, message, field }) => {
      busy = state === 'loading'
      if (button) button.disabled = busy
      if (label) label.textContent = busy ? 'Mengirim...' : idleLabel
      if (statusEl) {
        statusEl.hidden = !message
        statusEl.textContent = message || ''
        statusEl.className = `lv2-form-status lv2-hero-form-status lv2-form-status--${state}`
      }
      ;['name', 'phone', 'qty', 'segment'].forEach((key) => {
        const el = input(key)
        if (el) el.setAttribute('aria-invalid', String(state === 'error' && field === key))
      })
      if (state === 'error' && field) {
        ;(field === 'segment' ? input('segment')?.querySelector('input') : input(field))?.focus()
      }
      if (state === 'success') heroForm.reset()
    }

    const handleHeroSubmit = (event) => {
      event.preventDefault()
      if (busy) return
      onSubmitRef.current(
        event,
        'b2b-lean-hero-form',
        {
          name: input('name')?.value || '',
          phone: input('phone')?.value || '',
          quantity_estimate: input('qty')?.value || '',
          segment: heroForm.querySelector('input[name="hf_segment"]:checked')?.value || '',
        },
        setHeroStatus,
      )
    }
    heroForm.addEventListener('submit', handleHeroSubmit)
    return () => heroForm.removeEventListener('submit', handleHeroSubmit)
  }, [])

  useEffect(() => {
    const target = formRef.current
    if (!target || typeof IntersectionObserver === 'undefined') {
      return undefined
    }
    const observer = new IntersectionObserver(([entry]) => setStickyHidden(entry.isIntersecting), {
      rootMargin: '0px 0px -80px 0px',
    })
    observer.observe(target)
    return () => observer.disconnect()
  }, [])

  const showGallerySlots = Boolean(variant.draftMarkers && lean.gallery.showPlaceholderSlots)
  const showClientSlots = Boolean(variant.draftMarkers && lean.gallery.showClientSlots)
  const clients = lean.gallery.clients || []
  const galleryCount = lean.gallery.photos.length + (showGallerySlots ? lean.gallery.slots.length : 0)

  const update = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }))
  const waProps = { href: whatsappHref, target: '_blank', rel: 'noopener noreferrer' }

  return (
    <div className="lv2 lv2-page">
      {hasStaticTop ? null : (
        <div className="lv2-top" dangerouslySetInnerHTML={{ __html: buildLeanTopHtml(variant) }} />
      )}

      <main>
        {variant.seoArticle ? (
          <section className="lv2-section lv2-section--white" id="info" aria-label={variant.hero?.title}>
            <div className="lv2-wrap lv2-article" dangerouslySetInnerHTML={{ __html: variant.seoArticle.html }} />
          </section>
        ) : null}
        <section className="lv2-section lv2-section--white" id="keunggulan" aria-labelledby="lv2-benefits-title">
          <div className="lv2-wrap">
            <div className="lv2-head">
              <span className="lv2-kicker">Keunggulan</span>
              <h2 className="lv2-h2" id="lv2-benefits-title">
                {lean.benefits.title}
              </h2>
              <p className="lv2-lead">{lean.benefits.lead}</p>
            </div>
            <ul className="lv2-benefits">
              {lean.benefits.items.map((item) => (
                <li className="lv2-benefit" key={item.title}>
                  <span className="lv2-benefit-ico">
                    <SvgIcon path={BENEFIT_ICONS[item.icon]} />
                  </span>
                  <strong>{item.value}</strong>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="lv2-section" id="galeri" aria-labelledby="lv2-gallery-title">
          <div className="lv2-wrap">
            <div className="lv2-head">
              <span className="lv2-kicker">Galeri</span>
              <h2 className="lv2-h2" id="lv2-gallery-title">
                {lean.gallery.title}
              </h2>
              <p className="lv2-lead">{lean.gallery.lead}</p>
            </div>
            <ul className={`lv2-gallery${galleryCount % 2 ? ' lv2-gallery--odd' : ''}`}>
              {lean.gallery.photos.map((photo) => (
                <li key={photo.src}>
                  <figure>
                    <img
                      src={photo.src}
                      srcSet={photo.srcSet}
                      sizes="(min-width: 1240px) 370px, (min-width: 640px) 31vw, 46vw"
                      width={photo.width}
                      height={photo.height}
                      alt={photo.alt}
                      loading="lazy"
                      decoding="async"
                    />
                    <figcaption>{photo.caption}</figcaption>
                  </figure>
                </li>
              ))}
              {showGallerySlots
                ? lean.gallery.slots.map((slot) => (
                    <li className="lv2-slot" key={slot}>
                      <SvgIcon path="M4 7h3l2-3h6l2 3h3v13H4zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
                      <span>
                        <Marked text={slot} />
                      </span>
                    </li>
                  ))
                : null}
            </ul>

            {clients.length > 0 || showClientSlots ? (
              <div className="lv2-clients">
                <h3>{lean.gallery.clientsTitle}</h3>
                <ul className="lv2-client-row">
                  {clients.map((client) => (
                    <li className="lv2-client-slot" key={client.name}>
                      <img
                        src={client.src}
                        width={client.width}
                        height={client.height}
                        alt={client.name}
                        loading="lazy"
                        decoding="async"
                      />
                    </li>
                  ))}
                  {clients.length === 0
                    ? Array.from({ length: lean.gallery.clientSlots }, (_, index) => (
                        <li className="lv2-client-slot" key={index}>
                          <Marked text={lean.gallery.clientSlotLabel} />
                        </li>
                      ))
                    : null}
                </ul>
              </div>
            ) : null}
          </div>
        </section>

        {variant.showSocialProof ? (
          <section className="lv2-section lv2-section--white" id="bukti-sosial-wrap" aria-label="Bukti sosial">
            <div className="lv2-wrap">
              <SocialProofSection
                showGallery={false}
                heading="Dipercaya klien dan komunitas yang sudah order"
                lead="Logo klien dan testimoni berasal dari data resmi di situs AHR. Foto proses produksi ada di galeri di atas."
              />
            </div>
          </section>
        ) : null}

        {lean.proof?.video ? (
          <section className="lv2-section lv2-section--white" id="produksi" aria-labelledby="lv2-proof-title">
            <div className="lv2-wrap lv2-proof">
              <div className="lv2-head">
                <span className="lv2-kicker">{lean.proof.kicker}</span>
                <h2 className="lv2-h2" id="lv2-proof-title">
                  {lean.proof.title}
                </h2>
                <p className="lv2-lead">{lean.proof.lead}</p>
              </div>
              <ClickToPlayVideo video={lean.proof.video} />
            </div>
          </section>
        ) : null}

        <section className="lv2-section" id="alur" aria-labelledby="lv2-steps-title">
          <div className="lv2-wrap">
            <div className="lv2-head">
              <span className="lv2-kicker">Alur order</span>
              <h2 className="lv2-h2" id="lv2-steps-title">
                {lean.process.title}
              </h2>
              <p className="lv2-lead">{lean.process.lead}</p>
            </div>
            <ol className="lv2-steps">
              {variant.processSteps.map((step, index) => (
                <li className="lv2-step" key={step.title}>
                  <span className="lv2-step-num" aria-hidden="true">
                    {index + 1}
                  </span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {variant.showSportLinks ? (
          <section className="lv2-section lv2-section--white" id="jersey-per-olahraga" aria-labelledby="lv2-sport-title">
            <div className="lv2-wrap">
              <div className="lv2-head">
                <span className="lv2-kicker">Per Olahraga</span>
                <h2 className="lv2-h2" id="lv2-sport-title">
                  Jersey Custom per Olahraga
                </h2>
              </div>
              <ul className="lv2-benefits lv2-sport-links">
                {sportLinkCards
                  .filter((link) => toCanonicalPath(link.href) !== toCanonicalPath(`${variant.canonicalPath || ''}/`))
                  .map((link) => (
                  <li className="lv2-benefit" key={link.href}>
                    <a href={toCanonicalPath(link.href)}>
                      <h3>{link.label}</h3>
                      <p>Lihat detail &rarr;</p>
                    </a>
                  </li>
                ))}
                <li className="lv2-benefit" key={priceGuideLink.href}>
                  <a href={toCanonicalPath(priceGuideLink.href)}>
                    <h3>{priceGuideLink.label}</h3>
                    <p>Baca panduan &rarr;</p>
                  </a>
                </li>
              </ul>
            </div>
          </section>
        ) : null}

        <section className="lv2-section lv2-section--white" id="faq" aria-labelledby="lv2-faq-title">
          <div className="lv2-wrap lv2-split">
            <div className="lv2-head">
              <span className="lv2-kicker">FAQ</span>
              <h2 className="lv2-h2" id="lv2-faq-title">
                {lean.faq.title}
              </h2>
            </div>
            <div className="lv2-faq">
              {variant.faqs.map((faq) => (
                <details key={faq.question}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {variant.seoArticle?.closingHtml ? (
          <section className="lv2-section" aria-label="Mulai order">
            <div className="lv2-wrap lv2-article" dangerouslySetInnerHTML={{ __html: variant.seoArticle.closingHtml }} />
          </section>
        ) : null}
        <section className="lv2-section" id="form" aria-labelledby="lv2-cta-title" ref={formRef}>
          <div className="lv2-wrap">
            <div className="lv2-cta">
              <div>
                <span className="lv2-kicker">Penawaran</span>
                <h2 className="lv2-h2" id="lv2-cta-title">
                  {lean.cta.title}
                </h2>
                <p className="lv2-lead">{lean.cta.lead}</p>
                <div className="lv2-cta-actions">
                  <a className="lv2-btn lv2-btn--primary" data-wa="cta" {...waProps}>
                    <InlineIcon name="whatsapp" />
                    <span>Chat WhatsApp {lean.contact.whatsappDisplay}</span>
                  </a>
                </div>
                <ul className="lv2-contact">
                  <li>
                    <InlineIcon name="clock" />
                    <span>CS WhatsApp {lean.contact.whatsappDisplay}, {lean.contact.hours}</span>
                  </li>
                  <li>
                    <InlineIcon name="pin" />
                    <span>
                      Workshop: {lean.contact.address}.{' '}
                      <a href={toCanonicalPath(lean.contact.mapUrl)} target="_blank" rel="noopener noreferrer">
                        Buka Google Maps
                      </a>
                    </span>
                  </li>
                </ul>
              </div>

              <form className="lv2-form" onSubmit={(event) => onSubmit(event, 'b2b-lean-form')}>
                <h3>{variant.formTitle}</h3>
                <p className="lv2-form-sub">{variant.formSubtitle}</p>
                <label className="lv2-field">
                  Nama PIC *
                  <input required name="name" autoComplete="name" value={form.name} onChange={update('name')} />
                </label>
                <label className="lv2-field">
                  No. WhatsApp *
                  <input
                    required
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={update('phone')}
                  />
                </label>
                <label className="lv2-field">
                  Tim / sekolah / perusahaan
                  <input name="organization" autoComplete="organization" value={form.organization} onChange={update('organization')} />
                </label>
                <div className="lv2-form-row">
                  <label className="lv2-field">
                    Jumlah (min. 5 pcs) *
                    <input
                      required
                      name="quantity_estimate"
                      inputMode="numeric"
                      value={form.quantity_estimate}
                      onChange={update('quantity_estimate')}
                    />
                  </label>
                  <label className="lv2-field">
                    Kebutuhan
                    <select name="segment" value={form.segment} onChange={update('segment')}>
                      <option value="school-corporate">Sekolah / Corporate</option>
                      <option value="team-order">Tim / Komunitas</option>
                      <option value="reseller-collab">Reseller / Kolaborasi</option>
                      <option value="vendor-partnership">Kerja Sama Vendor</option>
                    </select>
                  </label>
                </div>
                <label className="lv2-field">
                  Catatan (ukuran, deadline, referensi)
                  <textarea name="notes" rows="3" value={form.notes} onChange={update('notes')} />
                </label>
                <button className="lv2-btn lv2-btn--dark" type="submit" disabled={status.state === 'loading'}>
                  {status.state === 'loading' ? 'Mengirim...' : 'Kirim Form Penawaran'}
                </button>
                <p className="lv2-form-note">
                  Dengan mengirim form, Anda setuju dihubungi via WhatsApp sesuai{' '}
                  {lean.legal.privacyHref ? (
                    <a href={toCanonicalPath(lean.legal.privacyHref)}>Kebijakan Privasi</a>
                  ) : variant.draftMarkers ? (
                    <Marked text={lean.legal.privacyLabel} />
                  ) : (
                    'Kebijakan Privasi'
                  )}
                  .
                </p>
                {status.message ? (
                  <p className={`lv2-form-status lv2-form-status--${status.state}`} role="status">
                    {status.message}
                  </p>
                ) : null}
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="lv2-footer">
        <div className="lv2-wrap lv2-footer-inner">
          <div>
            <p className="lv2-footer-brand">
              <img src={lean.brand.logo} width="32" height="28" alt="" loading="lazy" decoding="async" />
              CV AHR Printing · AHR Corporation
            </p>
            <p>{lean.contact.address}</p>
          </div>
          <nav className="lv2-footer-links" aria-label="Tautan legal">
            <a href={toCanonicalPath(lean.legal.termsHref)}>Syarat &amp; Ketentuan</a>
            {lean.legal.privacyHref ? (
              <a href={toCanonicalPath(lean.legal.privacyHref)}>Kebijakan Privasi</a>
            ) : variant.draftMarkers ? (
              <span>
                <Marked text={lean.legal.privacyLabel} />
              </span>
            ) : null}
            <a href={toCanonicalPath('/profil')}>Profil perusahaan</a>
            <CookieSettingsLink className="cookie-settings-link lv2-cookie-link" />
          </nav>
          {variant.relatedLinks?.length ? (
            <nav className="lv2-footer-links" aria-label="Halaman terkait">
              {variant.relatedLinks.map((link) => (
                <a key={link.href} href={toCanonicalPath(link.href)}>
                  {link.label}
                </a>
              ))}
            </nav>
          ) : null}
        </div>
      </footer>

      <div className={`lv2-sticky${stickyHidden ? ' is-hidden' : ''}`}>
        <a className="lv2-btn lv2-btn--primary" data-wa="sticky" {...waProps}>
          <InlineIcon name="whatsapp" />
          <span>Chat WhatsApp</span>
        </a>
        <a className="lv2-btn lv2-btn--ghost" href="#form" data-form-cta="sticky">
          <InlineIcon name="form" />
          <span>Isi Form</span>
        </a>
      </div>

      {children}
    </div>
  )
}
