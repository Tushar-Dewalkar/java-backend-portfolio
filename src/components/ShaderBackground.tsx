import React, { useEffect, useRef } from 'react';

export const ShaderBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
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
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    // Particle nodes for grid
    const cols = 24;
    const rows = 16;
    let time = 0;

    const render = () => {
      time += 0.015;
      // Smooth mouse follow
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      ctx.fillStyle = '#0A0A0B';
      ctx.fillRect(0, 0, width, height);

      // Subtle radial gradient centered on mouse
      const radialGradient = ctx.createRadialGradient(
        mouseX,
        mouseY,
        20,
        mouseX,
        mouseY,
        Math.max(width, height) * 0.6
      );
      radialGradient.addColorStop(0, 'rgba(14, 165, 233, 0.08)');
      radialGradient.addColorStop(0.5, 'rgba(139, 92, 246, 0.03)');
      radialGradient.addColorStop(1, 'rgba(10, 10, 11, 0)');
      ctx.fillStyle = radialGradient;
      ctx.fillRect(0, 0, width, height);

      // Draw subtle grid lines
      const stepX = width / cols;
      const stepY = height / rows;

      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(30, 41, 59, 0.25)';

      // Vertical lines
      for (let i = 0; i <= cols; i++) {
        const x = i * stepX;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      // Horizontal lines
      for (let j = 0; j <= rows; j++) {
        const y = j * stepY;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw intersections with subtle animated glow near cursor or periodic pulse
      for (let i = 0; i <= cols; i++) {
        for (let j = 0; j <= rows; j++) {
          const x = i * stepX;
          const y = j * stepY;
          const dist = Math.hypot(x - mouseX, y - mouseY);
          const maxDist = 260;

          if (dist < maxDist) {
            const intensity = (1 - dist / maxDist) * 0.8;
            ctx.fillStyle = `rgba(14, 165, 233, ${intensity})`;
            ctx.beginPath();
            ctx.arc(x, y, 2.5, 0, Math.PI * 2);
            ctx.fill();

            // Connecting laser line to mouse if very close
            if (dist < 140) {
              ctx.strokeStyle = `rgba(14, 165, 233, ${(1 - dist / 140) * 0.25})`;
              ctx.beginPath();
              ctx.moveTo(x, y);
              ctx.lineTo(mouseX, mouseY);
              ctx.stroke();
            }
          } else if ((i + j) % 6 === 0) {
            const wave = Math.sin(time + i * 0.5 + j * 0.3);
            if (wave > 0.7) {
              ctx.fillStyle = `rgba(139, 92, 246, ${(wave - 0.7) * 0.4})`;
              ctx.beginPath();
              ctx.arc(x, y, 1.8, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="hero-shader-canvas"
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
};
