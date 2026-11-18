import { REAL_PRODUCTION_GALLERY, normalizeClientLogos, normalizeSiteTestimonials } from '../../lib/realSocialProof.js'

export default function SocialProofSection({
  brands,
  testimonials,
  gallery,
  showGallery = true,
  showLogos = true,
  heading = 'Bukti kerja dari klien dan workshop kami',
  kicker = 'Dipercaya klien',
  lead = 'Logo dan testimoni diambil dari data resmi di situs AHR. Foto adalah proses dan hasil produksi di workshop Katapang. Kami tidak menampilkan rating atau kutipan yang tidak terverifikasi.',
}) {
  const logos = showLogos ? normalizeClientLogos(brands) : []
  const quotes = normalizeSiteTestimonials(testimonials)
  const photos = showGallery ? (Array.isArray(gallery) && gallery.length > 0 ? gallery : REAL_PRODUCTION_GALLERY) : []

  if (!logos.length && !quotes.length && !photos.length) {
    return null
  }

  return (
    <section className="social-proof-section" id="bukti-sosial" aria-labelledby="social-proof-title">
      <div className="social-proof-head">
        <span className="social-proof-kicker">{kicker}</span>
        <h2 id="social-proof-title">{heading}</h2>
        <p>{lead}</p>
      </div>

      {logos.length > 0 ? (
        <ul className="social-proof-logos" aria-label="Logo klien yang sudah tampil di beranda AHR">
          {logos.map((logo) => (
            <li key={logo.label}>
              {logo.image ? (
                <img src={logo.image} alt={logo.label} width={logo.width || 160} height={logo.height || 80} loading="lazy" decoding="async" />
              ) : (
                <span>{logo.label}</span>
              )}
            </li>
          ))}
        </ul>
      ) : null}

      {quotes.length > 0 ? (
        <div className="social-proof-quotes">
          {quotes.map((item) => (
            <figure className="social-proof-quote" key={`${item.name}-${item.organization}`}>
              <blockquote>{item.quote}</blockquote>
              <figcaption>
                <strong>{item.name}</strong>
                {item.organization ? <span>{item.organization}</span> : null}
                {item.order_context ? <span>{item.order_context}</span> : null}
              </figcaption>
            </figure>
          ))}
        </div>
      ) : null}

      {photos.length > 0 ? (
        <ul className="social-proof-gallery" aria-label="Galeri foto produksi dan hasil jersey">
          {photos.map((photo) => (
            <li key={photo.src}>
              <figure>
                <img
                  src={photo.src}
                  srcSet={photo.srcSet}
                  sizes="(min-width: 900px) 180px, 46vw"
                  width={photo.width || 400}
                  height={photo.height || 500}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                />
                {photo.caption ? <figcaption>{photo.caption}</figcaption> : null}
              </figure>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  )
}
