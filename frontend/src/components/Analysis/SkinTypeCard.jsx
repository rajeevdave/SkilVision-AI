import { SKIN_TYPE_META } from '../../utils/helpers'

export default function SkinTypeCard({ skinType }) {
  const meta = SKIN_TYPE_META[skinType] || { label: skinType, color: '#7C9A7E', desc: 'Detected skin type' }
  return (
    <div className="rounded-3xl p-6 border" style={{ background: meta.color + '10', borderColor: meta.color + '30' }}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="text-xs font-medium text-[#718096] uppercase tracking-widest mb-1">Skin Type</p>
          <h3 className="font-display text-2xl font-bold" style={{ color: meta.color }}>{meta.label}</h3>
        </div>
        <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-lg font-bold text-white" style={{ background: meta.color }}>
          {meta.label[0]}
        </div>
      </div>
      <p className="text-sm text-[#3A3A3C] leading-relaxed">{meta.desc}</p>
    </div>
  )
}
