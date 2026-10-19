const MIN_B2B_QUANTITY = 5

export function parseB2bQuantity(value) {
  if (value === null || value === undefined || value === '') {
    return null
  }

  const normalized = String(value).replace(/[^\d]/g, '')
  if (!normalized) {
    return null
  }

  const quantity = Number.parseInt(normalized, 10)
  return Number.isFinite(quantity) ? quantity : null
}

export function validateB2bQuantity(value) {
  const quantity = parseB2bQuantity(value)

  if (quantity === null) {
    return 'Isi estimasi jumlah pcs (minimal 5 pcs).'
  }

  if (quantity < MIN_B2B_QUANTITY) {
    return `Minimal order ${MIN_B2B_QUANTITY} pcs untuk jalur B2B.`
  }

  return null
}

export function formatB2bQuantity(value) {
  const quantity = parseB2bQuantity(value)
  return quantity === null ? '' : String(quantity)
}

/**
 * Validasi ringan nomor WhatsApp Indonesia (form hero). Menerima 08xx / 628xx / +62 8xx, spasi/strip boleh.
 * Hanya cek format di browser; backend tetap sumber validasi akhir.
 */
export function validateB2bPhone(value) {
  const raw = String(value || '').trim()
  if (!raw) {
    return 'Isi nomor WhatsApp.'
  }
  if (/[^\d\s+().-]/.test(raw)) {
    return 'Nomor WhatsApp hanya boleh angka (contoh 0812xxxxxxx).'
  }
  const digits = raw.replace(/\D/g, '')
  const local = digits.startsWith('62') ? `0${digits.slice(2)}` : digits
  if (!/^08\d{7,12}$/.test(local)) {
    return 'Nomor WhatsApp tidak valid (contoh 0812xxxxxxx).'
  }
  return null
}
