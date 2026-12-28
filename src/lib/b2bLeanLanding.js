/**
 * Layout "lean" untuk landing B2B iklan Search (dipakai varian /konveksi-jersey-printing).
 *
 * File ini sengaja murni (tanpa React/DOM) supaya dipakai di dua tempat:
 * - scripts/prerender.mjs: header + hero dirender sebagai HTML statis di luar #root, sehingga foto hero
 *   (elemen LCP) tampil tanpa menunggu bundle JS. CSS kritis di-inline dari B2BLeanLanding.css.
 * - B2BLeanLanding.jsx: memakai HTML yang sama bila hero statis tidak ada (mis. `vite dev`).
 */

import { PRIVACY_POLICY_PATH } from './legalLinks.js'

export const LEAN_DRAFT_MARKER = /\[(?:KONFIRMASI OWNER|PERLU DATA OWNER)[^\]]*\]/

const ICONS = {
  whatsapp:
    '<svg class="lv2-ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5.1 5.24-1.37A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.1.82.83-3.03-.2-.31a8.2 8.2 0 1 1 6.95 3.85Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.56.12-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06a6.7 6.7 0 0 1-3.32-2.9c-.25-.43.25-.4.72-1.33.08-.16.04-.3-.02-.43l-.76-1.82c-.2-.48-.4-.41-.56-.42h-.47a.9.9 0 0 0-.66.31 2.77 2.77 0 0 0-.86 2.06 4.8 4.8 0 0 0 1 2.56 11 11 0 0 0 4.22 3.73c1.57.68 2.19.74 2.98.62.48-.07 1.46-.6 1.67-1.18.2-.58.2-1.08.14-1.18-.06-.1-.22-.17-.47-.29Z"/></svg>',
  form:
    '<svg class="lv2-ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v0a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2Zm0 8h6m-6 4h4"/></svg>',
  pin:
    '<svg class="lv2-ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M12 21s-7-5.6-7-11a7 7 0 1 1 14 0c0 5.4-7 11-7 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"/></svg>',
  clock:
    '<svg class="lv2-ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v4l3 2"/></svg>',
}

export function leanIcon(name) {
  return ICONS[name] || ''
}

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

/** Isi pesan prefill WhatsApp. `sourceCode` contoh: "SRC=google; UTM=ahr_search_b2b/lp_konveksi". */
export function buildLeanWhatsAppText(tracking, sourceCode, lines = null) {
  const body = lines || [tracking.waIntro, 'Nama / instansi:', 'Jumlah (pcs):', 'Deadline:']
  return [...body, '', sourceCode].join('\n')
}

