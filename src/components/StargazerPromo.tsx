import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";

const NEXT_CARD_DELAY_MS = 5_000;
const CYCLE_BREAK_MS = 30 * 60 * 1_000;
const CYCLE_RESUME_KEY = "promo-cycle-resume-at";

interface PromoItem {
  id: "stargazer" | "clippy";
  name: string;
  href: string;
  description: string;
}

const PROMOS: PromoItem[] = [
  {
    id: "stargazer",
    name: "Stargazer",
    href: "https://stargazer.charanmunur.in",
    description:
      "An open-source tool to turn your GitHub stars into shareable videos & images",
  },
  {
    id: "clippy",
    name: "Clippy",
    href: "https://github.com/CharanMunur/Clippy/releases",
    description:
      "A native GNOME clipboard manager in Rust—search, pin, and drag text or image history locally",
  },
];

const ClippyLogo = () => (
  <div className="flex items-center justify-center gap-2.5 h-12 sm:h-14">
    <img
      src="/clippy.png"
      alt="Clippy"
      className="h-11 w-11 sm:h-12 sm:w-12 shrink-0 object-contain"
    />
    <span className="text-xl sm:text-2xl font-normal tracking-tight text-foreground">
      Clippy
    </span>
  </div>
);

export const StargazerPromo = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const hasTriggeredRef = useRef(false);
  const reopenTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let resumeAt = 0;
    try {
      resumeAt = Number(localStorage.getItem(CYCLE_RESUME_KEY)) || 0;
    } catch {
      // Continue with the in-memory timer if storage is unavailable.
    }

    if (resumeAt > Date.now()) {
      hasTriggeredRef.current = true;
      const timer = setTimeout(() => setIsVisible(true), resumeAt - Date.now());
      return () => clearTimeout(timer);
    }

    const triggerShow = () => {
      if (!hasTriggeredRef.current) {
        hasTriggeredRef.current = true;
        setIsVisible(true);
      }
    };

    // Trigger 1: 5-second fallback timer
    const timer = setTimeout(triggerShow, 5000);

    // Trigger 2: IntersectionObserver on #projects section
    let observer: IntersectionObserver | null = null;
    const projectsEl = document.getElementById("projects");

    if (projectsEl) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            triggerShow();
          }
        },
        { threshold: 0.1 }
      );
      observer.observe(projectsEl);

      return () => {
        clearTimeout(timer);
        observer?.disconnect();
      };
    }

    const checkProjectsInterval = setInterval(() => {
      const el = document.getElementById("projects");
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight && rect.bottom >= 0) {
          triggerShow();
        }
      }
    }, 500);

    return () => {
      clearTimeout(timer);
      clearInterval(checkProjectsInterval);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (reopenTimerRef.current) {
        clearTimeout(reopenTimerRef.current);
      }
    };
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    if (reopenTimerRef.current) {
      clearTimeout(reopenTimerRef.current);
    }

    const nextIdx = (activeIdx + 1) % PROMOS.length;
    const delay = nextIdx === 0 ? CYCLE_BREAK_MS : NEXT_CARD_DELAY_MS;

    if (nextIdx === 0) {
      try {
        localStorage.setItem(CYCLE_RESUME_KEY, String(Date.now() + delay));
      } catch {
        // The current page can still use the in-memory timer.
      }
    }

    reopenTimerRef.current = setTimeout(() => {
      setActiveIdx(nextIdx);
      setIsVisible(true);
    }, delay);
  };

  const promo = PROMOS[activeIdx];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key={promo.id}
          initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.95 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 right-4 z-50 w-64 sm:w-72"
        >
          <div className="relative rounded-2xl bg-card p-[5px] shadow-xl backdrop-blur-md">
            <button
              type="button"
              onClick={handleDismiss}
              aria-label={`Close ${promo.name} promo`}
              title="Close"
              className="absolute top-3 right-3 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-foreground/[0.08] hover:bg-foreground/[0.15] text-foreground/80 hover:text-foreground transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              <X size={14} strokeWidth={2.2} className="shrink-0" />
            </button>

            <a
              href={promo.href}
              target="_blank"
              rel="noreferrer"
              className="group relative flex flex-col items-center gap-3.5 rounded-xl bg-card p-4 sm:p-5 text-center cursor-pointer"
            >
              <div className="flex items-center justify-center pt-1">
                {promo.id === "stargazer" ? (
                  <>
                    <img
                      src="/stargazer-light.svg"
                      alt="Stargazer"
                      className="h-12 sm:h-14 w-auto object-contain dark:hidden"
                    />
                    <img
                      src="/stargazer-dark.svg"
                      alt="Stargazer"
                      className="hidden h-12 sm:h-14 w-auto object-contain dark:block"
                    />
                  </>
                ) : (
                  <ClippyLogo />
                )}
              </div>

              <p className="text-xs sm:text-sm font-light leading-relaxed text-muted-foreground">
                {promo.description}
              </p>
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default StargazerPromo;
