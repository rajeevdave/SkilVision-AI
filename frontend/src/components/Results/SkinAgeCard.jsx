export default function SkinAgeCard({ skinAge }) {
  if (!skinAge) return null
  const { skin_age, age_delta, age_grade, age_description, confidence } = skinAge

  const cfg = {
    Younger: { color:'var(--fern)',  bg:'rgba(92,122,93,.08)',   icon:'↓', label:'Looking Younger' },
    Average: { color:'var(--gold)',  bg:'rgba(201,168,76,.08)',  icon:'=', label:'Average Skin Age' },
    Older:   { color:'var(--blush)', bg:'rgba(196,132,106,.08)', icon:'↑', label:'Showing Ageing'  },
  }[age_grade] || { color:'var(--gold)', bg:'rgba(201,168,76,.08)', icon:'=', label:'Average Skin Age' }

  return (
    <div className="card p-6 reveal">
      <div className="flex items-start gap-5">
        <div className="flex flex-col items-center justify-center w-24 h-24 rounded-3xl flex-shrink-0"
          style={{background: cfg.bg, border:`1px solid ${cfg.color}20`}}>
          <span className="font-display text-4xl" style={{color: cfg.color, lineHeight:1}}>{skin_age}</span>
          <span className="font-body text-xs mt-1" style={{color:'var(--clay)', fontWeight:300}}>skin age</span>
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="font-body text-xs uppercase tracking-widest font-medium" style={{color: cfg.color}}>
              {cfg.icon} {cfg.label}
            </span>
            {confidence === 'low' && (
              <span className="font-body text-xs px-2 py-0.5 rounded-full"
                style={{background:'rgba(160,133,106,.1)', color:'var(--clay)'}}>estimate</span>
            )}
          </div>
          <p className="font-body text-sm leading-relaxed mb-3" style={{color:'var(--moss)', fontWeight:300}}>
            {age_description}
          </p>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-body text-xs font-medium"
            style={{background: cfg.bg, color: cfg.color}}>
            {age_delta > 0 ? `+${age_delta}` : age_delta} years vs average
          </div>
        </div>
      </div>
      <p className="font-body text-xs mt-4 pt-4 border-t"
        style={{color:'var(--sand)', borderColor:'var(--parchment)', fontWeight:300}}>
        Estimated from wrinkle, texture, hydration & luminance signals. Not a medical measurement.
      </p>
    </div>
  )
}
