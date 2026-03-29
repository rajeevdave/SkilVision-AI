import { useEffect, useState } from 'react'
import { useCamera } from '../../hooks/useCamera'

export default function CameraCapture({ onCapture }) {
  const { videoRef, canvasRef, active, error, permission, facingMode,
          startCamera, stopCamera, captureFrame, switchCamera } = useCamera()
  const [preview,   setPreview]   = useState(null)
  const [blob,      setBlob]      = useState(null)
  const [countdown, setCountdown] = useState(null)
  const [flash,     setFlash]     = useState(false)

  useEffect(() => {
  const timer = setTimeout(() => startCamera('user'), 300)
  return () => {
    clearTimeout(timer)
    stopCamera()
  }
	}, [])

  const handleCapture = async () => {
    for (let i = 3; i >= 1; i--) {
      setCountdown(i)
      await new Promise(r => setTimeout(r, 1000))
    }
    setCountdown(null)
    setFlash(true); setTimeout(() => setFlash(false), 280)
    const result = await captureFrame()
    if (result) { setBlob(result.blob); setPreview(result.dataUrl) }
  }

  const handleRetake = () => { setPreview(null); setBlob(null); startCamera(facingMode) }
  const handleConfirm = () => { if (blob && preview) { stopCamera(); onCapture(blob, preview) } }

  if (permission === 'denied' || error) return <CameraError message={error} onRetry={() => startCamera('user')} />
  if (permission === 'requesting' || !active) return <CameraLoading />

  return (
    <div className="relative w-full max-w-sm mx-auto">
      <div className="relative rounded-3xl overflow-hidden bg-[#1C1C1E] aspect-[3/4]">
        {/* Flash */}
        <div className={'absolute inset-0 bg-white z-30 pointer-events-none transition-opacity duration-150 ' + (flash ? 'opacity-70' : 'opacity-0')} />

        {preview ? (
          <img src={preview} alt="Captured" className="w-full h-full object-cover" style={{ transform:'scaleX(-1)' }} />
        ) : (
          <>
            <video ref={videoRef} autoPlay playsInline muted className="camera-video absolute inset-0 w-full h-full object-cover" />
            {/* Scan line */}
            <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden rounded-3xl">
              <div className="scan-line" />
            </div>
            {/* Face oval */}
            <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
              <svg viewBox="0 0 200 260" className="w-48 h-64 opacity-40">
                <ellipse cx="100" cy="130" rx="80" ry="110" fill="none" stroke="rgba(168,196,170,0.9)" strokeWidth="2" strokeDasharray="8 6" />
              </svg>
            </div>
          </>
        )}

        {/* Countdown */}
        {countdown !== null && (
          <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
            <div className="w-24 h-24 rounded-full bg-[#1C1C1E]/70 flex items-center justify-center backdrop-blur-sm">
              <span className="font-display text-6xl font-bold text-white">{countdown}</span>
            </div>
          </div>
        )}

        {/* Corner brackets */}
        {[['top-3 left-3 border-t-2 border-l-2 rounded-tl-lg'],['top-3 right-3 border-t-2 border-r-2 rounded-tr-lg'],
          ['bottom-3 left-3 border-b-2 border-l-2 rounded-bl-lg'],['bottom-3 right-3 border-b-2 border-r-2 rounded-br-lg']].map(([cls], i) => (
          <div key={i} className={`absolute w-6 h-6 border-[#A8C4AA] ${cls}`} />
        ))}
      </div>

      {/* Controls */}
      <div className="mt-6">
        {preview ? (
          <div className="flex gap-3">
            <button onClick={handleRetake} className="flex-1 py-4 rounded-2xl border border-[#C5D4C5] text-[#3A3A3C] font-medium hover:bg-[#E8EEE8] transition-colors">↺ Retake</button>
            <button onClick={handleConfirm} className="flex-1 py-4 rounded-2xl bg-[#7C9A7E] text-white font-medium hover:bg-[#4E6E50] transition-colors shadow-[0_4px_16px_rgba(124,154,126,0.4)]">Analyse →</button>
          </div>
        ) : (
          <div className="flex items-center justify-between px-4">
            <button onClick={switchCamera} className="w-12 h-12 rounded-full bg-white border border-[#E8EEE8] flex items-center justify-center text-[#3A3A3C] hover:bg-[#E8EEE8] transition-colors" title="Switch camera">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M1 4v6h6"/><path d="M23 20v-6h-6"/><path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"/></svg>
            </button>
            <button onClick={handleCapture} disabled={countdown !== null} className="relative w-20 h-20 rounded-full flex items-center justify-center transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed">
              <div className="absolute inset-0 rounded-full border-4 border-[#7C9A7E]" />
              <div className="w-14 h-14 rounded-full bg-[#7C9A7E] hover:bg-[#4E6E50] transition-colors shadow-glow" />
            </button>
            <div className="w-12" />
          </div>
        )}
        {!preview && <p className="text-center text-sm text-[#718096] mt-4">Position your face in the oval, then tap capture</p>}
      </div>
      <canvas ref={canvasRef} className="camera-canvas" />
    </div>
  )
}

function CameraLoading() {
  return (
    <div className="w-full max-w-sm mx-auto aspect-[3/4] rounded-3xl bg-[#1C1C1E] flex flex-col items-center justify-center gap-4">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-full border-2 border-[#7C9A7E]/30" />
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#7C9A7E] animate-spin" />
      </div>
      <p className="text-[#A8C4AA] text-sm font-medium">Accessing camera…</p>
    </div>
  )
}

function CameraError({ message, onRetry }) {
  return (
    <div className="w-full max-w-sm mx-auto aspect-[3/4] rounded-3xl bg-[#1C1C1E] flex flex-col items-center justify-center gap-6 p-8 text-center">
      <div className="w-16 h-16 rounded-full bg-[#C45A5A]/20 flex items-center justify-center text-3xl">📷</div>
      <div>
        <p className="text-white font-medium mb-2">Camera unavailable</p>
        <p className="text-[#718096] text-sm leading-relaxed">{message || 'Please allow camera access to continue.'}</p>
      </div>
      <button onClick={onRetry} className="px-6 py-3 rounded-2xl bg-[#7C9A7E] text-white text-sm font-medium hover:bg-[#4E6E50] transition-colors">Try Again</button>
    </div>
  )
}
