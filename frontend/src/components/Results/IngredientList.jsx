export default function IngredientList({ use = [], avoid = [] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className="rounded-3xl bg-[#F0F7F0] border border-[#A8C4AA]/40 p-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-6 h-6 rounded-full bg-[#7C9A7E] flex items-center justify-center">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <span className="font-display font-semibold text-[#1C1C1E]">Recommended</span>
        </div>
        {use.map((ing, i) => (
          <div key={i} className="flex items-center gap-2 text-sm text-[#3A3A3C] py-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7C9A7E] flex-shrink-0" />{ing}
          </div>
        ))}
      </div>
      <div className="rounded-3xl bg-[#FEF2F0] border border-[#F2A896]/40 p-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-6 h-6 rounded-full bg-[#E8816A] flex items-center justify-center">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </div>
          <span className="font-display font-semibold text-[#1C1C1E]">Avoid</span>
        </div>
        {avoid.map((ing, i) => (
          <div key={i} className="flex items-center gap-2 text-sm text-[#3A3A3C] py-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E8816A] flex-shrink-0" />{ing}
          </div>
        ))}
      </div>
    </div>
  )
}
