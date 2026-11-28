interface ChapterLabelProps {
  number?: string;
  label: string;
  accentClassName?: string;
  className?: string;
}

export function ChapterLabel({
  number,
  label,
  accentClassName = "",
  className = "",
}: ChapterLabelProps) {
  return (
    <div
      className={`flex items-center gap-3 font-mono text-[0.62rem] font-medium uppercase tracking-[0.18em] sm:text-[0.68rem] ${className}`}
    >
      {number ? <span className={accentClassName}>{number}</span> : null}
      <span aria-hidden="true" className="h-px w-8 bg-current opacity-30" />
      <span>{label}</span>
    </div>
  );
}
