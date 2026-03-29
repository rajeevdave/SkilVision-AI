import fetch from 'node-fetch'

const GEMINI_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent'
const TIMEOUT    = 20_000

// Rule-based fallback data
const FALLBACK = {
  oily: {
    morning_routine:   ['Foaming cleanser', 'Niacinamide serum', 'Oil-free moisturiser', 'SPF 50 sunscreen'],
    night_routine:     ['Gel cleanser', 'BHA exfoliant (2x/week)', 'Lightweight gel moisturiser'],
    ingredients_use:   ['Niacinamide', 'Salicylic acid', 'Hyaluronic acid', 'Green tea extract'],
    ingredients_avoid: ['Heavy mineral oil', 'Coconut oil', 'Thick creams'],
  },
  dry: {
    morning_routine:   ['Cream cleanser', 'Hyaluronic acid serum', 'Rich moisturiser', 'SPF 30'],
    night_routine:     ['Oil cleanser', 'Peptide serum', 'Ceramide night cream'],
    ingredients_use:   ['Hyaluronic acid', 'Ceramides', 'Shea butter', 'Squalane'],
    ingredients_avoid: ['Alcohol denat.', 'Fragrance', 'Harsh sulphates'],
  },
  combination: {
    morning_routine:   ['Balanced cleanser', 'Vitamin C serum', 'Lightweight moisturiser', 'SPF 50'],
    night_routine:     ['Micellar cleanser', 'Retinol (2x/week)', 'Gel moisturiser'],
    ingredients_use:   ['Vitamin C', 'Niacinamide', 'Hyaluronic acid', 'Azelaic acid'],
    ingredients_avoid: ['Very heavy oils', 'Overly drying products'],
  },
  normal: {
    morning_routine:   ['Gentle cleanser', 'Antioxidant serum', 'Moisturiser', 'SPF 30'],
    night_routine:     ['Gentle cleanser', 'Retinol serum', 'Night moisturiser'],
    ingredients_use:   ['Vitamin C', 'Retinol', 'Peptides', 'Hyaluronic acid'],
    ingredients_avoid: ['Over-exfoliation', 'Fragrance if sensitive'],
  },
}

export async function getGeminiRecommendations({ skinType, issues, signals, score }) {
  const apiKey = process.env.GEMINI_API_KEY?.trim()

  if (!apiKey) {
    console.warn('GEMINI_API_KEY not set — using rule-based fallback')
    return getFallback(skinType, issues)
  }

  try {
    const prompt = buildPrompt(skinType, issues, signals, score)

    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), TIMEOUT)

    const response = await fetch(`${GEMINI_URL}?key=${apiKey}`, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.4, maxOutputTokens: 1500, topP: 0.9 },
      }),
      signal: controller.signal,
    })

    clearTimeout(timer)

    if (!response.ok) {
      const err = await response.text()
      console.warn(`Gemini ${response.status}: ${err.slice(0, 200)} — using fallback`)
      return getFallback(skinType, issues)
    }

    const data = await response.json()
    const raw  = data?.candidates?.[0]?.content?.parts?.[0]?.text || ''
    const parsed = parseGeminiResponse(raw)

    if (!parsed) {
      console.warn('Failed to parse Gemini response — using fallback')
      return getFallback(skinType, issues)
    }

    console.log(`Gemini recommendations generated | type=${skinType}`)
    return parsed

  } catch (err) {
    console.warn(`Gemini failed (${err.message}) — using fallback`)
    return getFallback(skinType, issues)
  }
}

function buildPrompt(skinType, issues, signals, score) {
  const labelMap = {
    hydration_estimate:  'Hydration',
    redness_score:       'Redness',
    texture_uniformity:  'Texture',
    acne_density:        'Acne density',
    pigmentation_score:  'Pigmentation',
    wrinkle_score:       'Wrinkle level',
    brightness_score:    'Luminance',
    dark_circles_score:  'Dark circles',
  }

  const signalLines = Object.entries(labelMap)
    .filter(([key]) => signals[key] !== undefined)
    .map(([key, label]) => `  - ${label}: ${Math.round(signals[key] * 100)}%`)
    .join('\n')

  const grade = score >= 85 ? 'Excellent' : score >= 70 ? 'Good' :
                score >= 55 ? 'Fair' : score >= 40 ? 'Poor' : 'Critical'

  return `You are a professional dermatologist and skincare expert.

A user completed an AI skin analysis. Results:

SKIN PROFILE:
  - Skin type: ${skinType}
  - Health score: ${score.toFixed(1)}/100 (${grade})
  - Detected conditions: ${issues.length ? issues.join(', ') : 'none'}

SKIN SIGNALS:
${signalLines}

Create a personalised skincare routine. Return ONLY valid JSON:
{
  "morning_routine": ["step 1", "step 2", "step 3", "step 4"],
  "night_routine": ["step 1", "step 2", "step 3", "step 4"],
  "ingredients_use": ["ingredient 1", "ingredient 2", "ingredient 3", "ingredient 4", "ingredient 5"],
  "ingredients_avoid": ["ingredient 1", "ingredient 2", "ingredient 3"],
  "explanation": "One sentence personalised to this person."
}`
}

function parseGeminiResponse(raw) {
  try {
    const text  = raw.replace(/^```(?:json)?\s*/m, '').replace(/\s*```$/m, '').trim()
    const match = text.match(/\{[\s\S]*\}/)
    if (!match) return null
    const data  = JSON.parse(match[0])
    const required = ['morning_routine', 'night_routine', 'ingredients_use', 'ingredients_avoid']
    if (!required.every(k => Array.isArray(data[k]))) return null
    return data
  } catch {
    return null
  }
}

function getFallback(skinType, issues) {
  const base = FALLBACK[skinType] || FALLBACK.normal
  return { ...base, product_suggestions: [], explanation: null }
}
