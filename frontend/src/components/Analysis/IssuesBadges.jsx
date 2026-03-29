import { ISSUE_META } from '../../utils/helpers'

const SEV = {
  high:   { bg: 'rgba(196,90,90,0.1)',   border: 'rgba(196,90,90,0.3)',   text: '#C45A5A' },
  medium: { bg: 'rgba(200,160,74,0.1)',  border: 'rgba(200,160,74,0.3)',  text: '#B8893A' },
  low:    { bg: 'rgba(124,154,126,0.1)', border: 'rgba(124,154,126,0.3)', text: '#4E6E50' },
}

export default function IssuesBadges({ issues = [] }) {
  if (issues.length === 0) return (
    <div className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-[#F0F7F0] border border-[#A8C4AA]/40">
      <span className="text-lg">✨</span>
      <span className="text-sm font-medium text-[#4E6E50]">No significant issues detected</span>
    </div>
  )
  return (
    <div className="flex flex-wrap gap-2">
      {issues.map(issue => {
        const meta  = ISSUE_META[issue] || { label: issue, icon: '•', severity: 'low' }
        const style = SEV[meta.severity]
        return (
          <div key={issue} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-sm font-medium"
            style={{ background: style.bg, borderColor: style.border, color: style.text }}>
            <span>{meta.icon}</span>{meta.label}
          </div>
        )
      })}
    </div>
  )
}