/** Link wa.me + UTM sesuai keputusan Komisaris (utm_content=lp_konveksi). */
export function buildLeanWhatsAppUrl(phoneNumber, tracking, sourceCode, lines = null) {
  const utm = new URLSearchParams({
    utm_source: tracking.utmSource,
    utm_medium: tracking.utmMedium,
    utm_campaign: tracking.utmCampaign,
    utm_content: tracking.utmContent,
  })
  const text = buildLeanWhatsAppText(tracking, sourceCode, lines)
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}&${utm.toString()}`
}

/** Kode SRC default (tanpa atribusi runtime) = trafik iklan Google sesuai brief. */
export function defaultLeanSourceCode(tracking) {
  return `SRC=${tracking.utmSource}; UTM=${tracking.utmCampaign}/${tracking.utmContent}`
}

function buildPictureHtml(image) {
  return [
    '<picture>',
    `<source media="(min-width: 900px)" srcset="${escapeHtml(image.desktopSrcSet)}" sizes="(min-width: 1240px) 480px, 40vw" width="${image.desktopWidth}" height="${image.desktopHeight}">`,
    `<img class="lv2-hero-img" src="${escapeHtml(image.src)}" srcset="${escapeHtml(image.mobileSrcSet)}" sizes="(min-width: 900px) 40vw, calc(100vw - 32px)" width="${image.width}" height="${image.height}" alt="${escapeHtml(image.alt)}" fetchpriority="high" decoding="sync">`,
    '</picture>',
  ].join('')
}

/**
 * Form singkat di hero (3 field). Dirender statis (di luar #root) supaya terlihat di first fold tanpa
 * menunggu JS dan tanpa layout shift. Input sengaja TANPA atribut `name`: bila form disubmit sebelum JS
 * siap, browser hanya melompat ke #form (form bawah) dan tidak menaruh data pribadi di URL.
 * Submit ditangani B2BLeanLanding.jsx (event delegation) memakai handleSubmit yang sama dengan form bawah.
 */
function buildHeroFormHtml(form, lean, waAttrs, waLabel) {
  const privacyHref = escapeHtml(lean.legal?.privacyHref || PRIVACY_POLICY_PATH)
  const field = (key, label, attrs) =>
    `<label class="lv2-field lv2-hf-${key}">${escapeHtml(label)}<input data-hf="${key}" required ${attrs}></label>`
  return [
    `<form class="lv2-form lv2-hero-form" id="lv2-hero-form" action="#form" novalidate aria-labelledby="lv2-hero-form-title">`,
    `<p class="lv2-hero-form-title" id="lv2-hero-form-title">${escapeHtml(form.title)}</p>`,
    '<div class="lv2-hero-form-grid">',
    field('name', form.nameLabel, 'id="lv2-hf-name" autocomplete="name" enterkeyhint="next"'),
    field('phone', form.phoneLabel, 'id="lv2-hf-phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="08xx" enterkeyhint="next"'),
    field('qty', form.qtyLabel, 'id="lv2-hf-qty" inputmode="numeric" placeholder="min. 5" enterkeyhint="send"'),
    '</div>',
    // Segmen wajib dipilih (tidak ada default tersembunyi). Nilai = opsi select form bawah.
    `<fieldset class="lv2-hf-seg" data-hf="segment" role="radiogroup" aria-required="true"><legend class="lv2-sr">${escapeHtml(form.segmentLabel)}</legend>`,
    (form.segments || [])
      .map(
        (seg) =>
          `<label><input type="radio" name="hf_segment" value="${escapeHtml(seg.value)}"><span>${escapeHtml(seg.label)}</span></label>`,
      )
      .join(''),
    '</fieldset>',
    `<button class="lv2-btn lv2-btn--primary" type="submit">${ICONS.form}<span class="lv2-hf-label">${escapeHtml(form.submitLabel)}</span></button>`,
    '<p class="lv2-form-status lv2-hero-form-status" role="status" aria-live="polite" hidden></p>',
    `<p class="privacy-form-notice lv2-form-note">Dengan mengirim form, Anda setuju dihubungi via WhatsApp sesuai <a href="${privacyHref}">Kebijakan Privasi</a>.</p>`,
    '</form>',
    `<a class="lv2-hero-wa" data-wa="hero" ${waAttrs}>${ICONS.whatsapp}<span>${escapeHtml(form.waLabel || waLabel)}</span></a>`,
  ].join('')
}

/**
 * Header ringkas + hero. Semua tombol WA memakai atribut data-wa="<location>" supaya klik ditangkap
 * oleh event delegation di B2BLeanLanding.jsx (GA4 `wa_click`), termasuk saat HTML ini berada di luar #root.
 */
export function buildLeanTopHtml(variant, { phoneNumber, sourceCode } = {}) {
  const lean = variant.lean
  const tracking = variant.tracking
  const waHref = escapeHtml(
    variant.waHref ||
      buildLeanWhatsAppUrl(phoneNumber || lean.contact.whatsappNumber, tracking, sourceCode || defaultLeanSourceCode(tracking)),
  )
  const waAttrs = `target="_blank" rel="noopener noreferrer" href="${waHref}"`
  const nav = lean.nav.map((item) => `<a class="lv2-nav-pill" href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a>`).join('')
  const hero = lean.hero

  return [
    '<header class="lv2-header">',
    '<div class="lv2-wrap lv2-header-inner">',
    `<a class="lv2-brand" href="/" aria-label="${escapeHtml(lean.brand.name)} – beranda">`,
    `<img src="${escapeHtml(lean.brand.logo)}" width="40" height="35" alt="" decoding="async">`,
    `<span>${escapeHtml(lean.brand.name)}</span>`,
    '</a>',
    `<nav class="lv2-nav" aria-label="Navigasi halaman">${nav}</nav>`,
    `<a class="lv2-header-wa" data-wa="header" ${waAttrs} aria-label="Chat WhatsApp AHR">${ICONS.whatsapp}<span>Chat WA</span></a>`,
    '</div>',
    '</header>',
    '<section class="lv2-hero" aria-labelledby="lv2-hero-title">',
    '<svg class="lv2-watermark" viewBox="0 0 1200 220" aria-hidden="true" focusable="false"><text x="50%" y="190" text-anchor="middle">JERSEY</text></svg>',
    '<div class="lv2-wrap lv2-hero-grid">',
    '<div class="lv2-hero-copy">',
    `<p class="lv2-chip">${ICONS.pin}<span>${escapeHtml(hero.eyebrow)}</span></p>`,
    `<h1 id="lv2-hero-title" class="lv2-h1">${escapeHtml(hero.titleStrong)} <span>${escapeHtml(hero.titleLight)}</span></h1>`,
    `<p class="lv2-hero-sub">${escapeHtml(hero.subtitle)}</p>`,
    hero.offers?.length
      ? `<ul class="lv2-offers" aria-label="Penawaran">${hero.offers.map((o) => `<li class="lv2-offer">${escapeHtml(o)}</li>`).join('')}</ul>`
      : '',
    hero.form
      ? buildHeroFormHtml(hero.form, lean, waAttrs, hero.primaryCta)
      : [
          '<div class="lv2-hero-ctas">',
          `<a class="lv2-btn lv2-btn--primary" data-wa="hero" ${waAttrs}>${ICONS.whatsapp}<span>${escapeHtml(hero.primaryCta)}</span></a>`,
          `<a class="lv2-btn lv2-btn--ghost" href="#form" data-form-cta="hero">${ICONS.form}<span>${escapeHtml(hero.secondaryCta)}</span></a>`,
          '</div>',
        ].join(''),
    `<p class="lv2-hero-meta">${ICONS.clock}<span>CS ${escapeHtml(lean.contact.whatsappDisplay)} · ${escapeHtml(lean.contact.hours)}</span></p>`,
    '</div>',
    '<figure class="lv2-hero-media">',
    buildPictureHtml(hero.image),
    `<figcaption class="lv2-badge"><strong>${escapeHtml(hero.badgeStrong)}</strong><span>${escapeHtml(hero.badgeLight)}</span></figcaption>`,
    '</figure>',
    '</div>',
    '</section>',
  ].join('')
}

/** Tag <head> tambahan untuk prerender: preload foto hero per breakpoint. */
export function buildLeanHeadHtml(variant) {
  const image = variant.lean.hero.image
  return [
    `<link rel="preload" as="image" href="${escapeHtml(image.src)}" imagesrcset="${escapeHtml(image.mobileSrcSet)}" imagesizes="calc(100vw - 32px)" media="(max-width: 899px)" fetchpriority="high" />`,
    `<link rel="preload" as="image" href="${escapeHtml(image.desktopSrc)}" imagesrcset="${escapeHtml(image.desktopSrcSet)}" imagesizes="(min-width: 1240px) 480px, 40vw" media="(min-width: 900px)" fetchpriority="high" />`,
  ].join('\n    ')
}
