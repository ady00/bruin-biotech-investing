import { ExternalLink } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import type { RecruitmentConfig } from '@/lib/data/recruitment';

export function HeroSection({ config }: { config: RecruitmentConfig }) {
  const isOpen = config.status === 'open';

  return (
    <PageHeader title="Join Us">
      <p>We carefully select students who are passionate about biotech and eager to learn about healthcare investing.</p>
      <p className="mt-4 font-semibold text-[var(--foreground)]">
        {config.quarter} {config.year} applications are {isOpen ? 'open' : 'closed'}.
      </p>
      {isOpen && (
        <a
          href={config.applicationUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#B00010] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#8C000D]"
        >
          Apply now
          <ExternalLink className="w-4 h-4" />
        </a>
      )}
    </PageHeader>
  );
}
