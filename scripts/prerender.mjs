import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  buildCssLlmsFullTxt,
  buildCssLlmsTxt,
  buildLlmsFullTxt,
  buildLlmsTxt,
  buildRobotsTxt,
} from './build-llms-files.mjs'
import { getPrivacyPolicyPlainParagraphs, privacyPolicy } from '../src/content/privacyPolicy.js'
import { fallbackSiteData, legacyProductRedirects } from './prerender-fallback-data.mjs'
import { getCategoryRoute, getCategorySeoContent } from '../src/lib/categorySeo.js'
import { articles as fallbackArticles } from '../src/content/articles.js'
import { applyOfficialFacts, OFFICIAL_HOME_DESCRIPTION, OFFICIAL_HOME_TITLE, OFFICIAL_HOME_BADGE } from '../src/lib/officialFacts.js'
import { b2bLandingVariants, seoRelatedLinks, priceGuideLink } from '../src/lib/b2bLandingVariants.js'
import { buildB2bPrerenderPayload } from '../src/lib/b2bLandingTrustContent.js'
import { buildLeanHeadHtml, buildLeanTopHtml } from '../src/lib/b2bLeanLanding.js'
import { toCanonicalPath } from '../src/lib/canonicalPath.js'
import { catalogImageKey } from '../src/lib/catalogImage.js'
import { SEO_FOOTER_GROUPS } from '../src/lib/seoFooterLinks.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const projectRoot = path.resolve(__dirname, '..')
const distRoot = path.join(projectRoot, 'dist')
const indexPath = path.join(distRoot, 'index.html')
const fileEnv = {
  ...(await loadEnvFile(path.join(projectRoot, '.env'))),
  ...(await loadEnvFile(path.join(projectRoot, '.env.production'))),
  ...(await loadEnvFile(path.join(projectRoot, '.env.production.local'))),
}
const siteUrl = normalizeBaseUrl(process.env.VITE_SITE_URL || fileEnv.VITE_SITE_URL || fallbackSiteData.siteUrl)
const brandSkin = String(process.env.VITE_BRAND_SKIN || fileEnv.VITE_BRAND_SKIN || 'ahr').toLowerCase()
const isCssStore = brandSkin === 'css' || siteUrl.includes('css.ahrcorporation.id')
const mainSiteUrl = normalizeBaseUrl(
  process.env.VITE_MAIN_SITE_URL || fileEnv.VITE_MAIN_SITE_URL || 'https://ahrcorporation.id',
)
const storeBrandName =
  process.env.VITE_STORE_BRAND_NAME || fileEnv.VITE_STORE_BRAND_NAME || (isCssStore ? 'CS Studio' : 'AHR Corporation')
const apiCandidates = [
  process.env.VITE_PRERENDER_API_BASE_URL,
  process.env.VITE_API_BASE_URL,
  process.env.VITE_API_PROXY_TARGET,
  fileEnv.VITE_PRERENDER_API_BASE_URL,
  fileEnv.VITE_API_BASE_URL,
  fileEnv.VITE_API_PROXY_TARGET,
]
  .map((value) => normalizeApiBaseUrl(value))
  .filter(Boolean)

function toPublicPath(routePath = '/') {
  const normalized = String(routePath || '/').trim() || '/'

  if (normalized === '/') {
    return '/'
  }

  return normalized.endsWith('/') ? normalized : `${normalized}/`
}

function toPublicUrl(routePath = '/') {
  const publicPath = toPublicPath(routePath)

  return `${siteUrl}${publicPath}`
}

