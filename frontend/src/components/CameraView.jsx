import { useEffect, useState } from 'react'

export default function CameraView({ videoRef, canvasRef, active, error, hasPerms, onStart, onCapture, isAnalyzing }) {
  const [countdown, setCountdown] = useState(null)

  const startCountdown = () => {
    setCountdown(3)
    const t = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(t)
          onCapture()
          return null
        }
        return prev - 1
      })
    }, 1000)
  }

  return (
    <div className="flex flex-col items-center gap-5 w-full max-w-md mx-auto">
      {/* Camera frame */}
      <div className="relative w-full aspect-[3/4] sm:aspect-[4/3] rounded-3xl overflow-hidden bg-sage-900 shadow-2xl">
        {/* Live feed */}
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={`camera-video transition-opacity duration-500 ${active ? 'opacity-100' : 'opacity-0'}`}
        />
        <canvas ref={canvasRef} className="hidden" />

        {/* Not-started overlay */}
        {!active && !error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6">
            <div className="w-16 h-16 rounded-full bg-sage-800 flex items-center justify-center anim-breathe">
              <svg className="w-8 h-8 text-sage-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <p className="text-sage-300 text-sm text-center leading-relaxed">
              Position your face in good lighting<br />and tap to enable camera
            </p>
            <button
              onClick={onStart}
              className="btn-press px-6 py-2.5 bg-sage-500 hover:bg-sage-600 text-white rounded-xl text-sm font-medium transition-all"
            >
              Enable Camera
            </button>
          </div>
        )}

        {/* Error overlay */}
        {error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 bg-red-950/80">
            <svg className="w-10 h-10 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
            </svg>
            <p className="text-red-200 text-sm text-center">{error}</p>
            <button onClick={onStart} className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm">
              Try Again
            </button>
          </div>
        )}

        {/* Active scanning overlay */}
        {active && !isAnalyzing && (
          <>
            {/* Face guide oval */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div
                className="border-2 border-sage-400/70 rounded-full"
                style={{ width: '58%', height: '72%', boxShadow: '0 0 0 2000px rgba(38,53,38,0.35)' }}
              />
            </div>
            {/* Corner brackets */}
            <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-sage-300 rounded-tl-lg" />
            <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-sage-300 rounded-tr-lg" />
            <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-sage-300 rounded-bl-lg" />
            <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-sage-300 rounded-br-lg" />
            {/* Scan line */}
            <div className="scan-line" />
            {/* Tip */}
            <div className="absolute top-3 left-1/2 -translate-x-1/2 bg-black/50 text-white text-[11px] px-3 py-1 rounded-full">
              Align face within oval
            </div>
          </>
        )}

        {/* Analyzing overlay */}
        {isAnalyzing && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-sage-900/80 backdrop-blur-sm">
            <div className="relative w-16 h-16">
              <div className="absolute inset-0 rounded-full border-4 border-sage-800" />
              <div className="absolute inset-0 rounded-full border-4 border-t-sage-300 anim-spin" />
              <span className="absolute inset-0 flex items-center justify-center text-sage-300 text-lg">🔬</span>
            </div>
            <p className="text-sage-200 text-sm font-medium">Analysing your skin…</p>
          </div>
        )}

        {/* Countdown overlay */}
        {countdown !== null && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40">
            <span className="text-white text-7xl font-display anim-bounce-in">{countdown}</span>
          </div>
        )}
      </div>

      {/* Capture button */}
      {active && !isAnalyzing && countdown === null && (
        <div className="flex flex-col items-center gap-3 anim-fade-up">
          <button
            onClick={startCountdown}
            className="btn-press w-18 h-18 w-[72px] h-[72px] rounded-full bg-white shadow-xl border-4 border-sage-300 hover:border-sage-500 transition-all flex items-center justify-center group"
            aria-label="Capture photo"
          >
            <div className="w-12 h-12 rounded-full bg-sage-600 group-hover:bg-sage-700 transition-colors" />
          </button>
          <p className="text-stone-500 text-xs">3-second timer before capture</p>
        </div>
      )}
    </div>
  )
}
