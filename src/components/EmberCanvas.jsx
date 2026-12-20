import { useEffect, useRef } from 'react';

const MAX_PARTICLES = 36;

/**
 * Lightweight canvas ember layer (max 36 particles).
 * Automatically pauses when the tab is hidden or prefers-reduced-motion is set.
 */
export function EmberCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let paused = document.hidden;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = rect ? rect.width : window.innerWidth;
      height = rect ? rect.height : window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function makeParticle(randomY = true) {
      const warm = Math.random() > 0.4;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : height + Math.random() * 40,
        r: 1.1 + Math.random() * 2.2,
        vy: 0.25 + Math.random() * 0.65,
        vx: (Math.random() - 0.5) * 0.35,
        alpha: 0.25 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
        color: warm ? '255, 200, 128' : '235, 0, 40',
      };
    }

    resize();
    const particles = Array.from({ length: MAX_PARTICLES }, () => makeParticle(true));

    function draw() {
      if (paused) return;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.phase += 0.02;
        p.y -= p.vy;
        p.x += p.vx + Math.sin(p.phase) * 0.22;

        if (p.y < -12 || p.x < -12 || p.x > width + 12) {
          particles[i] = makeParticle(false);
          continue;
        }

        const heightRatio = Math.max(0, Math.min(1, p.y / height));
        const fade = Math.sin(heightRatio * Math.PI);
        const a = p.alpha * fade;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${a.toFixed(3)})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    }

    function onVisibilityChange() {
      paused = document.hidden;
      if (!paused) {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(draw);
      } else {
        cancelAnimationFrame(rafId);
      }
    }

    function onResize() {
      resize();
    }

    rafId = requestAnimationFrame(draw);
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-ember-canvas" aria-hidden="true" />;
}