async function main() {
  const template = await readFile(indexPath, 'utf8')
  const remotePayload = await loadLandingPayload()
  const remoteArticles = await loadArticles(isCssStore ? 'css' : null)
  await optimizeCatalogImages(remotePayload)
  const siteData = buildSiteData(remotePayload)

  if (isCssStore) {
    siteData.siteName = storeBrandName
    siteData.whatsappNumber = resolveCssWhatsappNumber()
    siteData.brandDescription = truncateText(
      'Jersey World Cup Fantasy oleh CS Studio. Pesan online, checkout aman via Midtrans, produksi AHR Corporation.',
      200,
    )
  }

  const articles = remoteArticles.length > 0 ? remoteArticles : isCssStore ? [] : fallbackArticles
  const optimizedArticleCovers = await optimizeArticleCovers(articles)
  // Layout "lean" (LP iklan): header + hero statis di luar #root + CSS kritis inline + preload foto hero.
  const leanCriticalCss = minifyCss(
    await readFile(path.join(projectRoot, 'src/components/b2b/B2BLeanLanding.css'), 'utf8'),
  )

  const makeB2bAdsPage = (routePath, breadcrumbName) => {
    const variant = b2bLandingVariants[routePath] || {}
    const payload = buildB2bPrerenderPayload(routePath, variant)
    const pageTitle = (variant.title || breadcrumbName).replace(/\s*\|\s*AHR.*$/i, '').trim()
    return {
      routePath,
      filePath: path.join(distRoot, routePath.replace(/^\//, ''), 'index.html'),
      title: pageTitle,
      // H1 terlihat ada di hero lean / boot hero klasik. Ringkasan tersembunyi tetap h2.
      seoDupH1: false,
      ...(variant.exactTitle ? { fullTitle: variant.title } : {}),
      description: variant.description || payload.intro,
      image: resolveAbsoluteUrl(siteData.defaultImage),
      imageAlt: breadcrumbName,
      type: 'website',
      bodyContent: buildB2bLandingBodyContent(payload, {
        headingTag: 'h2',
        relatedLinks: variant.relatedLinks || [],
        articleHtml: variant.seoArticle ? `${variant.seoArticle.html}\n${variant.seoArticle.closingHtml || ''}` : '',
      }),
      ...(variant.layout === 'lean' && variant.lean
        ? {
            headContent: `${buildLeanHeadHtml(variant)}\n    <style data-b2b-lean-critical>${leanCriticalCss}</style>`,
            beforeRootContent: `<div class="lv2 lv2-top" id="lv2-top">${buildLeanTopHtml(variant)}</div>`,
          }
        : {
            headContent: `<style id="boot-b2b-css">${minifyCss(CLASSIC_B2B_BOOT_CSS)}</style>`,
            beforeRootContent: buildClassicB2bBootHtml(variant),
          }),
      jsonLd: [
        buildBreadcrumbSchema([
          { name: 'Home', url: toPublicUrl('/') },
          { name: breadcrumbName, url: toPublicUrl(routePath) },
        ]),
        variant.faqJsonLd || buildFaqSchema(payload.faqs),
        {
          // GEO 31 Okt 2026: LP = Service, provider merujuk Organization beranda (bukan LocalBusiness duplikat).
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: variant.schemaName || pageTitle,
          serviceType: variant.serviceType || 'Konveksi jersey custom full print sublimasi',
          description: variant.description || payload.intro,
          url: toPublicUrl(routePath),
          areaServed: { '@type': 'Country', name: 'Indonesia' },
          provider: { '@id': `${mainSiteUrl}/#organization` },
          // Harga "mulai Rp85.000/pcs" (konfirmasi Owner 18 Nov 2026) tetap untuk halaman yang tidak menandai omitSchemaOffer.
          // Tiga halaman intent (basket, printing, konveksi tim) tidak menampilkan harga, jadi offer harga tidak ikut.
          ...(variant.omitSchemaOffer
            ? {}
            : {
                offers: {
                  '@type': 'Offer',
                  priceCurrency: 'IDR',
                  price: 85000,
                  priceSpecification: {
                    '@type': 'UnitPriceSpecification',
                    priceCurrency: 'IDR',
                    minPrice: 85000,
                    unitText: 'pcs',
                  },
                  eligibleQuantity: { '@type': 'QuantitativeValue', minValue: 5, unitText: 'pcs' },
                  availability: 'https://schema.org/InStock',
                },
              }),
        },
        ...(variant.localBusinessJsonLd ? [buildWorkshopLocalBusiness(siteData)] : []),
      ],
    }
  }

  const productPages = siteData.products.map((product) => ({
    routePath: `/produk/${product.slug}`,
    filePath: path.join(distRoot, 'produk', product.slug, 'index.html'),
    title: `${product.name}${product.category ? ` - ${product.category} Custom Sublimasi` : ''}`,
    description: truncateText(
      [
        product.priceHint ? `Harga ${product.priceHint}` : null,
        product.summary ||
          `Lihat detail ${product.name}, spesifikasi, dan informasi order custom bersama ${isCssStore ? 'CS Studio / AHR' : 'AHR'}.`,
      ]
        .filter(Boolean)
        .join(' · '),
      200,
    ),
    image: resolveAbsoluteUrl(product.image || siteData.defaultImage),
    imageAlt: product.name,
    type: 'product',
    bodyContent: buildProductBodyContent(product, siteData),
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        category: product.category || undefined,
        description: truncateText(
          product.summary || `${product.name} — jersey custom full print sublimasi dari ${siteData.siteName}.`,
          400,
        ),
        image: [resolveAbsoluteUrl(product.image || siteData.defaultImage)],
        brand: {
          '@type': 'Brand',
          name: siteData.siteName,
        },
        url: toPublicUrl(`/produk/${product.slug}`),
      },
      buildBreadcrumbSchema([
        { name: 'Home', url: toPublicUrl('/') },
        { name: 'Produk', url: toPublicUrl('/all-products') },
        { name: product.name, url: toPublicUrl(`/produk/${product.slug}`) },
      ]),
    ],
  }))

  const articlePages = articles.map((article) => ({
    routePath: `/artikel/${article.slug}`,
    filePath: path.join(distRoot, 'artikel', article.slug, 'index.html'),
    title: article.title,
    description: truncateText(article.description || article.excerpt, 200),
    image: resolveAbsoluteUrl(optimizedArticleCovers.get(article.slug) || article.coverImage || siteData.defaultImage),
    imageAlt: article.coverImageAlt || article.title,
    type: 'article',
    ...(optimizedArticleCovers.get(article.slug) || article.coverImage
      ? {
          earlyHeadContent: `<link rel="preload" as="image" href="${escapeAttribute(optimizedArticleCovers.get(article.slug) || article.coverImage)}" fetchpriority="high" />`,
        }
      : {}),
    headContent: `<style id="boot-article-css">${minifyCss(ARTICLE_BOOT_CSS)}</style>`,
    beforeRootContent: buildArticleBootHtml(article, optimizedArticleCovers.get(article.slug)),
    bodyContent: buildArticleBodyContent(article),
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        description: truncateText(article.description || article.excerpt, 400),
        image: [resolveAbsoluteUrl(article.coverImage || siteData.defaultImage)],
        datePublished: article.publishedAt,
        dateModified: article.updatedAt || article.publishedAt,
        author: {
          '@type': 'Organization',
          name: article.author || siteData.siteName,
        },
        publisher: {
          '@type': 'Organization',
          name: siteData.siteName,
          logo: {
            '@type': 'ImageObject',
            url: resolveAbsoluteUrl('/ahr-brand-logo.webp'),
          },
        },
        mainEntityOfPage: toPublicUrl(`/artikel/${article.slug}`),
      },
      buildBreadcrumbSchema([
        { name: 'Home', url: toPublicUrl('/') },
        { name: 'Artikel', url: toPublicUrl('/artikel') },
        { name: article.title, url: toPublicUrl(`/artikel/${article.slug}`) },
      ]),
    ],
  }))

  const articleListingPage = {
    routePath: '/artikel',
    filePath: path.join(distRoot, 'artikel', 'index.html'),
    title: 'Artikel Jersey Custom, Sublimasi & Tips Order',
    description:
      'Kumpulan artikel seputar jersey custom, desain sublimasi, pemilihan bahan, dan tips SEO untuk membantu traffic organik AHR.',
    image: resolveAbsoluteUrl(siteData.defaultImage),
    imageAlt: 'Artikel AHR',
    type: 'website',
    bodyContent: buildArticlesListingBodyContent(articles),
    jsonLd: [
      buildBreadcrumbSchema([
        { name: 'Home', url: toPublicUrl('/') },
        { name: 'Artikel', url: toPublicUrl('/artikel') },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: 'Artikel AHR',
        url: toPublicUrl('/artikel'),
        blogPost: articles.map((article) => ({
          '@type': 'BlogPosting',
          headline: article.title,
          url: toPublicUrl(`/artikel/${article.slug}`),
          datePublished: article.publishedAt,
          dateModified: article.updatedAt || article.publishedAt,
        })),
      },
    ],
  }

  const categoryPages = siteData.categories.map((category) => {
    const seoContent = getCategorySeoContent(category)

    return {
      routePath: getCategoryRoute(category),
      filePath: path.join(distRoot, 'kategori', category.slug || category.id, 'index.html'),
      title: seoContent.title,
      description: seoContent.description,
      image: resolveAbsoluteUrl(category.image || siteData.defaultImage),
      imageAlt: `${category.label} custom AHR`,
      type: 'website',
      bodyContent: buildCategoryBodyContent(category, seoContent),
      jsonLd: [
        buildBreadcrumbSchema([
          { name: 'Home', url: toPublicUrl('/') },
          { name: 'Produk', url: toPublicUrl('/all-products') },
          { name: category.label, url: toPublicUrl(getCategoryRoute(category)) },
        ]),
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: seoContent.title,
          description: seoContent.description,
          url: toPublicUrl(getCategoryRoute(category)),
        },
      ],
    }
  })

  const staticPages = [
    isCssStore
      ? {
          routePath: '/',
          filePath: indexPath,
          title: 'CS Studio | Jersey World Cup Fantasy',
          description: siteData.brandDescription,
          image: resolveAbsoluteUrl('/css-brand-logo.gif'),
          imageAlt: 'CS Studio logo',
          type: 'website',
          bodyContent: buildCssHomepageBodyContent(siteData, articles),
          jsonLd: [
            {
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: storeBrandName,
              url: toPublicUrl('/'),
              logo: resolveAbsoluteUrl('/css-brand-logo.gif'),
              description: siteData.brandDescription,
              sameAs: ['https://www.instagram.com/customsupplystudio/'],
              contactPoint: [
                {
                  '@type': 'ContactPoint',
                  telephone: formatTelephoneForSchema(siteData.whatsappNumber),
                  contactType: 'customer service',
                  availableLanguage: ['id', 'en'],
                },
              ],
            },
            {
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: storeBrandName,
              url: toPublicUrl('/'),
              description: siteData.brandDescription,
            },
          ],
        }
      : {
          routePath: '/',
          filePath: indexPath,
          title: OFFICIAL_HOME_TITLE,
          // Meta beranda = data terverifikasi (approve Komisaris 29 Okt 2026), bukan subheadline CMS.
          description: OFFICIAL_HOME_DESCRIPTION,
          image: resolveAbsoluteUrl(siteData.defaultImage),
          imageAlt: 'AHR custom jersey and sublimation apparel',
          type: 'website',
          bodyContent: buildHomepageBodyContent(siteData),
          // Poster hero ada di HTML pertama supaya LCP tidak menunggu bundle JS. Video tetap diputar React setelahnya.
          earlyHeadContent: [
            '<link rel="preload" as="image" href="/hero-poster-mobile-720.webp" imagesrcset="/hero-poster-mobile-360.webp 360w, /hero-poster-mobile-540.webp 540w, /hero-poster-mobile-720.webp 720w" imagesizes="100vw" media="(max-width: 767px)" fetchpriority="high" />',
            '<link rel="preload" as="image" href="/hero-poster-desktop-960.webp" imagesrcset="/hero-poster-desktop-640.webp 640w, /hero-poster-desktop-960.webp 960w, /hero-poster-desktop-1280.webp 1280w" imagesizes="100vw" media="(min-width: 768px)" fetchpriority="high" />',
          ].join('\n    '),
          headContent: [
            '<style id="boot-hero-css">:root{--ahr-header-h:130px}#root{min-height:calc(var(--ahr-header-h) + clamp(440px,62vw,760px))}#boot-hero{position:absolute;z-index:2;left:0;right:0;top:var(--ahr-header-h);height:clamp(440px,62vw,760px);overflow:hidden;pointer-events:none;background:#022554}#boot-hero picture,#boot-hero img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center top;display:block}.site-header{min-height:var(--ahr-header-h)}@media(max-width:720px){:root{--ahr-header-h:130px}#root{min-height:100svh}#boot-hero{top:var(--ahr-header-h);height:calc(100svh - var(--ahr-header-h))}#hero,.hero-video-section{min-height:calc(100svh - var(--ahr-header-h));height:calc(100svh - var(--ahr-header-h))}.main-nav,.search-box,.profile-page-nav{display:none}}@media(min-width:768px){#root{min-height:calc(var(--ahr-header-h) + min(760px,62vw))}#boot-hero{top:var(--ahr-header-h);height:min(760px,62vw)}}#boot-hero.is-placed{position:absolute;inset:0;top:0;height:100%;width:100%;z-index:0}#boot-hero.hero-poster-hidden{opacity:0;visibility:hidden}@media(max-width:767px){:root{--ahr-hero-media-h:60svh}#boot-hero{top:var(--ahr-header-h);height:var(--ahr-hero-media-h)}#boot-hero picture,#boot-hero img{object-position:center center}#hero,.hero-video-section,.ahr-hero-reserve{height:var(--ahr-hero-media-h);min-height:var(--ahr-hero-media-h);padding-top:0}#boot-hero.is-placed{inset:0;top:0;left:0;right:0;height:100%;width:100%;z-index:0}}</style>',
          ].join('\n    '),
          beforeRootContent: [
            '<div id="boot-hero">',
            '  <picture>',
            '    <source media="(max-width: 767px)" srcset="/hero-poster-mobile-360.webp 360w, /hero-poster-mobile-540.webp 540w, /hero-poster-mobile-720.webp 720w" sizes="100vw" />',
            '    <source media="(min-width: 768px)" srcset="/hero-poster-desktop-640.webp 640w, /hero-poster-desktop-960.webp 960w, /hero-poster-desktop-1280.webp 1280w" sizes="100vw" />',
            '    <img src="/hero-poster-mobile-720.webp" alt="Jersey custom AHR, mulai Rp85.000, minimal 5 pcs" width="720" height="1280" fetchpriority="high" decoding="sync" />',
            '  </picture>',
            '</div>',
            '<script id="boot-hero-route">',
            '(function(){var path=(location.pathname||"/").replace(/\\/+$/,"")||"/";if(path==="/")return;var n=document.getElementById("boot-hero");if(n)n.remove();var r=document.getElementById("boot-hero-reserve");if(r)r.remove();var c=document.getElementById("boot-hero-css");if(c)c.remove();var links=document.querySelectorAll("link[rel=preload]");for(var i=0;i<links.length;i++){if((links[i].getAttribute("href")||"").indexOf("hero-poster")!==-1)links[i].remove()}})();',
            '</script>',
          ].join('\n    '),
          jsonLd: [
            buildHomeEntityGraph(siteData),
            buildFaqSchema(siteData.faqItems),
          ],
        },
    {
      ...makeB2bAdsPage('/kontak-kerja-sama', 'Kontak & Kerja Sama'),
      title: 'Kontak Kerja Sama Produksi Jersey',
    },
    {
      ...makeB2bAdsPage('/b2b', 'Kontak & Kerja Sama'),
      title: 'Kontak & Kerja Sama',
      description:
        'Landing B2B AHR untuk kerja sama vendor, procurement, reseller, sekolah, EO, dan corporate yang butuh respon cepat ke WhatsApp.',
    },
    makeB2bAdsPage('/vendor-jersey-b2b', 'Vendor Jersey B2B'),
    makeB2bAdsPage('/konveksi-jersey-printing', 'Konveksi Jersey Custom untuk Order Tim'),
    makeB2bAdsPage('/pembuatan-jersey', 'Pembuatan Jersey'),
    makeB2bAdsPage('/printing-jersey', 'Printing Jersey Sublimasi'),
    makeB2bAdsPage('/tempat-bikin-jersey', 'Tempat Bikin Jersey'),
    makeB2bAdsPage('/jersey-tim-komunitas', 'Jersey Tim & Komunitas'),
    makeB2bAdsPage('/konveksi-jersey-bandung', 'Konveksi Jersey Bandung'),
    makeB2bAdsPage('/vendor-jersey-printing-bandung', 'Vendor Jersey Printing Bandung'),
    makeB2bAdsPage('/jersey-printing-jakarta', 'Jersey Printing Jakarta'),
    makeB2bAdsPage('/jersey-futsal-custom', 'Jersey Futsal Custom'),
    makeB2bAdsPage('/jersey-sepak-bola-custom', 'Jersey Sepak Bola Custom'),
    makeB2bAdsPage('/jersey-lari-custom', 'Jersey Lari Custom'),
    makeB2bAdsPage('/jersey-basket-custom-printing', 'Jersey Basket Custom untuk Tim Basket'),
    makeB2bAdsPage('/jersey-badminton-custom', 'Jersey Badminton Custom'),
    {
      routePath: '/all-products',
      filePath: path.join(distRoot, 'all-products', 'index.html'),
      title: 'Katalog Jersey Custom & Seragam Printing',
      description:
        'Jelajahi katalog jersey custom, apparel sublimasi, dan seragam printing AHR untuk tim, event, sekolah, komunitas, dan instansi.',
      image: resolveAbsoluteUrl(siteData.defaultImage),
      imageAlt: 'Katalog jersey custom AHR',
      type: 'website',
      bodyContent: buildListingBodyContent(siteData),
      jsonLd: [
        buildBreadcrumbSchema([
          { name: 'Home', url: toPublicUrl('/') },
          { name: 'Produk', url: toPublicUrl('/all-products') },
        ]),
      ],
    },
    articleListingPage,
    {
      routePath: '/profil',
      filePath: path.join(distRoot, 'profil', 'index.html'),
      title: 'Profil Perusahaan Konveksi & Sublimasi',
      description: siteData.companyProfileDescription,
      image: resolveAbsoluteUrl(siteData.defaultImage),
      imageAlt: 'Profil perusahaan AHR',
      type: 'website',
      bodyContent: buildSimplePageBodyContent(
        'Profil Perusahaan AHR',
        siteData.companyProfileDescription,
        [
          'AHR melayani kebutuhan jersey custom sublimasi, apparel printing, dan produksi seragam untuk tim, komunitas, sekolah, dan perusahaan.',
          'Halaman ini memuat ringkasan profil perusahaan untuk membantu pengunjung dan crawler memahami identitas brand AHR.',
        ],
      ),
      seoDupH1: true,
      jsonLd: [
        buildBreadcrumbSchema([
          { name: 'Home', url: toPublicUrl('/') },
          { name: 'Profil', url: toPublicUrl('/profil') },
        ]),
      ],
    },
    isCssStore
      ? {
          routePath: '/linktree',
          filePath: path.join(distRoot, 'linktree', 'index.html'),
          title: 'CS Studio | Link & Belanja',
          description:
            'Semua link CS Studio dalam satu halaman — belanja jersey World Cup Fantasy unggulan, chat WhatsApp, dan jelajahi katalog lengkap.',
          image: resolveAbsoluteUrl('/css-brand-logo.gif'),
          imageAlt: 'CS Studio logo',
          type: 'website',
          bodyContent: buildSimplePageBodyContent(
            'CS Studio Link & Shop',
            'Halaman link resmi CS Studio untuk belanja jersey fantasy, WhatsApp, Instagram, dan katalog produk.',
            [
              'Tampilkan 4 produk unggulan (is featured) dalam grid 2x2, lalu arahkan pengunjung ke katalog lengkap atau chat WhatsApp.',
            ],
          ),
          jsonLd: [
            buildBreadcrumbSchema([
              { name: 'Home', url: toPublicUrl('/') },
              { name: 'Linktree', url: toPublicUrl('/linktree') },
            ]),
          ],
        }
      : {
          routePath: '/linktree',
          filePath: path.join(distRoot, 'linktree', 'index.html'),
          title: 'Kontak Marketing Jersey Custom & Sublimasi',
          description: siteData.linktreeDescription,
          image: resolveAbsoluteUrl(siteData.defaultImage),
          imageAlt: 'Kontak marketing AHR',
          type: 'website',
          bodyContent: buildSimplePageBodyContent(
            'Kontak Marketing AHR',
            siteData.linktreeDescription,
            [
              'Gunakan halaman ini untuk menghubungi tim AHR, membuka WhatsApp, dan menemukan jalur tercepat menuju katalog serta company profile.',
            ],
            {
              links: [
                { href: '/konveksi-jersey-printing/', label: 'Jersey custom sublimasi (min. 5 pcs, mulai Rp85.000/pcs)' },
                { href: '/b2b/', label: 'Kerja sama B2B / instansi' },
                { href: '/all-products/', label: 'Katalog produk' },
                { href: '/profil/', label: 'Profil perusahaan' },
              ],
            },
          ),
          jsonLd: [
            buildBreadcrumbSchema([
              { name: 'Home', url: toPublicUrl('/') },
              { name: 'Linktree', url: toPublicUrl('/linktree') },
            ]),
          ],
        },
    {
      routePath: '/oriana-channel',
      filePath: path.join(distRoot, 'oriana-channel', 'index.html'),
      title: 'Oriana Apparel — Official Channel',
      description: siteData.orianaChannelDescription,
      image: resolveAbsoluteUrl('/oriana-apparel-logo.png'),
      imageAlt: 'Logo Oriana Apparel',
      type: 'website',
      bodyContent: buildSimplePageBodyContent(
        'Oriana Apparel',
        siteData.orianaChannelDescription,
        [
          'Kunjungi Shopee, WhatsApp, atau Instagram resmi Oriana Apparel untuk order jersey dan apparel original.',
        ],
      ),
      jsonLd: [
        buildBreadcrumbSchema([
          { name: 'Home', url: toPublicUrl('/') },
          { name: 'Oriana Channel', url: toPublicUrl('/oriana-channel') },
        ]),
      ],
    },
    // Kebijakan Privasi hanya untuk ahrcorporation.id (CS Studio tidak termasuk).
    ...(isCssStore
      ? []
      : [
          {
            routePath: '/kebijakan-privasi',
            filePath: path.join(distRoot, 'kebijakan-privasi', 'index.html'),
            title: privacyPolicy.title,
            description: privacyPolicy.metaDescription,
            image: resolveAbsoluteUrl(siteData.defaultImage),
            imageAlt: 'Kebijakan privasi AHR',
            type: 'website',
            bodyContent: buildSimplePageBodyContent(
              privacyPolicy.title,
              privacyPolicy.intro,
              getPrivacyPolicyPlainParagraphs(),
            ),
            seoDupH1: true,
            jsonLd: [
              buildBreadcrumbSchema([
                { name: 'Home', url: toPublicUrl('/') },
                { name: 'Kebijakan Privasi', url: toPublicUrl('/kebijakan-privasi') },
              ]),
            ],
          },
        ]),
  ]

  const redirectPages = legacyProductRedirects.map((redirect) => ({
    routePath: redirect.from,
    filePath: path.join(distRoot, ...redirect.from.split('/').filter(Boolean), 'index.html'),
    title: 'Produk Dipindahkan',
    description: 'Halaman produk lama sudah dipindahkan ke katalog yang lebih relevan.',
    image: resolveAbsoluteUrl(siteData.defaultImage),
    imageAlt: 'Redirect produk AHR',
    type: 'website',
    redirectTo: redirect.to,
    bodyContent: buildRedirectBodyContent(redirect.to),
    jsonLd: [
      buildBreadcrumbSchema([
        { name: 'Home', url: toPublicUrl('/') },
        { name: 'Produk', url: toPublicUrl(redirect.to) },
      ]),
    ],
  }))

  for (const page of [...staticPages, ...categoryPages, ...productPages, ...articlePages, ...redirectPages]) {
    await ensureDirectory(path.dirname(page.filePath))
    await writeFile(page.filePath, canonicalizeInternalHrefs(injectMetadata(template, page)), 'utf8')
  }

  await writeFile(
    path.join(distRoot, 'sitemap.xml'),
    buildSitemap([...staticPages, ...categoryPages, ...productPages, ...articlePages]),
    'utf8',
  )

  const llmsPayload = {
    siteData,
    articles,
    products: siteData.products,
    categories: siteData.categories,
    mainSiteUrl,
    storeBrandName,
  }

  if (isCssStore) {
    await writeFile(path.join(distRoot, 'llms.txt'), buildCssLlmsTxt(llmsPayload), 'utf8')
    await writeFile(path.join(distRoot, 'llms-full.txt'), buildCssLlmsFullTxt(llmsPayload), 'utf8')
  } else {
    // GEO 31 Okt 2026: llms.txt kurasi (approve Komisaris) di scripts/geo-curated/ bila ada.
    const curatedLlms = await readFile(path.join(projectRoot, 'scripts', 'geo-curated', 'llms.txt'), 'utf8').catch(() => null)
    await writeFile(path.join(distRoot, 'llms.txt'), curatedLlms || buildLlmsTxt(llmsPayload), 'utf8')
    await writeFile(path.join(distRoot, 'llms-full.txt'), buildLlmsFullTxt(llmsPayload), 'utf8')
  }

  const curatedRobots = isCssStore
    ? null
    : await readFile(path.join(projectRoot, 'scripts', 'geo-curated', 'robots.txt'), 'utf8').catch(() => null)
  await writeFile(path.join(distRoot, 'robots.txt'), curatedRobots || buildRobotsTxt(siteUrl), 'utf8')
}

