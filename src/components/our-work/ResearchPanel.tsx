'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { StockPitch } from '@/lib/data/pitches';
import { money, ScenarioChart } from './ScenarioChart';

export function ResearchPanel({ pitches }: { pitches: StockPitch[] }) {
  const [selected, setSelected] = useState(0);
  const pitch = pitches[selected];
  if (!pitch) return null;
  const hasChart = Boolean(pitch.price) && pitch.scenarios.length > 0;

  return (
    <section id="portfolio" className="scroll-mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 lg:pt-10">
      <h2 className="font-heading text-4xl sm:text-5xl tracking-[-0.02em]">Investment Portfolio</h2>

      <div role="group" aria-label="Choose a company" className="mt-8 flex gap-8 overflow-x-auto overflow-y-hidden border-b border-[var(--border)]">
        {pitches.map((p, i) => (
          <button
            key={p.id}
            type="button"
            aria-pressed={i === selected}
            onClick={() => setSelected(i)}
            className={`shrink-0 border-b-2 py-3 text-lg font-semibold transition-colors ${
              i === selected ? 'border-[var(--color-primary)]' : 'border-transparent text-[var(--muted)] hover:text-[var(--foreground)]'
            }`}
          >
            {p.ticker}
          </button>
        ))}
      </div>

      <div className={`mt-10 grid gap-12 lg:gap-16 ${hasChart ? 'lg:grid-cols-[5fr_7fr]' : ''}`}>
        <div aria-live="polite" className="min-w-0 lg:self-center">
          <h3 className="font-heading text-3xl sm:text-4xl leading-tight text-balance [overflow-wrap:anywhere]">{pitch.company}</h3>
          {pitch.focus && <p className="mt-2 text-lg text-[var(--muted)]">{pitch.focus}</p>}

          <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-6">
            <div>
              <dt className="text-lg text-[var(--muted)]">Our call</dt>
              <dd className="font-heading text-6xl sm:text-7xl leading-none tracking-[-0.02em] text-[var(--color-primary)]">{pitch.thesis}</dd>
            </div>
            {pitch.target && (
              <div>
                <dt className="text-lg text-[var(--muted)]">Price target</dt>
                <dd className="font-heading text-6xl sm:text-7xl leading-none tracking-[-0.02em]">{money(pitch.target)}</dd>
              </div>
            )}
          </dl>

          {!hasChart && <p className="mt-8 max-w-2xl text-lg leading-relaxed">{pitch.summary}</p>}

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href={pitch.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#B00010] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#8C000D]"
            >
              Read the memo
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <p className="text-[var(--muted)]">
              {pitch.analysts ?? pitch.author}, {pitch.date}
            </p>
          </div>
        </div>
        {hasChart && <ScenarioChart pitch={pitch} price={pitch.price!} />}
      </div>
    </section>
  );
}
