export const ISSUE_META = {
  acne:         { label: 'Acne',         emoji: '🔴', color: 'bg-red-100 text-red-700',     border: 'border-red-200' },
  redness:      { label: 'Redness',      emoji: '🌹', color: 'bg-rose-100 text-rose-700',   border: 'border-rose-200' },
  dark_circles: { label: 'Dark Circles', emoji: '🌑', color: 'bg-slate-100 text-slate-700', border: 'border-slate-200' },
  oily:         { label: 'Oily Skin',    emoji: '💧', color: 'bg-blue-100 text-blue-700',   border: 'border-blue-200' },
  dry:          { label: 'Dry Skin',     emoji: '🌵', color: 'bg-amber-100 text-amber-700', border: 'border-amber-200' },
  wrinkles:     { label: 'Fine Lines',   emoji: '〰️', color: 'bg-purple-100 text-purple-700',border:'border-purple-200' },
  pigmentation: { label: 'Pigmentation', emoji: '🟤', color: 'bg-orange-100 text-orange-700',border:'border-orange-200' },
  large_pores:  { label: 'Large Pores',  emoji: '🔵', color: 'bg-sky-100 text-sky-700',     border: 'border-sky-200' },
}

export const SKIN_TYPE_META = {
  oily:        { label: 'Oily',        desc: 'Excess sebum, prone to shine and breakouts.',     color: 'text-blue-700',   bg: 'bg-blue-50' },
  dry:         { label: 'Dry',         desc: 'Low moisture retention, tight or flaky feel.',    color: 'text-amber-700',  bg: 'bg-amber-50' },
  normal:      { label: 'Normal',      desc: 'Well-balanced hydration with minimal concerns.',  color: 'text-green-700',  bg: 'bg-green-50' },
  combination: { label: 'Combination', desc: 'Oily T-zone with normal to dry cheek areas.',     color: 'text-violet-700', bg: 'bg-violet-50' },
}

export function scoreColor(score) {
  if (score >= 80) return { stroke: '#5a825a', text: 'text-sage-600', label: 'Excellent' }
  if (score >= 65) return { stroke: '#7fa07f', text: 'text-sage-500', label: 'Good' }
  if (score >= 50) return { stroke: '#f59e0b', text: 'text-amber-500', label: 'Fair' }
  if (score >= 35) return { stroke: '#f97316', text: 'text-orange-500', label: 'Poor' }
  return              { stroke: '#ef4444', text: 'text-red-500',    label: 'Needs Care' }
}

export function signalLabel(key) {
  const MAP = {
    texture_uniformity: 'Texture',
    wrinkle_score:      'Fine Lines',
    redness_score:      'Redness',
    acne_density:       'Blemishes',
    pigmentation_score: 'Pigmentation',
    hydration_estimate: 'Hydration',
    dark_circles_score: 'Dark Circles',
    brightness_score:   'Brightness',
  }
  return MAP[key] || key
}

export function signalIsGoodHigh(key) {
  // keys where higher = better
  return ['texture_uniformity', 'hydration_estimate', 'brightness_score'].includes(key)
}

export function toDataUrl(blob) {
  return new Promise((res, rej) => {
    const r = new FileReader()
    r.onload  = () => res(r.result)
    r.onerror = rej
    r.readAsDataURL(blob)
  })
}