function normalizeBaseUrl(value) {
  const raw = String(value || '').trim() || fallbackSiteData.siteUrl

  return raw.replace(/\/+$/, '')
}

function normalizeApiBaseUrl(value) {
  const raw = String(value || '').trim()

  if (!raw) {
    return null
  }

  if (!/^https?:\/\//i.test(raw)) {
    return null
  }

  return raw.replace(/\/+$/, '')
}

async function loadEnvFile(filePath) {
  try {
    const raw = await readFile(filePath, 'utf8')

    return raw
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line !== '' && !line.startsWith('#') && line.includes('='))
      .reduce((accumulator, line) => {
        const index = line.indexOf('=')
        const key = line.slice(0, index).trim()
        const value = line.slice(index + 1).trim().replace(/^"(.*)"$/, '$1')

        if (key) {
          accumulator[key] = value
        }

        return accumulator
      }, {})
  } catch {
    return {}
  }
}

async function loadLandingPayload() {
  for (const candidate of apiCandidates) {
    try {
      const response = await fetchWithTimeout(`${candidate}/api/catalog/landing-page?locale=id`)

      if (!response.ok) {
        continue
      }

      const payload = await response.json()

      if (payload?.data) {
        return applyOfficialFacts(payload.data)
      }
    } catch {
      // Fallback handled below.
    }
  }

  return null
}

