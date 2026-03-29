/**
 * Mock API — returns realistic fake data so the UI works without a running backend.
 * Toggle via VITE_USE_MOCK=true in .env
 */
export const mockAnalyzeImage = async () => {
  await new Promise(r => setTimeout(r, 3200)) // simulate processing time
  return {
    analysis_id: 'mock-' + Date.now(),
    skin_type:   'combination',
    skin_score:  72.4,
    issues:      ['large_pores', 'redness'],
    signals: {
      texture_uniformity: 0.68,
      wrinkle_score:      0.18,
      redness_score:      0.38,
      acne_density:       0.08,
      pigmentation_score: 0.22,
      hydration_estimate: 0.61,
      dark_circles_score: 0.31,
      brightness_score:   0.64,
    },
    recommendations: {
      morning_routine:  [
        'Gentle balancing cleanser',
        'Niacinamide serum (T-zone focus)',
        'Lightweight moisturiser',
        'SPF 30+ broad-spectrum sunscreen',
      ],
      night_routine: [
        'Gentle cleanser',
        'BHA on T-zone (2–3x / week)',
        'Light moisturiser on oily zones',
        'Richer cream on dry zones',
      ],
      ingredients_use:   ['Niacinamide', 'Salicylic acid (BHA)', 'Hyaluronic acid', 'Centella asiatica', 'Green tea extract'],
      ingredients_avoid: ['Heavy occlusive oils on T-zone', 'Stripping alcohol toners', 'Comedogenic silicones'],
    }
  }
}
