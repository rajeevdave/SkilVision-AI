import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const { pathname } = useLocation()
  const links = [
    { to: '/',         label: 'Home' },
    { to: '/analyze',  label: 'Analyse' },
    { to: '/progress', label: 'Progress' },
  ]
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/40">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="w-7 h-7 rounded-full bg-sage-600 flex items-center justify-center text-white text-xs font-bold group-hover:bg-sage-700 transition-colors">S</span>
          <span className="font-display text-sage-900 text-lg hidden sm:block">SkinVision AI</span>
        </Link>
        <div className="flex items-center gap-1">
          {links.map(({ to, label }) => (
            <Link key={to} to={to} className={
              `px-3 py-1.5 rounded-lg text-sm font-medium transition-all ` +
              (pathname === to
                ? 'bg-sage-900 text-cream-DEFAULT'
                : 'text-sage-700 hover:bg-sage-100')
            }>{label}</Link>
          ))}
        </div>
      </div>
    </nav>
  )
}