async function optimizeArticleCovers(articles) {
  const covers = new Map()
  const remote = articles.filter((article) => /^https?:\/\//i.test(String(article?.coverImage || '')))
  if (remote.length === 0) {
    return covers
  }

  const sharp = (await import('sharp')).default
  const outDir = path.join(distRoot, 'media-opt')
  await mkdir(outDir, { recursive: true })

  await Promise.all(
    remote.map(async (article) => {
      const slug = String(article.slug || '').trim()
      if (!slug) return
      try {
        const response = await fetchWithTimeout(article.coverImage, 20000)
        if (!response.ok) return
        const buffer = Buffer.from(await response.arrayBuffer())
        const fileName = `${slug}.webp`
        await sharp(buffer, { failOn: 'none' })
          .resize({ width: 960, withoutEnlargement: true })
          .webp({ quality: 68, effort: 4 })
          .toFile(path.join(outDir, fileName))
        covers.set(slug, `/media-opt/${fileName}`)
      } catch (error) {
        console.warn(`Sampul artikel tidak dioptimalkan (${slug}): ${error.message}`)
      }
    }),
  )

  return covers
}

async function optimizeCatalogImages(payload) {
  const urls = new Set()
  for (const category of payload?.catalog_categories || []) {
    const url = category?.image || category?.cover_image?.url
    if (typeof url === 'string' && url.startsWith('https://media.ahrcorporation.id/')) {
      urls.add(url)
    }
  }
  for (const product of payload?.catalog_items || []) {
    const url = product?.image
    if (typeof url === 'string' && url.startsWith('https://media.ahrcorporation.id/')) {
      urls.add(url)
    }
  }
  if (urls.size === 0) {
    return
  }

  const sharp = (await import('sharp')).default
  const outDir = path.join(distRoot, 'media-opt', 'c')
  await mkdir(outDir, { recursive: true })

  await Promise.all(
    [...urls].map(async (url) => {
      try {
        const response = await fetchWithTimeout(url, 20000)
        if (!response.ok) return
        const buffer = Buffer.from(await response.arrayBuffer())
        await sharp(buffer, { failOn: 'none' })
          .resize({ width: 640, withoutEnlargement: true })
          .webp({ quality: 68, effort: 4 })
          .toFile(path.join(outDir, `${catalogImageKey(url)}.webp`))
      } catch (error) {
        console.warn(`Gambar katalog tidak dioptimalkan (${url}): ${error.message}`)
      }
    }),
  )
}

async function loadArticles(store = null) {
  const query = new URLSearchParams({ locale: 'id' })

  if (store) {
    query.set('store', store)
  }

  for (const candidate of apiCandidates) {
    try {
      const response = await fetchWithTimeout(`${candidate}/api/articles?${query.toString()}`)

      if (!response.ok) {
        continue
      }

      const payload = await response.json()

      if (Array.isArray(payload?.data)) {
        return payload.data
      }
    } catch {
      // Fallback handled below.
    }
  }

  return isCssStore
    ? fallbackArticles.filter((article) => article.store_scope === 'css')
    : fallbackArticles
}

function fetchWithTimeout(url, timeoutMs = 8000) {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), timeoutMs)

  return fetch(url, {
    headers: {
      Accept: 'application/json',
    },
    signal: controller.signal,
  }).finally(() => {
    clearTimeout(timeout)
  })
}

function buildSiteData(payload) {
  if (!payload) {
    return fallbackSiteData
  }

  const products = Array.isArray(payload.catalog_items)
    ? payload.catalog_items
        .map((product) => {
          const priceHint = String(
            product.promo_price_hint || product.price_hint || product.pricing?.formatted_final || '',
          ).trim()
          const summary = String(product.summary || product.lead || '').trim()

          return {
            slug: String(product.slug || product.id || '').trim(),
            // Typo CMS "Jersery" -> "Jersey" (approve Owner 31 Okt 2026). Perbaiki juga di data CMS.
            name: String(product.name || 'Produk AHR').trim().replace(/\bJersery\b/gi, 'Jersey'),
            category: String(product.category_label || product.category || '').trim(),
            summary,
            priceHint,
            image: resolveCatalogProductImage(product) || fallbackSiteData.defaultImage,
            audience: String(product.audience || '').trim(),
            material: String(product.material || '').trim(),
            moq: String(product.moq || '').trim(),
            productionEstimate: String(product.production_estimate || '').trim(),
          }
        })
        .filter((product) => product.slug)
    : fallbackSiteData.products
  const categories = Array.isArray(payload.catalog_categories)
    ? payload.catalog_categories
        .map((category) => ({
          id: String(category.id || '').trim(),
          slug: String(category.slug || category.id || '').trim(),
          label: String(category.label || '').trim(),
          image: String(category.image || category.cover_image?.url || '').trim(),
        }))
        .filter((category) => category.id && category.label)
    : fallbackSiteData.categories

  return {
    siteName: String(payload.brand?.name || fallbackSiteData.siteName).trim(),
    siteUrl,
    defaultImage: fallbackSiteData.defaultImage,
    whatsappNumber: String(payload.brand?.whatsapp_number || fallbackSiteData.whatsappNumber).trim(),
    brandDescription: truncateText(
      String(payload.hero?.subheadline || fallbackSiteData.brandDescription).trim(),
      200,
    ),
    companyProfileDescription: truncateText(
      String(payload.company_profile?.about || fallbackSiteData.companyProfileDescription).trim(),
      200,
    ),
    linktreeDescription: fallbackSiteData.linktreeDescription,
    orianaChannelDescription: fallbackSiteData.orianaChannelDescription,
    faqItems: Array.isArray(payload.faqs) && payload.faqs.length > 0
      ? payload.faqs
          .map((faq) => ({
            question: String(faq.question || '').trim(),
            answer: String(faq.answer || '').trim(),
          }))
          .filter((faq) => faq.question && faq.answer)
          .slice(0, 6)
      : fallbackSiteData.faqItems,
    categories: categories.length > 0 ? categories : fallbackSiteData.categories,
    products: products.length > 0 ? products : fallbackSiteData.products,
  }
}

