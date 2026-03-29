import { useNavigate } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'

const FEATURES = [
  { icon: '🔬', title: 'AI Skin Analysis',      desc: 'MediaPipe + OpenCV detects 10 skin conditions instantly' },
  { icon: '🧴', title: 'Personalised Routines', desc: 'Gemini AI builds your AM & PM routine from real signals'  },
  { icon: '📊', title: 'Health Score 0-100',     desc: 'Weighted score across hydration, texture & redness'     },
  { icon: '📷', title: 'Before & After',         desc: 'Compare analyses side-by-side to track improvement'     },
]

const STATS = [
  { value: '10',  label: 'Signals measured' },
  { value: '<5s', label: 'Analysis time'    },
  { value: 'AI',  label: 'Gemini powered'   },
]

export default function HomePage() {
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <div className="min-h-screen bg-ivory overflow-x-hidden">

      {/* ── Nav ── */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 px-6 ${
        scrolled ? 'py-3 bg-warm-white/95 backdrop-blur shadow-sm border-b border-sand' : 'py-5 bg-transparent'
      }`}>
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-flame flex items-center justify-center shadow-warm">
              <span className="text-white text-sm font-bold font-display">S</span>
            </div>
            <span className="font-display text-xl font-bold text-charcoal">
              SkinVision <span className="text-flame">AI</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-smoke text-sm font-medium hover:text-flame transition-colors">Features</a>
            <button onClick={() => navigate('/progress')} className="text-smoke text-sm font-medium hover:text-flame transition-colors">History</button>
          </div>
          <button onClick={() => navigate('/analyze')} className="btn-flame text-sm py-2.5 px-5">
            Analyse My Skin →
          </button>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-24 pb-16 overflow-hidden">
        {/* Warm background blobs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-20 right-10 w-96 h-96 rounded-full opacity-20 anim-float"
            style={{background:'radial-gradient(circle, #F0A500 0%, transparent 70%)'}} />
          <div className="absolute bottom-20 left-10 w-80 h-80 rounded-full opacity-15 anim-float"
            style={{background:'radial-gradient(circle, #E8531A 0%, transparent 70%)', animationDelay:'1.5s'}} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-8"
            style={{background:'radial-gradient(circle, #EDD9BF 0%, transparent 65%)'}} />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold/40 bg-gold/10 text-brown text-xs font-semibold tracking-widest uppercase mb-8 anim-fade-up">
            <span className="w-1.5 h-1.5 rounded-full bg-gold anim-pulse" />
            Powered by Gemini AI + MediaPipe CV
          </div>

          {/* Headline */}
          <h1 className="font-display text-6xl md:text-8xl font-bold text-charcoal leading-[1.0] mb-6 anim-fade-up d-100">
            Skin that
            <span className="block italic text-flame"> glows,</span>
            <span className="text-5xl md:text-7xl font-normal text-smoke">understood.</span>
          </h1>

          <p className="font-body text-smoke text-lg md:text-xl leading-relaxed max-w-xl mx-auto mb-10 anim-fade-up d-200" style={{fontWeight:400}}>
            Point your camera. Get an instant AI-powered skin analysis with a personalised routine built just for you.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14 anim-fade-up d-300">
            <button onClick={() => navigate('/analyze')} className="btn-flame w-full sm:w-auto text-base px-10 py-4">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                <circle cx="12" cy="13" r="4"/>
              </svg>
              Start Free Analysis
            </button>
            <button onClick={() => navigate('/progress')} className="btn-outline w-full sm:w-auto text-base px-10 py-4">
              View History
            </button>
          </div>

          {/* Stats */}
          <div className="flex items-center justify-center gap-10 anim-fade-up d-400">
            {STATS.map(s => (
              <div key={s.label} className="text-center">
                <div className="font-display text-4xl font-bold text-flame mb-1">{s.value}</div>
                <div className="font-body text-xs text-tan uppercase tracking-widest font-semibold">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="py-24 px-6 bg-cream">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="font-body text-xs text-flame uppercase tracking-widest font-bold mb-3">What You Get</p>
            <h2 className="font-display text-5xl font-bold text-charcoal">Everything your skin needs</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURES.map((f, i) => (
              <div key={f.title} className="card p-6 hover:-translate-y-2 transition-all duration-300 hover:shadow-warm anim-fade-up"
                style={{animationDelay: i * .08 + 's'}}>
                <div className="w-12 h-12 rounded-2xl bg-flame/10 flex items-center justify-center text-2xl mb-4">{f.icon}</div>
                <h3 className="font-display text-lg font-bold text-charcoal mb-2">{f.title}</h3>
                <p className="font-body text-sm text-smoke leading-relaxed" style={{fontWeight:400}}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="card-flame p-14 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-20"
              style={{backgroundImage:'radial-gradient(circle at 80% 20%, #FFD166 0%, transparent 50%)'}} />
            <h2 className="relative font-display text-4xl md:text-5xl font-bold text-white mb-4">
              Ready to glow?
            </h2>
            <p className="relative font-body text-white/80 text-lg mb-8" style={{fontWeight:400}}>
              No sign-up. No downloads. Your analysis in under 5 seconds.
            </p>
            <button onClick={() => navigate('/analyze')} className="btn-gold text-base px-10 py-4">
              Start Free Analysis
            </button>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="py-8 px-6 border-t border-sand text-center">
        <span className="font-display text-lg font-bold text-charcoal">SkinVision <span className="text-flame">AI</span></span>
        <p className="font-body text-xs text-tan mt-2">For informational purposes only · No data stored without consent</p>
      </footer>
    </div>
  )
}
