import { SKIN_TYPE_META } from '../utils/skinUtils'

export default function SkinTypeCard({ skinType }) {
  const meta = SKIN_TYPE_META[skinType] || { label: skinType, desc: '', color: 'text-sage-700', bg: 'bg-sage-50' }
  return (
    <div className={`flex items-center gap-3 px-4 py-3 rounded-2xl ${meta.bg} anim-scale-in`}>
      <div className={`flex-shrink-0 w-10 h-10 rounded-full bg-white/80 flex items-center justify-center text-xl shadow-sm`}>
        🧬
      </div>
      <div>
        <p className="text-xs text-stone-500 font-medium uppercase tracking-wider">Skin Type</p>
        <p className={`text-base font-semibold ${meta.color}`}>{meta.label}</p>
        <p className="text-xs text-stone-500 leading-snug">{meta.desc}</p>
      </div>
    </div>
  )
}