// P0 SEO (2026-11-02): semua href internal di HTML prerender ke bentuk canonical (trailing slash).
function canonicalizeInternalHrefs(html) {
  return html.replace(/href="(\/[^"]*)"/g, (match, href) => `href="${toCanonicalPath(href)}"`)
}

function injectMetadata(template, page) {
  const canonicalPath = page.redirectTo || page.routePath
  const canonicalUrl = toPublicUrl(canonicalPath)
  const fullTitle = page.fullTitle || `${page.title} | ${fallbackSiteData.siteName}`
  const locale = 'id_ID'
  const isPrivatePath = /^\/(cart|checkout|login|account|akun|keranjang|payment)(\/|$)/.test(page.routePath)
  const isCopyProduct = /\/produk\/[^/]*-copy(?:-\d+)?$/.test(page.routePath)
  const robots = page.robots || (isPrivatePath || isCopyProduct ? 'noindex, nofollow' : 'index, follow')
  const jsonLdMarkup = Array.isArray(page.jsonLd)
    ? page.jsonLd
        .filter(Boolean)
        .map((item) => `\n    <script type="application/ld+json">${escapeScriptContent(JSON.stringify(item))}</script>`)
        .join('')
    : page.jsonLd
      ? `\n    <script type="application/ld+json">${escapeScriptContent(JSON.stringify(page.jsonLd))}</script>`
      : ''

  let html = template
    .replace(/<html lang="[^"]*">/i, '<html lang="id">')
    .replace(/<title>.*?<\/title>/i, `<title>${escapeHtml(fullTitle)}</title>`)
    .replace(/<meta\s+name="description"[\s\S]*?\/>/i, `<meta name="description" content="${escapeAttribute(page.description)}" />`)
    .replace(/<meta\s+name="robots"[\s\S]*?\/>/i, `<meta name="robots" content="${robots}" />`)
    .replace(/<link\s+rel="canonical"[\s\S]*?\/>/i, `<link rel="canonical" href="${canonicalUrl}" />`)
    .replace(/<meta\s+property="og:locale"[\s\S]*?\/>/i, `<meta property="og:locale" content="${locale}" />`)
    .replace(/<meta\s+property="og:type"[\s\S]*?\/>/i, `<meta property="og:type" content="${page.type}" />`)
    .replace(/<meta\s+property="og:title"[\s\S]*?\/>/i, `<meta property="og:title" content="${escapeAttribute(fullTitle)}" />`)
    .replace(/<meta\s+property="og:description"[\s\S]*?\/>/i, `<meta property="og:description" content="${escapeAttribute(page.description)}" />`)
    .replace(/<meta\s+property="og:url"[\s\S]*?\/>/i, `<meta property="og:url" content="${canonicalUrl}" />`)
    .replace(/<meta\s+property="og:image"[\s\S]*?\/>/i, `<meta property="og:image" content="${page.image}" />`)
    .replace(/<meta\s+property="og:image:alt"[\s\S]*?\/>/i, `<meta property="og:image:alt" content="${escapeAttribute(page.imageAlt)}" />`)
    .replace(/<meta\s+name="twitter:title"[\s\S]*?\/>/i, `<meta name="twitter:title" content="${escapeAttribute(fullTitle)}" />`)
    .replace(/<meta\s+name="twitter:description"[\s\S]*?\/>/i, `<meta name="twitter:description" content="${escapeAttribute(page.description)}" />`)
    .replace(/<meta\s+name="twitter:image"[\s\S]*?\/>/i, `<meta name="twitter:image" content="${page.image}" />`)

  if (jsonLdMarkup) {
    html = html.replace('</head>', `${jsonLdMarkup}\n  </head>`)
  }

  if (page.redirectTo) {
    const redirectUrl = toPublicUrl(page.redirectTo)
    html = html.replace(
      '</head>',
      `\n    <meta http-equiv="refresh" content="0;url=${redirectUrl}" />\n    <script>window.location.replace(${JSON.stringify(redirectUrl)})</script>\n  </head>`,
    )
  }

  if (page.earlyHeadContent) {
    html = html.replace('<head>', `<head>\n    ${page.earlyHeadContent}`)
  }

  if (page.headContent) {
    html = html.replace('</head>', `    ${page.headContent}\n  </head>`)
  }

  if (page.bodyContent) {
    let body = page.bodyContent
    if (page.seoDupH1) {
      // H1 juga dirender React -> section ini dihapus saat mount (1 H1 setelah render).
      body = body.replace('<section data-prerendered-seo ', '<section data-prerendered-seo data-seo-dup-h1 ')
    }
    if (page.routePath !== '/' && !isCssStore) {
      body += `\n    ${buildSeoFooterNav()}`
    }
    html = html.replace('<div id="root"></div>', `<div id="root"></div>\n    ${body}`)
  }

  if (page.beforeRootContent) {
    html = html.replace('<div id="root"></div>', `${page.beforeRootContent}\n    <div id="root"></div>`)
  }

  return html
}

