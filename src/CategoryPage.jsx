import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, ChevronDown, MessageSquareMore, ShoppingCart } from 'lucide-react'
import { Navigate, useLocation, useParams, useSearchParams } from 'react-router-dom'
import Link from './components/routing/CanonicalLink.jsx'
import { optimizedCatalogImage, restoreCatalogImage } from './lib/catalogImage.js'
import './App.css'
import CategoryFilterHeader from './components/landing/CategoryFilterHeader'
import ProductFeaturedBadge from './components/catalog/ProductFeaturedBadge'
import ProductPrice from './components/catalog/ProductPrice'
import CookieConsentBanner from './components/layout/CookieConsentBanner'
import SiteFooter from './components/layout/SiteFooter'
import SiteHeader from './components/layout/SiteHeader'
import { categoryPlaceholderImage, normalizeCategoryCard, normalizeProducts } from './lib/cmsContent.js'
import { getCategoryRoute, getCategorySeoContent } from './lib/categorySeo.js'
import { initializeAnalyticsAndTrackCurrentPage, trackEvent, updateConsent, buildGa4ItemFromProduct, trackEcommerceEvent } from './lib/analytics'
import { fetchCatalogLandingPage, fetchCatalogPriceQuote, getPreferredCurrency } from './lib/api'
import { useCart } from './lib/cart.jsx'
import { useCartAdd } from './lib/useCartAdd.js'
import { getConsentPreferences, setConsentPreferences } from './lib/consent'
import { useLanguage } from './lib/i18n.jsx'
import { getLandingChromeContent } from './lib/landingContent'
import { getRetailHeaderActions } from './lib/storeConfig'
import { clearPersonalizationData } from './lib/personalization'
import { buildCategoryListingStructuredData } from './lib/structuredData'
import { animateCatalogListingReveal } from './lib/gsapCatalogAnimations.js'
import { scrollToCatalogListingTopAfterPaint } from './lib/scrollToCatalogListing.js'
import { sortProducts } from './lib/productListing.js'
import useDocumentTitle from './lib/useDocumentTitle'

const PRODUCTS_PER_PAGE = 8
const SORT_OPTIONS = {
  newest: 'NEWEST',
  priceDesc: 'PRICE HIGH-LOW',
  priceAsc: 'PRICE LOW-HIGH',
}

function buildWhatsAppUrl(phoneNumber, message) {
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
}

function normalizeListingContent(payload = {}, language = 'id') {
  const catalogCategories = Array.isArray(payload.catalog_categories) ? payload.catalog_categories : []
  const catalogItems = Array.isArray(payload.catalog_items) ? payload.catalog_items : []

  return {
    ...getLandingChromeContent(payload, { hashPrefix: '/', locale: language }),
    products: normalizeProducts(catalogItems, language),
    catalogCategories,
  }
}

function buildCategoryNavigationItems(products = [], catalogCategories = [], allCollectionsLabel) {
  const showcaseCategories =
    catalogCategories.length > 0
      ? catalogCategories.map((category) => normalizeCategoryCard(category, 0))
      : []

  const categoryProductCountMap = products.reduce((accumulator, product) => {
    const categoryId = product.categoryId || 'all'
    accumulator[categoryId] = (accumulator[categoryId] || 0) + 1
    return accumulator
  }, {})

  return [
    {
      id: 'all',
      label: allCollectionsLabel,
      image: showcaseCategories[0]?.image || products[0]?.image || categoryPlaceholderImage,
      position: showcaseCategories[0]?.position || products[0]?.imagePosition || 'center center',
      count: products.length,
    },
    ...showcaseCategories.map((category) => ({
      ...category,
      count: categoryProductCountMap[category.id] || 0,
    })),
  ]
}

