export function SectionHeading({ title, subtitle, centered = false }: { title: string, subtitle?: string, centered?: boolean }) {
  return (
    <div className={`mb-16 md:mb-20 space-y-4 ${centered ? 'text-center' : ''}`}>
      {subtitle && <span className="uppercase tracking-[0.2em] text-xs font-semibold text-sa-gold block">{subtitle}</span>}
      <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-sa-charcoal leading-tight">{title}</h2>
    </div>
  );
}
