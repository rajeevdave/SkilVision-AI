import { useEffect, useState } from 'react'
import { useNavigate }    from 'react-router-dom'
import { useStore }       from '../store/useStore'
import { scoreGrade, scoreToDash, ISSUE_META, SKIN_TYPE_META, formatDate } from '../utils/helpers'

const SIGNAL_META = {
  texture_uniformity: { label: 'Texture',    good: 'high', icon: '✦' },
  hydration_estimate: { label: 'Hydration',  good: 'high', icon: '💧' },
  redness_score:      { label: 'Redness',    good: 'low',  icon: '🌡' },
  acne_density:       { label: 'Clarity',    good: 'low',  icon: '✨' },
  pigmentation_score: { label: 'Evenness',   good: 'low',  icon: '🎨' },
  wrinkle_score:      { label: 'Firmness',   good: 'low',  icon: '💪' },
  brightness_score:   { label: 'Luminance',  good: 'high', icon: '☀️' },
  dark_circles_score: { label: 'Under-eye',  good: 'low',  icon: '👁' },
}

export default function ResultsPage() {
  const navigate        = useNavigate()
  const result          = useStore(s => s.result)
  const capturedDataUrl = useStore(s => s.capturedDataUrl)
  const clearResult     = useStore(s => s.clearResult)
  const addToHistory    = useStore(s => s.addToHistory)
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => { if (!result) navigate('/analyze', { replace: true }) }, [result])
  useEffect(() => { if (result) addToHistory({ ...result, captured_at: new Date().toISOString() }) }, [])

  if (!result) return null
  const { skin_type, skin_score, issues = [], signals = {}, recommendations = {} } = result
  const { grade, color } = scoreGrade(skin_score)
  const dash    = scoreToDash(skin_score)
  const skinMeta = SKIN_TYPE_META[skin_type] || { label: skin_type, color: '#E8531A', desc: '' }

  return (
    <div className="min-h-screen bg-ivory pb-28">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-warm-white/95 backdrop-blur border-b border-sand px-5 py-4 flex items-center justify-between">
        <button onClick={() => { clearResult(); navigate('/analyze') }}
          className="flex items-center gap-2 text-smoke hover:text-flame transition-colors font-body text-sm font-medium">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
          Retake
        </button>
        <span className="font-display text-lg font-bold text-charcoal">Your Results</span>
        <button onClick={() => window.print()} className="font-body text-sm font-semibold text-flame hover:text-flame-deep">
          Save
        </button>
      </header>

      <div className="max-w-2xl mx-auto px-5 pt-5 space-y-4">

        {/* Score Hero */}
        <div className="card overflow-hidden anim-scale-in">
          <div className="flex flex-col sm:flex-row">
            {capturedDataUrl && (
              <div className="sm:w-44 h-52 sm:h-auto flex-shrink-0 overflow-hidden">
                <img src={capturedDataUrl} alt="Scan" className="w-full h-full object-cover" style={{transform:'scaleX(-1)'}} />
              </div>
            )}
            <div className="flex-1 p-7 flex flex-col items-center justify-center gap-4">
              <div className="relative w-36 h-36">
                <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
                  <circle cx="60" cy="60" r="52" className="score-ring-track" />
                  <circle cx="60" cy="60" r="52" className="score-ring-fill" stroke={color} style={{'--dash': dash}} />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-display text-4xl font-bold text-charcoal" style={{lineHeight:1}}>{Math.round(skin_score)}</span>
                  <span className="font-body text-xs text-tan font-medium mt-1">/ 100</span>
                </div>
              </div>
              <div className="text-center">
                <div className="inline-block px-4 py-1.5 rounded-full font-body text-xs font-bold uppercase tracking-wider mb-1"
                  style={{background: color + '18', color, border:`1px solid ${color}40`}}>
                  {grade}
                </div>
                <p className="font-body text-xs text-tan">{formatDate(new Date().toISOString())}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Skin type + issues */}
        <div className="grid grid-cols-2 gap-4 anim-fade-up d-100">
          <div className="card p-5">
            <p className="font-body text-xs font-bold text-tan uppercase tracking-wider mb-3">Skin Type</p>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-sm font-bold mb-3"
              style={{background: skinMeta.color}}>
              {skinMeta.label[0]}
            </div>
            <h3 className="font-display text-2xl font-bold mb-1" style={{color: skinMeta.color}}>{skinMeta.label}</h3>
            <p className="font-body text-xs text-smoke leading-relaxed">{skinMeta.desc}</p>
          </div>
          <div className="card p-5">
            <p className="font-body text-xs font-bold text-tan uppercase tracking-wider mb-3">Conditions</p>
            {issues.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-20 gap-2">
                <span className="text-3xl">✨</span>
                <p className="font-body text-xs font-bold text-flame text-center">Clear skin!</p>
              </div>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {issues.map(issue => {
                  const meta = ISSUE_META[issue] || { label: issue, severity: 'low' }
                  const c = {
                    high:   {bg:'rgba(232,83,26,.1)',  border:'rgba(232,83,26,.3)',  text:'#C43F08'},
                    medium: {bg:'rgba(224,123,57,.1)', border:'rgba(224,123,57,.3)', text:'#7A3B1E'},
                    low:    {bg:'rgba(240,165,0,.1)',  border:'rgba(240,165,0,.3)',  text:'#5C2E0A'},
                  }[meta.severity]
                  return (
                    <span key={issue} className="inline-block px-2.5 py-1 rounded-full font-body text-xs font-semibold"
                      style={{background:c.bg, border:`1px solid ${c.border}`, color:c.text}}>
                      {meta.label}
                    </span>
                  )
                })}
              </div>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 rounded-2xl bg-sand anim-fade-up d-200">
          {['overview', 'routine', 'ingredients'].map(t => (
            <button key={t} onClick={() => setActiveTab(t)}
              className={`flex-1 py-2.5 rounded-xl font-body text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === t ? 'bg-flame text-white shadow-warm' : 'text-smoke hover:text-flame'
              }`}>
              {t}
            </button>
          ))}
        </div>

        {/* Overview */}
        {activeTab === 'overview' && (
          <div className="card p-6 space-y-4 anim-fade-up">
            <h3 className="font-display text-xl font-bold text-charcoal">Skin Signals</h3>
            {Object.entries(SIGNAL_META).map(([key, meta], i) => {
              const val = signals[key]
              if (val === undefined) return null
              const pct = meta.good === 'low' ? 100 - Math.round(val * 100) : Math.round(val * 100)
              const isGood = meta.good === 'high' ? val >= 0.55 : val <= 0.35
              const barColor = isGood ? '#F0A500' : val >= 0.5 ? '#E07B39' : '#E8531A'
              return (
                <div key={key} className="anim-fade-up" style={{animationDelay: i * .04 + 's'}}>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-sm">{meta.icon}</span>
                      <span className="font-body text-sm font-semibold text-charcoal">{meta.label}</span>
                    </div>
                    <span className="font-body text-xs font-bold" style={{color: barColor}}>{pct}%</span>
                  </div>
                  <div className="h-2 rounded-full overflow-hidden bg-sand">
                    <div className="h-full rounded-full anim-prog"
                      style={{background: `linear-gradient(90deg, ${barColor}80, ${barColor})`, '--w': pct + '%'}} />
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* Routine */}
        {activeTab === 'routine' && (
          <div className="space-y-4 anim-fade-up">
            {recommendations.morning_routine?.length > 0 && (
              <div className="card p-6">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl card-gold flex items-center justify-center text-lg">☀️</div>
                  <div>
                    <p className="font-body text-xs font-bold text-tan uppercase tracking-wider">Morning</p>
                    <h3 className="font-display text-xl font-bold text-charcoal">AM Routine</h3>
                  </div>
                </div>
                <div className="space-y-3">
                  {recommendations.morning_routine.map((step, i) => (
                    <div key={i} className="flex gap-3 items-start">
                      <div className="w-6 h-6 rounded-full bg-flame text-white flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">{i + 1}</div>
                      <p className="font-body text-sm text-smoke leading-relaxed">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {recommendations.night_routine?.length > 0 && (
              <div className="card p-6">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-charcoal flex items-center justify-center text-lg">🌙</div>
                  <div>
                    <p className="font-body text-xs font-bold text-tan uppercase tracking-wider">Evening</p>
                    <h3 className="font-display text-xl font-bold text-charcoal">PM Routine</h3>
                  </div>
                </div>
                <div className="space-y-3">
                  {recommendations.night_routine.map((step, i) => (
                    <div key={i} className="flex gap-3 items-start">
                      <div className="w-6 h-6 rounded-full bg-brown text-white flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">{i + 1}</div>
                      <p className="font-body text-sm text-smoke leading-relaxed">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Ingredients */}
        {activeTab === 'ingredients' && (
          <div className="space-y-4 anim-fade-up">
            {recommendations.ingredients_use?.length > 0 && (
              <div className="card p-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-gold text-2xl font-bold">+</span>
                  <h3 className="font-display text-xl font-bold text-charcoal">Look For</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {recommendations.ingredients_use.map(ing => (
                    <span key={ing} className="pill-use">{ing}</span>
                  ))}
                </div>
              </div>
            )}
            {recommendations.ingredients_avoid?.length > 0 && (
              <div className="card p-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-flame text-2xl font-bold">−</span>
                  <h3 className="font-display text-xl font-bold text-charcoal">Avoid</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {recommendations.ingredients_avoid.map(ing => (
                    <span key={ing} className="pill-avoid">{ing}</span>
                  ))}
                </div>
              </div>
            )}
            {recommendations.explanation && (
              <div className="px-5 py-4 rounded-2xl bg-gold/10 border border-gold/25">
                <p className="font-body text-sm text-brown leading-relaxed">💡 {recommendations.explanation}</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom CTA */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
        <button onClick={() => { clearResult(); navigate('/analyze') }} className="btn-flame shadow-deep px-8 py-4">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
            <circle cx="12" cy="13" r="4"/>
          </svg>
          New Analysis
        </button>
      </div>
    </div>
  )
}
