import { scoreColor } from '../utils/skinUtils'

export default function ScoreRing({ score, size = 140 }) {
  const r   = 54
  const cx  = size / 2
  const cy  = size / 2
  const circ = 2 * Math.PI * r   // 339.3
  const dash  = circ * (1 - score / 100)
  const { stroke, text, label } = scoreColor(score)

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="overflow-visible">
          {/* Track */}
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="#e6ede6" strokeWidth="10" />
          {/* Filled arc */}
          <circle
            cx={cx} cy={cy} r={r}
            fill="none"
            stroke={stroke}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={circ}
            style={{ '--dash': dash }}
            className="score-ring"
          />
        </svg>
        {/* Score number */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`font-display text-3xl leading-none ${text}`}>{score}</span>
          <span className="text-[10px] text-stone-400 font-medium tracking-wide uppercase mt-0.5">/100</span>
        </div>
      </div>
      <span className={`text-sm font-semibold ${text}`}>{label}</span>
    </div>
  )
}
