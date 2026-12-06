import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const AlbumCover = ({
  isPlaying,
  onClick,
}: {
  isPlaying: boolean;
  onClick: () => void;
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={isPlaying ? "Pause Aruarian Dance" : "Play Aruarian Dance"}
    className="group/art relative w-11 h-11 shrink-0 rounded-xl overflow-hidden bg-muted cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
  >
    <img
      src="/images/aruarian-dance.webp"
      alt="Aruarian Dance album cover"
      className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover/art:scale-105"
    />
  </button>
);

const ProgressTracker = ({
  progress,
  currentTime,
  duration,
  onSeek,
}: {
  progress: number;
  currentTime: number;
  duration: number;
  onSeek: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) => (
  <div className="relative w-full h-4 px-1 pt-1 flex items-center group/seek">
    <div className="w-full h-1.5 rounded-full bg-foreground/[0.09] relative">
      <div
        className="h-full rounded-full bg-foreground/80 transition-[width] duration-150 ease-linear"
        style={{ width: `${progress}%` }}
      />
      <span
        aria-hidden="true"
        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-foreground opacity-0 group-hover/seek:opacity-100 group-focus-within/seek:opacity-100 transition-opacity pointer-events-none"
        style={{ left: `${progress}%` }}
      />
    </div>
    <input
      type="range"
      min={0}
      max={duration || 100}
      step={0.1}
      value={currentTime}
      disabled={duration <= 0}
      onChange={onSeek}
      aria-label="Seek audio position"
      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-default"
    />
  </div>
);

export const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const syncDuration = () => {
      if (audio.duration && Number.isFinite(audio.duration)) {
        setDuration(audio.duration);
      }
    };

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
      syncDuration();
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", syncDuration);
    audio.addEventListener("durationchange", syncDuration);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("loadedmetadata", syncDuration);
      audio.removeEventListener("durationchange", syncDuration);
      audio.removeEventListener("ended", handleEnded);
    };
  }, []);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      await audio.play();
      if (audio.duration && Number.isFinite(audio.duration)) {
        setDuration(audio.duration);
      }
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = Number(e.target.value);
    setCurrentTime(nextTime);
    if (audioRef.current) {
      audioRef.current.currentTime = nextTime;
    }
  };

  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div className="w-full flex justify-end pr-2">
      <audio ref={audioRef} src="/audio/aruarian-dance.mp3" preload="metadata" loop />

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.42, ease: EASE_OUT }}
        className="w-[252px] inline-flex items-center gap-3 rounded-2xl bg-card p-2 pr-2.5 transition-colors"
      >
        <AlbumCover isPlaying={isPlaying} onClick={togglePlay} />

        {/* Fixed-size middle slot so toggling never resizes or snaps the card */}
        <div className="flex-1 min-w-0 h-11 flex flex-col justify-center">
          <span className="pl-1 text-[13px] leading-tight font-normal tracking-tight text-foreground truncate">
            Aruarian Dance
          </span>

          <div className="relative h-4 mt-0.5">
            <motion.div
              initial={false}
              animate={
                isPlaying
                  ? { opacity: 0, y: -4 }
                  : { opacity: 1, y: 0 }
              }
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { duration: 0.22, ease: EASE_OUT, delay: isPlaying ? 0 : 0.06 }
              }
              aria-hidden={isPlaying}
              className={`absolute inset-0 flex items-center pl-1 ${
                isPlaying ? "pointer-events-none" : ""
              }`}
            >
              <span className="text-xs leading-none text-muted-foreground font-light truncate">
                Nujabes
              </span>
            </motion.div>

            <motion.div
              initial={false}
              animate={
                isPlaying
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 4 }
              }
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { duration: 0.24, ease: EASE_OUT, delay: isPlaying ? 0.06 : 0 }
              }
              aria-hidden={!isPlaying}
              className={`absolute inset-0 flex items-center ${
                isPlaying ? "" : "pointer-events-none"
              }`}
            >
              <ProgressTracker
                progress={progress}
                currentTime={currentTime}
                duration={duration}
                onSeek={handleSeek}
              />
            </motion.div>
          </div>
        </div>

        <motion.button
          type="button"
          onClick={togglePlay}
          whileTap={reduceMotion ? undefined : { scale: 0.92 }}
          className={`shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground ${
            isPlaying
              ? "bg-foreground text-background hover:opacity-90"
              : "bg-foreground/[0.06] hover:bg-foreground/[0.12] text-foreground"
          }`}
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          <AnimatePresence mode="wait" initial={false}>
            {isPlaying ? (
              <motion.span
                key="pause"
                initial={reduceMotion ? false : { opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.14 }}
                className="flex items-center justify-center"
              >
                <Pause size={15} className="fill-current" />
              </motion.span>
            ) : (
              <motion.span
                key="play"
                initial={reduceMotion ? false : { opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.14 }}
                className="flex items-center justify-center"
              >
                <Play size={15} className="fill-current ml-0.5" />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </motion.div>
    </div>
  );
};
