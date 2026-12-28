import { lazy, Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import Link from './components/routing/CanonicalLink.jsx'
import { sportLinkCards, priceGuideLink } from './lib/homeSportLinks.js'
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  FileCheck2,
  MessageSquareMore,
  MapPin,
  LayoutGrid,
  Palette,
  MessageCircleMore,
  PackageCheck,
  Phone,
  ScanSearch,
  Search,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Store,
  Shirt,
  Truck,
} from 'lucide-react'
import './App.css'
import SocialProofSection from './components/social/SocialProofSection.jsx'
import './components/social/SocialProofSection.css'
import { initializeAnalytics, trackEvent, trackPageView, updateConsent, buildGa4ItemFromProduct, trackEcommerceEvent } from './lib/analytics'
import { fetchCatalogLandingPage, getApiUrl, saveCatalogLead } from './lib/api'
import { optimizedCatalogImage, restoreCatalogImage } from './lib/catalogImage.js'
import { getAttributionParams } from './lib/attribution'
import { useCart } from './lib/cart.jsx'
import { useCartAdd } from './lib/useCartAdd.js'
import {
  categoryPlaceholderImage,
  faqPlaceholderImage,
  findAudiencePathById,
  getAudiencePaths,
  normalizeCategoryCard,
  normalizeProducts,
} from './lib/cmsContent.js'
import CategoryFilterHeader from './components/landing/CategoryFilterHeader'
import ProductFeaturedBadge from './components/catalog/ProductFeaturedBadge'
import ProductPrice from './components/catalog/ProductPrice'
import CookieConsentBanner from './components/layout/CookieConsentBanner'
import SiteFooter from './components/layout/SiteFooter'
import SiteHeader from './components/layout/SiteHeader'
const WebsiteTour = lazy(() => import('./components/WebsiteTour.jsx'))
import { getConsentPreferences, setConsentPreferences } from './lib/consent'
import { useLanguage } from './lib/i18n.jsx'
import { getLandingChromeContent, normalizeCompanyProfile } from './lib/landingContent'
import { clearPersonalizationData, getPersonalizedProducts } from './lib/personalization'
import { buildOrganizationStructuredData } from './lib/structuredData'
import { getCategoryRoute } from './lib/categorySeo.js'
import useDocumentTitle from './lib/useDocumentTitle'
import { OFFICIAL_HOME_DESCRIPTION, OFFICIAL_HOME_STATS, OFFICIAL_HOME_TITLE } from './lib/officialFacts'
import { toCanonicalPath } from './lib/canonicalPath.js'

const defaultLeadForm = {
  name: '',
  phone: '',
  organization: '',
  quantity_estimate: '',
  segment: 'b2c-direct',
}
const capabilityIcons = [MessageCircleMore, LayoutGrid, ShieldCheck, Truck]
const heroDesktopFallbackVideoUrl = '/videos/ahr-hero-desktop-720.mp4'
const heroMobileFallbackVideoUrl = '/videos/ahr-hero-mobile-720.mp4'
const heroDesktopFallbackPosterUrl = '/hero-poster-desktop.webp'
const heroMobileFallbackPosterUrl = '/hero-poster-mobile.webp'

function isVideoUrl(url) {
  return typeof url === 'string' && /\.(mp4|m4v|webm|ogg|ogv)(?:$|\?)/i.test(url)
}

function buildWhatsAppUrl(phoneNumber, message, ctaContext) {
  const utm = getAttributionParams()
  const encodedMessage = encodeURIComponent(
    `${message}\n\nSumber: ${utm.utm_source || 'direct'} / ${utm.utm_medium || 'none'}\nKonteks CTA: ${ctaContext}`,
  )

  return `https://wa.me/${phoneNumber}?text=${encodedMessage}`
}

function buildInquiryMessage(leadForm) {
  return `Halo AHR, saya ${leadForm.name} dari ${leadForm.organization || 'tim/instansi'} ingin konsultasi ${leadForm.segment_label || leadForm.segment} sekitar ${leadForm.quantity_estimate || 'belum ditentukan'} pcs.`
}

function normalizeLinks(links = [], defaultHref = '#final-cta') {
  return links.map((link) =>
    typeof link === 'string'
      ? { label: link, href: defaultHref }
      : { label: link.label, href: link.href || defaultHref },
  )
}

function resolvePageSectionByDepth(depth) {
  if (depth >= 90) return 'contact'
  if (depth >= 75) return 'faq'
  if (depth >= 50) return 'final-cta'
  if (depth >= 25) return 'products'
  return 'hero'
}

