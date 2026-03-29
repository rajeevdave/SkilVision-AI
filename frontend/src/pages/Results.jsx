import { useLocation, useNavigate, Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import SkinScoreGauge from '../components/SkinScoreGauge'
import ConditionBadges from '../components/ConditionBadges'
import RecommendationsPanel from '../components/RecommendationsPanel'
import SignalMetrics from '../components/SignalMetrics'

export default function Results() {
  const location=useLocation(), navigate=useNavigate()
  const [activeSection, setActiveSection]=useState('overview')
  const result=location.state?.result||JSON.parse(sessionStorage.getItem('sv_last_result')||'null')
  const capturedUrl=location.state?.capturedUrl||null

  useEffect(()=>{if(!result)navigate('/analyze',{replace:true})},[result,navigate])
  if(!result)return null

  const {skin_score=0,skin_type='normal',issues=[],recommendations,signals={}}=result

  return (
    <div style={{minHeight:'100dvh',background:'#FAF6F2',display:'flex',flexDirection:'column'}}>
      <header style={{padding:'32px 24px 0',flexShrink:0,background:'#FAF6F2',position:'sticky',top:0,zIndex:10,borderBottom:'1px solid rgba(232,205,191,0.4)'}}>
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:'16px'}}>
          <Link to="/" style={{width:'36px',height:'36px',borderRadius:'50%',background:'#F4E8E0',border:'1px solid #E8CDBF',display:'flex',alignItems:'center',justifyContent:'center',color:'#8C7B70',textDecoration:'none',fontSize:'16px'}}>←</Link>
          <div style={{textAlign:'center'}}>
            <p style={{fontFamily:'"Cormorant Garamond",Georgia,serif',fontSize:'20px',color:'#1C1410'}}>Skin Report</p>
            <p style={{fontSize:'11px',fontFamily:'monospace',color:'#8C7B70'}}>{new Date().toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})}</p>
          </div>
          <button onClick={()=>navigate('/analyze')} style={{fontSize:'11px',fontFamily:'monospace',color:'#4A6B45',border:'1px solid rgba(143,175,138,0.3)',padding:'6px 14px',borderRadius:'99px',background:'none',cursor:'pointer'}}>Rescan</button>
        </div>
        <div style={{display:'flex',gap:'4px',padding:'4px',background:'#F4E8E0',borderRadius:'14px',marginBottom:'1px'}}>
          {[{key:'overview',label:'Overview'},{key:'recommendations',label:'Routine'},{key:'signals',label:'Details'}].map(s=>(
            <button key={s.key} onClick={()=>setActiveSection(s.key)}
              style={{flex:1,padding:'8px',fontSize:'12px',fontWeight:500,borderRadius:'10px',border:'none',cursor:'pointer',
                background:activeSection===s.key?'white':'transparent',color:activeSection===s.key?'#1C1410':'#8C7B70',
                boxShadow:activeSection===s.key?'0 1px 8px rgba(140,123,112,0.12)':'none',transition:'all 0.2s'}}>
              {s.label}
            </button>
          ))}
        </div>
      </header>

      <main style={{flex:1,overflowY:'auto',padding:'24px 24px 40px'}}>
        {activeSection==='overview'&&(
          <div className="stagger flex flex-col gap-5">
            <div style={{display:'flex',alignItems:'center',gap:'16px',background:'white',borderRadius:'24px',padding:'20px',border:'1px solid rgba(232,205,191,0.5)',boxShadow:'0 2px 16px rgba(140,123,112,0.1)'}}>
              {capturedUrl?(
                <div style={{width:'72px',height:'72px',borderRadius:'16px',overflow:'hidden',flexShrink:0,border:'1px solid #E8CDBF'}}><img src={capturedUrl} alt="Your skin" style={{width:'100%',height:'100%',objectFit:'cover'}}/></div>
              ):(
                <div style={{width:'72px',height:'72px',borderRadius:'16px',background:'#F4E8E0',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,border:'1px solid #E8CDBF',fontSize:'28px'}}>🧴</div>
              )}
              <div>
                <p style={{fontSize:'11px',fontFamily:'monospace',color:'#8C7B70',textTransform:'uppercase',letterSpacing:'0.1em',marginBottom:'4px'}}>Analysis ID</p>
                <p style={{fontSize:'11px',fontFamily:'monospace',color:'rgba(140,123,112,0.6)',marginBottom:'8px'}}>{result.analysis_id?.slice(0,8)||'—'}</p>
                <div style={{display:'flex',alignItems:'center',gap:'6px'}}>
                  <div style={{width:'6px',height:'6px',borderRadius:'50%',background:'#8FAF8A'}}/>
                  <span style={{fontSize:'12px',color:'#4A6B45',fontWeight:500}}>Completed</span>
                </div>
              </div>
            </div>
            <div style={{background:'white',borderRadius:'24px',padding:'24px',border:'1px solid rgba(232,205,191,0.5)',boxShadow:'0 2px 16px rgba(140,123,112,0.1)',display:'flex',flexDirection:'column',alignItems:'center',gap:'8px'}}>
              <p style={{fontSize:'11px',fontFamily:'monospace',color:'#8C7B70',textTransform:'uppercase',letterSpacing:'0.15em',marginBottom:'8px'}}>Skin Health Score</p>
              <SkinScoreGauge score={Math.round(skin_score)}/>
            </div>
            <div style={{background:'white',borderRadius:'24px',padding:'20px',border:'1px solid rgba(232,205,191,0.5)',boxShadow:'0 2px 16px rgba(140,123,112,0.1)'}}>
              <ConditionBadges skinType={skin_type} issues={issues}/>
            </div>
            <button onClick={()=>setActiveSection('recommendations')}
              style={{width:'100%',padding:'16px',background:'#1C1410',color:'#FAF6F2',borderRadius:'16px',fontSize:'14px',fontWeight:500,border:'none',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',gap:'8px'}}>
              View My Skincare Routine →
            </button>
          </div>
        )}
        {activeSection==='recommendations'&&(
          <div className="stagger"><RecommendationsPanel recommendations={recommendations}/></div>
        )}
        {activeSection==='signals'&&(
          <div className="stagger flex flex-col gap-5">
            <div style={{background:'white',borderRadius:'24px',padding:'20px',border:'1px solid rgba(232,205,191,0.5)',boxShadow:'0 2px 16px rgba(140,123,112,0.1)'}}>
              <SignalMetrics signals={signals}/>
            </div>
            <details style={{borderRadius:'16px',background:'#F4E8E0',border:'1px solid rgba(232,205,191,0.4)',overflow:'hidden'}}>
              <summary style={{padding:'16px 20px',fontSize:'11px',fontFamily:'monospace',color:'#8C7B70',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'space-between',listStyle:'none'}}>
                <span>RAW SIGNAL DATA</span><span>▾</span>
              </summary>
              <pre style={{padding:'0 20px 16px',fontSize:'11px',fontFamily:'monospace',color:'rgba(140,123,112,0.7)',lineHeight:'1.6',overflow:'auto',whiteSpace:'pre-wrap',wordBreak:'break-all'}}>{JSON.stringify(signals,null,2)}</pre>
            </details>
            <button onClick={()=>navigate('/analyze')}
              style={{width:'100%',padding:'16px',background:'#F4E8E0',color:'#1C1410',borderRadius:'16px',fontSize:'14px',fontWeight:500,border:'1px solid #E8CDBF',cursor:'pointer'}}>
              📷 Scan Again
            </button>
          </div>
        )}
      </main>
    </div>
  )
}
