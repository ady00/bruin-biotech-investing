import { Hero } from '@/components/home/Hero';
import { FocusAndMission, WhoWereLookingFor } from '@/components/home/ContentSections';
import { MemberLogos } from '@/components/home/MemberLogos';
import { extraFirms } from '@/lib/data/firmLogos';
import { getRecruitmentConfig } from '@/lib/data/recruitment';
import { getPlacements } from '@/lib/data/team';

export default function Home() {
  const config = getRecruitmentConfig();

  // Every firm in the placements files once, newest class first
  const placements = getPlacements();
  const years = Object.keys(placements).sort().reverse();
  const placed = years.flatMap((year) => placements[year].map((p) => p.company));
  const firms = [...new Set([...placed, ...extraFirms])].filter(Boolean);

  return (
    <>
      <Hero isRecruitingOpen={config.status === 'open'} />
      <FocusAndMission />
      <MemberLogos firms={firms} />
      <WhoWereLookingFor config={config} />
    </>
  );
}
