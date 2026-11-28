import type { ReactNode } from "react";

interface PageIntroProps {
  label: string;
  title: string;
  description: string;
  children?: ReactNode;
}

export function PageIntro({
  label,
  title,
  description,
  children,
}: PageIntroProps) {
  return (
    <section className="max-w-4xl">
      <p className="font-mono text-[0.68rem] font-medium uppercase tracking-[0.18em] text-paper-ink/80">
        {label}
      </p>
      <h1 className="mt-4 text-balance font-display text-6xl font-bold uppercase leading-[0.88] tracking-[-0.02em] sm:text-7xl lg:text-8xl">
        {title}
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-paper-ink/80 sm:text-xl">
        {description}
      </p>
      {children ? <div className="mt-8">{children}</div> : null}
    </section>
  );
}
