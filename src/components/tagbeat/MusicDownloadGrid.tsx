import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from '../../lib/motion';
import type { MusicTrack } from '../../data/tagbeat';

type MusicDownloadGridProps = {
  tracks: MusicTrack[];
};

export function MusicDownloadGrid({ tracks }: MusicDownloadGridProps) {
  return (
    <section aria-labelledby="music-download-heading" className="py-section">
      <div className="section-container">
        <header className="mb-10">
          <p className="font-ui text-xs font-semibold uppercase tracking-[0.2em] text-brand-primary">
            Download
          </p>
          <h2
            id="music-download-heading"
            className="mt-2 font-display text-display-lg font-bold text-brand-dark"
          >
            TagBeat Music
          </h2>
          <p className="mt-3 max-w-xl font-ui text-brand-muted">
            Download official tracks celebrating Tagbilaran&apos;s festivals, heritage, and
            creative spirit. Add MP3 files to <code className="text-brand-primary">Timages/music/</code>.
          </p>
        </header>

        <motion.div
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {tracks.map((track, i) => (
            <motion.article
              key={track.id}
              variants={fadeUp}
              custom={i}
              className="glass-panel-light group flex flex-col overflow-hidden transition-shadow hover:shadow-glass"
            >
              <div
                className="flex h-28 items-center justify-center"
                style={{ backgroundColor: track.coverColor }}
              >
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="1.5"
                  className="opacity-90"
                  aria-hidden
                >
                  <path d="M9 18V5l12-2v13" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="6" cy="18" r="3" />
                  <circle cx="18" cy="16" r="3" />
                </svg>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="font-ui text-[0.6875rem] font-semibold uppercase tracking-wider text-brand-primary">
                  {track.genre}
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-brand-dark">
                  {track.title}
                </h3>
                <p className="mt-1 font-ui text-sm text-brand-muted">{track.artist}</p>
                <p className="mt-2 font-ui text-xs text-brand-muted">{track.duration}</p>

                <a
                  href={track.downloadUrl}
                  download
                  className="btn-primary mt-5 w-full text-center text-sm"
                >
                  Download MP3
                </a>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
