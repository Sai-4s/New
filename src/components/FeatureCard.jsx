export default function FeatureCard({ icon: Icon, title, description }) {
  return (
    <article className="group flex min-h-24 items-start gap-3.5 rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:bg-white/15">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/14 text-white ring-1 ring-white/20 transition group-hover:bg-white/20">
        <Icon aria-hidden="true" size={19} strokeWidth={1.8} />
      </span>
      <div>
        <h3 className="text-sm font-semibold tracking-[-0.01em] text-white">{title}</h3>
        <p className="mt-1 text-xs leading-relaxed text-white/65">{description}</p>
      </div>
    </article>
  )
}
