import React, { useEffect, useRef } from 'react';
import { getMetaContent, getResolvedTheme } from '../lib/theme';

export const ShaderBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    let animationFrameId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let mouseX = width / 2;
    let mouseY = height / 2;
    let targetMouseX = mouseX;
    let targetMouseY = mouseY;

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = e.clientX;
      targetMouseY = e.clientY;
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      if (reduceMotion) drawFrame();
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    const cols = 20;
    const rows = 14;
    let time = 0;

    function drawFrame() {
      if (!ctx) return;
      const isDark = getResolvedTheme(getMetaContent()) === 'dark';

      ctx.clearRect(0, 0, width, height);

      // Subtle luxury radial warmth near pointer
      const radial = ctx.createRadialGradient(
        mouseX,
        mouseY,
        24,
        mouseX,
        mouseY,
        Math.max(width, height) * 0.55,
      );
      if (isDark) {
        radial.addColorStop(0, 'rgba(226, 190, 103, 0.07)');
        radial.addColorStop(0.45, 'rgba(59, 91, 157, 0.04)');
        radial.addColorStop(1, 'rgba(9, 11, 16, 0)');
      } else {
        radial.addColorStop(0, 'rgba(184, 134, 45, 0.07)');
        radial.addColorStop(0.5, 'rgba(24, 41, 77, 0.03)');
        radial.addColorStop(1, 'rgba(251, 249, 244, 0)');
      }
      ctx.fillStyle = radial;
      ctx.fillRect(0, 0, width, height);

      const stepX = width / cols;
      const stepY = height / rows;

      ctx.lineWidth = 1;
      ctx.strokeStyle = isDark ? 'rgba(226, 190, 103, 0.045)' : 'rgba(143, 99, 20, 0.055)';

      for (let i = 0; i <= cols; i++) {
        const x = i * stepX;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      for (let j = 0; j <= rows; j++) {
        const y = j * stepY;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      for (let i = 0; i <= cols; i++) {
        for (let j = 0; j <= rows; j++) {
          const x = i * stepX;
          const y = j * stepY;
          const dist = Math.hypot(x - mouseX, y - mouseY);
          const maxDist = 230;

          if (dist < maxDist && !reduceMotion) {
            const intensity = (1 - dist / maxDist) * (isDark ? 0.5 : 0.42);
            ctx.fillStyle = isDark
              ? `rgba(226, 190, 103, ${intensity})`
              : `rgba(143, 99, 20, ${intensity})`;
            ctx.beginPath();
            ctx.arc(x, y, 2, 0, Math.PI * 2);
            ctx.fill();
          } else if ((i + j) % 7 === 0) {
            const wave = reduceMotion ? 0.85 : Math.sin(time + i * 0.45 + j * 0.3);
            if (wave > 0.72) {
              ctx.fillStyle = isDark
                ? `rgba(147, 180, 255, ${(wave - 0.72) * 0.35})`
                : `rgba(24, 41, 77, ${(wave - 0.72) * 0.25})`;
              ctx.beginPath();
              ctx.arc(x, y, 1.5, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }
    }

    const render = () => {
      time += 0.012;
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;
      drawFrame();
      if (!reduceMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    render();

    const meta = document.querySelector('meta[name="color-scheme"]');
    const observer = meta
      ? new MutationObserver(() => {
          if (reduceMotion) drawFrame();
        })
      : null;
    if (meta && observer) {
      observer.observe(meta, { attributes: true, attributeFilter: ['content'] });
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      observer?.disconnect();
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="hero-shader-canvas"
      className="fixed inset-0 pointer-events-none z-0"
      aria-hidden="true"
    />
  );
};
