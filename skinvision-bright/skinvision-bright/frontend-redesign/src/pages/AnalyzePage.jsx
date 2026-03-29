import { useNavigate } from 'react-router-dom'
import { useState }    from 'react'
import CameraCapture   from '../components/Camera/CameraCapture'
import LoadingAnalysis from '../components/Analysis/LoadingAnalysis'
import { useAnalysis } from '../hooks/useAnalysis'
import { useStore }    from '../store/useStore'

export default function AnalyzePage() {
  const navigate    = useNavigate()
  const { analyze, loading, error } = useAnalysis()
  const setCaptured = useStore(s => s.setCaptured)
  const setResult   = useStore(s => s.setResult)
  const capturedDataUrl = useStore(s => s.capturedDataUrl)
  const [started, setStarted] = useState(false)

  const handleCapture = async (blob, dataUrl) => {
    setCaptured(blob, dataUrl)
    setStarted(true)
    const result = await analyze(blob)
    if (result) { setResult(result); navigate('/results') }
    else setStarted(false)
  }

  if (started && loading) return <LoadingAnalysis imageDataUrl={capturedDataUrl} />

  return (
    <div className="min-h-screen bg-ivory flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-5 py-4 border-b border-sand bg-warm-white">
        <button onClick={() => navigate('/')}
          className="flex items-center gap-2 text-smoke hover:text-flame transition-colors font-body text-sm font-medium">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
          Back
        </button>
        <span className="font-display text-lg font-bold text-charcoal">
          SkinVision <span className="text-flame">AI</span>
        </span>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-flame anim-pulse" />
          <span className="font-body text-xs font-semibold text-smoke uppercase tracking-wider">Live</span>
        </div>
      </header>

      {/* Steps */}
      <div className="flex items-center justify-center gap-3 px-6 py-4 bg-cream border-b border-sand">
        {['Position', 'Capture', 'Analyse'].map((label, i) => (
          <div key={label} className="flex items-center gap-2">
            <div className={`w-7 h-7 rounded-full flex items-center justify-center font-body text-xs font-bold ${
              i === 0 ? 'bg-flame text-white shadow-warm' : 'border-2 border-sand text-tan'
            }`}>{i + 1}</div>
            <span className={`font-body text-xs font-semibold uppercase tracking-wider ${
              i === 0 ? 'text-flame' : 'text-tan'
            }`}>{label}</span>
            {i < 2 && <div className="w-8 h-0.5 bg-sand mx-1" />}
          </div>
        ))}
      </div>

      {/* Tips */}
      <div className="mx-5 mt-4 p-4 rounded-2xl bg-gold/10 border border-gold/25 flex gap-4">
        {[['☀️', 'Good lighting'], ['🎯', 'Face centred'], ['😐', 'Neutral expression']].map(([icon, text]) => (
          <div key={text} className="flex-1 flex flex-col items-center gap-1">
            <span className="text-xl">{icon}</span>
            <span className="font-body text-xs font-medium text-brown text-center">{text}</span>
          </div>
        ))}
      </div>

      {/* Camera */}
      <main className="flex-1 flex flex-col items-center px-5 py-5 pb-10">
        <div className="w-full max-w-sm">
          <CameraCapture onCapture={handleCapture} />
        </div>
      </main>

      {error && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-full max-w-sm px-5 py-4 rounded-2xl bg-charcoal text-white text-sm flex items-start gap-3 shadow-deep z-50 anim-fade-up">
          <span className="text-flame text-base">⚠</span>
          <div>
            <p className="font-body font-bold mb-0.5 text-xs uppercase tracking-wider">Analysis failed</p>
            <p className="font-body text-white/70 text-xs">{error}</p>
          </div>
          <button onClick={() => setStarted(false)} className="ml-auto text-white/50 hover:text-white">✕</button>
        </div>
      )}
    </div>
  )
}
