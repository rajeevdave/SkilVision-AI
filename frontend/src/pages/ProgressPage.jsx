import { useNavigate } from 'react-router-dom'
import { useStore }    from '../store/useStore'
import { useEffect, useRef, useState, useCallback } from 'react'
import { scoreGrade, formatDate } from '../utils/helpers'

// ── Before/After Comparison Slider ────────────────────────────────────────
function CompareSlider({ before, after }) {
  const [pos, setPos]       = useState(50)
  const [dragging, setDragging] = useState(false)
  const containerRef = useRef(null)

  const updatePos = useCallback((clientX) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const pct  = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100))
    setPos(pct)
  }, [])

  const onMouseDown = (e) => { setDragging(true); updatePos(e.clientX) }
  const onMouseMove = useCallback((e) => { if (dragging) updatePos(e.clientX) }, [dragging, updatePos])
  const onMouseUp   = useCallback(() => setDragging(false), [])
  const onTouchMove = useCallback((e) => updatePos(e.touches[0].clientX), [updatePos])

  useEffect(() => {
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseup',   onMouseUp)
    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup',   onMouseUp)
    }
  }, [onMouseMove, onMouseUp])

  if (!before?.imageData || !after?.imageData) {
    return (
      <div className="aspect-[4/3] rounded-2xl bg-sand flex items-center justify-center">
        <p className="font-body text-sm text-tan text-center px-6">
          Complete at least 2 analyses with images to see the before/after comparison
        </p>
      </div>
    )
  }

  return (
    <div>
      <div className="compare-container aspect-[4/3] select-none"
        ref={containerRef}
        onMouseDown={onMouseDown}
        onTouchMove={onTouchMove}
        onTouchStart={e => updatePos(e.touches[0].clientX)}>
        {/* Before image (full width) */}
        <img src={before.imageData} alt="Before"
          className="w-full h-full object-cover"
          style={{transform:'scaleX(-1)', display:'block'}} />
        {/* After image (clipped) */}
        <div className="compare-after" style={{clipPath:`inset(0 ${100 - pos}% 0 0)`}}>
          <img src={after.imageData} alt="After"
            className="w-full h-full object-cover"
            style={{transform:'scaleX(-1)', position:'absolute', inset:0}} />
        </div>
        {/* Handle */}
        <div className="compare-handle" style={{left:`${pos}%`, transform:'translateX(-50%)'}}>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
            bg-white text-flame rounded-full px-3 py-1.5 text-xs font-bold shadow-deep whitespace-nowrap">
            ◀ ▶
          </div>
        </div>
        {/* Labels */}
        <div className="absolute top-3 left-3 bg-charcoal/70 text-white text-xs font-bold px-2.5 py-1 rounded-full font-body">
          BEFORE
        </div>
        <div className="absolute top-3 right-3 bg-flame/90 text-white text-xs font-bold px-2.5 py-1 rounded-full font-body">
          AFTER
        </div>
      </div>
      {/* Score comparison */}
      <div className="flex gap-3 mt-3">
        <div className="flex-1 card p-4 text-center">
          <p className="font-body text-xs font-bold text-tan uppercase tracking-wider mb-1">Before</p>
          <p className="font-display text-3xl font-bold text-smoke">{Math.round(before.skinScore)}</p>
          <p className="font-body text-xs text-tan">{scoreGrade(before.skinScore).grade}</p>
          <p className="font-body text-xs text-tan mt-1">{before.createdAt ? formatDate(before.createdAt) : ''}</p>
        </div>
        <div className="flex items-center justify-center px-2">
          <div className={`font-display text-2xl font-bold ${
            after.skinScore > before.skinScore ? 'text-gold' : 'text-flame'
          }`}>
            {after.skinScore > before.skinScore ? '↑' : '↓'}
            {Math.abs(Math.round(after.skinScore - before.skinScore))}
          </div>
        </div>
        <div className="flex-1 card p-4 text-center" style={{borderColor:'rgba(232,83,26,.3)'}}>
          <p className="font-body text-xs font-bold text-flame uppercase tracking-wider mb-1">After</p>
          <p className="font-display text-3xl font-bold text-flame">{Math.round(after.skinScore)}</p>
          <p className="font-body text-xs text-tan">{scoreGrade(after.skinScore).grade}</p>
          <p className="font-body text-xs text-tan mt-1">{after.createdAt ? formatDate(after.createdAt) : ''}</p>
        </div>
      </div>
    </div>
  )
}

