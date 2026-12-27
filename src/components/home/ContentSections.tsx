import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import type { RecruitmentConfig } from '@/lib/data/recruitment';

const wrap = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';
const title = 'font-heading font-normal tracking-[-0.02em] leading-[1.05] text-4xl sm:text-5xl lg:text-6xl text-balance text-[var(--color-primary)]';

export function FocusAndMission() {
  return (
    <section className="py-20 lg:py-32">
      <div className={`${wrap} grid gap-16 md:grid-cols-2 md:gap-12 lg:gap-24`}>
        <div>
          <h2 className={title}>Our Focus</h2>
          <p className="mt-6 text-lg lg:text-xl leading-relaxed text-pretty">
            We are a student-led organization at UCLA focused on the intersection of biotechnology, healthcare, and long/short investing. Our members are passionate about understanding how scientific innovation translates into investment opportunities, with a focus on therapeutics and biotechnology.
          </p>
        </div>
        <div>
          <h2 className={title}>Our Mission</h2>
          <p className="mt-6 text-lg lg:text-xl leading-relaxed text-pretty">
            Through stock pitches, investment research, and industry focused discussions, we train students for careers in investment banking and public markets investing within the life sciences sector. We aim to bridge the gap between science and capital by developing both technical investing skills and a deep understanding of biotech.
          </p>
        </div>
      </div>
    </section>
  );
}

export function WhoWereLookingFor({ config }: { config: RecruitmentConfig }) {
  const isOpen = config.status === 'open';

  return (
    <section className="py-20 lg:py-32">
      <div className={`${wrap} grid gap-8 md:grid-cols-2 md:gap-12 lg:gap-24`}>
        <h2 className={title}>Who We&apos;re Looking For</h2>
        <div>
          <p className="text-lg lg:text-xl leading-relaxed text-pretty">
            Students of all grade levels with a genuine passion for the biotech industry and its intersection with finance.
          </p>
          <p className="mt-4 mb-8 text-[var(--muted)]">
            {config.quarter} {config.year} applications are {isOpen ? 'open' : 'closed'}.
          </p>
          <Link
            href="/recruitment"
            className="group inline-flex items-center gap-2 rounded-full bg-[#B00010] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#8C000D]"
          >
            {isOpen ? 'Apply now' : 'Recruitment'}
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