function normalizeLandingPageContent(payload = {}, _homepageContent, language) {
  const catalogCategories = Array.isArray(payload.catalog_categories) ? payload.catalog_categories : []
  const catalogItems = Array.isArray(payload.catalog_items) ? payload.catalog_items : []
  const heroStats = Array.isArray(payload.hero?.stats) ? payload.hero.stats : []
  const processSteps = Array.isArray(payload.process_steps) ? payload.process_steps : []
  const faqs = Array.isArray(payload.faqs) ? payload.faqs : []
  const guarantees = Array.isArray(payload.guarantees) ? payload.guarantees : []
  const trustBar = Array.isArray(payload.trust_bar) ? payload.trust_bar : []
  const testimonials = Array.isArray(payload.testimonials) ? payload.testimonials : []
  const pricingPackages = Array.isArray(payload.pricing_packages) ? payload.pricing_packages : []
  const clientBrands = Array.isArray(payload.client_brands) ? payload.client_brands : []
  const audiencePaths = getAudiencePaths(payload.audience_paths, language)
  const chromeContent = getLandingChromeContent(payload, { locale: language })
  const qualityHighlights = chromeContent.qualityHighlights.map((item, index) => ({
    ...item,
    icon: [Shirt, ScanSearch, ShieldCheck, Palette, PackageCheck, MessageSquareMore][index % 6],
  }))

  return {
    ...chromeContent,
    qualityHighlights,
    hero: payload.hero
      ? {
          eyebrow: payload.hero.eyebrow || '',
          title: payload.hero.headline || '',
          body: payload.hero.subheadline || '',
          primaryCta: payload.hero.primary_cta || '',
          secondaryCta: payload.hero.secondary_cta || '',
          desktopMedia: payload.hero.desktop_media || null,
          mobileMedia: payload.hero.mobile_media || null,
        }
      : {
          eyebrow: '',
          title: '',
          body: '',
          primaryCta: '',
          secondaryCta: '',
          desktopMedia: null,
          mobileMedia: null,
        },
    stats:
      heroStats.length > 0
        ? heroStats.map((item) => ({
            value: item.value,
            label: item.label,
          }))
        : [],
    products: normalizeProducts(catalogItems, language),
    processSteps:
      processSteps.length > 0
        ? processSteps.map((item, index) => ({
            title: item.title,
            detail: item.detail,
            icon: capabilityIcons[index % capabilityIcons.length],
          }))
        : [],
    faqs: faqs.length > 0 ? faqs : [],
    capabilities:
      guarantees.length > 0
        ? guarantees.map((item, index) => ({
            title: trustBar[index] || ['Garansi Akurasi', 'Arsip Aman', 'Estimasi Pasti', 'Administrasi Mudah'][index] || `Keunggulan ${index + 1}`,
            detail: item,
            icon: capabilityIcons[index % capabilityIcons.length],
          }))
        : [],
    pricingPackages:
      pricingPackages.length > 0
        ? pricingPackages.map((item) => ({
            id: item.id,
            name: item.name,
            quantity: item.quantity,
            price: item.price,
            featured: item.featured,
            features: item.features,
          }))
        : [],
    testimonials,
    clientBrands:
      clientBrands.length > 0
        ? clientBrands.map((item) =>
            typeof item === 'string'
              ? { label: item, image: null, url: null }
              : {
                  label: item.label,
                  image: item.image || item.logo?.url || null,
                  url: item.url || null,
                },
          )
        : [],
    catalogCategories: catalogCategories.map((item) => ({
      ...item,
      image: item.image || item.cover_image?.url || categoryPlaceholderImage,
      position: item.position || 'center center',
    })),
    audiencePaths,
    leadForm: payload.lead_form || {},
    marketPositioning: payload.market_positioning || {},
  }
}

function getEmptyLandingPageContent() {
  return {
    brand: {
      name: '',
      lockup: '',
      tagline: '',
      whatsapp_number: '',
      response_time: '',
    },
    utilityLinks: [],
    footerGroups: [],
    navGroups: [],
    utilityMessage: '',
    ticker: '',
    companyProfile: normalizeCompanyProfile({}),
    decorativeMedia: {},
    sectionContent: {},
    qualityHighlights: [],
    footerBottomText: '',
    hero: {
      eyebrow: '',
      title: '',
      body: '',
      primaryCta: '',
      secondaryCta: '',
      desktopMedia: null,
      mobileMedia: null,
    },
    stats: [],
    capabilities: [],
    products: [],
    processSteps: [],
    faqs: [],
    pricingPackages: [],
    testimonials: [],
    clientBrands: [],
    catalogCategories: [],
    audiencePaths: [],
    leadForm: {},
    marketPositioning: {},
  }
}

function pickWebpAlternate(product) {
  const gallery = Array.isArray(product?.gallery) ? product.gallery : []
  return gallery.find((url) => url && url !== product.image && /\.webp(?:$|\?)/i.test(url)) || ''
}

function ProductMedia({ product }) {
  const alternate = pickWebpAlternate(product)
  const [showAlternate, setShowAlternate] = useState(false)

  return (
    <div
      className="product-media"
      onPointerEnter={() => {
        if (alternate) setShowAlternate(true)
      }}
      onFocus={() => {
        if (alternate) setShowAlternate(true)
      }}
    >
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
      {showAlternate && alternate ? (
        <img
          className="product-image product-image-hover"
          src={alternate}
          alt=""
          width="800"
          height="1000"
          decoding="async"
          style={{ objectPosition: product.imagePosition || 'center center' }}
        />
      ) : null}
    </div>
  )
}

