import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

/**
 * SM Graphics — Editorial Print Studio Motion Tokens
 * Inspired by crisp press registration and weighted paper settling:
 * confident launch, smooth controlled deceleration, zero cartoonish bounce.
 */
export const EASE_PRESS = [0.22, 1, 0.36, 1];
export const EASE_SOFT = [0.16, 1, 0.3, 1];
export const SPRING_TACTILE = {
  type: 'spring',
  stiffness: 340,
  damping: 32,
  mass: 0.85,
};

export const VIEWPORT_ONCE = { once: true, amount: 'some' };
export const VIEWPORT_CARD = { once: true, amount: 0.14 };

/**
 * Detects compact/mobile viewports so scroll-linked parallax and floating
 * transforms can stay featherweight on phones and tablets.
 */
export function useIsMobile(breakpoint = 900) {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= breakpoint : false
  );

  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${breakpoint}px)`);
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [breakpoint]);

  return isMobile;
}

/**
 * Thin top-edge scroll progress hairline driven directly by GPU scaleX.
 */
export function ScrollProgress() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 34,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      className="scroll-progress"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}

/**
 * Subtle, fast route transition wrapper compatible with React Router + AnimatePresence.
 */
export function PageTransition({ children }) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className="page-transition">{children}</div>;
  }

  return (
    <motion.div
      className="page-transition"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.34, ease: EASE_PRESS }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Word-by-word masked reveal for hero and page headings.
 * Accepts an array of lines; each line is an array of token strings or objects
 * like { text: 'memories', italic: true }.
 */
export function WordReveal({
  lines,
  as = 'h1',
  className = '',
  delay = 0.08,
  stagger = 0.075,
  inView = false,
}) {
  const prefersReduced = useReducedMotion();
  const Tag = motion[as] || motion.h1;
  const ref = useRef(null);
  const isInView = useInView(ref, VIEWPORT_ONCE);
  const shouldAnimate = inView ? isInView : true;

  let wordIndex = 0;

  return (
    <Tag ref={ref} className={`word-reveal ${className}`.trim()}>
      {lines.map((line, lineIdx) => (
        <span className="word-line" key={`line-${lineIdx}`}>
          {line.map((segment, segIdx) => {
            const isObj = typeof segment === 'object' && segment !== null;
            const rawText = isObj ? segment.text : segment;
            const isItalic = isObj && segment.italic;
            const words = rawText.split(' ');

            return words.map((word, wIdx) => {
              const current = wordIndex++;
              const isLastInSeg = wIdx === words.length - 1;
              const isLastInLine = segIdx === line.length - 1 && isLastInSeg;

              if (prefersReduced) {
                return (
                  <span key={`${lineIdx}-${segIdx}-${wIdx}`}>
                    {isItalic ? <em>{word}</em> : word}
                    {!isLastInLine ? ' ' : ''}
                  </span>
                );
              }

              return (
                <span
                  className="word-mask"
                  key={`${lineIdx}-${segIdx}-${wIdx}`}
                >
                  <motion.span
                    className="word-inner"
                    initial={{ y: '108%', opacity: 0.01, rotate: 1.5 }}
                    animate={
                      shouldAnimate
                        ? { y: '0%', opacity: 1, rotate: 0 }
                        : { y: '108%', opacity: 0.01, rotate: 1.5 }
                    }
                    transition={{
                      duration: 0.72,
                      delay: delay + current * stagger,
                      ease: EASE_PRESS,
                    }}
                  >
                    {isItalic ? <em>{word}</em> : word}
                  </motion.span>
                  {!isLastInLine ? ' ' : ''}
                </span>
              );
            });
          })}
        </span>
      ))}
    </Tag>
  );
}

/**
 * Clean upward heading reveal triggered once when entering the viewport.
 */
export function HeadingReveal({ children, as = 'h2', className = '', delay = 0 }) {
  const prefersReduced = useReducedMotion();
  const Tag = motion[as] || motion.h2;

  return (
    <Tag
      className={className}
      initial={prefersReduced ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.7, delay, ease: EASE_PRESS }}
    >
      {children}
    </Tag>
  );
}

/**
 * Smooth entrance block for copy, eyebrows, CTAs, and contact rows.
 * Supports immediate mount animation (`onMount`) or scroll-triggered reveal.
 */
export function FadeIn({
  children,
  className = '',
  delay = 0,
  y = 20,
  duration = 0.65,
  onMount = false,
  as = 'div',
}) {
  const prefersReduced = useReducedMotion();
  const Tag = motion[as] || motion.div;

  if (prefersReduced) {
    return <Tag className={className}>{children}</Tag>;
  }

  if (onMount) {
    return (
      <Tag
        className={className}
        initial={{ opacity: 0, y }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration, delay, ease: EASE_PRESS }}
      >
        {children}
      </Tag>
    );
  }

  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration, delay, ease: EASE_PRESS }}
    >
      {children}
    </Tag>
  );
}

/**
 * Section wrapper that fades softly into view once.
 */
export function RevealSection({ children, className = '', id }) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.section
      id={id}
      className={className}
      initial={prefersReduced ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.6, ease: EASE_SOFT }}
    >
      {children}
    </motion.section>
  );
}

/**
 * Staggered grid container using Framer Motion variants so children
 * enter one after another smoothly without unnecessary re-renders.
 */
const staggerGridVariants = {
  hidden: {},
  visible: (stagger = 0.08) => ({
    transition: {
      staggerChildren: stagger,
      delayChildren: 0.05,
    },
  }),
};

const staggerItemVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.62, ease: EASE_PRESS },
  },
};

export function StaggerGrid({
  children,
  className = '',
  stagger = 0.08,
  ...rest
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      variants={staggerGridVariants}
      custom={prefersReduced ? 0 : stagger}
      initial={prefersReduced ? false : 'hidden'}
      whileInView="visible"
      viewport={VIEWPORT_CARD}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '' }) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      variants={prefersReduced ? undefined : staggerItemVariants}
    >
      {children}
    </motion.div>
  );
}

/**
 * Smooth image reveal with subtle scale settling on viewport entry.
 */
export function ImageReveal({
  src,
  alt,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  parallax = false,
  parallaxOffset = 28,
  zoomOnScroll = false,
}) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const isMobile = useIsMobile();
  const isInView = useInView(ref, VIEWPORT_ONCE);

  const enableScrollFX = (parallax || zoomOnScroll) && !prefersReduced && !isMobile;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    enableScrollFX && parallax ? [-parallaxOffset, parallaxOffset] : [0, 0]
  );

  const scrollScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    enableScrollFX && zoomOnScroll ? [1.08, 1.03, 1.0] : [1, 1, 1]
  );

  return (
    <div ref={ref} className={`motion-image-wrap ${className}`.trim()}>
      <motion.div
        className="motion-image-reveal"
        initial={prefersReduced ? false : { opacity: 0.15, scale: 1.07 }}
        animate={isInView ? { opacity: 1, scale: 1 } : undefined}
        transition={{ duration: 0.85, ease: EASE_PRESS }}
      >
        <motion.div
          className={`motion-image-inner${enableScrollFX && parallax ? ' has-parallax' : ''}`}
          style={enableScrollFX ? { y, scale: scrollScale } : undefined}
        >
          <img src={src} alt={alt} loading={loading} className={imgClassName} />
        </motion.div>
      </motion.div>
    </div>
  );
}

/**
 * Scroll-linked parallax frame used in the Hero visual panel.
 * Separates entrance reveal from scroll-linked transform to avoid conflicts.
 */
export function HeroParallaxMedia({ children, className = '' }) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const isMobile = useIsMobile();
  const disable = prefersReduced || isMobile;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], disable ? [0, 0] : [0, 64]);
  const scale = useTransform(scrollYProgress, [0, 1], disable ? [1, 1] : [1, 1.07]);

  return (
    <div ref={ref} className={className}>
      <motion.div
        className="hero-media-reveal"
        initial={prefersReduced ? false : { opacity: 0, scale: 1.1 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.05, delay: 0.12, ease: EASE_PRESS }}
      >
        <motion.div
          className="hero-media-parallax"
          style={disable ? undefined : { y, scale }}
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}

/**
 * Gentle floating motion for selected decorative studio marks.
 * Pauses automatically on reduced motion and softens on mobile.
 */
export function FloatingElement({ children, className = '', distance = 7, duration = 6 }) {
  const prefersReduced = useReducedMotion();
  const isMobile = useIsMobile();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const d = isMobile ? distance * 0.45 : distance;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.88, rotate: -13 }}
      animate={{
        opacity: 1,
        scale: 1,
        rotate: [-8, -6.5, -8],
        y: [0, -d, 0],
      }}
      transition={{
        opacity: { duration: 0.7, delay: 0.48, ease: EASE_PRESS },
        scale: { duration: 0.75, delay: 0.48, ease: EASE_PRESS },
        y: { duration, repeat: Infinity, ease: 'easeInOut', delay: 1.0 },
        rotate: { duration: duration * 1.2, repeat: Infinity, ease: 'easeInOut', delay: 1.0 },
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Infinite smooth marquee ticker that runs purely on CSS transform
 * and respects hover pause and prefers-reduced-motion.
 */
export function MarqueeTrack({ items }) {
  return (
    <div className="marquee" aria-label="Capabilities marquee">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div className="marquee-group" aria-hidden={copy === 1} key={copy}>
            {items.map((item, i) => (
              <span className="marquee-item" key={`${copy}-${i}`}>
                <span>{item}</span>
                <i aria-hidden="true">✦</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Tactile hairline button / link reveal cue at the bottom of the hero.
 */
export function ScrollCue({ targetId, label = 'Scroll to explore' }) {
  const prefersReduced = useReducedMotion();

  const handleClick = () => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <motion.button
      type="button"
      className="hero-scroll"
      onClick={handleClick}
      initial={prefersReduced ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.78, ease: EASE_PRESS }}
    >
      <span>{label}</span>
      <span className="hero-scroll-line" aria-hidden="true">
        {!prefersReduced && (
          <motion.span
            className="hero-scroll-pulse"
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}
      </span>
    </motion.button>
  );
}

/**
 * Animated filter tab pill group with a crisp shared-element sliding backdrop.
 */
export function FilterTabs({ categories, active, onChange, layoutId = 'filter-pill', className = '' }) {
  return (
    <div className={`filter-row ${className}`.trim()} role="tablist">
      {categories.map((category) => {
        const isActive = active === category;
        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={isActive ? 'filter active' : 'filter'}
            onClick={() => onChange(category)}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                className="filter-pill-bg"
                transition={SPRING_TACTILE}
              />
            )}
            <span className="filter-label">{category}</span>
          </button>
        );
      })}
    </div>
  );
}
