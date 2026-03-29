import { signalLabel, signalIsGoodHigh } from '../utils/skinUtils'

const SHOW_KEYS = [
  'hydration_estimate',
  'texture_uniformity',
  'redness_score',
  'acne_density',
  'pigmentation_score',
  'wrinkle_score',
  'dark_circles_score',
  'brightness_score',
]

export default function SignalBars({ signals }) {
  const entries = SHOW_KEYS
    .map(k => [k, signals[k]])
    .filter(([, v]) => v !== undefined)

  return (
    <div className="space-y-3.5">
      {entries.map(([key, rawVal], i) => {
        const goodHigh = signalIsGoodHigh(key)
        const val      = Math.round(rawVal * 100)
        // Convert to "health" percent: for bad-high keys, flip
        const health   = goodHigh ? val : 100 - val
        const color    = health >= 70 ? '#5a825a' : health >= 45 ? '#d97706' : '#dc2626'
        const label    = signalLabel(key)

        return (
          <div key={key} className={`anim-fade-up d-${Math.min((i + 1) * 100, 800)}`}>
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm text-sage-800 font-medium">{label}</span>
              <span className="text-xs font-semibold" style={{ color }}>{health}%</span>
            </div>
            <div className="h-2 bg-sage-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full anim-prog"
                style={{ '--tw': `${health}%`, backgroundColor: color }}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}