function buildSitemap(pages) {
  const entries = pages
    .filter((page) => {
      const path = page.routePath || ''
      const robots = page.robots || ''
      if (path === '/cart' || path === '/404.html' || path === '/404') return false
      if (/\/produk\/[^/]*-copy(?:-\d+)?$/.test(path)) return false
      if (/(?:^|,)\s*noindex/i.test(robots)) return false
      return true
    })
    .map((page) => {
      const location = toPublicUrl(page.routePath)
      const changefreq = page.routePath.startsWith('/produk/') ? 'weekly' : page.routePath === '/' ? 'daily' : 'weekly'
      const priority = page.routePath === '/' ? '1.0' : page.routePath.startsWith('/produk/') ? '0.8' : '0.7'

      return [
        '  <url>',
        `    <loc>${escapeXml(location)}</loc>`,
        `    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>`,
        `    <changefreq>${changefreq}</changefreq>`,
        `    <priority>${priority}</priority>`,
        '  </url>',
      ].join('\n')
    })
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`
}

function resolveAbsoluteUrl(value) {
  const raw = String(value || '').trim()

  if (!raw) {
    return `${siteUrl}${fallbackSiteData.defaultImage}`
  }

  if (/^https?:\/\//i.test(raw)) {
    return raw
  }

  return `${siteUrl}${raw.startsWith('/') ? raw : `/${raw}`}`
}

function resolveCatalogProductImage(product) {
  const galleryFirst = Array.isArray(product?.gallery) ? product.gallery[0] : null
  const candidates = [
    product?.image,
    product?.featured_image?.url,
    typeof galleryFirst === 'string' ? galleryFirst : galleryFirst?.url,
  ]

  for (const candidate of candidates) {
    const value = String(candidate || '').trim()

    if (value) {
      return value
    }
  }

  return ''
}

function truncateText(value, maxLength) {
  const text = String(value || '').replace(/\s+/g, ' ').trim()

  if (text.length <= maxLength) {
    return text
  }

  return `${text.slice(0, Math.max(0, maxLength - 1)).trim()}…`
}

function ensureDirectory(directoryPath) {
  return mkdir(directoryPath, { recursive: true })
}

function buildHomepageBodyContent(siteData) {
  return [
    '<section data-prerendered-seo hidden aria-hidden="true">',
    `  <h1>${escapeHtml(siteData.siteName)} - Jersey Custom Sublimasi dan Apparel Printing</h1>`,
    `  <p>${escapeHtml(OFFICIAL_HOME_BADGE)}</p>`,
    `  <p>${escapeHtml(OFFICIAL_HOME_DESCRIPTION)}</p>`,
    '  <h2>Kategori dan Produk Utama</h2>',
    '  <ul>',
    ...siteData.products.slice(0, 6).map(
      (product) =>
        `    <li><a href="/produk/${escapeAttribute(product.slug)}">${escapeHtml(product.name)}</a>${product.category ? ` - ${escapeHtml(product.category)}` : ''}</li>`,
    ),
    '  </ul>',
    '  <h2>Jersey Custom per Olahraga</h2>',
    `  <ul>${[...seoRelatedLinks, priceGuideLink].map((link) => `<li><a href="${escapeAttribute(link.href)}">${escapeHtml(link.label)}</a></li>`).join('')}</ul>`,
    '  <h2>Pertanyaan Umum</h2>',
    '  <ul>',
    ...siteData.faqItems.map(
      (faq) => `    <li><strong>${escapeHtml(faq.question)}</strong> ${escapeHtml(faq.answer)}</li>`,
    ),
    '  </ul>',
    ...SEO_FOOTER_GROUPS.map(
      (group) =>
        `  <nav aria-label="${escapeAttribute(group.title)}"><h2>${escapeHtml(group.title)}</h2><ul>${group.links.map((link) => `<li><a href="${escapeAttribute(link.href)}">${escapeHtml(link.label)}</a></li>`).join('')}</ul></nav>`,
    ),
    '</section>',
  ].join('\n')
}

function buildCssHomepageBodyContent(siteData, articles = []) {
  return [
    '<section data-prerendered-seo hidden aria-hidden="true">',
    `  <h1>${escapeHtml(siteData.siteName)} - Jersey World Cup Fantasy</h1>`,
    `  <p>${escapeHtml(siteData.brandDescription)}</p>`,
    '  <h2>Produk unggulan</h2>',
    '  <ul>',
    ...siteData.products.slice(0, 6).map(
      (product) =>
        `    <li><a href="/produk/${escapeAttribute(product.slug)}">${escapeHtml(product.name)}</a>${product.category ? ` - ${escapeHtml(product.category)}` : ''}</li>`,
    ),
    '  </ul>',
    articles.length > 0 ? '  <h2>Artikel</h2>' : '',
    articles.length > 0 ? '  <ul>' : '',
    ...(articles.length > 0
      ? articles.slice(0, 3).map(
          (article) => `    <li><a href="/artikel/${escapeAttribute(article.slug)}">${escapeHtml(article.title)}</a></li>`,
        )
      : []),
    articles.length > 0 ? '  </ul>' : '',
    '  <p>WhatsApp CS Studio: 089653616294 · Instagram: customsupplystudio</p>',
    '</section>',
  ]
    .filter(Boolean)
    .join('\n')
}

function resolveCssWhatsappNumber() {
  const raw =
    process.env.VITE_CSS_WHATSAPP_NUMBER ||
    fileEnv.VITE_CSS_WHATSAPP_NUMBER ||
    process.env.VITE_CSS_WHATSAPP_DISPLAY ||
    fileEnv.VITE_CSS_WHATSAPP_DISPLAY ||
    '089653616294'
  const digits = String(raw).replace(/\D/g, '')

  if (digits.startsWith('62')) {
    return digits
  }

  if (digits.startsWith('0')) {
    return `62${digits.slice(1)}`
  }

  return digits || '6289653616294'
}

function buildListingBodyContent(siteData) {
  return [
    '<section data-prerendered-seo hidden aria-hidden="true">',
    '  <h1>Katalog Produk AHR</h1>',
    '  <p>Jelajahi katalog jersey custom, apparel sublimasi, dan seragam printing AHR untuk tim, event, sekolah, komunitas, dan perusahaan.</p>',
    '  <ul>',
    ...siteData.products.map(
      (product) =>
        `    <li><a href="/produk/${escapeAttribute(product.slug)}">${escapeHtml(product.name)}</a>${product.category ? ` - ${escapeHtml(product.category)}` : ''}</li>`,
    ),
    '  </ul>',
    '</section>',
  ].join('\n')
}

function buildArticlesListingBodyContent(articleList) {
  return [
    '<section data-prerendered-seo hidden aria-hidden="true">',
    '  <h1>Artikel AHR</h1>',
    '  <p>Kumpulan artikel seputar jersey custom, desain sublimasi, pemilihan bahan, dan tips pemesanan untuk membantu strategi SEO.</p>',
    '  <ul>',
    ...articleList.map(
      (article) =>
        `    <li><a href="/artikel/${escapeAttribute(article.slug)}">${escapeHtml(article.title)}</a> - ${escapeHtml(article.category || '')}</li>`,
    ),
    '  </ul>',
    '</section>',
  ].join('\n')
}

function buildArticleBodyContent(article) {
  const jerseyLinks = [
    { href: '/konveksi-jersey-printing/', label: 'Konveksi Jersey Printing' },
    { href: '/jersey-futsal-custom/', label: 'Jersey Futsal Custom' },
    { href: '/jersey-sepak-bola-custom/', label: 'Jersey Sepak Bola Custom' },
    { href: '/jersey-lari-custom/', label: 'Jersey Lari Custom' },
    { href: '/jersey-basket-custom-printing/', label: 'Jersey Basket Custom Printing' },
    { href: '/jersey-badminton-custom/', label: 'Jersey Badminton Custom' },
  ]
  return [
    '<article data-prerendered-seo hidden aria-hidden="true">',
    `  <h2>${escapeHtml(article.title)}</h2>`,
    `  <p>${escapeHtml(article.description || article.excerpt)}</p>`,
    '  <h2>Poin Utama</h2>',
    '  <ul>',
    ...article.sections.flatMap((section) => [
      `    <li><strong>${escapeHtml(section.heading)}</strong></li>`,
      ...section.paragraphs.slice(0, 1).map((paragraph) => `    <li>${escapeHtml(paragraph)}</li>`),
    ]),
    '  </ul>',
    '  <h2>Layanan Jersey Terkait</h2>',
    '  <ul>',
    ...jerseyLinks.map((link) => `    <li><a href="${escapeAttribute(link.href)}">${escapeHtml(link.label)}</a></li>`),
    '  </ul>',
    '  <p><a href="/artikel/">Kembali ke daftar artikel</a></p>',
    '</article>',
  ].join('\n')
}

function buildProductBodyContent(product, siteData) {
  const detailItems = [
    product.category ? `Kategori: ${product.category}` : '',
    product.audience ? `Audience: ${product.audience}` : '',
    product.material ? `Material: ${product.material}` : '',
    product.moq ? `MOQ: ${product.moq}` : '',
    product.productionEstimate ? `Estimasi produksi: ${product.productionEstimate}` : '',
  ].filter(Boolean)

  return [
    '<article data-prerendered-seo hidden aria-hidden="true">',
    `  <h1>${escapeHtml(product.name)}</h1>`,
    `  <p>${escapeHtml(product.summary || `${product.name} — jersey custom full print sublimasi dari ${siteData.siteName}.`)}</p>`,
    detailItems.length > 0 ? '  <ul>' : '',
    ...detailItems.map((item) => `    <li>${escapeHtml(item)}</li>`),
    detailItems.length > 0 ? '  </ul>' : '',
    '  <p><a href="/all-products">Lihat semua produk</a></p>',
    '</article>',
  ]
    .filter(Boolean)
    .join('\n')
}

// Ahrefs 3 Nov 2026: tautan footer statis di raw HTML (crawler tanpa JS).
function buildSeoFooterNav() {
  const groups = [{ title: 'Navigasi', links: [{ label: 'Beranda', href: '/' }, { label: 'Semua Produk', href: '/all-products/' }] }, ...SEO_FOOTER_GROUPS]
  return `<nav data-prerendered-seo hidden aria-hidden="true" aria-label="Footer">${groups.map((group) => `<h2>${escapeHtml(group.title)}</h2><ul>${group.links.map((link) => `<li><a href="${escapeAttribute(link.href)}">${escapeHtml(link.label)}</a></li>`).join('')}</ul>`).join('')}</nav>`
}

function buildSimplePageBodyContent(title, intro, paragraphs = [], { headingTag = 'h1', links = [] } = {}) {
  return [
    '<section data-prerendered-seo hidden aria-hidden="true">',
    `  <${headingTag}>${escapeHtml(title)}</${headingTag}>`,
    `  <p>${escapeHtml(intro)}</p>`,
    ...paragraphs.map((paragraph) => `  <p>${escapeHtml(paragraph)}</p>`),
    links.length > 0
      ? `  <ul>${links.map((link) => `<li><a href="${escapeAttribute(link.href)}">${escapeHtml(link.label)}</a></li>`).join('')}</ul>`
      : '',
    '</section>',
  ].join('\n')
}

function buildB2bLandingBodyContent(payload, { headingTag = 'h1', articleHtml = '', relatedLinks = [] } = {}) {
  const {
    title,
    intro,
    priceLead,
    trustBar = [],
    highlights = [],
    intentBlocks = [],
    services = [],
    pricingTiers = [],
    pricingDisclaimer,
    processSteps = [],
    faqs = [],
    workshop,
    testimonials = [],
  } = payload

  return [
    '<section data-prerendered-seo hidden aria-hidden="true">',
    `  <${headingTag}>${escapeHtml(title)}</${headingTag}>`,
    articleHtml ? `  ${articleHtml}` : '',
    relatedLinks.length
      ? `  <nav aria-label="Halaman terkait"><ul>${relatedLinks.map((link) => `<li><a href="${escapeAttribute(link.href)}">${escapeHtml(link.label)}</a></li>`).join('')}</ul></nav>`
      : '',
    intro ? `  <p>${escapeHtml(intro)}</p>` : '',
    priceLead ? `  <p><strong>${escapeHtml(priceLead)}</strong></p>` : '',
    trustBar.length
      ? `  <ul>${trustBar.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`
      : '',
    services.length
      ? [
          '  <h2>Layanan</h2>',
          `  <ul>${services.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`,
        ].join('\n')
      : '',
    pricingTiers.length
      ? [
          '  <h2>Acuan harga</h2>',
          '  <ul>',
          ...pricingTiers.map(
            (tier) =>
              `    <li><strong>${escapeHtml(tier.qty)}</strong> — ${escapeHtml(tier.price)}. ${escapeHtml(tier.note)}</li>`,
          ),
          '  </ul>',
          pricingDisclaimer ? `  <p>${escapeHtml(pricingDisclaimer)}</p>` : '',
        ].join('\n')
      : '',
    highlights.length
      ? [
          '  <h2>Keunggulan</h2>',
          '  <ul>',
          ...highlights.map(
            (item) => `    <li><strong>${escapeHtml(item.title)}</strong> — ${escapeHtml(item.detail)}</li>`,
          ),
          '  </ul>',
        ].join('\n')
      : '',
    intentBlocks.length
      ? [
          '  <h2>Detail layanan</h2>',
          '  <ul>',
          ...intentBlocks.map(
            (item) => `    <li><strong>${escapeHtml(item.title)}</strong> — ${escapeHtml(item.body)}</li>`,
          ),
          '  </ul>',
        ].join('\n')
      : '',
    processSteps.length
      ? [
          '  <h2>Alur order</h2>',
          '  <ol>',
          ...processSteps.map(
            (step) => `    <li><strong>${escapeHtml(step.title)}</strong> — ${escapeHtml(step.detail)}</li>`,
          ),
          '  </ol>',
        ].join('\n')
      : '',
    workshop
      ? [
          `  <h2>${escapeHtml(workshop.title)}</h2>`,
          `  <p>${escapeHtml(workshop.line)}</p>`,
          `  <ul>${(workshop.points || []).map((point) => `<li>${escapeHtml(point)}</li>`).join('')}</ul>`,
        ].join('\n')
      : '',
    testimonials.length
      ? [
          '  <h2>Testimoni</h2>',
          '  <ul>',
          ...testimonials.map(
            (item) =>
              `    <li>"${escapeHtml(item.quote)}" — ${escapeHtml(item.author)}, ${escapeHtml(item.org)}</li>`,
          ),
          '  </ul>',
        ].join('\n')
      : '',
    faqs.length
      ? [
          '  <h2>FAQ</h2>',
          '  <ul>',
          ...faqs.map(
            (faq) =>
              `    <li><strong>${escapeHtml(faq.question)}</strong> ${escapeHtml(faq.answer)}</li>`,
          ),
          '  </ul>',
        ].join('\n')
      : '',
    '  <p>Kirim brief order di form halaman ini atau chat WhatsApp untuk estimasi cepat.</p>',
    '</section>',
  ]
    .filter(Boolean)
    .join('\n')
}

function buildCategoryBodyContent(category, seoContent) {
  return [
    '<section data-prerendered-seo hidden aria-hidden="true">',
    `  <h1>${escapeHtml(seoContent.title)}</h1>`,
    `  <p>${escapeHtml(seoContent.intro)}</p>`,
    `  <p>${escapeHtml(seoContent.description)}</p>`,
    `  <p><a href="${escapeAttribute(getCategoryRoute(category))}">Lihat koleksi ${escapeHtml(category.label)}</a></p>`,
    '  <p><a href="/all-products">Kembali ke semua katalog</a></p>',
    '</section>',
  ].join('\n')
}

function buildRedirectBodyContent(targetPath) {
  return [
    '<section data-prerendered-seo hidden aria-hidden="true">',
    '  <h1>Produk dipindahkan</h1>',
    '  <p>URL produk lama sudah diarahkan ke halaman kategori yang paling relevan.</p>',
    `  <p><a href="${escapeAttribute(targetPath)}">Lanjut ke halaman tujuan</a></p>`,
    '</section>',
  ].join('\n')
}

function buildFaqSchema(faqItems = []) {
  if (!Array.isArray(faqItems) || faqItems.length === 0) {
    return null
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

function buildBreadcrumbSchema(items = []) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

function formatTelephoneForSchema(value) {
  const digits = String(value || '').replace(/[^\d]/g, '')

  if (!digits) {
    return undefined
  }

  return digits.startsWith('62') ? `+${digits}` : `+${digits}`
}

function minifyCss(css) {
  return String(css)
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{}:;,>])\s*/g, '$1')
    .replace(/;}/g, '}')
    .trim()
}

const CLASSIC_B2B_BOOT_CSS = `
#boot-b2b{position:absolute;z-index:4;top:0;left:0;right:0;background:radial-gradient(circle at top left,rgba(255,196,92,.18),transparent 36%),radial-gradient(circle at bottom right,rgba(15,76,129,.12),transparent 32%),#fff;color:#022554;font-family:'Avenir Next','Segoe UI',Helvetica,Arial,sans-serif}
#boot-b2b .boot-b2b-reserve{height:130px}
#boot-b2b .b2b-landing-main{display:grid;gap:18px;padding:16px 14px 28px}
#boot-b2b .b2b-hero{display:grid;gap:14px}
#boot-b2b .b2b-hero-copy,#boot-b2b .b2b-hero-card{border:1px solid rgba(2,37,84,.1);background:rgba(255,255,255,.92);box-shadow:0 18px 48px rgba(2,37,84,.08);border-radius:24px}
#boot-b2b .b2b-hero-copy{padding:20px 18px}
#boot-b2b .section-kicker{display:inline-flex;padding:8px 12px;border-radius:999px;background:rgba(15,76,129,.08);color:#022554;font-size:.78rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase}
#boot-b2b h1{margin:12px 0 16px;font-size:clamp(1.85rem,8.5vw,2.35rem);line-height:1.02;letter-spacing:-.04em;color:#022554}
#boot-b2b .b2b-hero-differentiator{margin:0 0 12px;font-weight:700}
#boot-b2b .b2b-hero-offers{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 12px;padding:0;list-style:none}
#boot-b2b .b2b-hero-offers li{padding:5px 10px;border-radius:999px;background:#fff;border:1px solid rgba(15,76,129,.25);color:#0f4c81;font-size:13px;font-weight:700;line-height:1.2}
#boot-b2b .b2b-hero-offers li:first-child{background:#f5c542;border-color:#f5c542;color:#0b2545}
#boot-b2b .b2b-hero-copy p{margin:0;color:#23395d;font-size:.95rem;line-height:1.6}
#boot-b2b .b2b-hero-cta-row{display:grid;gap:10px;margin-top:16px}
#boot-b2b .cta-button{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 20px;text-decoration:none;font-weight:700}
#boot-b2b .cta-button-dark{background:#dcb13a;color:#022554;border:1px solid #dcb13a}
#boot-b2b .cta-button-light{background:#fff;color:#022554;border:1px solid #022554}
#boot-b2b .b2b-hero-card{display:grid;gap:12px;padding:20px 18px;align-content:start}
#boot-b2b .b2b-hero-card strong{font-size:1.05rem}
#boot-b2b .b2b-hero-form-subtitle{margin:0;color:#23395d;font-size:.92rem}
#boot-b2b .b2b-hero-lead-form{display:grid;gap:10px}
#boot-b2b input{width:100%;padding:12px 14px;border:1px solid rgba(2,37,84,.14);border-radius:14px;font:inherit;background:#fff}
#boot-b2b .b2b-hero-lead-form .cta-button{width:100%}
#boot-b2b .privacy-form-notice{margin:0;color:#475467;font-size:.8rem;line-height:1.45}
#boot-b2b .privacy-form-notice a{color:#022554;font-weight:600}
#boot-b2b .b2b-hero-trust-compact{display:grid;gap:8px;color:#23395d;font-size:.86rem}
@media(min-width:1100px){#boot-b2b .b2b-hero{grid-template-columns:minmax(0,1.2fr) minmax(320px,.8fr);gap:24px}#boot-b2b .b2b-landing-main{padding:24px 32px 48px}#boot-b2b h1{font-size:clamp(2.2rem,5.2vw,4.2rem);max-width:18ch}}
`

function buildClassicB2bBootHtml(variant = {}) {
  const hero = variant.hero || {}
  const title = hero.title || 'Kontak & kerja sama untuk kebutuhan vendor, procurement, dan bulk order.'
  const eyebrow = hero.eyebrow || 'Solusi Jersey B2B'
  const body = hero.body || ''
  const primary = hero.primaryCta || 'Kirim Brief Order'
  const secondary = hero.secondaryCta || 'Chat WhatsApp Sekarang'
  const formTitle = variant.formTitle || 'Brief order B2B'
  const formSubtitle = variant.formSubtitle || 'Isi singkat — kami balas estimasi via WhatsApp.'
  const offers = Array.isArray(variant.heroOffers) ? variant.heroOffers : []
  const trust = Array.isArray(variant.trustBar) ? variant.trustBar.slice(0, 4) : []
  const message = [
    'Halo AHR, saya ingin diskusi kerja sama B2B.',
    'Nama: -',
    'Perusahaan / Instansi: -',
    'Kebutuhan: - pcs',
    'Catatan: -',
    '',
    'Sumber: direct / none',
    'Konteks CTA: hero-whatsapp',
  ].join('\n')
  const waHref = `https://wa.me/6287711868290?text=${encodeURIComponent(message)}`
  const offerHtml = offers.length
    ? `<ul class="b2b-hero-offers" aria-label="Penawaran">${offers.map((offer) => `<li>${escapeHtml(offer)}</li>`).join('')}</ul>`
    : ''
  const badgeHtml = variant.heroBadge
    ? `<p class="b2b-hero-differentiator"><strong>${escapeHtml(variant.heroBadge)}</strong></p>`
    : ''
  const trustHtml = trust.length
    ? `<div class="b2b-trust-list b2b-hero-trust-compact">${trust.map((item) => `<div><span>${escapeHtml(item)}</span></div>`).join('')}</div>`
    : ''

  return [
    '<div id="boot-b2b">',
    '  <div class="boot-b2b-reserve" aria-hidden="true"></div>',
    '  <main class="b2b-landing-main">',
    '    <section class="b2b-hero">',
    '      <div class="b2b-hero-copy">',
    `        <span class="section-kicker">${escapeHtml(eyebrow)}</span>`,
    `        <h1>${escapeHtml(title)}</h1>`,
    `        ${badgeHtml}`,
    `        ${offerHtml}`,
    body ? `        <p>${escapeHtml(body)}</p>` : '',
    '        <div class="hero-cta-row b2b-hero-cta-row">',
    `          <a class="cta-button cta-button-dark" href="#hero-lead">${escapeHtml(primary)}</a>`,
    `          <a class="cta-button cta-button-light" href="${escapeAttribute(waHref)}" target="_blank" rel="noopener noreferrer">${escapeHtml(secondary)}</a>`,
    '        </div>',
    '      </div>',
    '      <div class="b2b-hero-card" id="hero-lead">',
    `        <strong>${escapeHtml(formTitle)}</strong>`,
    `        <p class="b2b-hero-form-subtitle">${escapeHtml(formSubtitle)}</p>`,
    '        <form class="b2b-hero-lead-form" onsubmit="event.preventDefault()">',
    '          <input name="name" placeholder="Nama PIC" autocomplete="name" />',
    '          <input name="phone" placeholder="No. WhatsApp" autocomplete="tel" />',
    '          <input name="organization" placeholder="Tim / perusahaan" />',
    '          <input name="quantity_estimate" placeholder="Jumlah (min. 5 pcs)" inputmode="numeric" />',
    `          <button class="cta-button cta-button-dark" type="submit">${escapeHtml(primary)}</button>`,
    '          <p class="privacy-form-notice">Dengan mengirim form, Anda setuju dihubungi via WhatsApp sesuai <a href="/kebijakan-privasi/">Kebijakan Privasi</a>.</p>',
    '        </form>',
    `        ${trustHtml}`,
    '      </div>',
    '    </section>',
    '  </main>',
    '</div>',
  ]
    .filter(Boolean)
    .join('\n')
}

const ARTICLE_BOOT_CSS = `
#boot-article{position:absolute;z-index:3;top:0;left:0;right:0;background:#fff;color:#022554;font-family:'Avenir Next','Segoe UI',Helvetica,Arial,sans-serif}
#boot-article .boot-article-reserve{height:130px}
#boot-article .article-detail-main{width:min(1320px,calc(100% - 32px));margin:0 auto;padding:18px 0 24px}
#boot-article .article-breadcrumbs{margin-bottom:18px;font-weight:700}
#boot-article .article-breadcrumbs a{color:#022554;text-decoration:none}
#boot-article .article-detail-lead{display:grid;gap:14px;padding:22px 0 2px}
#boot-article .article-category{color:#8a6414;font-size:.82rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase}
#boot-article h1{margin:0;font-size:clamp(2.4rem,4vw,4.6rem);line-height:.95;letter-spacing:-.03em;text-transform:uppercase;color:#022554}
#boot-article .article-detail-lead p{margin:0;color:#475467;font-size:1.03rem;line-height:1.75}
#boot-article .article-detail-meta{display:flex;flex-wrap:wrap;gap:14px;color:#667085;font-size:.95rem}
#boot-article .article-detail-cover{margin-top:24px;overflow:hidden;background:#111}
#boot-article .article-detail-cover img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover}
@media(max-width:720px){#boot-article .article-detail-main{width:min(100% - 24px,1320px)}}
`

function formatArticleBootDate(value) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) {
    return String(value || '')
  }
  return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }).format(date)
}

