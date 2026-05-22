import { motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { ASSETS } from '../../constants/assets';
import { fadeUp } from '../../lib/motion';
import { ScrollIndicator } from '../layout/ScrollIndicator';

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const [showScrollHint, setShowScrollHint] = useState(true);

  useEffect(() => {
    const onScroll = () => setShowScrollHint(window.scrollY <= 120);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      ref={ref}
      id="gateway"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100dvh] items-end overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full object-cover"
          poster={ASSETS.logo}
        >
          <source src={ASSETS.heroVideo} type="video/webm" />
        </video>
      </div>

      {/* Gradient fades — green only at bottom, center stays clear */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{ background: 'var(--hero-top-fade)' }}
      />
      <div
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{ background: 'var(--hero-bottom-fade)' }}
      />
      <div
        className="pointer-events-none absolute inset-0 z-[3]"
        style={{ background: 'var(--hero-vignette)' }}
      />

      <motion.div
        style={{ y: contentY }}
        className="section-container relative z-10 w-full pb-24 pt-32 md:pb-32"
      >
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
          className="mb-4 font-ui text-xs font-semibold uppercase tracking-[0.25em] text-brand-light drop-shadow-sm"
        >
          City of Peace and Friendship
        </motion.p>

        <motion.h1
          id="hero-heading"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
          className="max-w-4xl font-display text-display-xl font-bold text-white drop-shadow-lg"
        >
          Tagbilaran: Where Heritage Meets Tomorrow
        </motion.h1>
      </motion.div>

      <ScrollIndicator visible={showScrollHint} />
    </section>
  );
}
