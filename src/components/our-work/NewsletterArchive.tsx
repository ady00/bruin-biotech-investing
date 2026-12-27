import { ArrowUpRight } from 'lucide-react';
import type { Newsletter } from '@/lib/data/newsletters';

export function NewsletterArchive({ newsletters }: { newsletters: Newsletter[] }) {
  if (newsletters.length === 0) return null;

  return (
    <section id="newsletter" className="scroll-mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8 lg:pt-24">
      <h2 className="font-heading text-4xl sm:text-5xl tracking-[-0.02em]">Newsletter</h2>
      <p className="mt-4 max-w-2xl text-lg text-[var(--muted)]">Our monthly read on the deals, data, and decisions moving biotech.</p>
      <ul className="mt-10 border-b border-[var(--border)]">
        {newsletters.map((issue) => (
          <li key={issue.pdfUrl} className="border-t border-[var(--border)]">
            <a href={issue.pdfUrl} target="_blank" rel="noopener noreferrer" className="group grid gap-x-10 gap-y-3 py-7 md:grid-cols-[5fr_7fr_auto]">
              <span className="font-heading text-2xl leading-tight transition-colors group-hover:text-[var(--color-primary)]">{issue.title}</span>
              <span className="block text-lg leading-relaxed text-[var(--muted)]">
                {issue.headline}
              </span>
              <span className="inline-flex items-center gap-1.5 self-start font-semibold md:pt-1">
                Read issue
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
