import { useEffect, useRef } from 'react';

export default function ContactCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current;
    const ctx = c.getContext('2d');
    let raf, t = 0;
    const resize = () => { c.width = c.offsetWidth; c.height = c.offsetHeight; };
    resize();
    window.addEventListener('resize', resize);

    function draw() {
      const W = c.width, H = c.height;
      ctx.clearRect(0, 0, W, H);
      t += 0.006;

      const configs = [
        { cx: 0.2, cy: 0.5, r: 260, h: 30,  dt: 0.7 },
        { cx: 0.8, cy: 0.4, r: 220, h: 0,   dt: 0.9 },
        { cx: 0.5, cy: 0.8, r: 180, h: 270, dt: 0.5 },
      ];
      configs.forEach(({ cx, cy, r, h, dt }) => {
        const x = cx * W + Math.sin(t * dt) * 40;
        const y = cy * H + Math.cos(t * dt * 1.1) * 30;
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, `hsla(${h},85%,60%,0.09)`);
        g.addColorStop(1, `hsla(${h},85%,60%,0)`);
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = g; ctx.fill();
      });

      // Orbiting dots
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2 + t * 0.2;
        const r = 160 + Math.sin(t + i) * 20;
        const x = W * 0.5 + Math.cos(a) * r;
        const y = H * 0.55 + Math.sin(a) * r * 0.35;
        ctx.beginPath(); ctx.arc(x, y, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245,166,35,${0.1 + Math.sin(t + i) * 0.1})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    }
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, []);
  return <canvas ref={ref} id="contact-canvas" />;
}