function buildArticleBootHtml(article, optimizedCover) {
  const cover = optimizedCover || article.coverImage || '/og-preview.png'
  const description = article.description || article.excerpt || ''
  return [
    '<div id="boot-article">',
    '  <div class="boot-article-reserve" aria-hidden="true"></div>',
    '  <main class="article-main article-detail-main">',
    '    <section class="article-breadcrumbs"><a href="/artikel/">Semua artikel</a></section>',
    '    <header class="article-detail-lead">',
    article.category ? `      <span class="article-category">${escapeHtml(article.category)}</span>` : '',
    `      <h1>${escapeHtml(article.title)}</h1>`,
    description ? `      <p>${escapeHtml(description)}</p>` : '',
    '      <div class="article-detail-meta">',
    `        <span>${escapeHtml(formatArticleBootDate(article.publishedAt))}</span>`,
    article.readingTime ? `        <span>${escapeHtml(article.readingTime)}</span>` : '',
    article.author ? `        <span>Oleh ${escapeHtml(article.author)}</span>` : '',
    '      </div>',
    '    </header>',
    '    <div class="article-detail-cover">',
    `      <img src="${escapeAttribute(cover)}" alt="${escapeAttribute(article.coverImageAlt || article.title)}" width="1200" height="675" fetchpriority="high" decoding="async" />`,
    '    </div>',
    '  </main>',
    '</div>',
  ]
    .filter(Boolean)
    .join('\n')
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function escapeAttribute(value) {
  return escapeHtml(value).replaceAll('"', '&quot;')
}

function escapeXml(value) {
  return escapeAttribute(value).replaceAll("'", '&apos;')
}

function escapeScriptContent(value) {
  return String(value).replaceAll('</script>', '<\\/script>')
}

main().catch((error) => {
  console.error('[prerender] Failed to generate static SEO pages.')
  console.error(error)
  process.exitCode = 1
})

// 5 Nov 2026: LocalBusiness workshop (NAP sama dengan beranda, @id sama → satu entitas) untuk LP lokal Bandung.
function buildWorkshopLocalBusiness(siteData) {
  const node = buildHomeEntityGraph(siteData)['@graph'].find((item) => item['@id'] === `${mainSiteUrl}/#workshop`)
  return {
    '@context': 'https://schema.org',
    ...node,
    areaServed: [{ '@type': 'City', name: 'Bandung' }, { '@type': 'Country', name: 'Indonesia' }],
  }
}

// GEO 31 Okt 2026: satu @graph entitas (Organization + WebSite + LocalBusiness workshop) dengan @id stabil.
function buildHomeEntityGraph(siteData) {
  const base = mainSiteUrl
  const telephone = formatTelephoneForSchema(siteData.whatsappNumber)
  const address = {
    '@type': 'PostalAddress',
    streetAddress: 'Bumi Ciborerang Indah, Blk. B No.1, Sangkanhurip, Kec. Katapang',
    addressLocality: 'Kabupaten Bandung',
    addressRegion: 'Jawa Barat',
    postalCode: '40921',
    addressCountry: 'ID',
  }
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${base}/#organization`,
        name: siteData.siteName,
        legalName: 'CV AHR Printing',
        url: `${base}/`,
        logo: { '@type': 'ImageObject', url: `${base}/ahr-brand-logo.webp` },
        description: OFFICIAL_HOME_DESCRIPTION,
        telephone,
        address,
        sameAs: [
          'https://www.instagram.com/ahr.printingsublimasi',
          'https://www.tiktok.com/@ahrprintingsublimation',
          'https://www.facebook.com/profile.php?id=61581033434195',
        ],
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone,
            contactType: 'customer service',
            areaServed: 'ID',
            availableLanguage: ['id', 'en'],
            hoursAvailable: {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
              opens: '08:00',
              closes: '20:00',
            },
          },
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${base}/#website`,
        name: siteData.siteName,
        url: `${base}/`,
        inLanguage: 'id-ID',
        description: OFFICIAL_HOME_DESCRIPTION,
        publisher: { '@id': `${base}/#organization` },
      },
      {
        '@type': ['LocalBusiness', 'ClothingStore'],
        '@id': `${base}/#workshop`,
        name: 'AHR Corporation (CV AHR Printing) — Workshop Katapang',
        parentOrganization: { '@id': `${base}/#organization` },
        url: `${base}/`,
        image: `${base}/og-preview.png`,
        telephone,
        address,
        geo: { '@type': 'GeoCoordinates', latitude: -6.9952828, longitude: 107.5746296 },
        hasMap: 'https://maps.app.goo.gl/1Sy2xoM3Fiutdn25A',
      },
    ],
  }
}
