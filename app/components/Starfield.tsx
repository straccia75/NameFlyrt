'use client';

import { useEffect, useRef } from 'react';

type Star = { x: number; y: number; z: number; r: number; tw: number; hue: 0 | 1 | 2 };

const COLORS = [
  [255, 214, 140], // oro
  [244, 90, 170], // magenta
  [236, 228, 255], // blanco lavanda
];

/** Canvas of drifting, twinkling sparks with depth-based pointer + scroll parallax. */
export default function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, dpr = 1;
    let stars: Star[] = [];
    let raf = 0;
    let px = 0, py = 0, sx = 0, sy = 0;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(220, (w * h) / 6500));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        z: Math.random() ** 2 * 0.9 + 0.1,
        r: Math.random() * 1.4 + 0.3,
        tw: Math.random() * Math.PI * 2,
        hue: (Math.random() < 0.45 ? 0 : Math.random() < 0.6 ? 1 : 2) as Star['hue'],
      }));
    };

    const onPointer = (e: PointerEvent) => {
      px = (e.clientX / window.innerWidth) * 2 - 1;
      py = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const draw = (t: number) => {
      sx += (px - sx) * 0.05;
      sy += (py - sy) * 0.05;
      const scroll = window.scrollY;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      for (const s of stars) {
        if (!reduce) {
          s.y -= s.z * 0.18;
          if (s.y < -10) { s.y = h + 10; s.x = Math.random() * w; }
        }
        const depth = s.z * 40;
        const x = s.x - sx * depth;
        let y = (s.y - sy * depth - scroll * s.z * 0.35) % (h + 20);
        if (y < -10) y += h + 20;
        const twinkle = reduce ? 0.8 : 0.55 + 0.45 * Math.sin(t * 0.0018 * (0.5 + s.z) + s.tw);
        const [r, g, b] = COLORS[s.hue];
        const rad = s.r * (0.6 + s.z);
        const a = twinkle * (0.35 + s.z * 0.65);

        ctx.fillStyle = `rgba(${r},${g},${b},${a})`;
        ctx.beginPath();
        ctx.arc(x, y, rad, 0, Math.PI * 2);
        ctx.fill();

        if (s.z > 0.72) {
          // destello en cruz para las chispas cercanas
          const len = rad * 6 * twinkle;
          ctx.strokeStyle = `rgba(${r},${g},${b},${a * 0.5})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(x - len, y); ctx.lineTo(x + len, y);
          ctx.moveTo(x, y - len); ctx.lineTo(x, y + len);
          ctx.stroke();
        }
      }
      raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointer, { passive: true });
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointer);
    };
  }, []);

  return <canvas ref={ref} className="starfield" aria-hidden="true" />;
}
