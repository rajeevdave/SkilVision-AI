import { ISSUE_META } from '../utils/skinUtils'

export default function IssueChips({ issues = [] }) {
  if (!issues.length) {
    return (
      <div className="flex items-center gap-2 text-sm text-sage-600">
        <span className="text-lg">✨</span>
        <span>No major concerns detected</span>
      </div>
    )
  }
  return (
    <div className="flex flex-wrap gap-2">
      {issues.map((issue, i) => {
        const meta = ISSUE_META[issue] || { label: issue, emoji: '•', color: 'bg-stone-100 text-stone-700', border: 'border-stone-200' }
        return (
          <span
            key={issue}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium border ${meta.color} ${meta.border} anim-fade-up`}
            style={{ animationDelay: `${i * 0.07}s` }}
          >
            <span className="text-base leading-none">{meta.emoji}</span>
            {meta.label}
          </span>
        )
      })}
    </div>
  )
}
