// Barva textu na barevné kartě: bílá, nebo tmavá na světlých barvách,
// podle toho, co má vyšší kontrast (WCAG relativní jas).
export const DARK_INK = '#171717'
export const LIGHT_INK = '#ffffff'

const channel = (v) => {
  const c = v / 255
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
}

const luminance = (hex) => {
  const h = hex.replace('#', '')
  const full = h.length === 3 ? [...h].map((c) => c + c).join('') : h
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16))
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)
}

const ratio = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)

export const inkFor = (hex) => {
  if (!/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(hex || '')) return LIGHT_INK
  const bg = luminance(hex)
  return ratio(bg, luminance(DARK_INK)) > ratio(bg, 1) ? DARK_INK : LIGHT_INK
}

// CSS proměnné pro kartu: --ink = text, --veil = průsvitné podklady
// (štítky, tlačítka) v opačném tónu, aby kontrast textu zvyšovaly
export const inkVars = (hex) => {
  const ink = inkFor(hex)
  return { '--ink': ink, '--veil': ink === DARK_INK ? '#ffffff' : '#000000' }
}
