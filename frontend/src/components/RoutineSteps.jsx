export default function RoutineSteps({ steps = [], icon }) {
  return (
    <ol className="space-y-2.5">
      {steps.map((step, i) => (
        <li
          key={i}
          className={`flex items-start gap-3 anim-fade-up`}
          style={{ animationDelay: `${i * 0.08}s` }}
        >
          <span className="flex-shrink-0 w-7 h-7 rounded-full bg-sage-100 text-sage-700 text-xs font-bold flex items-center justify-center mt-0.5">
            {i + 1}
          </span>
          <span className="text-sm text-sage-800 leading-relaxed pt-1">{step}</span>
        </li>
      ))}
    </ol>
  )
}
