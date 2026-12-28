import { useEffect, useLayoutEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, CalendarDays, Clock3 } from 'lucide-react'
import { Navigate, useParams } from 'react-router-dom'
import Link from './components/routing/CanonicalLink.jsx'
import './App.css'
import './ArticlePage.css'
import CookieConsentBanner from './components/layout/CookieConsentBanner'
import SiteFooter from './components/layout/SiteFooter'
import SiteHeader from './components/layout/SiteHeader'
import { fetchCatalogLandingPage } from './lib/api'
import { fetchArticle, fetchArticles, optimizedArticleCoverPath } from './lib/articles.js'
import { initializeAnalyticsAndTrackCurrentPage, trackEvent, updateConsent } from './lib/analytics'
import { getConsentPreferences, setConsentPreferences } from './lib/consent'
import { useCart } from './lib/cart.jsx'
import { useLanguage } from './lib/i18n.jsx'
import { getLandingChromeContent } from './lib/landingContent'
import { getRetailHeaderActions, isCssStore } from './lib/storeConfig'
import { clearPersonalizationData } from './lib/personalization'
import { buildArticleStructuredData } from './lib/structuredData.js'
import useDocumentTitle from './lib/useDocumentTitle'
import { toCanonicalPath } from './lib/canonicalPath.js'

