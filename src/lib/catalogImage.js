/** Kunci stabil untuk URL gambar katalog. Harus sama di prerender dan browser. */
export function catalogImageKey(url) {
  let hash = 2166136261
  const text = String(url || '')
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return (hash >>> 0).toString(16)
}

/** Gambar kartu katalog/kategori: versi 640w hasil build. URL lain dikembalikan apa adanya. */
export function optimizedCatalogImage(url) {
  if (typeof url !== 'string' || !url.startsWith('https://media.ahrcorporation.id/')) {
    return url
  }
  return `/media-opt/c/${catalogImageKey(url)}.webp`
}

export function restoreCatalogImage(event, originalUrl) {
  const img = event.currentTarget
  if (!originalUrl || img.dataset.fallback) {
    return
  }
  img.dataset.fallback = '1'
  img.src = originalUrl
}
