import { motion } from 'framer-motion';
import { timagesUrl } from '../../data/heritage';
import { fadeUp } from '../../lib/motion';

export function HeritageHero() {
  return (
    <section
      aria-labelledby="heritage-page-heading"
      className="relative flex min-h-[100dvh] items-end overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <img
          src={timagesUrl('BCS.webp')}
          alt=""
          className="h-full w-full object-cover object-center"
          fetchPriority="high"
        />
      </div>

      {/* Lighter overlays — show more of the photo */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'linear-gradient(180deg, rgba(0,0,0,0.25) 0%, transparent 28%, transparent 55%, rgba(0,40,0,0.45) 100%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background:
            'radial-gradient(ellipse 100% 70% at 50% 100%, rgba(0,0,0,0.35) 0%, transparent 60%)',
        }}
      />

      <div className="section-container relative z-10 w-full pb-10 pt-28 md:pb-14 md:pt-32">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
          className="mb-3 font-ui text-xs font-semibold uppercase tracking-[0.25em] text-brand-light drop-shadow-md"
        >
          Heritage
        </motion.p>
        <motion.h1
          id="heritage-page-heading"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
          className="max-w-3xl font-display text-display-lg font-bold text-white drop-shadow-lg"
        >
          Peace, Friendship &amp; Sandugo
        </motion.h1>

        {/* Frosted glass — neutral, not green-tinted */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={2}
          className="heritage-hero-glass mt-6 max-w-2xl p-5 md:mt-8 md:p-6"
        >
          <p className="font-ui text-base leading-relaxed text-white/95 md:text-lg">
            Explore the landmarks and stories that define Tagbilaran City — the capital of
            Bohol and the City of Peace and Friendship.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