function formatArticleDate(date, locale) {
  return new Intl.DateTimeFormat(locale === 'en' ? 'en-US' : 'id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(date))
}

function ArticleDetailPage() {
  const { articleSlug } = useParams()
  const { language, t } = useLanguage()
  const { itemCount } = useCart()
  const [article, setArticle] = useState(undefined)
  const [relatedArticles, setRelatedArticles] = useState([])
  const [pageContent, setPageContent] = useState(() =>
    getLandingChromeContent({}, { hashPrefix: '/', locale: language }),
  )

  const [consentPreferences, setConsentPreferencesState] = useState({
    analytics: 'unknown',
    personalization: 'unknown',
  })

  useEffect(() => {
    setConsentPreferencesState(getConsentPreferences())
  }, [])

  const applyConsentPreferences = (nextPreferences) => {
    setConsentPreferences(nextPreferences)
    setConsentPreferencesState(nextPreferences)

    updateConsent(nextPreferences)

    if (nextPreferences.analytics === 'accepted') {
      initializeAnalyticsAndTrackCurrentPage()
    }

    if (nextPreferences.personalization === 'rejected') {
      clearPersonalizationData()
    }

    trackEvent('cookie_consent_updated', {
      analytics_consent: nextPreferences.analytics,
      personalization_consent: nextPreferences.personalization,
      personalization_scope: 'artikel-detail',
      source_page: window.location.pathname,
    })
  }

  const consentBanner =
    consentPreferences.analytics === 'unknown' && consentPreferences.personalization === 'unknown' ? (
      <CookieConsentBanner
        onAcceptAll={() =>
          applyConsentPreferences({
            analytics: 'accepted',
            personalization: 'accepted',
          })
        }
        onAcceptAnalyticsOnly={() =>
          applyConsentPreferences({
            analytics: 'accepted',
            personalization: 'rejected',
          })
        }
        onAcceptPersonalizationOnly={() =>
          applyConsentPreferences({
            analytics: 'rejected',
            personalization: 'accepted',
          })
        }
        onRejectAll={() =>
          applyConsentPreferences({
            analytics: 'rejected',
            personalization: 'rejected',
          })
        }
      />
    ) : null

  useDocumentTitle(article?.title, article?.description, {
    canonicalPath: article ? `/artikel/${article.slug}` : '/artikel',
    image: article?.coverImage || '/og-preview.png',
    imageAlt: article?.coverImageAlt || article?.title || 'Artikel AHR',
    keywords: article?.keywords,
    locale: language,
    type: 'article',
    structuredData: article ? buildArticleStructuredData(article) : [],
  })

  useEffect(() => {
    let cancelled = false

    if (!article) {
      fetchArticle(articleSlug, language).then((item) => {
        if (!cancelled) {
          setArticle(item)
        }
      })
    }

    fetchArticles(language).then((items) => {
      if (!cancelled) {
        setRelatedArticles(items.filter((item) => item.slug !== articleSlug))
      }
    })

    fetchCatalogLandingPage(language)
      .then((payload) => {
        if (payload?.data) {
          setPageContent(getLandingChromeContent(payload.data, { hashPrefix: '/', locale: language }))
        }
      })
      .catch(() => {
        setPageContent(getLandingChromeContent({}, { hashPrefix: '/', locale: language }))
      })

    return () => {
      cancelled = true
    }
  }, [articleSlug, language])

  useLayoutEffect(() => {
    if (article === undefined) {
      return
    }
    document.getElementById('boot-article')?.remove()
    document.getElementById('boot-article-css')?.remove()
  }, [article])

  if (article === undefined) {
    // Sampul dan judul sudah ada di HTML pertama. Jangan ganti dengan "Loading..." sebelum data siap.
    if (typeof document !== 'undefined' && document.getElementById('boot-article')) {
      return consentBanner
    }

    return (
      <div className="app-shell article-page-shell">
        <main className="article-main">
          <p>Loading...</p>
        </main>
        {consentBanner}
      </div>
    )
  }

  if (article === null) {
    return <Navigate to="/artikel" replace />
  }

  const visibleRelatedArticles = relatedArticles.slice(0, 6)

  const {
    brand,
    companyProfile,
    footerBottomText,
    footerGroups,
    navGroups,
    ticker,
    utilityLinks,
    utilityMessage,
  } = pageContent

  return (
    <div className="app-shell article-page-shell">
      <SiteHeader
        brandHref="/"
        navGroups={navGroups}
        ticker={ticker}
        utilityAction={{ href: '/artikel', label: 'Artikel' }}
        utilityLinks={utilityLinks}
        utilityMessage={utilityMessage}
        cartItemCount={itemCount}
        {...getRetailHeaderActions({
          primaryActionLabel: t('common.chatWhatsApp'),
          onPrimaryAction: () => {
            window.location.href = '/#contact'
          },
        })}
      />

      <main className="article-main article-detail-main">
        <section className="article-breadcrumbs">
          <Link to="/artikel">
            <ArrowLeft size={16} />
            Semua artikel
          </Link>
        </section>

        <section className="article-detail-layout">
          <div className="article-detail-content">
            <header className="article-detail-lead">
              <span className="article-category">{article.category}</span>
              <h1>{article.title}</h1>
              <p>{article.description}</p>
              <div className="article-detail-meta">
                <span>
                  <CalendarDays size={16} />
                  {formatArticleDate(article.publishedAt, language)}
                </span>
                <span>
                  <Clock3 size={16} />
                  {article.readingTime}
                </span>
                <span>Oleh {article.author}</span>
              </div>
            </header>

            <article className="article-detail-main-card">
              <div className="article-detail-cover">
                <img
                  src={optimizedArticleCoverPath(article)}
                  alt={article.coverImageAlt}
                  width="1200"
                  height="800"
                  fetchPriority="high"
                  decoding="async"
                  onError={(event) => {
                    const img = event.currentTarget
                    if (img.dataset.fallback || !article.coverImage) return
                    img.dataset.fallback = '1'
                    img.src = article.coverImage
                  }}
                />
              </div>

              <div className="article-detail-body">
                {article.sections.map((section) => (
                  <section className="article-copy-block" key={section.heading}>
                    <h2>{section.heading}</h2>
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    {Array.isArray(section.bullets) && section.bullets.length > 0 ? (
                      <ul>
                        {section.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    ) : null}
                  </section>
                ))}

                {article.faqs.length > 0 ? (
                  <section className="article-copy-block article-faq-block">
                    <h2>Pertanyaan yang sering muncul</h2>
                    <div className="article-faq-list">
                      {article.faqs.map((faq) => (
                        <article className="article-faq-item" key={faq.question}>
                          <h3>{faq.question}</h3>
                          <p>{faq.answer}</p>
                        </article>
                      ))}
                    </div>
                  </section>
                ) : null}

                <section className="article-cta-card">
                  <h2>
                    {isCssStore()
                      ? 'Siap tambah jersey World Cup Series ke keranjang?'
                      : 'Butuh konsultasi order jersey custom?'}
                  </h2>
                  <p>
                    {isCssStore()
                      ? 'Jelajahi koleksi World Cup Series Fantasy di CS Studio — pilih negara favoritmu, tentukan ukuran, dan checkout online.'
                      : 'Tim AHR bisa bantu dari pilihan bahan, penyesuaian desain, sampai alur produksi untuk komunitas, sekolah, event, dan perusahaan.'}
                  </p>
                  <div className="article-cta-actions">
                    {isCssStore() ? (
                      <Link className="article-link-button" to="/all-products">
                        Lihat koleksi jersey
                        <ArrowRight size={16} />
                      </Link>
                    ) : (
                      <a
                        className="article-link-button"
                        href={toCanonicalPath(`https://wa.me/${brand.whatsapp_number}?text=${encodeURIComponent('Halo AHR, saya ingin konsultasi order jersey custom.')}`)}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Konsultasi via WhatsApp
                        <ArrowRight size={16} />
                      </a>
                    )}
                    <Link className="article-link-inline" to="/all-products">
                      {isCssStore() ? 'Buka katalog produk' : 'Lihat katalog produk'}
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </section>
              </div>
            </article>
          </div>

          <aside className="article-sidebar">
            <div className="article-sidebar-card">
              <div className="article-detail-related-header">
                <h2>{language === 'en' ? 'Jersey services' : 'Layanan jersey'}</h2>
                <p>{language === 'en' ? 'Open a related landing page.' : 'Buka halaman layanan terkait.'}</p>
              </div>
              <div className="article-sidebar-list">
                {[
                  { href: '/konveksi-jersey-printing/', label: 'Konveksi Jersey Printing' },
                  { href: '/jersey-futsal-custom/', label: 'Jersey Futsal Custom' },
                  { href: '/jersey-sepak-bola-custom/', label: 'Jersey Sepak Bola Custom' },
                  { href: '/jersey-lari-custom/', label: 'Jersey Lari Custom' },
                  { href: '/jersey-basket-custom-printing/', label: 'Jersey Basket Custom Printing' },
                  { href: '/jersey-badminton-custom/', label: 'Jersey Badminton Custom' },
                ].map((item) => (
                  <Link className="article-sidebar-item" to={item.href} key={item.href}>
                    <div>
                      <strong>{item.label}</strong>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
            <div className="article-sidebar-card">
              <div className="article-detail-related-header">
                <h2>Related news</h2>
                <p>{language === 'en' ? 'More articles you can open next.' : 'Artikel lain yang bisa dibuka berikutnya.'}</p>
              </div>
              <div className="article-sidebar-list">
                {visibleRelatedArticles.map((relatedArticle) => (
                  <Link className="article-sidebar-item" to={`/artikel/${relatedArticle.slug}`} key={relatedArticle.slug}>
                    <img
                      className="article-sidebar-thumb"
                      src={optimizedArticleCoverPath(relatedArticle)}
                      alt={relatedArticle.coverImageAlt}
                      width="120"
                      height="90"
                      loading="lazy"
                      decoding="async"
                      onError={(event) => {
                        const img = event.currentTarget
                        if (img.dataset.fallback || !relatedArticle.coverImage) return
                        img.dataset.fallback = '1'
                        img.src = relatedArticle.coverImage
                      }}
                    />
                    <div>
                      <span>{relatedArticle.category}</span>
                      <strong>{relatedArticle.title}</strong>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </section>
      </main>

      <SiteFooter
        companyProfile={companyProfile}
        contactProfile={brand}
        defaultMapLabel={t('common.mapLabel')}
        footerGroups={footerGroups}
        footerMessage="Halo AHR, saya ingin konsultasi order jersey custom."
        bottomText={footerBottomText}
        onWhatsAppClick={(message) => {
          window.open(`https://wa.me/${brand.whatsapp_number}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
        }}
      />
      {consentBanner}
    </div>
  )
}

export default ArticleDetailPage
