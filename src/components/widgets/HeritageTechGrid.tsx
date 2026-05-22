import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from '../../lib/motion';
import type { BentoCell } from '../../types/widgets';

type HeritageTechGridProps = {
  cells: BentoCell[];
};

const VARIANT_GRID: Record<BentoCell['variant'], string> = {
  'heritage-lg': 'col-span-2 row-span-2 min-h-[280px] md:col-span-2',
  'heritage-sm': 'col-span-1 min-h-[140px]',
  'tech-lg': 'col-span-2 min-h-[180px] md:col-span-2',
  'tech-sm': 'col-span-1 min-h-[140px]',
  stat: 'col-span-1 min-h-[140px]',
};

const THEME_BORDER: Record<BentoCell['theme'], string> = {
  heritage: 'hover:border-brand-light/50',
  tech: 'hover:border-brand-primary/50',
  neutral: 'hover:border-brand-muted/50',
};

function BentoCard({ cell, index }: { cell: BentoCell; index: number }) {
  const isStat = cell.variant === 'stat';

  return (
    <motion.article
      variants={fadeUp}
      custom={index}
      className={`group relative overflow-hidden rounded-2xl border border-brand-primary/15 bg-brand-surface shadow-card transition-all duration-300 ${VARIANT_GRID[cell.variant]} ${THEME_BORDER[cell.theme]}`}
      whileHover={{ y: -2 }}
    >
      {cell.imageUrl && (
        <div className="absolute inset-0">
          <img
            src={cell.imageUrl}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/45 to-transparent" />
        </div>
      )}

      <div
        className={`relative flex h-full flex-col justify-end p-5 md:p-6 ${
          cell.imageUrl ? 'text-white' : 'text-brand-dark'
        }`}
      >
        {isStat ? (
          <>
            <p className="font-display text-4xl font-bold text-brand-primary md:text-5xl">
              {cell.stat}
            </p>
            <p className="mt-1 font-ui text-sm text-brand-muted">{cell.statLabel}</p>
          </>
        ) : (
          <>
            <span
              className={`mb-2 inline-flex w-fit rounded-full px-2.5 py-0.5 font-ui text-[0.6875rem] font-semibold uppercase tracking-wider ${
                cell.theme === 'heritage'
                  ? 'bg-brand-light/25 text-brand-primary'
                  : cell.theme === 'tech'
                    ? 'bg-brand-primary/20 text-brand-dark'
                    : 'bg-brand-muted/20 text-brand-muted'
              }`}
            >
              {cell.theme}
            </span>
            <h3 className="font-display text-lg font-bold md:text-xl">{cell.title}</h3>
            {cell.subtitle && (
              <p className="mt-1 font-ui text-sm opacity-80">{cell.subtitle}</p>
            )}
          </>
        )}
      </div>
    </motion.article>
  );
}

export function HeritageTechGrid({ cells }: HeritageTechGridProps) {
  return (
    <section id="heritage" aria-labelledby="heritage-grid-heading" className="py-section">
      <div className="section-container">
        <header className="mb-12 max-w-2xl">
          <p className="font-ui text-xs font-semibold uppercase tracking-[0.2em] text-brand-primary">
            Peace &amp; Friendship × Innovation
          </p>
          <h2
            id="heritage-grid-heading"
            className="mt-3 font-display text-display-lg font-bold text-brand-dark"
          >
            Heritage &amp; Tomorrow
          </h2>
          <p className="mt-4 font-ui text-lg text-brand-muted">
            A bento narrative — landmarks of the Sandugo spirit alongside Tagbilaran&apos;s
            creative and digital future.
          </p>
        </header>

        <motion.div
          className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {cells.map((cell, i) => (
            <BentoCard key={cell.id} cell={cell} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
