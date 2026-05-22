import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useState } from 'react';
import { fadeUp } from '../../lib/motion';
import type { HeritageSite } from '../../data/heritage';

type HeritageCarouselProps = {
  sites: HeritageSite[];
};

function ShowcaseImage({ site, isHovered }: { site: HeritageSite; isHovered: boolean }) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-white/20 shadow-[0_16px_48px_rgba(0,0,0,0.25)] transition-all duration-500 ease-out-expo ${
        isHovered ? 'z-20 scale-[1.04] -translate-y-1' : 'scale-100'
      }`}
    >
      <div className="relative aspect-[4/3] w-full md:aspect-[16/11]">
        {site.imageUrl ? (
          <img
            src={site.imageUrl}
            alt={site.name}
            className="h-full w-full object-cover transition-transform duration-700 ease-out-expo"
          />
        ) : (
          <div className="h-full w-full bg-brand-dark" />
        )}

        {/* Vignette on hover — darkens edges around the picture */}
        <div
          className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background:
              'radial-gradient(ellipse 90% 85% at 50% 50%, transparent 25%, rgba(0,0,0,0.55) 70%, rgba(0,0,0,0.85) 100%)',
          }}
        />

        {/* Info strip on image when hovered */}
        <div
          className={`absolute inset-x-0 bottom-0 p-4 transition-all duration-500 md:p-5 ${
            isHovered ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
          }`}
        >
          <div className="heritage-hero-glass rounded-xl p-4">
            <p className="font-ui text-xs font-medium uppercase tracking-wider text-brand-light">
              {site.location}
            </p>
            <p className="mt-1 font-ui text-sm leading-relaxed text-white/90">
              {site.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavArrow({
  direction,
  onClick,
  disabled,
}: {
  direction: 'prev' | 'next';
  onClick: () => void;
  disabled: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === 'prev' ? 'Previous site' : 'Next site'}
      className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white/40 bg-black/20 text-white backdrop-blur-sm transition-all hover:scale-105 hover:bg-black/40 disabled:opacity-30"
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        {direction === 'prev' ? (
          <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        ) : (
          <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
        )}
      </svg>
    </button>
  );
}

export function HeritageCarousel({ sites }: HeritageCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [imageHovered, setImageHovered] = useState(false);

  const site = sites[activeIndex];
  const goPrev = useCallback(() => {
    setActiveIndex((i) => Math.max(0, i - 1));
    setImageHovered(false);
  }, []);
  const goNext = useCallback(() => {
    setActiveIndex((i) => Math.min(sites.length - 1, i + 1));
    setImageHovered(false);
  }, [sites.length]);

  if (!site) return null;

  return (
    <section
      aria-labelledby="heritage-sites-heading"
      className="heritage-showcase relative overflow-hidden py-20 md:py-28"
    >
      <div className="section-container relative">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-2 text-center font-ui text-xs font-semibold uppercase tracking-[0.3em] text-white/80"
        >
          Tagbilaran City
        </motion.p>
        <h2
          id="heritage-sites-heading"
          className="text-center font-display text-2xl font-bold text-white md:text-3xl"
        >
          Heritage Sites &amp; Landmarks
        </h2>

        {/* Wild Rift–style split: text left, image right */}
        <div className="relative mt-10 md:mt-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={site.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14"
            >
              {/* Left — copy */}
              <div className="flex flex-col justify-center px-2 md:px-4">
                {site.era && (
                  <span className="mb-3 inline-flex w-fit rounded-full border border-white/30 bg-white/10 px-4 py-1 font-ui text-xs font-semibold uppercase tracking-wider text-brand-light">
                    {site.era}
                  </span>
                )}
                <h3 className="font-display text-3xl font-bold uppercase italic leading-tight text-white md:text-4xl lg:text-[2.75rem]">
                  {site.name}
                </h3>
                <p className="mt-5 max-w-lg font-ui text-base leading-relaxed text-white/90 md:text-lg">
                  {site.description}
                </p>
                <p className="mt-4 font-ui text-sm font-semibold uppercase tracking-wider text-brand-light">
                  {site.location}
                </p>
                <p className="mt-8 font-ui text-xs text-white/50">
                  {activeIndex + 1} / {sites.length}
                </p>
              </div>

              {/* Right — image with subtle hover pop + vignette */}
              <div
                className="relative px-2 md:px-4"
                onMouseEnter={() => setImageHovered(true)}
                onMouseLeave={() => setImageHovered(false)}
              >
                {/* Local dim around image column on hover */}
                <div
                  className={`pointer-events-none absolute -inset-4 rounded-3xl transition-opacity duration-500 md:-inset-6 ${
                    imageHovered ? 'bg-black/25 opacity-100' : 'opacity-0'
                  }`}
                  aria-hidden
                />
                <ShowcaseImage site={site} isHovered={imageHovered} />
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Arrows */}
          <div className="mt-10 flex items-center justify-center gap-6">
            <NavArrow direction="prev" onClick={goPrev} disabled={activeIndex === 0} />
            <div className="flex gap-2" role="tablist" aria-label="Select heritage site">
              {sites.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={i === activeIndex}
                  aria-label={s.name}
                  onClick={() => {
                    setActiveIndex(i);
                    setImageHovered(false);
                  }}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    i === activeIndex
                      ? 'w-10 bg-white'
                      : 'w-2.5 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
            <NavArrow
              direction="next"
              onClick={goNext}
              disabled={activeIndex === sites.length - 1}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
