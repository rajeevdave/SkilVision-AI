const SIGNAL_META = {
  texture_uniformity: { label: 'Skin Texture',  good: 'high' },
  hydration_estimate: { label: 'Hydration',      good: 'high' },
  redness_score:      { label: 'Redness',        good: 'low'  },
  acne_density:       { label: 'Acne Density',   good: 'low'  },
  pigmentation_score: { label: 'Pigmentation',   good: 'low'  },
  wrinkle_score:      { label: 'Wrinkle Level',  good: 'low'  },
  brightness_score:   { label: 'Luminance',      good: 'high' },
  dark_circles_score: { label: 'Dark Circles',   good: 'low'  },
}

export default function SignalBars({ signals = {} }) {
  const entries = Object.entries(SIGNAL_META)
    .map(([key, meta]) => ({ key, meta, value: signals[key] }))
    .filter(e => e.value !== undefined)

  return (
    <div className="space-y-4">
      {entries.map(({ key, meta, value }, i) => {
        const pct    = Math.round(value * 100)
        const isGood = meta.good === 'high' ? value >= 0.6 : value <= 0.3
        const color  = isGood ? '#7C9A7E' : value >= 0.5 ? '#C8A04A' : '#C45A5A'
        return (
          <div key={key} className="reveal" style={{ animationDelay: i * 0.05 + 's' }}>
            <div className="flex justify-between text-sm mb-1.5">
              <span className="font-medium text-[#3A3A3C]">{meta.label}</span>
              <span className="font-mono text-xs" style={{ color }}>{pct}%</span>
            </div>
            <div className="h-2 rounded-full bg-[#E8EEE8] overflow-hidden">
              <div className="h-full rounded-full transition-all duration-700 ease-out"
                style={{ width: pct + '%', background: `linear-gradient(90deg, ${color}88, ${color})` }} />
            </div>
          </div>
        )
      })}
    </div>
  )
}
