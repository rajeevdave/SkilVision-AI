/**
 * Compute skin health score 0-100 from CV signals.
 * Weights match the Python scoring engine.
 */

const WEIGHTS = {
  hydration_estimate:  0.22,
  texture_uniformity:  0.20,
  redness_score:       0.22,
  wrinkle_score:       0.18,
  acne_density:        0.18,
}

const DIRECTION = {
  hydration_estimate: 'higher',
  texture_uniformity: 'higher',
  redness_score:      'lower',
  wrinkle_score:      'lower',
  acne_density:       'lower',
}

export function computeScore(signals) {
  let weightedSum  = 0
  let totalWeight  = 0

  for (const [factor, weight] of Object.entries(WEIGHTS)) {
    const val = signals[factor]
    if (val === undefined || val === null) continue

    const raw = Math.max(0, Math.min(1, val))
    const contribution = DIRECTION[factor] === 'higher' ? raw : 1 - raw

    weightedSum += contribution * weight
    totalWeight += weight
  }

  if (totalWeight === 0) return 50.0

  const base = (weightedSum / totalWeight) * 100

  // Apply penalties
  let penalty = 0
  const acne    = signals.acne_density    || 0
  const redness = signals.redness_score   || 0

  if (acne > 0.10 && redness > 0.20) penalty += 5   // combo penalty
  if (acne > 0.70 || redness > 0.70)  penalty += 6   // severe single

  const score = Math.max(0, Math.min(100, base - penalty))
  return Math.round(score * 10) / 10
}
