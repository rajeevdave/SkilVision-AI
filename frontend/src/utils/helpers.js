export function scoreGrade(score) {
  if (score >= 85) return { grade: 'Excellent', color: '#7C9A7E', bg: '#F0F7F0' }
  if (score >= 70) return { grade: 'Good',      color: '#5E9E62', bg: '#EEF7EE' }
  if (score >= 55) return { grade: 'Fair',       color: '#C8A04A', bg: '#FDF8EC' }
  if (score >= 40) return { grade: 'Poor',       color: '#D4834A', bg: '#FEF3EC' }
  return                  { grade: 'Critical',   color: '#C45A5A', bg: '#FEF0F0' }
}
export function scoreToDash(score) {
  return 339 - (Math.min(100, Math.max(0, score)) / 100) * 339
}
export const ISSUE_META = {
  acne:         { label: 'Acne',         icon: '🔴', severity: 'high'   },
  redness:      { label: 'Redness',      icon: '🌹', severity: 'medium' },
  dark_circles: { label: 'Dark Circles', icon: '🌑', severity: 'medium' },
  oily:         { label: 'Oily Skin',    icon: '💧', severity: 'low'    },
  dry:          { label: 'Dry Skin',     icon: '🌵', severity: 'medium' },
  wrinkles:     { label: 'Wrinkles',     icon: '〰️', severity: 'medium' },
  pigmentation: { label: 'Pigmentation', icon: '🟤', severity: 'medium' },
  large_pores:  { label: 'Large Pores',  icon: '🔵', severity: 'low'    },
}
export const SKIN_TYPE_META = {
  oily:        { label: 'Oily',        color: '#5B8CF0', desc: 'Excess sebum, prone to shine and breakouts'          },
  dry:         { label: 'Dry',         color: '#C8A04A', desc: 'Lacks moisture, may feel tight or flaky'             },
  normal:      { label: 'Normal',      color: '#7C9A7E', desc: 'Well-balanced, resilient skin'                       },
  combination: { label: 'Combination', color: '#9B7EC8', desc: 'Oily T-zone with dry or normal cheeks'               },
}
export function formatDate(iso) {
  return new Intl.DateTimeFormat('en-US', { month:'short', day:'numeric', year:'numeric', hour:'numeric', minute:'2-digit' }).format(new Date(iso))
}
