import { useEffect, useRef } from "react";

// Slow-falling confetti: small colored rectangles drift down from the top,
// swaying gently side to side and tumbling, then respawn at the top.
const COLORS = ["#4285F4", "#EA4335", "#FBBC05", "#34A853", "#A142F4", "#F439A0"];
const DENSITY_DIVISOR = 90; // lower = more particles
const FALL_MIN = 0.15;
const FALL_MAX = 0.4;

function hexToRgb(hex) {
  const v = parseInt(hex.slice(1), 16);
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
}

function randRange(min, max) {
  return min + Math.random() * (max - min);
}

export function ConfettiField({ containerRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");

    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles = [];
    let raf;
    let time = 0;

    function makeParticle(spreadFullHeight) {
      return {
        x: randRange(0, width),
        y: spreadFullHeight ? randRange(0, height) : -randRange(0, 40),
        vy: randRange(FALL_MIN, FALL_MAX),
        swayAmp: randRange(8, 24),
        swaySpeed: randRange(0.006, 0.016),
        phase: Math.random() * Math.PI * 2,
        rotation: randRange(0, Math.PI * 2),
        rotationSpeed: randRange(-0.02, 0.02),
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        w: randRange(4, 7),
        h: randRange(6, 11),
        alpha: randRange(0.55, 0.9),
      };
    }

    function buildParticles() {
      const count = Math.round((width * height) / (DENSITY_DIVISOR * DENSITY_DIVISOR));
      particles = Array.from({ length: count }, () => makeParticle(true));
    }

    function resize() {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildParticles();
    }

    const colorCache = new Map();
    function rgbOf(hex) {
      if (!colorCache.has(hex)) colorCache.set(hex, hexToRgb(hex));
      return colorCache.get(hex);
    }

    function tick() {
      time += 1;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y += p.vy;
        p.rotation += p.rotationSpeed;

        if (p.y > height + 20) {
          particles[i] = makeParticle(false);
          continue;
        }

        const drawX = p.x + Math.sin(time * p.swaySpeed + p.phase) * p.swayAmp;
        const [r, g, b] = rgbOf(p.color);

        ctx.save();
        ctx.translate(drawX, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${p.alpha})`;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }

      raf = requestAnimationFrame(tick);
    }

    resize();
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, [containerRef]);

  return <canvas ref={canvasRef} className="particle-field" />;
}
