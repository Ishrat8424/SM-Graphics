import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const SESSION_KEY = 'sm-logo-reveal-played';

export function LogoReveal({ onComplete }) {
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = useState(() => {
    try {
      if (typeof window === 'undefined') return 'done';
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'done';
      if (window.sessionStorage.getItem(SESSION_KEY) === '1') return 'done';
      return 'logo';
    } catch {
      return 'done';
    }
  });

  useEffect(() => {
    if (phase === 'done') {
      onComplete?.();
      return undefined;
    }

    if (prefersReduced) {
      finish();
      return undefined;
    }

    const t1 = window.setTimeout(() => setPhase('cutout'), 580);
    const t2 = window.setTimeout(() => setPhase('expand'), 980);
    const t3 = window.setTimeout(finish, 2450);

    const onKeyDown = (event) => {
      if (event.key === 'Escape') finish();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.removeEventListener('keydown', onKeyDown);
    };

    function finish() {
      try {
        window.sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // Ignore storage errors and still reveal the site.
      }
      setPhase('done');
      onComplete?.();
    }
  }, [phase === 'done', prefersReduced]);

  if (phase === 'done') return null;

  const isCutout = phase === 'cutout' || phase === 'expand';
  const isExpanding = phase === 'expand';

  return (
    <motion.div
      className="logo-reveal"
      aria-hidden="true"
      initial={{ opacity: 1 }}
      animate={{ opacity: isExpanding ? 0 : 1 }}
      transition={{ duration: 0.45, delay: isExpanding ? 0.95 : 0, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Yellow backdrop with SVG cutout mask of the actual SM Graphics logo */}
      <svg
        className="logo-reveal-mask-svg"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <mask id="sm-cutout-mask">
            <rect width="100" height="100" fill="#ffffff" />
            <motion.g
              style={{ transformOrigin: '50px 50px' }}
              initial={{ scale: 0.24 }}
              animate={{
                scale: isExpanding ? 18 : isCutout ? 0.28 : 0.24,
              }}
              transition={{
                duration: isExpanding ? 1.38 : 0.38,
                ease: [0.65, 0, 0.35, 1],
              }}
            >
              {/* Actual SM Graphics logo silhouette */}
              <rect x="3" y="3" width="94" height="94" rx="23" fill={isCutout ? '#000000' : '#ffffff'} />
            </motion.g>
          </mask>
        </defs>
        <rect width="100" height="100" fill="#FFD600" mask="url(#sm-cutout-mask)" />
      </svg>

      {/* Black logo mark that transforms into the transparent cutout */}
      <motion.svg
        className="logo-reveal-mark"
        viewBox="0 0 100 100"
        fill="none"
        initial={{ opacity: 0, scale: 0.86 }}
        animate={{
          opacity: isCutout ? 0 : 1,
          scale: isCutout ? 1.16 : 1,
        }}
        transition={{
          duration: isCutout ? 0.35 : 0.55,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <rect x="3" y="3" width="94" height="94" rx="23" fill="#121212" />
        <rect x="8.5" y="8.5" width="83" height="83" rx="18" stroke="#FFD600" strokeOpacity="0.28" strokeWidth="1.25" />
        <path
          d="M13 21V15a2 2 0 0 1 2-2h6M79 13h6a2 2 0 0 1 2 2v6M87 79v6a2 2 0 0 1-2 2h-6M21 87h-6a2 2 0 0 1-2-2v-6"
          stroke="#FFD600"
          strokeOpacity="0.48"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M40.8 33.4C39.2 29.6 34.5 28 29.5 28C23.0 28 19.4 31.0 19.4 35.7C19.4 41.0 24.4 42.8 29.8 44.5C36.2 46.2 40.6 48.7 40.6 54.8C40.6 60.0 36.0 62.7 29.4 62.7C23.8 62.7 19.4 60.5 17.6 56.7"
          stroke="#FFD600"
          strokeWidth="8.4"
          strokeLinecap="butt"
        />
        <path
          d="M50 66V24H59.2L67.5 40L75.8 24H85V66H76.8V40.2L69.2 54.8H65.8L58.2 40.2V66H50Z"
          fill="#FFD600"
        />
        <rect x="15.2" y="73" width="29.6" height="3.6" rx="1.8" fill="#FFD600" fillOpacity="0.58" />
        <rect x="50" y="73" width="35" height="3.6" rx="1.8" fill="#FFD600" />
      </motion.svg>
    </motion.div>
  );
}