// ── Progress Page ──────────────────────────────────────────────────────────
export default function ProgressPage() {
  const navigate = useNavigate()
  const history  = useStore(s => s.history)

  const sorted   = [...history].sort((a, b) => new Date(a.captured_at) - new Date(b.captured_at))
  const before   = sorted[0]   || null
  const after    = sorted[sorted.length - 1] || null
  const isSame   = before && after && before.analysis_id === after.analysis_id

  const latest   = history[0] || null
  const delta    = before && after && !isSame
    ? Math.round(after.skin_score - before.skin_score) : 0

  const isMock = history.length === 0

  return (
    <div className="min-h-screen bg-ivory pb-24">
      {/* Header */}
      <header className="bg-warm-white border-b border-sand px-5 py-4 flex items-center justify-between sticky top-0 z-40">
        <button onClick={() => navigate('/')}
          className="flex items-center gap-2 text-smoke hover:text-flame transition-colors font-body text-sm font-medium">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
          Home
        </button>
        <span className="font-display text-lg font-bold text-charcoal">Skin Journey</span>
        <div className="w-16" />
      </header>

      <div className="max-w-2xl mx-auto px-5 pt-5 space-y-5">

        {isMock && (
          <div className="px-4 py-3 rounded-2xl bg-gold/10 border border-gold/30 text-center anim-fade-up">
            <p className="font-body text-xs font-bold text-brown">
              ✦ Complete your first analysis to start tracking progress
            </p>
          </div>
        )}

        {/* Summary stats */}
        <div className="grid grid-cols-3 gap-3 anim-fade-up d-100">
          {[
            { value: history.length || 0, label: 'Analyses' },
            { value: latest ? Math.round(latest.skin_score) : '—', label: 'Latest' },
            { value: delta !== 0 ? (delta > 0 ? `+${delta}` : delta) : '—', label: 'Change', color: delta > 0 ? '#F0A500' : delta < 0 ? '#E8531A' : undefined },
          ].map(s => (
            <div key={s.label} className="card p-4 text-center">
              <div className="font-display text-3xl font-bold mb-1" style={{color: s.color || '#1A0A00'}}>{s.value}</div>
              <div className="font-body text-xs font-bold text-tan uppercase tracking-wider">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Before / After Slider */}
        <div className="card p-5 anim-fade-up d-200">
          <h3 className="font-display text-xl font-bold text-charcoal mb-4">
            Before & After
          </h3>
          <CompareSlider
            before={isSame ? null : before}
            after={isSame ? null : after}
          />
        </div>

        {/* Score timeline */}
        {history.length > 0 && (
          <div className="card p-6 anim-fade-up d-300">
            <h3 className="font-display text-xl font-bold text-charcoal mb-5">Score History</h3>
            <div className="space-y-4">
              {history.slice(0, 8).map((entry, i) => {
                const { grade, color } = scoreGrade(entry.skin_score)
                return (
                  <div key={i} className="flex items-center gap-3 anim-fade-up"
                    style={{animationDelay: i * .05 + 's'}}>
                    <div className="w-10 text-right flex-shrink-0">
                      <span className="font-display text-2xl font-bold" style={{color}}>
                        {Math.round(entry.skin_score)}
                      </span>
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between mb-1">
                        <span className="font-body text-xs font-bold uppercase tracking-wider" style={{color}}>{grade}</span>
                        <span className="font-body text-xs text-tan">
                          {entry.captured_at ? formatDate(entry.captured_at) : ''}
                        </span>
                      </div>
                      <div className="h-2 rounded-full overflow-hidden bg-sand">
                        <div className="h-full rounded-full" style={{width: entry.skin_score + '%', background: color}} />
                      </div>
                    </div>
                    {entry.imageData && (
                      <div className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0">
                        <img src={entry.imageData} alt="" className="w-full h-full object-cover" style={{transform:'scaleX(-1)'}} />
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Improvement badge */}
        {delta > 5 && (
          <div className="card-gold p-5 flex items-center gap-4 anim-fade-up d-400">
            <div className="w-14 h-14 rounded-2xl bg-white/30 flex items-center justify-center text-3xl flex-shrink-0">🏆</div>
            <div>
              <h3 className="font-display text-xl font-bold text-bark">Amazing Progress!</h3>
              <p className="font-body text-sm text-bark/80">+{delta} points improvement since you started</p>
            </div>
          </div>
        )}

        <div className="text-center pt-2 anim-fade-up d-500">
          <button onClick={() => navigate('/analyze')} className="btn-flame px-10 py-4">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
              <circle cx="12" cy="13" r="4"/>
            </svg>
            New Analysis
          </button>
        </div>
      </div>
    </div>
  )
}
