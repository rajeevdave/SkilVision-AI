import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import CameraView from '../components/CameraView'
import ImagePreview from '../components/ImagePreview'
import LoadingAnalysis from '../components/LoadingAnalysis'
import { useAnalysis } from '../hooks/useAnalysis'

export default function Analyze() {
  const navigate = useNavigate()
  const { analyze, status, progress, error, result } = useAnalysis()
  const [step, setStep] = useState('camera')
  const [capturedBlob, setCapturedBlob] = useState(null)
  const [capturedUrl, setCapturedUrl] = useState(null)

  useEffect(() => {
    if (status==='success'&&result) {
      sessionStorage.setItem('sv_last_result', JSON.stringify(result))
      navigate('/results', { state: { result, capturedUrl } })
    }
  }, [status, result, navigate, capturedUrl])

  useEffect(() => { return()=>{if(capturedUrl)URL.revokeObjectURL(capturedUrl)} }, [capturedUrl])

  const handleCapture = blob => {
    const url=URL.createObjectURL(blob)
    setCapturedBlob(blob); setCapturedUrl(url); setStep('preview')
  }
  const handleConfirm = async blob => { setStep('loading'); await analyze(blob) }
  const handleRetake = () => {
    if(capturedUrl)URL.revokeObjectURL(capturedUrl)
    setCapturedBlob(null); setCapturedUrl(null); setStep('camera')
  }

  const STEPS=['camera','preview','loading'], idx=STEPS.indexOf(step)

  return (
    <div style={{minHeight:'100dvh',background:'#FAF6F2',display:'flex',flexDirection:'column'}}>
      <header style={{display:'flex',alignItems:'center',gap:'16px',padding:'32px 24px 16px',flexShrink:0}}>
        {step!=='loading'&&(
          <button onClick={()=>step==='preview'?handleRetake():window.history.back()}
            style={{width:'36px',height:'36px',borderRadius:'50%',background:'#F4E8E0',border:'1px solid #E8CDBF',display:'flex',alignItems:'center',justifyContent:'center',color:'#8C7B70',cursor:'pointer',fontSize:'16px'}}>←</button>
        )}
        <div style={{flex:1}}>
          <p style={{fontFamily:'"Cormorant Garamond",Georgia,serif',fontSize:'20px',color:'#1C1410'}}>
            {step==='camera'?'Capture':step==='preview'?'Preview':'Analysing'}
          </p>
          <p style={{fontSize:'11px',color:'#8C7B70',fontFamily:'monospace'}}>Step {idx+1} of 3</p>
        </div>
        <div style={{display:'flex',gap:'6px'}}>
          {STEPS.map((s,i)=>(
            <div key={s} style={{borderRadius:'99px',background:i<=idx?'#8FAF8A':'#E8CDBF',height:'6px',width:i<=idx?'16px':'6px',transition:'all 0.3s'}}/>
          ))}
        </div>
      </header>
      <main style={{flex:1,overflowY:'auto',padding:'0 24px 32px'}}>
        {step==='camera'&&<CameraView onCapture={handleCapture}/>}
        {step==='preview'&&<ImagePreview blob={capturedBlob} onConfirm={handleConfirm} onRetake={handleRetake}/>}
        {step==='loading'&&<LoadingAnalysis progress={progress} capturedUrl={capturedUrl}/>}
      </main>
      {status==='error'&&error&&(
        <div style={{margin:'0 24px 24px',padding:'16px',borderRadius:'16px',background:'rgba(232,165,152,0.2)',border:'1px solid rgba(232,165,152,0.3)',display:'flex',alignItems:'flex-start',gap:'12px'}}>
          <span style={{fontSize:'20px',flexShrink:0}}>⚠️</span>
          <div>
            <p style={{fontSize:'13px',fontWeight:500,color:'#1C1410',marginBottom:'4px'}}>Analysis failed</p>
            <p style={{fontSize:'12px',color:'#8C7B70',marginBottom:'8px'}}>{error}</p>
            <button onClick={handleRetake} style={{fontSize:'12px',fontWeight:500,color:'#4A6B45',textDecoration:'underline',background:'none',border:'none',cursor:'pointer'}}>Try again with a new photo</button>
          </div>
        </div>
      )}
    </div>
  )
}
