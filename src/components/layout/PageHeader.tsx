export function PageHeader({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 md:pt-16 md:pb-16">
      <h1 className="font-heading font-normal tracking-[-0.025em] leading-[1.02] text-5xl sm:text-6xl lg:text-7xl">{title}</h1>
      {children && <div className="mt-6 max-w-2xl text-lg sm:text-xl leading-relaxed text-[var(--muted)] text-pretty">{children}</div>}
    </header>
  );
}
