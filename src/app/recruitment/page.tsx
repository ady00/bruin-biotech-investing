import type { Metadata } from 'next';
import { getRecruitmentConfig, getRecruitmentEvents, getFAQs } from '@/lib/data/recruitment';
import { HeroSection } from '@/components/recruitment/HeroSection';
import { TimelineSection } from '@/components/recruitment/TimelineSection';
import { WhyWeExist } from '@/components/recruitment/WhyWeExist';
import { FAQSection } from '@/components/recruitment/FAQSection';
import { ContactSection } from '@/components/recruitment/ContactSection';

export const metadata: Metadata = {
  title: 'Join Us | Bruin Biotech Investing',
};

export default function RecruitmentPage() {
  const config = getRecruitmentConfig();
  const events = getRecruitmentEvents();
  const faqs = getFAQs();

  return (
    <main className="pt-24 pb-16">
      <HeroSection config={config} />
      <WhyWeExist />
      <TimelineSection events={events} />
      <FAQSection faqs={faqs} />
      <ContactSection />
    </main>
  );
}
