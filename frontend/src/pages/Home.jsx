import { useNavigate } from 'react-router-dom'
const FEATURES=[
  {icon:'👁',title:'Face Detection',desc:'MediaPipe precision mapping'},
  {icon:'🔬',title:'Deep Analysis',desc:'Texture, tone & hydration'},
  {icon:'📊',title:'Health Score',desc:'Weighted 0–100 skin index'},
  {icon:'✦',title:'Smart Routines',desc:'Personalised morning & night'},
]
const CONDITIONS=['Oily','Dry','Normal','Combination','Acne','Redness','Dark Circles','Wrinkles','Pigmentation','Large Pores']
export default function Home() {
  const navigate = useNavigate()
  return (
    <div style={{minHeight:'100dvh',background:'linear-gradient(135deg,#FAF6F2 0%,#F4E8E0 50%,#E8CDBF 100%)'}}>
      <header style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'32px 24px 16px'}}>
        <div style={{display:'flex',alignItems:'center',gap:'8px'}}>
          <div style={{width:'28px',height:'28px',borderRadius:'50%',background:'#8FAF8A',display:'flex',alignItems:'center',justifyContent:'center'}}>
            <span style={{color:'#FAF6F2',fontSize:'12px'}}>✦</span>
          </div>
          <span style={{fontFamily:'"Cormorant Garamond",Georgia,serif',fontSize:'22px',color:'#1C1410',letterSpacing:'0.05em'}}>SkinVision</span>
        </div>
        <span style={{fontSize:'11px',fontFamily:'monospace',color:'#8C7B70',padding:'6px 12px',borderRadius:'99px',background:'rgba(255,255,255,0.6)',border:'1px solid #E8CDBF'}}>AI</span>
      </header>
      <main style={{padding:'0 24px 64px'}} className="stagger">
        <div style={{paddingTop:'40px',paddingBottom:'32px',textAlign:'center'}}>
          <div style={{display:'inline-flex',alignItems:'center',gap:'8px',padding:'6px 16px',borderRadius:'99px',background:'rgba(255,255,255,0.7)',border:'1px solid #E8CDBF',marginBottom:'24px'}}>
            <span style={{width:'6px',height:'6px',borderRadius:'50%',background:'#8FAF8A',display:'inline-block',animation:'pulse 2s infinite'}}/>
            <span style={{fontSize:'11px',fontFamily:'monospace',color:'#8C7B70'}}>Powered by MediaPipe + OpenCV</span>
          </div>
          <h1 style={{fontFamily:'"Cormorant Garamond",Georgia,serif',fontSize:'52px',color:'#1C1410',fontWeight:300,lineHeight:1.1,marginBottom:'16px'}}>
            Read your<br/><em style={{fontStyle:'normal',color:'#8C7B70'}}>skin's story</em>
          </h1>
          <p style={{color:'#8C7B70',fontSize:'15px',maxWidth:'280px',margin:'0 auto',lineHeight:'1.7'}}>
            Advanced AI skin analysis from your browser — no app, no signup, no waiting.
          </p>
        </div>
        <div style={{marginBottom:'40px'}}>
          <button onClick={()=>navigate('/analyze')}
            style={{width:'100%',padding:'18px',background:'#1C1410',color:'#FAF6F2',borderRadius:'16px',fontSize:'15px',fontWeight:500,border:'none',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',gap:'12px',boxShadow:'0 8px 32px rgba(28,20,16,0.25)',marginBottom:'8px'}}>
            <span style={{fontSize:'20px'}}>📷</span> Analyse My Skin
          </button>
          <p style={{textAlign:'center',fontSize:'11px',color:'rgba(140,123,112,0.6)',fontFamily:'monospace'}}>Camera access required · Images never stored without consent</p>
        </div>
        <div style={{marginBottom:'40px'}}>
          <p style={{fontSize:'11px',fontFamily:'monospace',color:'#8C7B70',textTransform:'uppercase',letterSpacing:'0.15em',textAlign:'center',marginBottom:'16px'}}>Detects</p>
          <div style={{display:'flex',flexWrap:'wrap',justifyContent:'center',gap:'8px'}}>
            {CONDITIONS.map(c=>(
              <span key={c} style={{padding:'7px 14px',background:'rgba(255,255,255,0.7)',color:'#8C7B70',fontSize:'12px',borderRadius:'8px',border:'1px solid #E8CDBF'}}>{c}</span>
            ))}
          </div>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'12px',marginBottom:'32px'}}>
          {FEATURES.map(f=>(
            <div key={f.title} style={{background:'rgba(255,255,255,0.7)',borderRadius:'20px',padding:'16px',border:'1px solid rgba(232,205,191,0.5)'}}>
              <span style={{fontSize:'24px',display:'block',marginBottom:'8px'}}>{f.icon}</span>
              <p style={{fontWeight:500,color:'#1C1410',fontSize:'13px',marginBottom:'4px'}}>{f.title}</p>
              <p style={{fontSize:'12px',color:'#8C7B70',lineHeight:'1.5'}}>{f.desc}</p>
            </div>
          ))}
        </div>
        <div style={{padding:'16px',borderRadius:'16px',background:'rgba(255,255,255,0.5)',border:'1px solid rgba(232,205,191,0.4)',textAlign:'center'}}>
          <p style={{fontSize:'12px',color:'#8C7B70',lineHeight:'1.7'}}>🔒 Your images are processed in real-time and never permanently stored unless you explicitly consent.</p>
        </div>
      </main>
    </div>
  )
}
