'use client';
import { useEffect, useRef } from 'react';

interface Particle {
  x: number; y: number;
  vx: number; vy: number;
  r: number;
  color: string;
  opacity: number;
  phase: number;
  speed: number;
}

export default function HeroBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let W = 0, H = 0, raf = 0;
    const particles: Particle[] = [];
    const COLORS = [
      'rgba(139,92,246,', // purple
      'rgba(167,139,250,', // light purple
      'rgba(16,185,129,',  // teal
      'rgba(52,211,153,',  // light teal
      'rgba(96,165,250,',  // blue
      'rgba(255,255,255,', // white
    ];
    const CONNECT_DIST = 160;
    const COUNT = 75;

    function resize() {
      W = canvas!.width = canvas!.offsetWidth;
      H = canvas!.height = canvas!.offsetHeight;
    }

    function spawn(): Particle {
      return {
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.8 + 0.4,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        opacity: Math.random() * 0.55 + 0.15,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.008 + 0.003,
      };
    }

    function init() {
      resize();
      particles.length = 0;
      for (let i = 0; i < COUNT; i++) particles.push(spawn());
    }

    let t = 0;
    function draw() {
      ctx!.clearRect(0, 0, W, H);
      t += 0.016;

      // Animate particles
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        // Wrap edges
        if (p.x < -10) p.x = W + 10;
        if (p.x > W + 10) p.x = -10;
        if (p.y < -10) p.y = H + 10;
        if (p.y > H + 10) p.y = -10;
      }

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i], b = particles[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONNECT_DIST) {
            const alpha = (1 - dist / CONNECT_DIST) * 0.18;
            // Blend particle colors
            ctx!.beginPath();
            const grad = ctx!.createLinearGradient(a.x, a.y, b.x, b.y);
            grad.addColorStop(0, a.color + alpha + ')');
            grad.addColorStop(1, b.color + alpha + ')');
            ctx!.strokeStyle = grad;
            ctx!.lineWidth = 0.7;
            ctx!.moveTo(a.x, a.y);
            ctx!.lineTo(b.x, b.y);
            ctx!.stroke();
          }
        }
      }

      // Draw particles
      for (const p of particles) {
        const pulse = p.opacity * (0.75 + 0.25 * Math.sin(t * p.speed * 60 + p.phase));
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx!.fillStyle = p.color + pulse + ')';
        ctx!.fill();

        // Glow for brighter particles
        if (pulse > 0.5) {
          ctx!.beginPath();
          ctx!.arc(p.x, p.y, p.r * 2.5, 0, Math.PI * 2);
          ctx!.fillStyle = p.color + (pulse * 0.12) + ')';
          ctx!.fill();
        }
      }

      raf = requestAnimationFrame(draw);
    }

    init();
    draw();

    const onResize = () => { resize(); }
    window.addEventListener('resize', onResize, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute', inset: 0,
        width: '100%', height: '100%',
        pointerEvents: 'none',
        opacity: 0.9,
      }}
    />
  );
}
