import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from '../../lib/motion';
import type { CulturalEvent } from '../../types/widgets';

type CreativeCityPulseProps = {
  events: CulturalEvent[];
  isLoading?: boolean;
};

const CATEGORY_STYLES: Record<CulturalEvent['category'], string> = {
  festival: 'bg-brand-light/20 text-brand-dark',
  exhibit: 'bg-brand-primary/15 text-brand-dark',
  performance: 'bg-brand-light/20 text-brand-dark',
  workshop: 'bg-brand-primary/15 text-brand-dark',
};

export function CreativeCityPulse({ events, isLoading }: CreativeCityPulseProps) {
  if (isLoading) {
    return (
      <div
        className="glass-panel-light min-h-[140px] p-6"
        aria-busy="true"
        aria-label="Loading cultural events"
      >
        <div className="skeleton-shimmer mb-4 h-4 w-32" />
        <div className="skeleton-shimmer h-6 w-3/4" />
        <div className="skeleton-shimmer mt-2 h-4 w-1/2" />
      </div>
    );
  }

  if (events.length === 0) {
    return (
      <div className="glass-panel-light min-h-[140px] p-6" role="region" aria-label="Creative City cultural pulse">
        <p className="font-ui text-sm text-brand-muted">No public events this week. Check back soon.</p>
      </div>
    );
  }

  const liveCount = events.filter((e) => e.isLive).length;

  return (
    <motion.article
      role="region"
      aria-label="Creative City cultural pulse"
      className="glass-panel-light group min-h-[140px] overflow-hidden p-6 transition-shadow duration-300 hover:shadow-glass md:p-8"
      whileHover={{ scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-4">
          <div
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-primary/15 text-brand-primary"
            aria-hidden
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 3v3M12 18v3M3 12h3M18 12h3" strokeLinecap="round" />
              <circle cx="12" cy="12" r="4" />
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-display text-xl font-bold text-brand-dark">Creative City Pulse</h2>
              {liveCount > 0 && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light/25 px-2.5 py-0.5 font-ui text-[0.6875rem] font-semibold text-brand-primary">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-light animate-pulse-soft" />
                  {liveCount} live
                </span>
              )}
            </div>
            <p className="mt-1 font-ui text-sm text-brand-muted">
              UNESCO Creative City milestones &amp; cultural happenings
            </p>
          </div>
        </div>

        <motion.ul
          className="flex flex-1 flex-col gap-3 lg:max-w-md"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {events.slice(0, 3).map((event, i) => (
            <motion.li
              key={event.id}
              variants={fadeUp}
              custom={i}
              className="flex items-center justify-between gap-4 border-t border-brand-primary/10 pt-3 first:border-0 first:pt-0"
            >
              <div>
                <p className="font-ui text-sm font-semibold text-brand-dark">{event.title}</p>
                <p className="font-ui text-xs text-brand-muted">{event.date}</p>
              </div>
              <span
                className={`shrink-0 rounded-full px-2.5 py-1 font-ui text-[0.6875rem] font-semibold capitalize ${CATEGORY_STYLES[event.category]}`}
              >
                {event.category}
              </span>
            </motion.li>
          ))}
        </motion.ul>

        {/* Micro chart — activity sparkline placeholder */}
        <div className="hidden h-16 w-32 items-end gap-1 xl:flex" aria-hidden>
          {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
            <motion.div
              key={i}
              className="w-2 rounded-sm bg-brand-primary/40"
              initial={{ height: 0 }}
              whileInView={{ height: `${h}%` }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
            />
          ))}
        </div>
      </div>
    </motion.article>
  );
}
