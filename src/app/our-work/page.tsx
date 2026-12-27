import type { Metadata } from 'next';
import { HeroSection } from '@/components/our-work/HeroSection';
import { NewsletterArchive } from '@/components/our-work/NewsletterArchive';
import { ResearchPanel } from '@/components/our-work/ResearchPanel';
import { getNewsletters } from '@/lib/data/newsletters';
import { getAllPitches } from '@/lib/data/pitches';

export const metadata: Metadata = {
  title: 'Work | Bruin Biotech Investing',
};

export default function OurWorkPage() {
  return (
    <div className="pt-20 pb-16">
      <HeroSection />
      <ResearchPanel pitches={getAllPitches()} />
      <NewsletterArchive newsletters={getNewsletters()} />
    </div>
  );
}
