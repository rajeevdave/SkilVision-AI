import { useRef, useState, useEffect, useCallback } from 'react'
import { scoreGrade } from '../../utils/helpers'

export default function BeforeAfterSlider({ before, after }) {
  const containerRef = useRef(null)
  const [position, setPosition] = useState(50)
  const [dragging, setDragging] = useState(false)

  const getPosition = useCallback((clientX) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return 50
    return Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100))
  }, [])

  useEffect(() => {
    const onMove  = (e) => { if (dragging) setPosition(getPosition(e.clientX)) }
    const onUp    = () => setDragging(false)
    const onTouch = (e) => { if (dragging) { e.preventDefault(); setPosition(getPosition(e.touches[0].clientX)) } }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup',   onUp)
    window.addEventListener('touchmove', onTouch, { passive: false })
    window.addEventListener('touchend',  onUp)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup',   onUp)
      window.removeEventListener('touchmove', onTouch)
      window.removeEventListener('touchend',  onUp)
    }
  }, [dragging, getPosition])

  if (!before || !after) return null
  const beforeGrade = scoreGrade(before.score || 0)
  const afterGrade  = scoreGrade(after.score  || 0)
  const delta       = (after.score || 0) - (before.score || 0)
  const improved    = delta > 0

  return (
    <div className="card p-6 space-y-4">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-display text-xl text-moss">Progress Comparison</h3>
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium font-body"
          style={{background: improved ? 'rgba(92,122,93,.1)' : 'rgba(196,132,106,.1)',
                  color: improved ? 'var(--fern)' : 'var(--blush)'}}>
          {improved ? '+' : ''}{delta.toFixed(1)} pts
        </div>
      </div>

      <div ref={containerRef}
        className="relative rounded-2xl overflow-hidden select-none"
        style={{height:'260px', background:'var(--parchment)', cursor: dragging ? 'grabbing' : 'grab'}}
        onMouseDown={(e) => { setDragging(true); setPosition(getPosition(e.clientX)) }}
        onTouchStart={(e) => { setDragging(true); setPosition(getPosition(e.touches[0].clientX)) }}>

        {/* After (underneath, full width) */}
        <div className="absolute inset-0 flex items-center justify-center"
          style={{background: improved ? 'rgba(92,122,93,.08)' : 'var(--parchment)'}}>
          {after.imageUrl
            ? <img src={after.imageUrl} alt="After" className="w-full h-full object-cover" style={{transform:'scaleX(-1)'}} />
            : <ScoreBlock score={after.score} grade={afterGrade} />}
          <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full font-body text-xs font-medium"
            style={{background:'rgba(26,46,26,.7)', color:'var(--cream)'}}>
            Now {Math.round(after.score)}
          </div>
        </div>

        {/* Before (clipped left) */}
        <div className="absolute inset-0 overflow-hidden" style={{width:`${position}%`}}>
          <div className="w-full h-full flex items-center justify-center absolute inset-0"
            style={{width: containerRef.current ? containerRef.current.offsetWidth + 'px' : '100%',
                    background:'var(--parchment)'}}>
            {before.imageUrl
              ? <img src={before.imageUrl} alt="Before" className="w-full h-full object-cover" style={{transform:'scaleX(-1)'}} />
              : <ScoreBlock score={before.score} grade={beforeGrade} muted />}
          </div>
          <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full font-body text-xs font-medium"
            style={{background:'rgba(26,46,26,.7)', color:'var(--cream)'}}>
            Before {Math.round(before.score)}
          </div>
        </div>

        {/* Divider + handle */}
        <div className="absolute top-0 bottom-0 w-0.5 pointer-events-none z-10"
          style={{left:`${position}%`, background:'white', boxShadow:'0 0 8px rgba(0,0,0,.3)'}}>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center"
            style={{boxShadow:'0 2px 16px rgba(0,0,0,.2)'}}>
            <span className="font-body text-moss text-sm">⇔</span>
          </div>
        </div>

        <div className="absolute top-3 left-3 px-2 py-1 rounded-lg font-body text-xs font-medium"
          style={{background:'rgba(255,255,255,.85)', color:'var(--clay)'}}>Before</div>
        <div className="absolute top-3 right-3 px-2 py-1 rounded-lg font-body text-xs font-medium"
          style={{background:'rgba(255,255,255,.85)', color:'var(--fern)'}}>After</div>
      </div>

      <div className="flex items-center gap-4">
        <ScoreBar score={before.score} grade={beforeGrade} label="Before" />
        <span className="font-display text-moss">→</span>
        <ScoreBar score={after.score} grade={afterGrade} label="After" />
      </div>
    </div>
  )
}

function ScoreBlock({ score, grade, muted }) {
  return (
    <div className="flex flex-col items-center gap-2"
      style={{opacity: muted ? .6 : 1}}>
      <span className="font-display text-5xl" style={{color: grade.color}}>{Math.round(score)}</span>
      <span className="font-body text-xs font-medium" style={{color: grade.color}}>{grade.grade}</span>
    </div>
  )
}

function ScoreBar({ score, grade, label }) {
  return (
    <div className="flex-1">
      <div className="flex justify-between font-body text-xs mb-1.5" style={{color:'var(--clay)'}}>
        <span>{label}</span>
        <span style={{color: grade.color, fontWeight:600}}>{Math.round(score)}/100</span>
      </div>
      <div className="h-2 rounded-full overflow-hidden" style={{background:'var(--parchment)'}}>
        <div className="h-full rounded-full" style={{width:`${score}%`, background: grade.color}} />
      </div>
    </div>
  )
}
