/**
 * ShareCard - captures the results panel as a branded image/PDF.
 * npm install html2canvas jspdf
 */
import { useRef, useState } from 'react'
import { scoreGrade } from '../../utils/helpers'

export default function ShareCard({ result, imageDataUrl }) {
  const cardRef  = useRef(null)
  const [saving, setSaving] = useState(false)
  const [done,   setDone]   = useState(false)

  if (!result) return null
  const { grade, color } = scoreGrade(result.skin_score)

  const captureAndSave = async (format = 'image') => {
    setSaving(true)
    try {
      const html2canvas = (await import('html2canvas')).default
      const canvas = await html2canvas(cardRef.current, {
        scale: 2, useCORS: true, backgroundColor: '#F5F0E8', logging: false,
      })
      if (format === 'pdf') {
        const { jsPDF } = await import('jspdf')
        const pdf  = new jsPDF({ orientation: 'portrait', unit: 'px', format: 'a4' })
        const imgW = pdf.internal.pageSize.getWidth()
        const imgH = (canvas.height / canvas.width) * imgW
        pdf.addImage(canvas.toDataURL('image/jpeg', 0.95), 'JPEG', 0, 0, imgW, imgH)
        pdf.save(`SkinVision-Report-${new Date().toISOString().slice(0,10)}.pdf`)
      } else {
        const link    = document.createElement('a')
        link.download = `SkinVision-Report-${new Date().toISOString().slice(0,10)}.png`
        link.href     = canvas.toDataURL('image/png')
        link.click()
      }
      setDone(true)
      setTimeout(() => setDone(false), 3000)
    } catch (err) {
      console.error('Share failed:', err)
      alert('Could not generate report. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-4">
      <div ref={cardRef} className="rounded-3xl overflow-hidden"
        style={{background:'var(--cream)', border:'1px solid var(--parchment)', padding:'32px'}}>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-medium"
              style={{background:'var(--moss)'}}>S</div>
            <span style={{fontFamily:'var(--font-display)', fontSize:'18px', color:'var(--moss)'}}>
              SkinVision <em style={{fontStyle:'italic', color:'var(--fern)'}}>AI</em>
            </span>
          </div>
          <span style={{fontFamily:'var(--font-body)', fontSize:'11px', color:'var(--clay)', letterSpacing:'.1em', textTransform:'uppercase'}}>
            Skin Health Report
          </span>
        </div>
        <div className="flex gap-6 mb-6">
          {imageDataUrl && (
            <div style={{width:'80px', height:'80px', borderRadius:'50%', overflow:'hidden', flexShrink:0}}>
              <img src={imageDataUrl} alt="Scan"
                style={{width:'100%', height:'100%', objectFit:'cover', transform:'scaleX(-1)'}} />
            </div>
          )}
          <div>
            <div style={{fontFamily:'var(--font-display)', fontSize:'56px', color:'var(--moss)', lineHeight:1}}>
              {Math.round(result.skin_score)}
            </div>
            <div style={{fontFamily:'var(--font-body)', fontSize:'11px', color:'var(--clay)', marginBottom:'4px'}}>out of 100</div>
            <div style={{display:'inline-block', padding:'4px 12px', borderRadius:'100px',
              fontSize:'11px', fontWeight:600, letterSpacing:'.06em', textTransform:'uppercase',
              background: color + '18', color, border:`1px solid ${color}30`}}>
              {grade}
            </div>
          </div>
        </div>
        <div className="flex gap-3 mb-6 flex-wrap">
          <div style={{padding:'6px 14px', borderRadius:'100px', fontSize:'12px', fontWeight:500,
            background:'rgba(92,122,93,.1)', color:'var(--fern)', border:'1px solid rgba(92,122,93,.2)'}}>
            {result.skin_type?.charAt(0).toUpperCase() + result.skin_type?.slice(1)} Skin
          </div>
          {(result.issues || []).slice(0, 4).map(issue => (
            <div key={issue} style={{padding:'6px 14px', borderRadius:'100px', fontSize:'12px', fontWeight:500,
              background:'rgba(160,133,106,.08)', color:'var(--clay)', border:'1px solid rgba(160,133,106,.2)'}}>
              {issue.replace(/_/g,' ').replace(/\b\w/g, c => c.toUpperCase())}
            </div>
          ))}
        </div>
        <div style={{marginBottom:'24px'}}>
          {[
            ['Hydration',  result.signals?.hydration_estimate,  true ],
            ['Clarity',    result.signals?.acne_density,        false],
            ['Texture',    result.signals?.texture_uniformity,  true ],
            ['Redness',    result.signals?.redness_score,       false],
          ].filter(([,v]) => v !== undefined).map(([label, val, higherBetter]) => {
            const pct  = Math.round((higherBetter ? val : 1 - val) * 100)
            const good = pct >= 60
            const clr  = good ? 'var(--fern)' : pct >= 40 ? 'var(--gold)' : 'var(--blush)'
            return (
              <div key={label} style={{marginBottom:'10px'}}>
                <div style={{display:'flex', justifyContent:'space-between', marginBottom:'4px'}}>
                  <span style={{fontFamily:'var(--font-body)', fontSize:'12px', color:'var(--moss)', fontWeight:500}}>{label}</span>
                  <span style={{fontFamily:'var(--font-body)', fontSize:'11px', color:clr, fontWeight:600}}>{pct}%</span>
                </div>
                <div style={{height:'4px', borderRadius:'2px', background:'var(--parchment)', overflow:'hidden'}}>
                  <div style={{height:'100%', width:`${pct}%`, background:clr, borderRadius:'2px'}} />
                </div>
              </div>
            )
          })}
        </div>
        <div style={{paddingTop:'16px', borderTop:'1px solid var(--parchment)',
          display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <span style={{fontFamily:'var(--font-body)', fontSize:'10px', color:'var(--sand)', letterSpacing:'.06em'}}>
            skinvision.ai
          </span>
          <span style={{fontFamily:'var(--font-body)', fontSize:'10px', color:'var(--sand)'}}>
            {new Date().toLocaleDateString('en-US', {month:'short', day:'numeric', year:'numeric'})}
          </span>
        </div>
      </div>
      <div className="flex gap-3">
        <button onClick={() => captureAndSave('image')} disabled={saving}
          className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl font-body text-xs font-medium uppercase tracking-widest"
          style={{background:'var(--moss)', color:'var(--cream)', opacity: saving ? .6 : 1}}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          {done ? 'Saved!' : saving ? 'Saving...' : 'Save Image'}
        </button>
        <button onClick={() => captureAndSave('pdf')} disabled={saving}
          className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl font-body text-xs font-medium uppercase tracking-widest"
          style={{border:'1px solid var(--mist)', color:'var(--moss)', opacity: saving ? .6 : 1}}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>
          </svg>
          Export PDF
        </button>
      </div>
    </div>
  )
}
