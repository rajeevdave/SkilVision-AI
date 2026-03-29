/**
 * Classify skin type and detect issues from CV signals.
 */

export function classifySkin(signals) {
  const skinType = classifySkinType(signals)
  const issues   = detectIssues(signals)
  return { skinType, issues }
}

function classifySkinType(s) {
  const hydration = s.hydration_estimate || 0.5
  const redness   = s.redness_score      || 0
  const acne      = s.acne_density       || 0
  const texture   = s.texture_uniformity || 0.5
  const saturation = s.mean_saturation   || 70

  // Oily: high saturation, acne prone
  if (saturation > 85 && acne > 0.15)         return 'oily'
  // Dry: low hydration, poor texture
  if (hydration < 0.40 && texture < 0.50)     return 'dry'
  // Combination: mixed signals
  if (saturation > 75 && hydration < 0.50)    return 'combination'
  // Normal: balanced
  return 'normal'
}

function detectIssues(s) {
  const issues = []

  if ((s.acne_density       || 0) > 0.15)  issues.push('acne')
  if ((s.redness_score      || 0) > 0.30)  issues.push('redness')
  if ((s.wrinkle_score      || 0) > 0.35)  issues.push('wrinkles')
  if ((s.pigmentation_score || 0) > 0.40)  issues.push('pigmentation')
  if ((s.dark_circles_score || 0) > 0.35)  issues.push('dark_circles')
  if (s.large_pores === true)               issues.push('large_pores')

  return issues
}
