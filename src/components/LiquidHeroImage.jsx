import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { StudioImage } from './QuickView';

export function LiquidHeroImage({ src, alt, ...props }) {
  const prefersReduced = useReducedMotion();
  const wrapRef = useRef(null);
  const turbRef = useRef(null);
  const dispRef = useRef(null);
  const ditherCanvasRef = useRef(null);

  useEffect(() => {
    if (prefersReduced) return undefined;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!finePointer) return undefined;

    const wrap = wrapRef.current;
    const turb = turbRef.current;
    const disp = dispRef.current;
    const dCanvas = ditherCanvasRef.current;
    const ctx = dCanvas?.getContext('2d');
    if (!wrap || !turb || !disp || !dCanvas || !ctx) return undefined;

    let rafId = 0;
    let time = 0;
    let targetScale = 0;
    let currentScale = 0;
    let lastX = 0;
    let lastY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let velocity = 0;
    let hovered = false;
    let pixels = [];
    let dpr = 1;
    let cw = 1;
    let ch = 1;
    let edgeAlpha = 0;

    const PALETTE = ['#121212', '#F8F7F2', '#FFD600'];

    const resizeDither = () => {
      const rect = wrap.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = Math.max(1, rect.width);
      ch = Math.max(1, rect.height);
      dCanvas.width = Math.round(cw * dpr);
      dCanvas.height = Math.round(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeDither();

    const spawnExplosion = (ox, oy) => {
      const next = [];
      const count = 88;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
        const speed = 1.6 + Math.random() * 4.8;
        const size = Math.random() > 0.72 ? 6 : 4;
        next.push({
          x: ox + (Math.random() - 0.5) * 18,
          y: oy + (Math.random() - 0.5) * 18,
          hx: ox + (Math.random() - 0.5) * 16,
          hy: oy + (Math.random() - 0.5) * 16,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size,
          color: Math.random() > 0.8 ? PALETTE[2] : Math.random() > 0.45 ? PALETTE[1] : PALETTE[0],
          life: 1,
          phase: 0,
        });
      }
      pixels = next;
    };

    const drawDither = () => {
      ctx.clearRect(0, 0, cw, ch);
      edgeAlpha += ((hovered ? 1 : 0) - edgeAlpha) * 0.1;

      if (edgeAlpha > 0.03) {
        const step = 12;
        const edgeBand = 30;
        for (let y = 0; y < ch; y += step) {
          for (let x = 0; x < cw; x += step) {
            const distEdge = Math.min(x, y, cw - x, ch - y);
            const distCursor = Math.hypot(x - cursorX, y - cursorY);
            const isEdge = distEdge < edgeBand && ((x + y) / step) % 2 === 0;
            const isNearCursor = hovered && distCursor < 68 && ((x / step + y / step) % 2 === 0);
            if (!isEdge && !isNearCursor) continue;
            const a = isNearCursor
              ? (1 - distCursor / 68) * 0.42 * edgeAlpha
              : (1 - distEdge / edgeBand) * 0.36 * edgeAlpha;
            const isYellow = (x * 7 + y * 13) % 29 === 0;
            ctx.fillStyle = isYellow
              ? `rgba(255, 214, 0, ${a.toFixed(2)})`
              : (x + y) % 24 === 0
                ? `rgba(18, 18, 18, ${a.toFixed(2)})`
                : `rgba(248, 247, 242, ${(a * 0.85).toFixed(2)})`;
            ctx.fillRect(x, y, 4, 4);
          }
        }
      }

      if (pixels.length) {
        pixels.forEach((p) => {
          p.phase += 0.04;
          if (p.phase < 0.72) {
            p.x += p.vx;
            p.y += p.vy;
            p.vx *= 0.91;
            p.vy *= 0.91;
          } else {
            p.x += (p.hx - p.x) * 0.14;
            p.y += (p.hy - p.y) * 0.14;
            p.life -= 0.048;
          }
          if (p.life > 0) {
            ctx.globalAlpha = Math.max(0, p.life);
            ctx.fillStyle = p.color;
            ctx.fillRect(p.x, p.y, p.size, p.size);
          }
        });
        ctx.globalAlpha = 1;
        pixels = pixels.filter((p) => p.life > 0.02);
      }
    };

    const tick = () => {
      time += hovered ? 0.018 : 0.008;
      velocity *= 0.9;
      targetScale = hovered ? Math.min(24, 10 + velocity * 0.42) : 0;
      currentScale += (targetScale - currentScale) * 0.09;

      const baseX = (0.012 + Math.sin(time) * 0.003).toFixed(4);
      const baseY = (0.018 + Math.cos(time * 0.85) * 0.004).toFixed(4);
      turb.setAttribute('baseFrequency', `${baseX} ${baseY}`);
      disp.setAttribute('scale', currentScale.toFixed(2));

      drawDither();

      if (hovered || Math.abs(currentScale) > 0.15 || edgeAlpha > 0.03 || pixels.length > 0) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        disp.setAttribute('scale', '0');
        ctx.clearRect(0, 0, cw, ch);
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const onEnter = (e) => {
      hovered = true;
      resizeDither();
      lastX = e.clientX;
      lastY = e.clientY;
      wrap.classList.add('is-liquid-hover');
      startLoop();
    };

    const onMove = (e) => {
      const rect = wrap.getBoundingClientRect();
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      velocity = Math.min(32, Math.hypot(dx, dy));
      lastX = e.clientX;
      lastY = e.clientY;
      cursorX = e.clientX - rect.left;
      cursorY = e.clientY - rect.top;
      const px = (cursorX / rect.width) * 100;
      const py = (cursorY / rect.height) * 100;
      wrap.style.setProperty('--lx', `${px.toFixed(1)}%`);
      wrap.style.setProperty('--ly', `${py.toFixed(1)}%`);
      startLoop();
    };

    const onClick = (e) => {
      resizeDither();
      const rect = wrap.getBoundingClientRect();
      spawnExplosion(e.clientX - rect.left, e.clientY - rect.top);
      startLoop();
    };

    const onLeave = () => {
      hovered = false;
      velocity = 0;
      wrap.classList.remove('is-liquid-hover');
      startLoop();
    };

    wrap.addEventListener('pointerenter', onEnter);
    wrap.addEventListener('pointermove', onMove, { passive: true });
    wrap.addEventListener('pointerleave', onLeave);
    wrap.addEventListener('click', onClick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      wrap.removeEventListener('pointerenter', onEnter);
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
      wrap.removeEventListener('click', onClick);
    };
  }, [prefersReduced]);

  return (
    <div ref={wrapRef} className="liquid-hero-wrap" title="Click for dither pulse">
      <svg className="liquid-filter-defs" aria-hidden="true" focusable="false">
        <defs>
          <filter id="sm-hero-liquid" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence
              ref={turbRef}
              type="fractalNoise"
              baseFrequency="0.012 0.018"
              numOctaves="2"
              seed="7"
              result="noise"
            />
            <feDisplacementMap
              ref={dispRef}
              in="SourceGraphic"
              in2="noise"
              scale="0"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <StudioImage
        src={src}
        alt={alt}
        className="liquid-hero-img"
        {...props}
      />

      <canvas ref={ditherCanvasRef} className="dither-explosion-canvas" aria-hidden="true" />
      <div className="liquid-hero-gloss" aria-hidden="true" />
    </div>
  );
}
