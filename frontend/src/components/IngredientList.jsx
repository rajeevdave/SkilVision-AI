export default function IngredientList({ use = [], avoid = [] }) {
  return (
    <div className="grid sm:grid-cols-2 gap-5">
      {/* Use */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <span className="w-5 h-5 rounded-full bg-sage-100 flex items-center justify-center text-xs">✓</span>
          <span className="text-sm font-semibold text-sage-700">Use These</span>
        </div>
        <ul className="space-y-2">
          {use.map((ing, i) => (
            <li key={i} className={`flex items-center gap-2.5 text-sm text-sage-800 anim-fade-up`} style={{animationDelay:`${i*0.06}s`}}>
              <span className="w-1.5 h-1.5 rounded-full bg-sage-400 flex-shrink-0" />
              {ing}
            </li>
          ))}
        </ul>
      </div>
      {/* Avoid */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <span className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center text-xs">✕</span>
          <span className="text-sm font-semibold text-red-700">Avoid These</span>
        </div>
        <ul className="space-y-2">
          {avoid.map((ing, i) => (
            <li key={i} className={`flex items-center gap-2.5 text-sm text-sage-800 anim-fade-up`} style={{animationDelay:`${i*0.06}s`}}>
              <span className="w-1.5 h-1.5 rounded-full bg-red-400 flex-shrink-0" />
              {ing}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
