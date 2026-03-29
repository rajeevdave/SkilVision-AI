import { useState } from 'react'

export default function RoutineCard({ type, steps = [] }) {
  const [open, setOpen] = useState(true)
  const isMorning = type === 'morning'
  const cfg = isMorning
    ? { icon: '☀️', title: 'Morning Routine', bg: '#FEF9EC', border: '#F5D87A', accent: '#C8A04A' }
    : { icon: '🌙', title: 'Night Routine',   bg: '#EEF0F8', border: '#A8ADCC', accent: '#5B62A0' }
  return (
    <div className="rounded-3xl border overflow-hidden" style={{ background: cfg.bg, borderColor: cfg.border + '60' }}>
      <button onClick={() => setOpen(o => !o)} className="w-full flex items-center justify-between px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{cfg.icon}</span>
          <span className="font-display font-semibold text-[#1C1C1E] text-lg">{cfg.title}</span>
        </div>
        <div className={'w-6 h-6 rounded-full flex items-center justify-center transition-transform duration-200 ' + (open ? 'rotate-180' : '')}
          style={{ background: cfg.accent + '20' }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={cfg.accent} strokeWidth="2.5"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
      </button>
      {open && (
        <div className="px-5 pb-5 space-y-2">
          {steps.map((step, i) => (
            <div key={i} className="flex items-start gap-3 py-2">
              <div className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white mt-0.5"
                style={{ background: cfg.accent }}>{i + 1}</div>
              <p className="text-sm text-[#3A3A3C] leading-relaxed">{step}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
