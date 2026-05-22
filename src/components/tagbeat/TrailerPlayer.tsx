import { motion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { ASSETS } from '../../constants/assets';
import { fadeUp } from '../../lib/motion';

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function MediaButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-white/20 active:scale-95"
    >
      {children}
    </button>
  );
}

export function TrailerPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [ready, setReady] = useState(false);

  const playWithAudio = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    setIsMuted(false);
    try {
      await video.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  }, []);

  const togglePlay = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.muted = isMuted;
      await video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }, [isMuted]);

  const toggleMute = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  }, []);

  useEffect(() => {
    playWithAudio();
    return () => {
      const video = videoRef.current;
      if (video) {
        video.pause();
        video.muted = true;
      }
    };
  }, [playWithAudio]);

  return (
    <section
      aria-label="TagBeat trailer"
      className="relative flex min-h-[100dvh] items-end overflow-hidden"
    >
      {/* Full-bleed video — no native controls */}
      <div className="absolute inset-0 z-0 bg-brand-dark">
        <video
          ref={videoRef}
          src={ASSETS.trailer}
          className={`h-full w-full object-cover transition-opacity duration-700 ${ready ? 'opacity-100' : 'opacity-0'}`}
          playsInline
          preload="auto"
          onLoadedData={() => setReady(true)}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
          onEnded={() => setIsPlaying(false)}
        />
      </div>

      {/* Same gradient treatment as home hero */}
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

      {/* Content + glass controls */}
      <div className="section-container relative z-10 w-full pb-10 pt-28 md:pb-14 md:pt-32">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
          className="mb-3 font-ui text-xs font-semibold uppercase tracking-[0.25em] text-brand-light drop-shadow-sm"
        >
          TagBeat
        </motion.p>
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
          className="max-w-3xl font-display text-display-lg font-bold text-white drop-shadow-lg"
        >
          Rhythm of the Creative City
        </motion.h1>

        {/* Glass media controls */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={2}
          className="glass-panel mt-10 inline-flex flex-wrap items-center gap-3 px-4 py-3 md:gap-4 md:px-5"
          role="group"
          aria-label="Video controls"
        >
          <MediaButton label={isPlaying ? 'Pause' : 'Play'} onClick={togglePlay}>
            {isPlaying ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M6 5h4v14H6V5zm8 0h4v14h-4V5z" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </MediaButton>

          <MediaButton label={isMuted ? 'Unmute' : 'Mute'} onClick={toggleMute}>
            {isMuted ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                <path d="M11 5L6 9H3v6h3l5 4V5z" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M15 9l6 6M21 9l-6 6" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                <path d="M11 5L6 9H3v6h3l5 4V5z" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M15 9a4 4 0 010 6M17.5 6.5a7 7 0 010 11" strokeLinecap="round" />
              </svg>
            )}
          </MediaButton>

          <span className="font-ui text-sm tabular-nums text-white/80">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>
        </motion.div>
      </div>
    </section>
  );
}
