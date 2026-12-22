import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

export function VenomSymbiote({ children, className = '' }) {
  const prefersReduced = useReducedMotion();
  const wrapRef = useRef(null);
  const svgRef = useRef(null);

  useEffect(() => {
    if (prefersReduced) return undefined;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!finePointer) return undefined;

    const wrap = wrapRef.current;
    const svg = svgRef.current;
    if (!wrap || !svg) return undefined;

    const RADIUS = 38; // ~1 cm proximity zone around button boundary
    const MAX_PULL = 10; // subtle magnetic pull in px (8-12px range)

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let vx = 0;
    let vy = 0;
    let active = false;

    const tick = () => {
      // Lightweight spring with subtle rubberband overshoot on return
      const stiffness = active ? 0.18 : 0.15;
      const damping = active ? 0.78 : 0.7;
      vx = (vx + (targetX - currentX) * stiffness) * damping;
      vy = (vy + (targetY - currentY) * stiffness) * damping;
      currentX += vx;
      currentY += vy;

      wrap.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
      svg.style.transform = `translate3d(${(currentX * 0.28).toFixed(2)}px, ${(currentY * 0.28).toFixed(2)}px, 0)`;

      const dist = Math.hypot(targetX - currentX, targetY - currentY);
      const speed = Math.hypot(vx, vy);
      if (active || dist > 0.08 || speed > 0.08) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        currentX = 0;
        currentY = 0;
        vx = 0;
        vy = 0;
        wrap.style.transform = 'translate3d(0px, 0px, 0)';
        svg.style.transform = 'translate3d(0px, 0px, 0)';
        rafId = 0;
      }
    };

    const start = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const onPointerMove = (e) => {
      const rect = wrap.getBoundingClientRect();
      // Closest point on the button rect to the cursor
      const cx = Math.max(rect.left, Math.min(e.clientX, rect.right));
      const cy = Math.max(rect.top, Math.min(e.clientY, rect.bottom));
      const distFromEdge = Math.hypot(e.clientX - cx, e.clientY - cy);

      if (distFromEdge <= RADIUS) {
        active = true;
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const dx = e.clientX - centerX;
        const dy = e.clientY - centerY;
        const maxDist = Math.max(1, Math.hypot(rect.width / 2 + RADIUS, rect.height / 2 + RADIUS));
        const proximity = 1 - Math.min(1, distFromEdge / RADIUS) * 0.65;
        targetX = (dx / maxDist) * MAX_PULL * (1 + proximity * 0.35);
        targetY = (dy / maxDist) * MAX_PULL * (1 + proximity * 0.35);
        targetX = Math.max(-MAX_PULL, Math.min(MAX_PULL, targetX));
        targetY = Math.max(-MAX_PULL, Math.min(MAX_PULL, targetY));
        start();
      } else if (active) {
        active = false;
        targetX = 0;
        targetY = 0;
        start();
      }
    };

    const onWindowLeave = () => {
      active = false;
      targetX = 0;
      targetY = 0;
      start();
    };

    document.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('blur', onWindowLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      document.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('blur', onWindowLeave);
      wrap.style.transform = '';
      svg.style.transform = '';
    };
  }, [prefersReduced]);

  return (
    <span ref={wrapRef} className={`venom-symbiote-wrap ${className}`.trim()}>
      <svg
        ref={svgRef}
        className="symbiote-svg"
        viewBox="0 0 260 96"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id="symbioteGloss" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1f1f22" />
            <stop offset="48%" stopColor="#080809" />
            <stop offset="100%" stopColor="#262216" />
          </linearGradient>
        </defs>

        {/* Smooth organic black liquid tendrils that emerge on hover and retract on leave */}
        <path className="symbiote-tendril t1" d="M36 28 C28 12, 12 8, 8 18 C4 26, 20 30, 38 36 Z" fill="url(#symbioteGloss)" />
        <path className="symbiote-tendril t2" d="M88 24 C84 6, 68 2, 62 12 C58 20, 74 26, 98 28 Z" fill="url(#symbioteGloss)" />
        <path className="symbiote-tendril t3" d="M174 24 C180 6, 198 4, 202 14 C205 22, 188 26, 166 28 Z" fill="url(#symbioteGloss)" />
        <path className="symbiote-tendril t4" d="M224 30 C236 14, 250 16, 252 26 C253 34, 236 36, 218 40 Z" fill="url(#symbioteGloss)" />
        <path className="symbiote-tendril t5" d="M40 68 C26 84, 12 86, 8 76 C5 68, 22 64, 42 58 Z" fill="url(#symbioteGloss)" />
        <path className="symbiote-tendril t6" d="M116 70 C112 88, 96 92, 90 82 C86 74, 104 68, 126 68 Z" fill="url(#symbioteGloss)" />
        <path className="symbiote-tendril t7" d="M196 68 C206 86, 224 88, 228 78 C231 70, 214 64, 188 64 Z" fill="url(#symbioteGloss)" />

        {/* Restrained yellow specular edge highlights */}
        <path className="symbiote-tendril t-hi t1" d="M36 28 C28 14, 14 10, 10 17" stroke="#FFD600" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        <path className="symbiote-tendril t-hi t4" d="M224 30 C235 16, 248 18, 250 25" stroke="#FFD600" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        <path className="symbiote-tendril t-hi t7" d="M196 68 C206 84, 222 86, 226 78" stroke="#FFD600" strokeWidth="1.1" fill="none" strokeLinecap="round" />
      </svg>
      {children}
    </span>
  );
}
