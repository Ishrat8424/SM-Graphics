import { useCallback, useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const SESSION_KEY = 'sm-graphics-intro-seen';
const INTRO_DURATION = 5000;
const INTRO_EASE = [0.22, 1, 0.36, 1];
const INTRO_IMAGES = [
  { src: 'photoes/hero3.webp', position: 'center 54%', className: 'intro-panel--hero' },
  { src: 'photoes/Sign Boards.webp', position: 'center', className: 'intro-panel--signage' },
  { src: 'photoes/Packaging Design.webp', position: 'center', className: 'intro-panel--packaging' },
  { src: 'photoes/Visiting Cards.webp', position: 'center', className: 'intro-panel--print' },
];

function hasSeenIntro() {
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === '1';
  } catch {
    // If storage is unavailable, play on this page and allow the site to continue.
    return false;
  }
}

export function LogoReveal({ onComplete }) {
  const prefersReduced = useReducedMotion();
  const [playing, setPlaying] = useState(() =>
    typeof window !== 'undefined' && !hasSeenIntro(),
  );

  const finish = useCallback(() => {
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // The intro still completes if browser storage is blocked.
    }
    setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing) {
      onComplete?.();
      return undefined;
    }

    if (prefersReduced) {
      finish();
      return undefined;
    }

    const timer = window.setTimeout(finish, INTRO_DURATION);
    const onKeyDown = (event) => {
      if (event.key === 'Escape') finish();
    };
    window.addEventListener('keydown', onKeyDown);

    // Warm only the four panels used by this intro while the dark opening frame is up.
    const base = import.meta.env.BASE_URL;
    const preloaded = INTRO_IMAGES.map(({ src }) => {
      const image = new Image();
      image.src = `${base}${src}`;
      return image;
    });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
      preloaded.forEach((image) => {
        image.onload = null;
        image.onerror = null;
      });
    };
  }, [finish, onComplete, playing, prefersReduced]);

  if (!playing || prefersReduced) return null;

  const base = import.meta.env.BASE_URL;

  return (
    <motion.div
      className="logo-reveal"
      role="dialog"
      aria-modal="true"
      aria-label="SM Graphics introduction"
      initial={{ opacity: 1 }}
      animate={{ opacity: [1, 1, 0] }}
      transition={{ duration: 5, times: [0, 0.88, 1], ease: INTRO_EASE }}
    >
      <motion.div
        className="logo-reveal-glow"
        initial={{ opacity: 0.2, scale: 0.985 }}
        animate={{ opacity: [0.2, 0.72, 1, 1], scale: [0.985, 1, 1.015, 1] }}
        transition={{ duration: 5, times: [0, 0.14, 0.7, 0.88], ease: INTRO_EASE }}
        aria-hidden="true"
      />
      <div className="logo-reveal-panels" aria-hidden="true">
        {INTRO_IMAGES.map((panel, index) => (
          <motion.div
            className={`intro-panel ${panel.className}`}
            key={panel.src}
            initial={{ clipPath: 'inset(50% 50% 50% 50%)', x: index % 2 ? 42 : -42, scale: 1.11 }}
            animate={{
              clipPath: ['inset(50% 50% 50% 50%)', 'inset(0% 0% 0% 0%)', 'inset(0% 0% 0% 0%)'],
              x: [index % 2 ? 42 : -42, 0, 0],
              scale: [1.11, 1.035, 1],
              opacity: [0, 1, 1],
            }}
            transition={{
              duration: 2.7 - index * 0.2,
              delay: 0.7 + index * 0.2,
              times: [0, 0.36, 1],
              ease: INTRO_EASE,
            }}
          >
            <img
              src={`${base}${panel.src}`}
              alt=""
              loading="eager"
              decoding="async"
              style={{ objectPosition: panel.position }}
            />
          </motion.div>
        ))}
      </div>

      <motion.div
        className="logo-reveal-brand"
        initial={{ opacity: 0, scale: 0.88, clipPath: 'inset(0 50% 0 50%)' }}
        animate={{
          opacity: [0, 0, 1, 1, 0],
          scale: [0.88, 0.88, 1, 1, 1.04],
          clipPath: ['inset(0 50% 0 50%)', 'inset(0 50% 0 50%)', 'inset(0 0% 0 0%)', 'inset(0 0% 0 0%)', 'inset(0 50% 0 50%)'],
        }}
        transition={{ duration: 5, times: [0, 0.68, 0.78, 0.88, 1], ease: INTRO_EASE }}
        aria-hidden="true"
      >
        <img src={`${base}sm-logo.webp`} alt="" />
        <span>PRINT · GIFT · APPAREL · BRAND</span>
      </motion.div>

      <button className="logo-reveal-skip" type="button" onClick={finish} autoFocus>
        Skip intro <span aria-hidden="true">↗</span>
      </button>
    </motion.div>
  );
}
