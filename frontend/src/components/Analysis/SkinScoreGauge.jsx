import { scoreGrade, scoreToDash } from '../../utils/helpers'

export default function SkinScoreGauge({ score = 0 }) {
  const { grade, color } = scoreGrade(score)
  const dash             = scoreToDash(score)
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-44 h-44">
        <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
          <circle cx="60" cy="60" r="54" className="score-ring-track" />
          <circle cx="60" cy="60" r="54" className="score-ring-fill" stroke={color} style={{ '--dash': dash }} />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-4xl font-bold text-[#1C1C1E]">{Math.round(score)}</span>
          <span className="text-xs font-medium text-[#718096] mt-0.5">out of 100</span>
        </div>
      </div>
      <div className="mt-3 px-4 py-1.5 rounded-full text-sm font-semibold" style={{ color, background: color + '18' }}>{grade}</div>
    </div>
  )
}
