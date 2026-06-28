import { useEffect } from 'react';

interface Orb {
  x: number; y: number; r: number;
  vx: number; vy: number;
  a: number; gold: boolean;
}

interface Particle {
  x: number; y: number;
  vx: number; vy: number;
  r: number;
}

export function useHeroCanvas(ref: React.RefObject<HTMLCanvasElement | null>) {
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext('2d')!;
    const orbs: Orb[] = [];
    let animId: number;

    for (let i = 0; i < 14; i++) {
      orbs.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: Math.random() * 90 + 30,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        a: Math.random() * 0.055 + 0.015,
        gold: Math.random() > 0.45,
      });
    }

    function draw() {
      // Pause when tab not visible
      if (document.hidden) {
        animId = requestAnimationFrame(draw);
        return;
      }

      const W = c!.width = c!.offsetWidth;
      const H = c!.height = c!.offsetHeight;
      ctx.clearRect(0, 0, W, H);

      // Grid lines
      ctx.strokeStyle = 'rgba(201,168,76,0.032)';
      ctx.lineWidth = 1;
      for (let x = 0; x < W; x += 72) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
      }
      for (let y = 0; y < H; y += 72) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }

      // Orbs
      for (const o of orbs) {
        ctx.beginPath();
        ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
        ctx.fillStyle = o.gold
          ? `rgba(201,168,76,${o.a})`
          : `rgba(255,255,255,${o.a * 0.3})`;
        ctx.fill();

        o.x += o.vx;
        o.y += o.vy;
        if (o.x < -o.r) o.x = W + o.r;
        if (o.x > W + o.r) o.x = -o.r;
        if (o.y < -o.r) o.y = H + o.r;
        if (o.y > H + o.r) o.y = -o.r;
      }

      animId = requestAnimationFrame(draw);
    }

    // Resume when tab becomes visible again
    const onVisibility = () => { if (!document.hidden) draw(); };
    document.addEventListener('visibilitychange', onVisibility);

    draw();

    return () => {
      cancelAnimationFrame(animId);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [ref]);
}

export function useGlobeCanvas(ref: React.RefObject<HTMLCanvasElement | null>) {
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext('2d')!;
    let t = 0;
    let animId: number;

    // Dot locations representing global presence
    const dots = [
      { lon: 0.3, lat: 0.2 },   // North America
      { lon: 1.1, lat: -0.4 },  // Europe
      { lon: 2.0, lat: 0.6 },   // Asia
      { lon: 3.4, lat: -0.1 },  // Middle East
      { lon: 4.8, lat: 0.3 },   // Africa
      { lon: 5.5, lat: -0.5 },  // Australia
    ];

    function draw() {
      // Pause when tab not visible
      if (document.hidden) {
        animId = requestAnimationFrame(draw);
        return;
      }

      const W = c!.width = c!.offsetWidth;
      const H = c!.height = c!.offsetHeight;
      ctx.clearRect(0, 0, W, H);

      const cx = W / 2;
      const cy = H / 2;
      const R = Math.min(W, H) * 0.32;
      t += 0.005;

      // Latitude rings
      for (let lat = -75; lat <= 75; lat += 25) {
        const ry = Math.sin(lat * Math.PI / 180) * R;
        const rx = Math.cos(lat * Math.PI / 180) * R;
        ctx.beginPath();
        ctx.ellipse(cx, cy + ry, rx, rx * 0.28, 0, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(201,168,76,0.2)';
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      // Longitude arcs
      for (let i = 0; i < 8; i++) {
        const angle = t + (i / 8) * Math.PI * 2;
        ctx.beginPath();
        for (let a = 0; a <= Math.PI * 2; a += 0.05) {
          const x = cx + R * Math.sin(a) * Math.cos(angle);
          const y = cy + R * Math.cos(a);
          a === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.strokeStyle = 'rgba(201,168,76,0.22)';
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      // Outer circle
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(201,168,76,0.4)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Animated location dots
      for (const d of dots) {
        const lon = d.lon + t * 1.2;
        const x = cx + R * Math.cos(d.lat) * Math.sin(lon);
        const y = cy + R * Math.sin(d.lat);
        const visibility = Math.cos(d.lat) * Math.cos(lon);

        if (visibility > 0.1) {
          // Pulse ring
          ctx.beginPath();
          ctx.arc(x, y, 5 + Math.sin(t * 3 + d.lon) * 2, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(201,168,76,${visibility * 0.3})`;
          ctx.lineWidth = 1;
          ctx.stroke();

          // Dot
          ctx.beginPath();
          ctx.arc(x, y, 3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(201,168,76,${visibility * 0.9})`;
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(draw);
    }

    const onVisibility = () => { if (!document.hidden) draw(); };
    document.addEventListener('visibilitychange', onVisibility);

    draw();

    return () => {
      cancelAnimationFrame(animId);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [ref]);
}

export function useParticleCanvas(ref: React.RefObject<HTMLCanvasElement | null>) {
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext('2d')!;
    const pts: Particle[] = [];
    let animId: number;

    for (let i = 0; i < 55; i++) {
      pts.push({
        x: Math.random() * 900,
        y: Math.random() * 400,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 2 + 1,
      });
    }

    function draw() {
      // Pause when tab not visible
      if (document.hidden) {
        animId = requestAnimationFrame(draw);
        return;
      }

      const W = c!.width = c!.offsetWidth;
      const H = c!.height = c!.offsetHeight;
      ctx.clearRect(0, 0, W, H);

      // Move and draw particles
      for (const p of pts) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(201,168,76,0.3)';
        ctx.fill();
      }

      // Connect nearby particles with lines
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x;
          const dy = pts[i].y - pts[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 120) {
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.strokeStyle = `rgba(201,168,76,${0.12 * (1 - d / 120)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(draw);
    }

    const onVisibility = () => { if (!document.hidden) draw(); };
    document.addEventListener('visibilitychange', onVisibility);

    draw();

    return () => {
      cancelAnimationFrame(animId);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [ref]);
}