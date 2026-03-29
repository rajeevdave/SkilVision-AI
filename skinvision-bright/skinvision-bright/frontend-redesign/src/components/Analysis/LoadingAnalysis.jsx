import { useEffect, useState } from 'react'

const STEPS = [
  { label: 'Detecting facial landmarks',  dur: 800 },
  { label: 'Extracting skin regions',     dur: 600 },
  { label: 'Analysing texture & tone',    dur: 900 },
  { label: 'Measuring hydration signals', dur: 700 },
  { label: 'Computing health score',      dur: 500 },
  { label: 'Building your routine',       dur: 600 },
]

export default function LoadingAnalysis({ imageDataUrl }) {
  const [step, setStep]         = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let i = 0
    const advance = () => {
      if (i < STEPS.length) {
        setStep(i)
        setProgress(Math.round((i / STEPS.length) * 100))
        i++
        setTimeout(advance, STEPS[i - 1]?.dur || 600)
      }
    }
    advance()
  }, [])

  return (
    <div className="min-h-screen bg-ivory flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-sm text-center">
        {imageDataUrl && (
          <div className="relative w-32 h-32 mx-auto mb-8">
            <img src={imageDataUrl} alt="Scanning"
              className="w-full h-full object-cover rounded-full"
              style={{transform:'scaleX(-1)'}} />
            <div className="absolute inset-[-6px] rounded-full border-3 border-transparent border-t-flame anim-spin"
              style={{borderWidth:'3px'}} />
            <div className="absolute inset-[-14px] rounded-full border border-gold/30" />
          </div>
        )}

        <h2 className="font-display text-3xl font-bold text-charcoal mb-2">Analysing your skin</h2>
        <p className="font-body text-sm text-smoke mb-8">AI-powered analysis in progress…</p>

        {/* Progress bar */}
        <div className="h-2 rounded-full bg-sand mb-8 overflow-hidden">
          <div className="h-full rounded-full transition-all duration-500"
            style={{width: progress + '%', background:'linear-gradient(90deg, var(--flame), var(--gold))'}} />
        </div>

        {/* Steps */}
        <div className="space-y-3 text-left">
          {STEPS.map((s, i) => (
            <div key={i} className={`flex items-center gap-3 transition-all duration-300 ${
              i < step ? 'opacity-40' : i === step ? 'opacity-100' : 'opacity-20'
            }`}>
              <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                i < step ? 'bg-flame' : i === step ? 'border-2 border-flame bg-transparent' : 'border border-sand'
              }`}>
                {i < step && (
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                )}
                {i === step && <div className="w-2 h-2 rounded-full bg-flame anim-pulse" />}
              </div>
              <span className={`font-body text-sm ${i === step ? 'text-charcoal font-semibold' : 'text-smoke'}`}>
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
