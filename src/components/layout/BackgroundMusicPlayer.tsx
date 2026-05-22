import { useEffect, useRef, useState } from 'react';

export function BackgroundMusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted || !audioRef.current) return;

    const audio = audioRef.current;

    const handlePlaybackStart = () => {
      setIsPlaying(true);
    };

    const handlePlaybackEnd = () => {
      setIsPlaying(false);
    };

    audio.addEventListener('play', handlePlaybackStart);
    audio.addEventListener('pause', handlePlaybackEnd);

    return () => {
      audio.removeEventListener('play', handlePlaybackStart);
      audio.removeEventListener('pause', handlePlaybackEnd);
    };
  }, [isMounted]);

  const togglePlayPause = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(() => {
        // Playback might be blocked by browser autoplay policy
        setIsPlaying(false);
      });
      setIsPlaying(true);
    }
  };

  if (!isMounted) return null;

  return (
    <>
      <audio
        ref={audioRef}
        autoPlay
        loop
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      >
        <source src="/Timages/music/SAULOG AVP 2026 V3.mp3" type="audio/mpeg" />
      </audio>

      <button
        onClick={togglePlayPause}
        type="button"
        aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
        className="fixed bottom-8 right-8 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-green-600 shadow-lg transition-all hover:bg-green-700 hover:scale-110 active:scale-95"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-white">
          {isPlaying ? (
            <g>
              <rect x="6" y="4" width="4" height="16" rx="1" />
              <rect x="14" y="4" width="4" height="16" rx="1" />
            </g>
          ) : (
            <path d="M8 5v14l11-7z" />
          )}
        </svg>
      </button>
    </>
  );
}
