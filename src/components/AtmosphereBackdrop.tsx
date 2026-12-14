import { useEffect, useRef, useState } from 'react';

type ColorScheme = 'light' | 'dark';

interface StarParticle {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  twinkleSpeed: number;
  phase: number;
  color: string;
}

interface DriftParticle {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  alpha: number;
  swayAmp: number;
  swaySpeed: number;
  phase: number;
  color: string;
  glow: boolean;
}

interface ShootingStar {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
  nextSpawnAt: number;
}

const NIGHT_STAR_COLORS = [
  '240, 246, 255',
  '186, 238, 255',
  '214, 198, 255',
  '148, 242, 236',
  '253, 224, 165',
] as const;

const NIGHT_DUST_COLORS = [
  '103, 232, 249',
  '192, 132, 252',
  '251, 191, 114',
  '226, 236, 255',
] as const;

// Radiant sun-glint & pale solar-gold tones (lighter than sandstone canvas so they never read as dark screen smudges)
const DAY_GLINT_COLORS = [
  '255, 253, 242',
  '255, 246, 196',
  '254, 232, 148',
  '255, 221, 138',
] as const;

function resolveEffectiveScheme(): ColorScheme {
  if (typeof document === 'undefined') return 'dark';
  const metaContent = document
    .querySelector('meta[name="color-scheme"]')
    ?.getAttribute('content');
  if (metaContent === 'light' || metaContent === 'dark') {
    return metaContent;
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function AtmosphereBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [scheme, setScheme] = useState<ColorScheme>(() => resolveEffectiveScheme());

  useEffect(() => {
    const sync = () => setScheme(resolveEffectiveScheme());
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const metaEl = document.querySelector('meta[name="color-scheme"]');

    const observer =
      metaEl && typeof MutationObserver !== 'undefined'
        ? new MutationObserver(sync)
        : null;
    if (metaEl && observer) {
      observer.observe(metaEl, { attributes: true, attributeFilter: ['content'] });
    }

    media.addEventListener('change', sync);
    return () => {
      observer?.disconnect();
      media.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const forcedColorsQuery = window.matchMedia('(forced-colors: active)');

    let width = 0;
    let height = 0;
    let dpr = 1;
    let stars: StarParticle[] = [];
    let particles: DriftParticle[] = [];
    const meteor: ShootingStar = {
      active: false,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      length: 0,
      life: 0,
      maxLife: 1,
      nextSpawnAt: 4.5,
    };

    const buildParticles = () => {
      const areaScale = Math.min(1.25, Math.max(0.48, (width * height) / (1440 * 900)));

      if (scheme === 'dark') {
        const starCount = Math.round(105 * areaScale);
        const dustCount = Math.round(34 * areaScale);

        stars = Array.from({ length: starCount }, () => {
          const yBias = Math.pow(Math.random(), 1.18);
          return {
            x: Math.random() * width,
            y: yBias * height * 0.92,
            radius: 0.55 + Math.pow(Math.random(), 2.1) * 1.45,
            baseAlpha: 0.28 + Math.random() * 0.66,
            twinkleSpeed: 0.7 + Math.random() * 1.9,
            phase: Math.random() * Math.PI * 2,
            color: NIGHT_STAR_COLORS[Math.floor(Math.random() * NIGHT_STAR_COLORS.length)],
          };
        });

        particles = Array.from({ length: dustCount }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: 1.0 + Math.random() * 2.1,
          vx: 0.06 + Math.random() * 0.18,
          vy: -0.09 + Math.random() * 0.14,
          alpha: 0.16 + Math.random() * 0.36,
          swayAmp: 0.08 + Math.random() * 0.18,
          swaySpeed: 0.5 + Math.random() * 1.1,
          phase: Math.random() * Math.PI * 2,
          color: NIGHT_DUST_COLORS[Math.floor(Math.random() * NIGHT_DUST_COLORS.length)],
          glow: Math.random() > 0.35,
        }));
      } else {
        stars = [];
        const moteCount = Math.round(46 * areaScale);

        particles = Array.from({ length: moteCount }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: 1.0 + Math.random() * 2.2,
          vx: -0.06 + Math.random() * 0.18,
          vy: -(0.22 + Math.random() * 0.44),
          alpha: 0.38 + Math.random() * 0.44,
          swayAmp: 0.22 + Math.random() * 0.38,
          swaySpeed: 1.2 + Math.random() * 1.6,
          phase: Math.random() * Math.PI * 2,
          color: DAY_GLINT_COLORS[Math.floor(Math.random() * DAY_GLINT_COLORS.length)],
          glow: true,
        }));
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildParticles();
    };

    const drawFrame = (elapsedSec: number, stepScale: number, animate: boolean) => {
      ctx.clearRect(0, 0, width, height);
      if (forcedColorsQuery.matches) return;

      if (scheme === 'dark') {
        for (const star of stars) {
          const twinkle = animate
            ? 0.68 + 0.32 * Math.sin(elapsedSec * star.twinkleSpeed + star.phase)
            : 0.85;
          const horizonFade = 1 - Math.max(0, (star.y / height - 0.72) / 0.28) * 0.55;
          const alpha = star.baseAlpha * twinkle * horizonFade;

          ctx.fillStyle = `rgba(${star.color}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
          ctx.fill();
        }

        for (const p of particles) {
          if (animate) {
            p.x += (p.vx + Math.sin(elapsedSec * p.swaySpeed + p.phase) * p.swayAmp) * stepScale;
            p.y += p.vy * stepScale;

            if (p.x > width + 12) p.x = -12;
            else if (p.x < -12) p.x = width + 12;
            if (p.y > height + 12) p.y = -12;
            else if (p.y < -12) p.y = height + 12;
          }

          if (p.glow) {
            const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 3.4);
            grad.addColorStop(0, `rgba(${p.color}, ${p.alpha.toFixed(3)})`);
            grad.addColorStop(1, `rgba(${p.color}, 0)`);
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius * 3.4, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = `rgba(${p.color}, ${p.alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        if (animate) {
          if (!meteor.active && elapsedSec >= meteor.nextSpawnAt) {
            meteor.active = true;
            meteor.x = width * (0.18 + Math.random() * 0.58);
            meteor.y = height * (0.06 + Math.random() * 0.24);
            const speed = 11 + Math.random() * 5;
            const angle = Math.PI * (0.14 + Math.random() * 0.08);
            meteor.vx = Math.cos(angle) * speed;
            meteor.vy = Math.sin(angle) * speed;
            meteor.length = 64 + Math.random() * 44;
            meteor.life = 0;
            meteor.maxLife = 28 + Math.random() * 14;
          }

          if (meteor.active) {
            meteor.x += meteor.vx * stepScale;
            meteor.y += meteor.vy * stepScale;
            meteor.life += stepScale;

            const progress = meteor.life / meteor.maxLife;
            const fade = Math.sin(Math.min(1, progress) * Math.PI) * 0.65;
            const norm = Math.hypot(meteor.vx, meteor.vy) || 1;
            const tailX = meteor.x - (meteor.vx / norm) * meteor.length;
            const tailY = meteor.y - (meteor.vy / norm) * meteor.length;

            const lineGrad = ctx.createLinearGradient(meteor.x, meteor.y, tailX, tailY);
            lineGrad.addColorStop(0, `rgba(224, 248, 255, ${fade.toFixed(3)})`);
            lineGrad.addColorStop(1, 'rgba(103, 232, 249, 0)');

            ctx.strokeStyle = lineGrad;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(meteor.x, meteor.y);
            ctx.lineTo(tailX, tailY);
            ctx.stroke();

            if (meteor.life >= meteor.maxLife || meteor.x > width + 80 || meteor.y > height * 0.7) {
              meteor.active = false;
              meteor.nextSpawnAt = elapsedSec + 8.5 + Math.random() * 7;
            }
          }
        }
      } else {
        // Light mode: subtle rising desert heat-mirage shimmer ribbons near lower horizon
        for (let band = 0; band < 3; band += 1) {
          const baseY = height * (0.78 + band * 0.075);
          const phaseOffset = animate ? elapsedSec * (0.9 + band * 0.25) : band * 1.4;
          ctx.strokeStyle = 'rgba(255, 250, 232, 0.26)';
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          for (let x = 0; x <= width; x += 28) {
            const waveY =
              baseY +
              Math.sin(x * 0.012 + phaseOffset) * 3.5 +
              Math.cos(x * 0.026 - phaseOffset * 0.7) * 1.8;
            if (x === 0) ctx.moveTo(x, waveY);
            else ctx.lineTo(x, waveY);
          }
          ctx.stroke();
        }

        // Radiant sun-glint dust motes (softened across center reading zone so text stays pristine)
        for (const p of particles) {
          if (animate) {
            const mirageSway = Math.sin(elapsedSec * p.swaySpeed + p.phase) * p.swayAmp;
            p.x += (p.vx + mirageSway) * stepScale;
            p.y += p.vy * stepScale;

            if (p.y < -14) {
              p.y = height + 12;
              p.x = Math.random() * width;
            }
            if (p.x > width + 14) p.x = -14;
            else if (p.x < -14) p.x = width + 14;
          }

          const inReadingCore =
            p.x > width * 0.16 &&
            p.x < width * 0.84 &&
            p.y > height * 0.22 &&
            p.y < height * 0.8;
          const zoneScale = inReadingCore ? 0.42 : 1;
          const shimmer = animate
            ? 0.72 + 0.28 * Math.sin(elapsedSec * 2.2 + p.phase)
            : 0.88;
          const alpha = Math.min(0.92, p.alpha * shimmer * zoneScale);

          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 3.6);
          grad.addColorStop(0, `rgba(255, 254, 246, ${alpha.toFixed(3)})`);
          grad.addColorStop(0.42, `rgba(${p.color}, ${(alpha * 0.62).toFixed(3)})`);
          grad.addColorStop(1, `rgba(${p.color}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 3.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    resize();

    let rafId = 0;
    let startTs = 0;
    let prevTs = 0;

    const stopLoop = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const tick = (ts: number) => {
      if (startTs === 0) {
        startTs = ts;
        prevTs = ts;
      }
      const dtMs = Math.min(48, Math.max(0, ts - prevTs));
      prevTs = ts;
      const elapsedSec = (ts - startTs) / 1000;
      const stepScale = dtMs / 16.667 || 1;

      drawFrame(elapsedSec, stepScale, true);
      rafId = window.requestAnimationFrame(tick);
    };

    const syncPlayback = () => {
      stopLoop();
      if (forcedColorsQuery.matches) {
        ctx.clearRect(0, 0, width, height);
        return;
      }
      if (reducedMotionQuery.matches || document.hidden) {
        drawFrame(0, 1, false);
        return;
      }
      prevTs = 0;
      rafId = window.requestAnimationFrame(tick);
    };

    syncPlayback();

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', syncPlayback);
    reducedMotionQuery.addEventListener('change', syncPlayback);
    forcedColorsQuery.addEventListener('change', syncPlayback);

    return () => {
      stopLoop();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', syncPlayback);
      reducedMotionQuery.removeEventListener('change', syncPlayback);
      forcedColorsQuery.removeEventListener('change', syncPlayback);
    };
  }, [scheme]);

  return (
    <div className="atmosphere-backdrop" data-atmosphere={scheme} aria-hidden="true">
      <div className="atmosphere-backdrop__sky" />
      <canvas ref={canvasRef} className="atmosphere-backdrop__canvas" />
      <div className="atmosphere-backdrop__horizon" />
    </div>
  );
}
