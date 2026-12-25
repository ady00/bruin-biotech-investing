'use client';

import { useRef } from 'react';
import { motion, useInView, useScroll, useSpring, useTransform, Variants } from 'framer-motion';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

// A separate download, so the 3D library never holds up the text. Leave `ssr` on: that is what
// lists the file in the page, so phones fetch it right away instead of after everything else.
const DNAEntrance = dynamic(() => import('./DNAEntrance').then((mod) => mod.DNAEntrance));

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.1 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.2, 0.7, 0.2, 1] } },
};

// 0 before `from`, 1 after `to`, linear in between
const ramp = (v: number, from: number, to: number) => Math.min(1, Math.max(0, (v - from) / (to - from)));

const quietLink =
  'underline decoration-[var(--border)] decoration-1 underline-offset-4 transition-colors hover:decoration-[#C00000] focus-visible:decoration-[#C00000]';

export function Hero({ isRecruitingOpen }: { isRecruitingOpen: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const active = useInView(ref);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  // iPhones report the scroll position only about 8 times a second while the address bar slides
  // away. Gliding toward each report, without overshooting, hides the steps in between.
  const progress = useSpring(scrollYProgress, { stiffness: 130, damping: 23, mass: 1, restDelta: 0.0002 });

  // Function form on purpose: the [in], [out] form gets handed to a native scroll
  // timeline that ignores this section's own start and end.
  const coverOpacity = useTransform(progress, (v) => 1 - ramp(v, 0.02, 0.2));
  const coverY = useTransform(progress, (v) => -50 * ramp(v, 0.02, 0.2));
  const coverVisibility = useTransform(progress, (v) => (v > 0.2 ? 'hidden' : 'visible'));
  const missionOpacity = useTransform(progress, (v) => ramp(v, 0.62, 0.78));
  const missionScale = useTransform(progress, (v) => 0.92 + 0.08 * ramp(v, 0.62, 0.88));

  // While applications are closed, lead with the work instead of a dead end
  const join = { href: '/recruitment', label: isRecruitingOpen ? 'Apply now' : 'Join us' };
  const work = { href: '/our-work', label: 'See our work' };
  const [primary, secondary] = isRecruitingOpen ? [join, work] : [work, join];

  return (
    // The extra height is the scroll distance for the fly-through.
    // On phones the browser toolbar comes and goes: the picture fills the tallest view (lvh),
    // while the text stays inside the shortest one (svh) so the toolbar never covers it.
    <section ref={ref} className="relative h-[280lvh] motion-reduce:h-auto">
      <div className="sticky top-0 h-lvh min-h-[340px] overflow-hidden">
        <div className="absolute inset-0" aria-hidden="true">
          <DNAEntrance progress={progress} active={active} />
        </div>
        {/* Keeps the menu readable */}
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[var(--background)] to-transparent pointer-events-none" />

        {/* Revealed between the strands */}
        <motion.p
          style={{ opacity: missionOpacity, scale: missionScale }}
          className="absolute inset-x-0 top-0 h-svh flex items-center justify-center px-8 text-center font-heading text-3xl sm:text-4xl lg:text-5xl leading-tight pointer-events-none motion-reduce:hidden"
        >
          <span className="max-w-[17ch] text-balance">Investing in the future of life science</span>
        </motion.p>

        <motion.div
          style={{ opacity: coverOpacity, y: coverY, visibility: coverVisibility }}
          // With animations off there is no scroll distance, so the cover must never fade
          className="absolute inset-x-0 top-0 h-svh min-h-[340px] motion-reduce:opacity-100! motion-reduce:visible! motion-reduce:transform-none!"
        >
          <motion.div variants={container} initial="hidden" animate="visible" className="h-full flex flex-col">
            <div className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 md:pt-28 pb-10 md:pb-14 [@media(max-height:500px)]:pt-20 [@media(max-height:500px)]:pb-6 flex flex-col justify-between">
              <motion.h1
                variants={item}
                className="font-heading font-normal leading-[1] tracking-[-0.025em] text-[clamp(2.9rem,min(8.4vw,15.5svh),8.25rem)] [@media(max-height:500px)]:text-[2.6rem]"
              >
                Bruin Biotech
                <br />
                Investing
              </motion.h1>

              <motion.div variants={item} className="md:self-end md:w-[24rem] lg:w-[29rem]">
                <p className="font-heading text-2xl sm:text-3xl lg:text-[2.1rem] leading-[1.2] mb-6 [@media(max-height:500px)]:text-xl [@media(max-height:500px)]:mb-4 text-balance">
                  UCLA&apos;s premier healthcare investment organization
                </p>
                <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
                  <Link
                    href={primary.href}
                    className="group inline-flex items-center gap-2 rounded-full bg-[#B00010] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#8C000D]"
                  >
                    {primary.label}
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <Link href={secondary.href} className={`font-semibold ${quietLink}`}>
                    {secondary.label}
                  </Link>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
