import Link from 'next/link';
import { firmLogos } from '@/lib/data/firmLogos';

function Row({ firms, copy = false }: { firms: string[]; copy?: boolean }) {
  return (
    <ul className={`logo-row ${copy ? 'logo-row-copy' : ''}`} aria-hidden={copy || undefined}>
      {firms.map((firm) => {
        const logo = firmLogos[firm];
        return (
          <li key={firm} className="shrink-0">
            {logo ? (
              // Plain img: these are small static files that need no resizing
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={logo.src}
                alt={copy ? '' : firm}
                width={logo.width}
                height={logo.height}
                fetchPriority="low" // well below the cover, so let the DNA go first
                className="logo-gray max-w-none"
              />
            ) : (
              <span className="font-heading text-2xl whitespace-nowrap opacity-50">{firm}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function MemberLogos({ firms }: { firms: string[] }) {
  if (firms.length === 0) return null;

  return (
    <section className="border-y border-[var(--border)] py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 lg:mb-14 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <h2 className="font-heading font-normal tracking-[-0.02em] leading-[1.05] text-4xl sm:text-5xl lg:text-6xl text-balance text-[var(--color-primary)]">
          Where Our Members Go
        </h2>
        <Link
          href="/team#placements"
          className="py-2 font-semibold underline decoration-[var(--border)] underline-offset-4 transition-colors hover:decoration-[#B00010]"
        >
          See all placements
        </Link>
      </div>
      <div className="logo-strip">
        <Row firms={firms} />
        <Row firms={firms} copy />
      </div>
    </section>
  );
}
