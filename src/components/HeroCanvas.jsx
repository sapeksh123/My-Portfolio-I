import { useEffect, useRef } from 'react';

export default function HeroCanvas() {
  const ref = useRef(null);

  useEffect(() => {
    const c = ref.current;
    const ctx = c.getContext('2d');
    let raf, t = 0, W, H;

    const resize = () => {
      W = c.width = c.offsetWidth;
      H = c.height = c.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Icosahedron-like projected vertices
    const phi = (1 + Math.sqrt(5)) / 2;
    const baseVerts = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
    ];
    const edges = [
      [0,1],[0,5],[0,7],[0,10],[0,11],
      [1,5],[1,7],[1,8],[1,9],
      [2,3],[2,4],[2,6],[2,10],[2,11],
      [3,4],[3,6],[3,8],[3,9],
      [4,5],[4,9],[4,11],
      [5,9],[5,11],[6,7],[6,8],[6,10],
      [7,8],[7,10],[8,9],[10,11],
    ];

    function project(x, y, z, rx, ry) {
      // rotate Y
      let nx = x * Math.cos(ry) + z * Math.sin(ry);
      let nz = -x * Math.sin(ry) + z * Math.cos(ry);
      // rotate X
      let ny = y * Math.cos(rx) - nz * Math.sin(rx);
      nz     = y * Math.sin(rx) + nz * Math.cos(rx);
      const fov = 6;
      const scale = fov / (fov + nz * 0.3);
      return {
        sx: W * 0.5 + nx * scale * 80,
        sy: H * 0.5 + ny * scale * 80,
        z: nz,
      };
    }

    // Floating blobs setup
    const blobs = [
      { x: 0.72, y: 0.25, r: 180, hue: 30,  speed: 0.0008 },
      { x: 0.85, y: 0.65, r: 140, hue: 0,   speed: 0.0012 },
      { x: 0.55, y: 0.78, r: 100, hue: 270, speed: 0.0006 },
    ];

    function draw() {
      ctx.clearRect(0, 0, W, H);
      t += 0.005;

      // Draw blobs
      blobs.forEach((b, i) => {
        const bx = b.x * W + Math.sin(t * b.speed * 1000 + i) * 30;
        const by = b.y * H + Math.cos(t * b.speed * 1100 + i) * 20;
        const grad = ctx.createRadialGradient(bx, by, 0, bx, by, b.r);
        grad.addColorStop(0, `hsla(${b.hue},90%,65%,0.12)`);
        grad.addColorStop(1, `hsla(${b.hue},90%,65%,0)`);
        ctx.beginPath();
        ctx.arc(bx, by, b.r, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      });

      // Draw icosahedron
      const rx = t * 0.3;
      const ry = t * 0.45;
      const projected = baseVerts.map(([x, y, z]) => project(x, y, z, rx, ry));

      edges.forEach(([a, b]) => {
        const pa = projected[a], pb = projected[b];
        const depth = (pa.z + pb.z) * 0.5;
        const alpha = 0.08 + (depth + 1.5) * 0.06;
        ctx.beginPath();
        ctx.moveTo(pa.sx, pa.sy);
        ctx.lineTo(pb.sx, pb.sy);
        ctx.strokeStyle = `rgba(245,166,35,${Math.max(0.03, Math.min(0.35, alpha))})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      });

      projected.forEach(p => {
        const alpha = 0.2 + (p.z + 1.5) * 0.15;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245,166,35,${Math.max(0.1, Math.min(0.8, alpha))})`;
        ctx.fill();
      });

      // Floating small geometry
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2 + t * 0.15;
        const r = 180 + Math.sin(t * 0.5 + i) * 30;
        const x = W * 0.5 + Math.cos(angle) * r;
        const y = H * 0.5 + Math.sin(angle) * r * 0.5;
        const s = 3 + Math.sin(t + i * 1.3) * 1.5;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(t * 0.4 + i);
        ctx.strokeStyle = `rgba(179,136,255,${0.15 + i * 0.02})`;
        ctx.lineWidth = 0.7;
        ctx.strokeRect(-s, -s, s * 2, s * 2);
        ctx.restore();
      }

      raf = requestAnimationFrame(draw);
    }
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, []);

  return <canvas ref={ref} id="hero-canvas" />;
}
