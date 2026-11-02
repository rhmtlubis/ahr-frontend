import { Fragment, useEffect, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import Link from './components/routing/CanonicalLink.jsx'
import './App.css'
import SiteFooter from './components/layout/SiteFooter'
import SiteHeader from './components/layout/SiteHeader'
import { PRIVACY_PLACEHOLDER_PATTERN, privacyPolicy } from './content/privacyPolicy'
import { fetchCatalogLandingPage } from './lib/api'
import { useCart } from './lib/cart.jsx'
import { useLanguage } from './lib/i18n.jsx'
import { getLandingChromeContent } from './lib/landingContent'
import { PRIVACY_POLICY_PATH } from './lib/legalLinks'
import useDocumentTitle from './lib/useDocumentTitle'
import { toCanonicalPath } from './lib/canonicalPath.js'

function buildWhatsAppUrl(phoneNumber, message) {
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
}

// DRAFT: placeholder [KONFIRMASI OWNER]/[PERLU DATA OWNER] disorot agar mudah direview Owner.
const PLACEHOLDER_START = /^\[(?:KONFIRMASI OWNER|PERLU DATA OWNER)/

function PolicyText({ text }) {
  return String(text)
    .split(PRIVACY_PLACEHOLDER_PATTERN)
    .filter(Boolean)
    .map((part, index) =>
      PLACEHOLDER_START.test(part) ? (
        <mark key={index} className="privacy-placeholder">
          {part}
        </mark>
      ) : (
        <Fragment key={index}>{part}</Fragment>
      ),
    )
}

function PolicyBlock({ block }) {
  if (block.type === 'h3') {
    return (
      <h3>
        <PolicyText text={block.text} />
      </h3>
    )
  }

  if (block.type === 'ul') {
    return (
      <ul>
        {block.items.map((item) => (
          <li key={item}>
            <PolicyText text={item} />
          </li>
        ))}
      </ul>
    )
  }

  if (block.type === 'contact') {
    return (
      <dl className="privacy-contact">
        {block.items.map((item) => (
          <div key={item.term}>
            <dt>{item.term}</dt>
            <dd>
              {item.href && item.linkLabel ? (
                <>
                  <PolicyText text={item.value} />{' '}
                  <a href={toCanonicalPath(item.href)} target="_blank" rel="noreferrer">
                    {item.linkLabel}
                  </a>
                </>
              ) : item.href ? (
                <a href={toCanonicalPath(item.href)} target="_blank" rel="noreferrer">
                  {item.value}
                </a>
              ) : (
                <PolicyText text={item.value} />
              )}
            </dd>
          </div>
        ))}
      </dl>
    )
  }

  return (
    <p>
      <PolicyText text={block.text} />
    </p>
  )
}

export default function PrivacyPolicyPage() {
  const { language, t } = useLanguage()
  const { itemCount } = useCart()
  const [pageContent, setPageContent] = useState(() =>
    getLandingChromeContent({}, { hashPrefix: '/', locale: language }),
  )

  useDocumentTitle(privacyPolicy.title, privacyPolicy.metaDescription, {
    canonicalPath: PRIVACY_POLICY_PATH,
    image: '/ahr-brand-logo.webp',
    locale: 'id',
    type: 'website',
  })

  useEffect(() => {
    fetchCatalogLandingPage(language)
      .then((payload) => {
        if (payload?.data) {
          setPageContent(getLandingChromeContent(payload.data, { hashPrefix: '/', locale: language }))
        }
      })
      .catch(() => {
        setPageContent(getLandingChromeContent({}, { hashPrefix: '/', locale: language }))
      })
  }, [language])

  return (
    <div className="app-shell">
      <SiteHeader
        brandHref="/"
        navGroups={pageContent.navGroups}
        ticker={pageContent.ticker}
        utilityAction={{ href: '/#contact', label: t('productDetail.utilityAction') }}
        utilityLinks={pageContent.utilityLinks}
        utilityMessage={pageContent.utilityMessage}
        cartItemCount={itemCount}
        onPrimaryAction={() => {
          window.location.href = '/all-products'
        }}
        primaryActionLabel={t('cart.continueShopping')}
      />

      <main className="cart-page terms-page privacy-page">
        <section className="content-block section-plain cart-hero">
          <div className="all-products-breadcrumb">
            <Link to="/">
              <ArrowLeft size={16} />
              <span>Kembali ke beranda</span>
            </Link>
          </div>
          <div className="section-heading heading-inline cart-heading">
            <div>
              <span>{privacyPolicy.eyebrow}</span>
              <h1>{privacyPolicy.title}</h1>
            </div>
            <p>
              <PolicyText text={privacyPolicy.effectiveDate} />
            </p>
          </div>
        </section>

        <section className="content-block section-soft">
          <article className="terms-document" lang="id">
            <p className="terms-document-intro">
              <PolicyText text={privacyPolicy.intro} />
            </p>
            <p className="terms-document-intro">
              {privacyPolicy.related.before}
              <a href={toCanonicalPath(privacyPolicy.related.href)}>{privacyPolicy.related.label}</a>
              {privacyPolicy.related.after}
            </p>
            {privacyPolicy.sections.map((section) => (
              <section key={section.id} id={section.id} className="terms-document-section">
                <h2>{section.title}</h2>
                {section.blocks.map((block, index) => (
                  <PolicyBlock key={`${section.id}-${index}`} block={block} />
                ))}
              </section>
            ))}
          </article>
        </section>
      </main>

      <SiteFooter
        footerGroups={pageContent.footerGroups}
        companyProfile={pageContent.companyProfile}
        contactProfile={pageContent.brand}
        defaultMapLabel={t('common.mapLabel')}
        onWhatsAppClick={(message) => {
          window.open(buildWhatsAppUrl(pageContent.brand.whatsapp_number, message), '_blank', 'noopener,noreferrer')
        }}
        footerMessage={t('allProducts.footerMessage')}
        bottomText={pageContent.footerBottomText}
      />
    </div>
  )
}