function App() {
  const { language, t } = useLanguage()
  useDocumentTitle(
    language === 'en'
      ? 'AHR Corporation Custom Sublimation Jerseys & Sportswear Manufacturer'
      : OFFICIAL_HOME_TITLE,
    language === 'en'
      ? 'AHR Corporation produces custom sublimation jerseys, team uniforms, sportswear, and made-to-order apparel for clubs, schools, communities, and companies.'
      : OFFICIAL_HOME_DESCRIPTION,
    {
      canonicalPath: '/',
      image: '/ahr-brand-logo.webp',
      imageAlt: 'AHR Corporation jersey custom sublimasi',
      keywords:
        language === 'en'
          ? 'ahr corporation, custom jerseys, sublimation jerseys, sportswear manufacturer, team uniforms, custom apparel, AHR Corporation'
          : 'ahr corporation, jersey custom, jersey sublimasi, seragam printing, konveksi apparel, apparel olahraga, AHR Corporation',
      locale: language,
      structuredData: buildOrganizationStructuredData({
        siteUrl: import.meta.env.VITE_SITE_URL || 'https://ahrcorporation.id',
      }),
      type: 'website',
    },
  )
  const { itemCount } = useCart()
  const addToCart = useCartAdd()
  const rootRef = useRef(null)
  const gsapRef = useRef(null)
  const scrollTriggerRef = useRef(null)
  const [landingPageContentState, setLandingPageContent] = useState(null)
  const [openFaqIndex, setOpenFaqIndex] = useState(0)
  const [activeCatalogFilter, setActiveCatalogFilter] = useState('all')
  const [leadForm, setLeadForm] = useState(defaultLeadForm)
  const [leadStatus, setLeadStatus] = useState({ state: 'idle', message: '' })
  const [consentPreferences, setConsentPreferencesState] = useState({
    analytics: 'unknown',
    personalization: 'unknown',
  })
  const [animationsReady, setAnimationsReady] = useState(false)
  const [shouldPlayHeroVideo, setShouldPlayHeroVideo] = useState(false)
  const [showTourHost, setShowTourHost] = useState(false)
  const heroVideoRef = useRef(null)
  const landingPageContent = landingPageContentState ?? getEmptyLandingPageContent()
  const contactProfile = landingPageContent.brand
  const companyProfile = landingPageContent.companyProfile
  const decorativeMedia = landingPageContent.decorativeMedia
  const sectionContent = landingPageContent.sectionContent
  const leadSegments = getAudiencePaths(landingPageContent.audiencePaths, language)
  const heroMessageFallback = t('homepage.heroMessage')
  const finalMessageFallback = t('homepage.finalMessage')
  const footerMessageFallback = t('homepage.footerMessage')
  const defaultMapLabel = t('common.mapLabel')
  const heroDesktopMediaUrl = landingPageContent.hero.desktopMedia?.url || null
  const isIosDevice =
    typeof navigator !== 'undefined' && /iP(hone|od|ad)/i.test(navigator.userAgent || '')
  const isMobileViewport =
    typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches
  const useMobileHeroVideo = isIosDevice || isMobileViewport
  const heroDesktopVideoUrl = isVideoUrl(heroDesktopMediaUrl)
    ? heroDesktopMediaUrl
    : heroDesktopFallbackVideoUrl
  const heroMobileVideoUrl = heroMobileFallbackVideoUrl
  const heroPosterDesktopUrl =
    heroDesktopMediaUrl && !isVideoUrl(heroDesktopMediaUrl) ? heroDesktopMediaUrl : heroDesktopFallbackPosterUrl
  const heroPosterMobileUrl =
    landingPageContent.hero.mobileMedia?.url &&
    !isVideoUrl(landingPageContent.hero.mobileMedia.url)
      ? landingPageContent.hero.mobileMedia.url
      : heroDesktopMediaUrl && !isVideoUrl(heroDesktopMediaUrl)
        ? heroDesktopMediaUrl
        : heroMobileFallbackPosterUrl
  const heroAltText =
    landingPageContent.hero.mobileMedia?.alt_text ||
    landingPageContent.hero.desktopMedia?.alt_text ||
    landingPageContent.hero.title
  const faqVisualUrl = decorativeMedia.faq_visual?.url || faqPlaceholderImage
  const clientBrandSlides = useMemo(
    () => [...landingPageContent.clientBrands, ...landingPageContent.clientBrands],
    [landingPageContent.clientBrands],
  )

  useEffect(() => {
    setConsentPreferencesState(getConsentPreferences())
  }, [])

  useEffect(() => {
    let cancelled = false
    let idleCallbackId
    let timeoutId

    const loadAnimations = () => {
      Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
        .then(([gsapModule, scrollTriggerModule]) => {
          if (cancelled) {
            return
          }

          const gsapInstance = gsapModule.default
          const scrollTrigger = scrollTriggerModule.ScrollTrigger

          gsapInstance.registerPlugin(scrollTrigger)
          gsapRef.current = gsapInstance
          scrollTriggerRef.current = scrollTrigger
          setAnimationsReady(true)
        })
        .catch(() => {
          if (!cancelled) {
            setAnimationsReady(false)
          }
        })
    }

    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      idleCallbackId = window.requestIdleCallback(loadAnimations, { timeout: 1800 })
    } else {
      timeoutId = window.setTimeout(loadAnimations, 900)
    }

    return () => {
      cancelled = true

      if (typeof window !== 'undefined' && idleCallbackId && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleCallbackId)
      }

      if (timeoutId) {
        window.clearTimeout(timeoutId)
      }
    }
  }, [])

  useLayoutEffect(() => {
    const boot = document.getElementById('boot-hero')
    const hero = document.getElementById('hero')
    if (!boot || !hero) {
      return undefined
    }
    document.getElementById('boot-hero-reserve')?.remove()
    const image = boot.querySelector('img')
    if (image && heroAltText) {
      image.alt = heroAltText
    }
    if (boot.parentElement !== hero) {
      hero.prepend(boot)
      boot.classList.add('is-placed')
    }
    return undefined
  }, [heroAltText])

  useEffect(() => {
    const boot = document.getElementById('boot-hero')
    if (!boot) {
      return undefined
    }
    boot.classList.toggle('hero-poster-hidden', shouldPlayHeroVideo)
    return undefined
  }, [shouldPlayHeroVideo])

  useEffect(() => {
    if (typeof window === 'undefined') {
      return undefined
    }

    const video = heroVideoRef.current
    if (!video) {
      return undefined
    }

    const armAutoplayAttrs = () => {
      video.defaultMuted = true
      video.muted = true
      video.autoplay = true
      video.loop = true
      video.playsInline = true
      video.setAttribute('muted', '')
      video.setAttribute('defaultMuted', '')
      video.setAttribute('autoplay', '')
      video.setAttribute('playsinline', '')
      video.setAttribute('webkit-playsinline', 'true')
      video.setAttribute('loop', '')
    }

    const ensureSrc = () => {
      const nextSrc = useMobileHeroVideo ? heroMobileVideoUrl : heroDesktopVideoUrl
      if (!nextSrc) {
        return
      }
      armAutoplayAttrs()
      if (video.getAttribute('src') !== nextSrc) {
        video.preload = 'auto'
        video.src = nextSrc
      }
    }

    const tryPlay = () => {
      if (!heroVideoRef.current) {
        return
      }
      ensureSrc()
      if (video.paused) {
        video.play()?.catch(() => {})
      }
    }

    // Poster tetap LCP. Video (sekitar 1 MB) baru diunduh saat browser idle setelah load,
    // atau segera jika pengunjung scroll/sentuh. Bukan penundaan analytics.
    let idleId
    let startTimeoutId
    const scheduleStart = () => {
      if (typeof window.requestIdleCallback === 'function') {
        idleId = window.requestIdleCallback(() => tryPlay(), { timeout: 4000 })
      } else {
        startTimeoutId = window.setTimeout(tryPlay, 3000)
      }
    }
    if (document.readyState === 'complete') {
      scheduleStart()
    } else {
      window.addEventListener('load', scheduleStart, { once: true })
    }

    const onVisible = () => {
      if (document.visibilityState === 'visible') {
        tryPlay()
      }
    }

    const fallbackEvents = ['touchstart', 'scroll', 'pointerdown', 'wheel', 'keydown']
    fallbackEvents.forEach((eventName) =>
      window.addEventListener(eventName, tryPlay, { passive: true }),
    )
    document.addEventListener('visibilitychange', onVisible)
    window.addEventListener('pageshow', tryPlay)
    window.addEventListener('focus', tryPlay)

    return () => {
      fallbackEvents.forEach((eventName) => window.removeEventListener(eventName, tryPlay))
      document.removeEventListener('visibilitychange', onVisible)
      window.removeEventListener('pageshow', tryPlay)
      window.removeEventListener('focus', tryPlay)
      window.removeEventListener('load', scheduleStart)
      if (startTimeoutId) {
        window.clearTimeout(startTimeoutId)
      }
      if (idleId && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId)
      }
    }
  }, [heroDesktopVideoUrl, heroMobileVideoUrl, useMobileHeroVideo])

  useEffect(() => {
    // Tur sambutan baru butuh driver.js setelah ~20 dtk (popup sendiri di 25 dtk). Jangan ikut unduhan awal.
    const timeoutId = window.setTimeout(() => setShowTourHost(true), 20000)
    return () => window.clearTimeout(timeoutId)
  }, [])

  useEffect(() => {
    const start = Date.now()
    const depths = [25, 50, 75, 90]
    const seenDepths = new Set()

    const handleScroll = () => {
      const scrollTop = window.scrollY
      const documentHeight = document.documentElement.scrollHeight - window.innerHeight

      if (documentHeight <= 0) {
        return
      }

      const currentDepth = Math.round((scrollTop / documentHeight) * 100)

      depths.forEach((depth) => {
        if (currentDepth >= depth && !seenDepths.has(depth)) {
          seenDepths.add(depth)
          trackEvent('scroll_depth', {
            depth_percentage: depth,
            page_section: resolvePageSectionByDepth(depth),
          })
        }
      })
    }

    const handleUnload = () => {
      const durationInSeconds = Math.round((Date.now() - start) / 1000)
      trackEvent('time_on_page', { seconds: durationInSeconds })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('beforeunload', handleUnload)

    fetchCatalogLandingPage(language)
      .then((payload) => {
        if (payload?.data) {
          setLandingPageContent(normalizeLandingPageContent(payload.data, {}, language))
        }
      })
      .catch(() => {})

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('beforeunload', handleUnload)
    }
  }, [language])

  useEffect(() => {
    if (!rootRef.current || !animationsReady || !gsapRef.current || !scrollTriggerRef.current) {
      return undefined
    }

    const gsap = gsapRef.current
    const ScrollTrigger = scrollTriggerRef.current
    const context = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return
      }

      const heroTimeline = gsap.timeline({ defaults: { ease: 'power3.out' } })

      heroTimeline
        .from('.hero-video', {
          scale: 1.16,
          duration: 1.5,
        })
        .from(
          '.hero-overlay',
          {
            opacity: 0,
            duration: 1,
          },
          0.1,
        )
        .from(
          '.hero-orb',
          {
            opacity: 0,
            scale: 0.6,
            stagger: 0.12,
            duration: 1.1,
          },
          0.15,
        )
        .from(
          '.hero-content > *',
          {
            y: 36,
            opacity: 0,
            stagger: 0.12,
            duration: 0.85,
          },
          0.2,
        )

      const metricCards = document.querySelectorAll('.metric-card')
      if (metricCards.length > 0) {
        heroTimeline.from(
          metricCards,
          {
            y: 24,
            opacity: 0,
            stagger: 0.08,
            duration: 0.6,
          },
          0.55,
        )
      }

      gsap.utils.toArray('[data-reveal]').forEach((section) => {
        const items = section.querySelectorAll('[data-reveal-item]')

        if (items.length > 0) {
          gsap.from(items, {
            y: 44,
            opacity: 0,
            stagger: 0.1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 78%',
              once: true,
            },
          })
        }
      })

      gsap.to('.hero-orb-one', {
        yPercent: -18,
        xPercent: 10,
        scrollTrigger: {
          trigger: '.hero-video-section',
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      })

      gsap.to('.hero-orb-two', {
        yPercent: -24,
        xPercent: -8,
        scrollTrigger: {
          trigger: '.hero-video-section',
          start: 'top top',
          end: 'bottom top',
          scrub: 1.2,
        },
      })
    }, rootRef)

    return () => {
      context.revert()
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [animationsReady])

  useEffect(() => {
    const availableLeadSegments = getAudiencePaths(landingPageContent.audiencePaths, language)

    if (availableLeadSegments.some((segment) => segment.id === leadForm.segment)) {
      return
    }

    setLeadForm((current) => ({
      ...current,
      segment: availableLeadSegments[0]?.id || defaultLeadForm.segment,
    }))
  }, [language, leadForm.segment, landingPageContent.audiencePaths])

  const showcaseCategories =
    landingPageContent.catalogCategories?.length > 0
      ? landingPageContent.catalogCategories.map((category) =>
          normalizeCategoryCard(category, 0),
        )
      : []
  const categoryProductCountMap = landingPageContent.products.reduce((accumulator, product) => {
    const categoryId = product.categoryId || 'all'

    accumulator[categoryId] = (accumulator[categoryId] || 0) + 1

    return accumulator
  }, {})
  const categoryNavigationItems = [
    {
      id: 'all',
      label: t('common.allCollections'),
      image: showcaseCategories[0]?.image || landingPageContent.products[0]?.image || categoryPlaceholderImage,
      position: showcaseCategories[0]?.position || landingPageContent.products[0]?.imagePosition,
      count: landingPageContent.products.length,
    },
    ...showcaseCategories.map((category) => ({
      ...category,
      count: categoryProductCountMap[category.id] || 0,
    })),
  ]
  const personalizedProducts = useMemo(
    () => getPersonalizedProducts(landingPageContent.products, 4),
    [landingPageContent.products],
  )
  const visibleProducts =
    activeCatalogFilter === 'all'
      ? landingPageContent.products
      : landingPageContent.products.filter((product) => product.categoryId === activeCatalogFilter)
  const activeCategory =
    categoryNavigationItems.find((category) => category.id === activeCatalogFilter) || categoryNavigationItems[0]

  const scrollToSection = (sectionId) => {
    const target = document.querySelector(sectionId)

    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const applyConsentPreferences = (nextPreferences) => {
    setConsentPreferences(nextPreferences)
    setConsentPreferencesState(nextPreferences)

    updateConsent(nextPreferences)

    if (nextPreferences.analytics === 'accepted') {
      initializeAnalytics()
      trackPageView(window.location.pathname + window.location.search)
    }

    if (nextPreferences.personalization === 'rejected') {
      clearPersonalizationData()
    }

    trackEvent('cookie_consent_updated', {
      analytics_consent: nextPreferences.analytics,
      personalization_consent: nextPreferences.personalization,
      personalization_scope: 'homepage-top-listing',
    })
  }

  const handleWhatsAppClick = (eventName, eventParams, message) => {
    trackEvent(eventName, eventParams)
    window.open(
      buildWhatsAppUrl(
        contactProfile.whatsapp_number,
        message,
        eventParams.intent || eventParams.button_location || 'direct-whatsapp',
      ),
      '_blank',
      'noopener,noreferrer',
    )
  }

  const submitLead = async (event) => {
    event.preventDefault()
    setLeadStatus({ state: 'loading', message: 'Mengirim data prospek...' })

    const payload = {
      ...leadForm,
      segment_label: findAudiencePathById(leadSegments, leadForm.segment)?.label,
      market_type: findAudiencePathById(leadSegments, leadForm.segment)?.audience || 'hybrid',
      buyer_type: findAudiencePathById(leadSegments, leadForm.segment)?.journey || 'consultative_bulk',
      source_page: window.location.pathname,
      cta_context: 'unified-homepage-form',
      referrer_url: document.referrer || undefined,
      ...getAttributionParams(),
    }

    try {
      await saveCatalogLead(payload)

      setLeadStatus({
        state: 'success',
        message: 'Prospek tersimpan. Kami bukakan WhatsApp untuk follow-up yang lebih cepat.',
      })
      setLeadForm({
        ...defaultLeadForm,
        segment: leadSegments[0]?.id || defaultLeadForm.segment,
      })

      handleWhatsAppClick(
        'final_cta_wa_click',
        {
          button_location: 'lead-form',
          intent: 'submit-inquiry-success',
          section: 'final-cta',
        },
        buildInquiryMessage(leadForm),
      )
    } catch (error) {
      setLeadStatus({
        state: 'error',
        message: error.message || 'Lead belum tersimpan ke server. Anda tetap bisa lanjut ke WhatsApp.',
      })

      handleWhatsAppClick(
        'final_cta_wa_click',
        {
          button_location: 'lead-form',
          intent: 'submit-inquiry-fallback',
          section: 'final-cta',
        },
        buildInquiryMessage(leadForm),
      )
    }
  }

  const handleProductNavigate = (product) => {
    trackEvent('product_detail_open', {
      product_name: product.name,
      product_category: product.category,
      destination: `/produk/${product.slug}`,
    })
  }

  const handleAddToCart = (product, event) => {
    addToCart(product, {
      size: 'M',
      quantity: 1,
    }, event)

    trackEvent('cart_add_item', {
      source_page: '/',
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
        source_page: '/',
      })
    }
  }

  const handleCatalogFilterClick = (filterId) => {
    trackEvent('catalog_filter_click', {
      filter_category: filterId,
      previous_filter: activeCatalogFilter,
    })
    setActiveCatalogFilter(filterId)
  }

  const handlePricingInquiry = (pricingPackage) => {
    handleWhatsAppClick(
      'pricing_cta_click',
      {
        package: pricingPackage.id,
        is_featured: pricingPackage.featured,
        button_location: 'pricing-section',
      },
      `Halo AHR, saya ingin konsultasi paket ${pricingPackage.name} untuk kebutuhan jersey custom. Mohon info detail harga dan prosesnya.`,
    )
  }

  return (
    <div className="app-shell" ref={rootRef}>
      <SiteHeader
        brandHref="/"
        navGroups={landingPageContent.navGroups}
        ticker={landingPageContent.ticker}
        utilityAction={{ href: '#contact', label: 'Lihat workshop' }}
        utilityLinks={landingPageContent.utilityLinks}
        utilityMessage={landingPageContent.utilityMessage}
        cartItemCount={itemCount}
        onNavInteraction={(navItem, surface) => trackEvent('nav_click', { nav_item: navItem, surface })}
        onPrimaryAction={() => {
          trackEvent('nav_click', {
            nav_item: 'konsultasi',
            surface: 'header-cta',
          })
          scrollToSection('#final-cta')
        }}
        onUtilityInteraction={(label, surface) => trackEvent('nav_click', { nav_item: label, surface })}
        primaryActionLabel={t('common.consult')}
      />

      <main>
        <div className="hero-block">
        <section className="hero-video-section" id="hero">
          {/* H1 tunggal beranda (SEO 29 Okt 2026); visually-hidden agar tampilan hero tidak berubah. */}
          <h2
            style={{
              position: 'absolute',
              width: 1,
              height: 1,
              margin: -1,
              padding: 0,
              overflow: 'hidden',
              clip: 'rect(0 0 0 0)',
              whiteSpace: 'nowrap',
              border: 0,
            }}
          >
            {landingPageContent.hero.title || 'AHR Corporation - Jersey Custom Sublimasi dan Apparel Printing'}
          </h2>
          {typeof document !== 'undefined' && document.getElementById('boot-hero') ? null : (
            <picture className={shouldPlayHeroVideo ? 'hero-poster hero-poster-hidden' : 'hero-poster'}>
              <source
                media="(max-width: 767px)"
                srcSet="/hero-poster-mobile-360.webp 360w, /hero-poster-mobile-540.webp 540w, /hero-poster-mobile-720.webp 720w"
                sizes="100vw"
              />
              <source
                media="(min-width: 768px)"
                srcSet="/hero-poster-desktop-640.webp 640w, /hero-poster-desktop-960.webp 960w, /hero-poster-desktop-1280.webp 1280w"
                sizes="100vw"
              />
              <img
                className="hero-video hero-poster-media"
                src={heroPosterDesktopUrl}
                alt={heroAltText}
                width="1280"
                height="720"
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                sizes="100vw"
              />
            </picture>
          )}
          <video
            ref={heroVideoRef}
            className="hero-video hero-motion-media"
            autoPlay
            muted
            defaultMuted
            loop
            playsInline
            webkit-playsinline="true"
            preload="none"
            aria-hidden="true"
            onPlaying={() => setShouldPlayHeroVideo(true)}
            onCanPlay={() => {
              const el = heroVideoRef.current
              if (el && el.paused) {
                el.play()?.catch(() => {})
              }
            }}
            onLoadedData={() => {
              const el = heroVideoRef.current
              if (el && el.paused) {
                el.play()?.catch(() => {})
              }
            }}
            onLoadedMetadata={() => {
              const el = heroVideoRef.current
              if (el && el.paused) {
                el.play()?.catch(() => {})
              }
            }}
          >
          </video>
          <div className="hero-orb hero-orb-one" />
          <div className="hero-orb hero-orb-two" />
          <div className="hero-overlay" />
        </section>
          <div className="hero-content">
            <div className="hero-cta-row">
              <Link
                className="cta-button cta-button-outline"
                to="/all-products"
                onClick={() =>
                  trackEvent('hero_cta_click', {
                    button_text: landingPageContent.hero.secondaryCta,
                    button_type: 'link',
                    intent: 'lihat-katalog',
                    destination: '/all-products',
                  })
                }
              >
                {landingPageContent.hero.secondaryCta}
              </Link>
              <button
                className="cta-button cta-button-light"
                onClick={() =>
                  handleWhatsAppClick(
                    'hero_cta_click',
                    {
                      button_text: landingPageContent.hero.primaryCta,
                      button_type: 'whatsapp',
                      intent: 'konsultasi-gratis',
                    },
                    heroMessageFallback,
                  )
                }
              >
                {landingPageContent.hero.primaryCta}
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>

        <section className="metrics-strip">
          {OFFICIAL_HOME_STATS.map((item) => (
            <article className="metric-card" key={item.value}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </article>
          ))}
        </section>

        <section className="content-block section-soft" data-reveal>
          <div className="section-heading">
            <span>{sectionContent.unified_direction_eyebrow}</span>
            <h2>{sectionContent.unified_direction_title}</h2>
            <p>{sectionContent.unified_direction_body}</p>
          </div>

          <div className="capability-grid">
            {landingPageContent.capabilities.map((item) => {
              const Icon = item.icon

              return (
                <article className="capability-card" key={item.title}>
                  <Icon size={18} />
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </article>
              )
            })}
          </div>
        </section>

        <section className="content-block section-plain" id="products" data-reveal>
          <CategoryFilterHeader
            categories={categoryNavigationItems}
            activeCategoryId={activeCatalogFilter}
            activeCategoryLabel={activeCategory?.label}
            productCount={visibleProducts.length}
            onCategorySelect={handleCatalogFilterClick}
            getCategoryHref={(category) => getCategoryRoute(category)}
          />

          <div className="discover-grid">
            <div className="quality-panel">
              <div className="quality-panel-heading">
                <h3>{sectionContent.quality_panel_title}</h3>
                <p>{sectionContent.quality_panel_body}</p>
              </div>

              <div className="quality-grid">
                {landingPageContent.qualityHighlights.map((item) => {
                  const Icon = item.icon

                  return (
                  <article className="quality-card" key={item.title}>
                    <Icon size={18} />
                    <h4>{item.title}</h4>
                    <p>{item.detail}</p>
                  </article>
                  )
                })}
              </div>
            </div>
          </div>

          {consentPreferences.personalization === 'accepted' && personalizedProducts.length > 0 ? (
            <div className="personalized-products-panel">
              <div className="personalized-products-heading">
                <div>
                  <span>{t('homepage.personalized.eyebrow')}</span>
                  <h3>{t('homepage.personalized.title')}</h3>
                </div>
                <p>{t('homepage.personalized.body')}</p>
              </div>

              <div className="personalized-products-grid">
                {personalizedProducts.map((product) => (
                  <article className={`product-card tone-${product.tone}`} key={`personalized-${product.slug}`}>
                    <Link
                      className="product-card-link"
                      to={`/produk/${product.slug}`}
                      state={{ product }}
                      onClick={() => handleProductNavigate(product)}
                    >
                      <ProductMedia product={product} />
                      <div className="product-body">
                        <ProductPrice product={product} />
                        <h3 className="product-card-name">{product.name}</h3>
                      </div>
                    </Link>
                    <button
                      className="wishlist-button"
                      type="button"
                      aria-label={`${t('cart.addToCart')} ${product.name}`}
                      onClick={(event) => handleAddToCart(product, event)}
                    >
                      <ShoppingCart size={18} />
                    </button>
                  </article>
                ))}
              </div>
            </div>
          ) : null}

          <div className="product-slider">
            <div className="product-slider-toolbar">
              <p className="product-slider-meta">
                {t('homepage.slider.meta', { count: visibleProducts.length })}
              </p>
              <Link
                className="product-slider-view-all"
                to={getCategoryRoute(activeCategory || activeCatalogFilter)}
                onClick={() =>
                  trackEvent('catalog_view_all_click', {
                    active_filter: activeCatalogFilter,
                    destination: '/all-products',
                  })
                }
              >
                {t('homepage.slider.viewAll')}
              </Link>
            </div>

            <div className="product-slider-viewport">
              <div className="product-slider-track">
                {visibleProducts.map((product) => (
                  <article className={`product-card tone-${product.tone}`} key={product.name}>
                    <Link
                      className="product-card-link"
                      to={`/produk/${product.slug}`}
                      state={{ product }}
                      onClick={() => handleProductNavigate(product)}
                    >
                      <ProductMedia product={product} />
                      <div className="product-body">
                        <ProductPrice product={product} />
                        <h3 className="product-card-name">{product.name}</h3>
                      </div>
                    </Link>
                    <button
                      className="wishlist-button"
                      type="button"
                      aria-label={`${t('cart.addToCart')} ${product.name}`}
                      onClick={(event) => handleAddToCart(product, event)}
                    >
                      <ShoppingCart size={18} />
                    </button>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="content-block section-soft client-brand-section" data-reveal>
          <div className="section-heading heading-inline">
            <div>
              <span>{sectionContent.client_brands_eyebrow}</span>
              <h2>{sectionContent.client_brands_title}</h2>
            </div>
            <p className="client-brand-caption">{sectionContent.client_brands_body}</p>
          </div>

          <div className="client-brand-marquee" aria-label={sectionContent.client_brands_title}>
            <div className="client-brand-track">
              {clientBrandSlides.map((brand, index) => {
                const brandKey = `${brand.label}-${brand.url || brand.image || index}`
                const isDuplicate = index >= landingPageContent.clientBrands.length
                const content = brand.image ? (
                  <img
                    className="client-brand-logo"
                    src={brand.image}
                    alt={isDuplicate ? '' : brand.label}
                    width="240"
                    height="96"
                    loading="lazy"
                    decoding="async"
                    aria-hidden={isDuplicate ? 'true' : undefined}
                  />
                ) : (
                  <span>{brand.label}</span>
                )

                return brand.url ? (
                  <a
                    className="client-brand-card"
                    key={brandKey}
                    href={toCanonicalPath(brand.url)}
                    target="_blank"
                    rel="noreferrer"
                    aria-hidden={isDuplicate ? 'true' : undefined}
                    tabIndex={isDuplicate ? -1 : undefined}
                  >
                    {content}
                  </a>
                ) : (
                  <article className="client-brand-card" key={brandKey} aria-hidden={isDuplicate ? 'true' : undefined}>
                    {content}
                  </article>
                )
              })}
            </div>
          </div>

          <SocialProofSection
            brands={landingPageContent.clientBrands}
            testimonials={landingPageContent.testimonials}
            showLogos={false}
            heading="Testimoni klien dan galeri produksi di workshop"
            kicker="Bukti sosial"
            lead="Testimoni diambil dari data resmi CMS beranda AHR. Foto adalah proses dan hasil produksi di workshop Katapang. Kami tidak menampilkan rating atau kutipan yang tidak terverifikasi."
          />
        </section>

        <section className="content-block section-soft process-layout" id="process" data-reveal>
          <div className="section-heading">
            <span>{sectionContent.process_eyebrow}</span>
            <h2>{sectionContent.process_title}</h2>
          </div>

          <div className="process-grid">
            {landingPageContent.processSteps.map((item, index) => {
              const Icon = item.icon

              return (
                <article className="process-card" key={item.title}>
                  <div className="process-index">
                    <strong>0{index + 1}</strong>
                    <Icon size={18} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </article>
              )
            })}
          </div>
        </section>

        <section className="content-block section-soft pricing-layout" id="pricing" data-reveal>
          <div className="section-heading heading-inline">
            <div>
              <span>{sectionContent.pricing_eyebrow}</span>
              <h2>{sectionContent.pricing_title}</h2>
            </div>
            <a href="#final-cta">
              {t('homepage.pricing.requestQuote')}
              <ArrowRight size={16} />
            </a>
          </div>

          <div className="pricing-grid">
            {landingPageContent.pricingPackages.map((pricingPackage) => (
              <article
                className={pricingPackage.featured ? 'pricing-card featured' : 'pricing-card'}
                key={pricingPackage.id}
               
              >
                <span className="pricing-quantity">{pricingPackage.quantity}</span>
                <h3>{pricingPackage.name}</h3>
                {pricingPackage.price ? <strong>{pricingPackage.price}</strong> : null}
                <ul className="pricing-feature-list">
                  {pricingPackage.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <button
                  className={pricingPackage.featured ? 'cta-button cta-button-dark' : 'cta-button cta-button-light'}
                  type="button"
                  onClick={() => handlePricingInquiry(pricingPackage)}
                >
                  {t('homepage.pricing.askThisPackage')}
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="final-panel section-accent" id="final-cta" data-reveal>
          <div className="final-panel-copy">
            <span>{sectionContent.final_cta_eyebrow}</span>
            <h2>{sectionContent.final_cta_title}</h2>
            <div className="final-actions">
              <button
                className="cta-button cta-button-dark"
                onClick={() =>
                  handleWhatsAppClick(
                    'final_cta_wa_click',
                    {
                      button_location: 'final-panel',
                      intent: 'wholesale-consultation',
                      section: 'final-cta',
                    },
                    finalMessageFallback,
                  )
                }
              >
                {t('homepage.finalCta.wholesaleConsultation')}
              </button>
              <Link
                className="cta-button cta-button-light"
                to="/all-products"
                onClick={() =>
                  trackEvent('hero_cta_click', {
                    button_text: t('homepage.finalCta.shopCollection'),
                    button_type: 'link',
                    intent: 'shop-collection',
                    destination: '/all-products',
                  })
                }
              >
                {t('homepage.finalCta.shopCollection')}
              </Link>
            </div>
          </div>

          <form className="lead-form" onSubmit={submitLead}>
            <input
              aria-label={t('homepage.leadForm.name')}
              placeholder={t('homepage.leadForm.name')}
              value={leadForm.name}
              onChange={(event) => setLeadForm((current) => ({ ...current, name: event.target.value }))}
              required
            />
            <input
              aria-label={t('homepage.leadForm.phone')}
              placeholder={t('homepage.leadForm.phone')}
              value={leadForm.phone}
              onChange={(event) => setLeadForm((current) => ({ ...current, phone: event.target.value }))}
              required
            />
            <input
              aria-label={t('homepage.leadForm.organization')}
              placeholder={t('homepage.leadForm.organizationPlaceholder')}
              value={leadForm.organization}
              onChange={(event) =>
                setLeadForm((current) => ({ ...current, organization: event.target.value }))
              }
            />
            <div className="lead-form-row">
              <input
                aria-label={t('homepage.leadForm.quantity')}
                placeholder={t('homepage.leadForm.quantityPlaceholder')}
                value={leadForm.quantity_estimate}
                onChange={(event) =>
                  setLeadForm((current) => ({
                    ...current,
                    quantity_estimate: event.target.value,
                  }))
                }
              />
              <select
                aria-label={t('homepage.leadForm.segment')}
                value={leadForm.segment}
                onChange={(event) =>
                  setLeadForm((current) => ({ ...current, segment: event.target.value }))
                }
              >
                {leadSegments.map((segment) => (
                  <option key={segment.id} value={segment.id}>
                    {segment.label}
                  </option>
                ))}
              </select>
            </div>
            <button className="submit-button" type="submit" disabled={leadStatus.state === 'loading'}>
              {leadStatus.state === 'loading' ? t('common.submitting') : t('common.submitInquiry')}
            </button>
            {leadStatus.message ? <small className={`lead-status ${leadStatus.state}`}>{leadStatus.message}</small> : null}
          </form>
        </section>

        <section className="content-block section-soft sport-links-layout" id="jersey-per-olahraga">
          <div className="section-heading">
            <span>Per Olahraga</span>
            <h2>Jersey Custom per Olahraga</h2>
          </div>
          <div className="process-grid sport-links-grid">
            {[...sportLinkCards, priceGuideLink].map((link) => (
              <a className="process-card sport-link-card" href={toCanonicalPath(link.href)} key={link.href}>
                <h3>{link.label}</h3>
                <p>{link.href === priceGuideLink.href ? 'Baca panduan ?' : 'Lihat detail ?'}</p>
              </a>
            ))}
          </div>
        </section>

        <section className="content-block section-plain faq-layout" id="faq" data-reveal>
          <div className="section-heading heading-inline">
            <div>
              <span>{sectionContent.faq_eyebrow}</span>
              <h2>{sectionContent.faq_title}</h2>
            </div>
            <div className="faq-badge">
              <Store size={16} />
              <span>{contactProfile.response_time}</span>
            </div>
          </div>

          <div className="faq-layout-grid">
            <article className="faq-visual-card">
              <div
                className="faq-visual-media"
                style={{ backgroundImage: `url(${faqVisualUrl})` }}
              />
              <div className="faq-visual-copy">
                <span>{sectionContent.faq_visual_title}</span>
                <p>{sectionContent.faq_visual_body}</p>
              </div>
            </article>

            <div className="faq-list">
              {landingPageContent.faqs.map((faq, index) => {
                const isOpen = openFaqIndex === index

                return (
                  <article
                    className={isOpen ? 'faq-item open' : 'faq-item'}
                    key={faq.question}
                   
                  >
                    <button
                      className="faq-button"
                      type="button"
                      onClick={() => {
                        setOpenFaqIndex(isOpen ? -1 : index)
                        trackEvent('faq_open', {
                          question_text: faq.question,
                          question_index: index + 1,
                        })
                      }}
                    >
                      <span>{faq.question}</span>
                      <ChevronDown size={18} />
                    </button>
                    <div
                      className="faq-answer"
                    >
                      <div className="faq-answer-inner">
                        <p>{faq.answer}</p>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section className="content-block section-soft contact-layout" id="contact">
          <div className="section-heading heading-inline">
            <div>
              <span>{sectionContent.contact_eyebrow}</span>
              <h2>{sectionContent.contact_title}</h2>
            </div>
            <a href={toCanonicalPath(companyProfile.address.mapUrl)} target="_blank" rel="noreferrer">
              {t('common.openMaps')}
              <ArrowRight size={16} />
            </a>
          </div>

          <div className="contact-grid">
            <article className="contact-card">
              <MapPin size={20} />
              <div>
                <h3>{companyProfile.address.label}</h3>
                <p>{companyProfile.address.line}</p>
              </div>
            </article>
            <article className="contact-card">
              <Phone size={20} />
              <div>
                <h3>{t('homepage.contact.teamTitle')}</h3>
                <p>{contactProfile.response_time}</p>
              </div>
            </article>
          </div>

          <div className="contact-actions">
            <a
              className="cta-button cta-button-dark"
              href={toCanonicalPath(companyProfile.address.mapUrl)}
              target="_blank"
              rel="noreferrer"
            >
              {t('common.openLocationInMaps')}
            </a>
            <button
              className="cta-button cta-button-light"
              onClick={() =>
                handleWhatsAppClick(
                  'nav_wa_click',
                  {
                    button_location: 'contact-section',
                    intent: 'contact-whatsapp',
                  },
                  footerMessageFallback,
                )
              }
            >
              {t('common.chatWhatsAppNow')}
            </button>
          </div>
        </section>

      </main>

      <SiteFooter
        companyProfile={companyProfile}
        contactProfile={contactProfile}
        defaultMapLabel={defaultMapLabel}
        footerGroups={landingPageContent.footerGroups.map((group) => ({
          ...group,
          links: normalizeLinks(group.links),
        }))}
        footerMessage={footerMessageFallback}
        bottomText={landingPageContent.footerBottomText}
        onWhatsAppClick={(message) =>
          handleWhatsAppClick(
            'nav_wa_click',
            {
              button_location: 'footer',
              intent: 'footer-whatsapp',
            },
            message,
          )
        }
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

      {showTourHost ? (
        <Suspense fallback={null}>
          <WebsiteTour />
        </Suspense>
      ) : null}
      <button
        className="ahr-tour-trigger"
        type="button"
        aria-label="Mulai tur website"
        onClick={() => {
          setShowTourHost(true)
          import('./components/WebsiteTour.jsx').then((mod) => mod.startTour(true))
        }}
      >
        <CircleHelp />
      </button>
    </div>
  )
}

export default App
