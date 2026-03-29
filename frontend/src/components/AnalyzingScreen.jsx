export default function AnalyzingScreen({ progress, imageDataUrl }) {
  const steps = [
    { icon: '👤', label: 'Detecting face',     done: progress >= 20 },
    { icon: '🎭', label: 'Extracting skin',    done: progress >= 40 },
    { icon: '🔬', label: 'Analysing texture',  done: progress >= 58 },
    { icon: '🎨', label: 'Reading colour tone',done: progress >= 74 },
    { icon: '📊', label: 'Scoring skin health',done: progress >= 88 },
    { icon: '💊', label: 'Building routine',   done: progress >= 98 },
  ]

  return (
    <div className="min-h-screen mesh-bg flex flex-col items-center justify-center px-6 py-20">
      <div className="w-full max-w-sm glass rounded-3xl p-8 shadow-2xl anim-scale-in">
        {/* Preview thumbnail */}
        {imageDataUrl && (
          <div className="w-20 h-20 rounded-full mx-auto mb-6 overflow-hidden ring-4 ring-sage-200 shadow-lg">
            <img src={imageDataUrl} alt="Captured" className="w-full h-full object-cover" style={{transform:'scaleX(-1)'}} />
          </div>
        )}

        <h2 className="font-display text-2xl text-sage-900 text-center mb-1">Analysing</h2>
        <p className="text-stone-500 text-sm text-center mb-7">Our AI is reading your skin</p>

        {/* Progress bar */}
        <div className="h-1.5 bg-sage-100 rounded-full overflow-hidden mb-7">
          <div
            className="h-full bg-gradient-to-r from-sage-500 to-sage-400 rounded-full transition-all duration-700 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Steps */}
        <div className="space-y-3">
          {steps.map((s, i) => (
            <div
              key={i}
              className={`flex items-center gap-3 text-sm transition-all duration-300 ${s.done ? 'opacity-100' : 'opacity-35'}`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <span className="text-base w-6 text-center">{s.icon}</span>
              <span className={s.done ? 'text-sage-800 font-medium' : 'text-stone-500'}>{s.label}</span>
              {s.done && (
                <svg className="w-4 h-4 text-sage-500 ml-auto anim-bounce-in" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </div>
          ))}
        </div>

        <p className="text-center text-[11px] text-stone-400 mt-7">
          Analysis takes 5–10 seconds
        </p>
      </div>
    </div>
  )
}