export default function CategoryPage() {
  const { language, t } = useLanguage()
  const location = useLocation()
  const { categoryId = '' } = useParams()
  const { itemCount } = useCart()
  const addToCart = useCartAdd()
  const rootRef = useRef(null)
  const gsapRef = useRef(null)
  const [searchParams, setSearchParams] = useSearchParams()
  const [listingContent, setListingContent] = useState({
    ...getLandingChromeContent({}, { hashPrefix: '/', locale: language }),
    products: [],
    catalogCategories: [],
  })
  const [listingReady, setListingReady] = useState(false)
  const [consentPreferences, setConsentPreferencesState] = useState({
    analytics: 'unknown',
    personalization: 'unknown',
  })
  const [activeQuoteProduct, setActiveQuoteProduct] = useState('')
  const [animationsReady, setAnimationsReady] = useState(false)
  const [sortKey, setSortKey] = useState('newest')

  useEffect(() => {
    setConsentPreferencesState(getConsentPreferences())
  }, [])

  useEffect(() => {
    let cancelled = false

    import('gsap')
      .then((module) => {
        if (cancelled) {
          return
        }

        gsapRef.current = module.default
        setAnimationsReady(true)
      })
      .catch(() => {
        if (!cancelled) {
          setAnimationsReady(false)
        }
      })

    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    setListingReady(false)

    fetchCatalogLandingPage(language)
      .then((payload) => {
        if (payload?.data) {
          setListingContent(normalizeListingContent(payload.data, language))
        }

        setListingReady(true)
      })
      .catch(() => {
        setListingContent({
          ...getLandingChromeContent({}, { hashPrefix: '/', locale: language }),
          products: [],
          catalogCategories: [],
        })
        setListingReady(true)
      })
  }, [language])

  const categoryNavigationItems = useMemo(
    () =>
      buildCategoryNavigationItems(
        listingContent.products,
        listingContent.catalogCategories,
        t('common.allCollections'),
      ),
    [listingContent.catalogCategories, listingContent.products, t],
  )

  const activeCategory =
    categoryNavigationItems.find((category) => category.id === categoryId) || null

  const requestedPage = Number.parseInt(searchParams.get('page') || '1', 10)
  const activePage = Number.isFinite(requestedPage) && requestedPage > 0 ? requestedPage : 1

  useEffect(() => {
    if (!listingReady) {
      return
    }

    scrollToCatalogListingTopAfterPaint(null, { behavior: 'auto' })
  }, [listingReady, location.key, categoryId])

  const visibleProducts = activeCategory
    ? listingContent.products.filter((product) => product.categoryId === activeCategory.id)
    : []
  const heroMediaUrl = activeCategory?.heroMediaUrl || ''
  const heroMediaMimeType = activeCategory?.heroMediaMimeType || ''
  const heroHasMedia = Boolean(heroMediaUrl)
  const heroUsesVideo = heroHasMedia && heroMediaMimeType.startsWith('video/')
  const heroBannerImage =
    activeCategory?.bannerImageUrl || activeCategory?.image || categoryPlaceholderImage
  const sortedProducts = useMemo(
    () => sortProducts(visibleProducts, sortKey),
    [sortKey, visibleProducts],
  )
  const totalPages = Math.max(1, Math.ceil(sortedProducts.length / PRODUCTS_PER_PAGE))
  const currentPage = Math.min(activePage, totalPages)
  const paginatedProducts = sortedProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE,
  )
  const seoContent = getCategorySeoContent(activeCategory || {})

  useEffect(() => {
    if (activePage === currentPage) {
      return
    }

    const nextSearchParams = new URLSearchParams(searchParams)

    if (currentPage <= 1) {
      nextSearchParams.delete('page')
    } else {
      nextSearchParams.set('page', String(currentPage))
    }

    setSearchParams(nextSearchParams, { replace: true })
  }, [activePage, currentPage, searchParams, setSearchParams])

  useEffect(() => {
    if (
      !listingReady ||
      !rootRef.current ||
      !animationsReady ||
      !gsapRef.current ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined
    }

    const gsap = gsapRef.current
    const context = gsap.context(() => {
      animateCatalogListingReveal(gsap, rootRef.current)
    }, rootRef)

    return () => context.revert()
  }, [categoryId, currentPage, animationsReady, listingReady, paginatedProducts.length])

  useDocumentTitle(
    seoContent.title,
    seoContent.description,
    {
      canonicalPath: activeCategory ? getCategoryRoute(activeCategory) : '/all-products',
      image: activeCategory?.image || '/ahr-brand-logo.webp',
      imageAlt: `${activeCategory?.label || 'Kategori'} custom AHR`,
      keywords: seoContent.keywords,
      locale: language,
      structuredData: activeCategory
        ? buildCategoryListingStructuredData(
            {
              id: activeCategory.id,
              slug: activeCategory.slug,
              label: activeCategory.label,
              description: seoContent.description,
            },
            visibleProducts,
            { siteUrl: import.meta.env.VITE_SITE_URL || 'https://ahrcorporation.id' },
          )
        : [],
      type: 'website',
    },
  )

  if (!listingReady) {
    return (
      <main className="all-products-page">
        <div className="product-detail-empty">
          <p>{language === 'en' ? 'Loading category...' : 'Memuat kategori...'}</p>
        </div>
      </main>
    )
  }

  if (!activeCategory) {
    return <Navigate replace to="/all-products" />
  }

  const handlePageChange = (nextPage) => {
    const nextSearchParams = new URLSearchParams(searchParams)

    if (nextPage <= 1) {
      nextSearchParams.delete('page')
    } else {
      nextSearchParams.set('page', String(nextPage))
    }

    trackEvent('catalog_pagination_click', {
      source_page: getCategoryRoute(activeCategory),
      active_filter: activeCategory.id,
      current_page: currentPage,
      next_page: nextPage,
    })
    setSearchParams(nextSearchParams)
  }

  const handleProductOpen = (product) => {
    trackEvent('product_detail_open', {
      product_name: product.name,
      product_category: product.category,
      destination: `/produk/${product.slug}`,
      source_page: getCategoryRoute(activeCategory),
    })
  }

  const handleProductInquiry = async (product) => {
    setActiveQuoteProduct(product.slug)

    trackEvent('product_card_click', {
      product_name: product.name,
      product_category: product.category,
      source_page: getCategoryRoute(activeCategory),
    })

    trackEvent('product_detail_whatsapp_click', {
      product_name: product.name,
      product_category: product.category,
      product_size: 'M',
      product_price: product.price,
      button_location: 'category-card',
      source_page: getCategoryRoute(activeCategory),
    })

    try {
      const quote = await fetchCatalogPriceQuote({
        productSlug: product.slug,
        quantity: 1,
        locale: language,
        currency: getPreferredCurrency(language),
        expectedTotalAmountMinor: product.pricing?.final_amount_minor ?? undefined,
      })

      window.open(
        buildWhatsAppUrl(
          listingContent.brand.whatsapp_number,
          `${t('allProducts.inquiryMessage', { name: product.name })}${quote?.formatted_unit_amount ? ` Harga tervalidasi saat ini: ${quote.formatted_unit_amount}.` : ''}`,
        ),
        '_blank',
        'noopener,noreferrer',
      )
    } catch {
      window.open(
        buildWhatsAppUrl(
          listingContent.brand.whatsapp_number,
          t('allProducts.inquiryMessage', { name: product.name }),
        ),
        '_blank',
        'noopener,noreferrer',
      )
    } finally {
      setActiveQuoteProduct('')
    }
  }

  const handleAddToCart = (product, event) => {
    addToCart(product, {
      size: 'M',
      quantity: 1,
    }, event)

    trackEvent('cart_add_item', {
      source_page: getCategoryRoute(activeCategory),
      product_name: product.name,
      product_category: product.category,
      product_size: 'M',
      quantity: 1,
    })

    const ga4Item = buildGa4ItemFromProduct(product, 1)

    if (ga4Item) {
      trackEcommerceEvent('add_to_cart', {
        currency: product?.pricing?.currency || 'IDR',
        value: ga4Item.price,
        items: [ga4Item],
        source_page: getCategoryRoute(activeCategory),
      })
    }
  }

  const handleFooterWhatsApp = (message) => {
    trackEvent('footer_cta_click', {
      source_page: getCategoryRoute(activeCategory),
      button_location: 'footer',
    })

    window.open(
      buildWhatsAppUrl(listingContent.brand.whatsapp_number, message),
      '_blank',
      'noopener,noreferrer',
    )
  }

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
      personalization_scope: 'category-page',
      source_page: getCategoryRoute(activeCategory),
    })
  }

  return (
    <div className="app-shell" ref={rootRef}>
      <SiteHeader
        brandHref="/"
        navGroups={listingContent.navGroups}
        ticker={listingContent.ticker}
        utilityLinks={listingContent.utilityLinks}
        utilityMessage={listingContent.utilityMessage}
        cartItemCount={itemCount}
        {...getRetailHeaderActions({
          primaryActionLabel: t('allProducts.contactAhr'),
          onPrimaryAction: () => handleFooterWhatsApp(t('allProducts.footerMessage')),
        })}
      />

      <main className="all-products-page">
        <section className="content-block section-plain all-products-hero" data-products-hero>
          <div className="all-products-breadcrumb">
            <Link to="/all-products">
              <ArrowLeft size={16} />
              <span>{t('common.backToHome')}</span>
            </Link>
          </div>

          <div className="category-hero-banner">
            {heroHasMedia && heroUsesVideo ? (
              <video
                className="category-hero-banner-media"
                src={heroMediaUrl}
                poster={heroBannerImage || undefined}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              />
            ) : null}
            {heroHasMedia && !heroUsesVideo ? (
              <img
                className="category-hero-banner-media"
                src={heroMediaUrl}
                alt={activeCategory.label}
                loading="eager"
                decoding="async"
              />
            ) : null}
            {!heroHasMedia ? (
              <img
                className="category-hero-banner-media"
                src={heroBannerImage}
                alt={activeCategory.label}
                loading="eager"
                decoding="async"
              />
            ) : null}

            <div className="category-hero-banner-overlay">
              <span>{activeCategory.label}</span>
              <h1>{seoContent.title}</h1>
              <p>{seoContent.intro}</p>
            </div>
          </div>

          <CategoryFilterHeader
            categories={categoryNavigationItems}
            activeCategoryId={activeCategory.id}
            activeCategoryLabel={activeCategory.label}
            productCount={visibleProducts.length}
            getCategoryHref={(category) => getCategoryRoute(category)}
          />
        </section>

        <section
          className="content-block section-soft all-products-results"
          id="catalog-results"
          aria-label={language === 'en' ? 'Product results' : 'Daftar produk'}
        >
          <div className="all-products-toolbar" data-products-hero>
            <div className="all-products-toolbar-title">
              <p className="all-products-toolbar-kicker">
                SHOWING {visibleProducts.length} PRODUCTS
              </p>
            </div>
            <div className="all-products-toolbar-controls">
              <label className="all-products-sort-trigger">
                <span className="all-products-sort-label">SORT BY:</span>
                <select
                  className="all-products-sort-select"
                  value={sortKey}
                  onChange={(event) => setSortKey(event.target.value)}
                >
                  <option value="newest">{SORT_OPTIONS.newest}</option>
                  <option value="priceDesc">{SORT_OPTIONS.priceDesc}</option>
                  <option value="priceAsc">{SORT_OPTIONS.priceAsc}</option>
                </select>
                <ChevronDown size={16} />
              </label>
            </div>
          </div>

          <div className="all-products-grid">
            {paginatedProducts.map((product) => (
              <article className={`product-card all-products-card tone-${product.tone}`} key={product.slug} data-products-card>
                <Link
                  className="product-card-link"
                  to={`/produk/${product.slug}`}
                  state={{ product }}
                  onClick={() => handleProductOpen(product)}
                >
                  <div className="product-media">
                    {product.isFeatured ? <ProductFeaturedBadge /> : null}
                    <img
                      className="product-image product-image-primary"
                      src={optimizedCatalogImage(product.image)}
                      alt={product.name}
                      width="800"
                      height="1000"
                      loading="lazy"
                      decoding="async"
                      onError={(event) => restoreCatalogImage(event, product.image)}
                      style={{ objectPosition: product.imagePosition || 'center center' }}
                    />
                    {product.gallery?.[1] ? (
                      <img
                        className="product-image product-image-hover"
                        src={product.gallery[1]}
                        alt={`${product.name} alternate`}
                        width="800"
                        height="1000"
                        loading="lazy"
                        decoding="async"
                        style={{ objectPosition: product.imagePosition || 'center center' }}
                      />
                    ) : null}
                  </div>
                  <div className="product-body">
                    <ProductPrice product={product} />
                    <h3 className="product-card-name">{product.name}</h3>
                  </div>
                </Link>

                <div className="all-products-card-actions">
                  <button
                    className="all-products-cart"
                    type="button"
                    aria-label={`${t('cart.addToCart')} ${product.name}`}
                    onClick={(event) => handleAddToCart(product, event)}
                  >
                    <ShoppingCart size={16} />
                    <span>{t('cart.addShort')}</span>
                  </button>
                  <button
                    className="all-products-inquiry"
                    type="button"
                    onClick={() => handleProductInquiry(product)}
                    disabled={activeQuoteProduct === product.slug}
                  >
                    <MessageSquareMore size={16} />
                    <span>{t('common.askProduct')}</span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="all-products-pagination" data-products-hero>
            <Link className="all-products-pagination-button" to="/all-products">
              Semua koleksi
            </Link>
            {totalPages > 1 ? (
              <>
                <button
                  className="all-products-pagination-button"
                  type="button"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  {t('common.previous')}
                </button>

                <div className="all-products-pagination-status">
                  <span>{t('common.pageStatus', { page: currentPage, total: totalPages })}</span>
                </div>

                <button
                  className="all-products-pagination-button"
                  type="button"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  {t('common.next')}
                </button>
              </>
            ) : (
              <div className="all-products-pagination-status">
                <span>{t('common.productsAvailable', { count: visibleProducts.length })}</span>
              </div>
            )}
          </div>
        </section>
      </main>

      <SiteFooter
        footerGroups={listingContent.footerGroups}
        companyProfile={listingContent.companyProfile}
        contactProfile={listingContent.brand}
        defaultMapLabel={t('common.mapLabel')}
        onWhatsAppClick={handleFooterWhatsApp}
        footerMessage={t('allProducts.footerMessage')}
        bottomText={listingContent.footerBottomText}
      />

      {consentPreferences.analytics === 'unknown' && consentPreferences.personalization === 'unknown' ? (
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
      ) : null}
    </div>
  )
}
