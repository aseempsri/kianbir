export default function SectionHeading({ label, title, subtitle }) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-14">
      {label && (
        <span className="inline-block text-xs font-medium tracking-[0.25em] uppercase text-rose-400 mb-3">
          {label}
        </span>
      )}
      <h2 className="font-display text-4xl md:text-5xl font-semibold text-stone-800 mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-stone-500 text-lg leading-relaxed">{subtitle}</p>
      )}
    </div>
  )
}
