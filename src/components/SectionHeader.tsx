interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  highlight: string;
  description?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  highlight,
  description,
}: SectionHeaderProps) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-12">
      <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cream-50 border border-cream-200 mb-3.5">
        <span className="w-1.5 h-1.5 rounded-full bg-maroon" />
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-deep">
          {eyebrow}
        </span>
      </div>

      <h2 className="font-heading text-3xl sm:text-[38px] font-bold text-[#1E191A] tracking-tight leading-[1.18]">
        {title} <span className="text-maroon">{highlight}</span>
      </h2>

      {description && (
        <p className="mt-3 text-sm sm:text-[15.5px] text-[#5E5456] leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
