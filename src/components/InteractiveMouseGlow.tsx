import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  size: number;
  baseSize: number;
  color: string;
  vx: number;
  vy: number;
  alpha: number;
  baseAlpha: number;
  pulsePhase: number;
  pulseSpeed: number;
}

interface InteractiveMouseGlowProps {
  theme?: 'light' | 'dark';
  density?: 'normal' | 'high';
}

export const InteractiveMouseGlow: React.FC<InteractiveMouseGlowProps> = ({ theme = 'light', density = 'high' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    // Mouse coordinates with target interpolation for smooth inertia
    const mouse = {
      x: width / 2,
      y: height / 2,
      targetX: width / 2,
      targetY: height / 2,
      isHovered: false
    };

    // Resize handler
    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth || window.innerWidth;
      height = canvas.height = canvas.parentElement.clientHeight || window.innerHeight;
      initParticles();
    };

    // Mousemove handler
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left;
      mouse.targetY = e.clientY - rect.top;
      mouse.isHovered = true;
    };

    const handleMouseLeave = () => {
      mouse.isHovered = false;
      mouse.targetX = width / 2;
      mouse.targetY = height / 2;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    // Palette configuration based on theme
    let particles: Particle[] = [];
    const isDark = theme === 'dark';

    const colors = isDark
      ? [
          'rgba(56, 189, 248, ',  // Sky 400
          'rgba(129, 140, 248, ', // Indigo 400
          'rgba(192, 132, 252, ', // Purple 400
          'rgba(34, 211, 238, ',  // Cyan 400
          'rgba(99, 102, 241, '   // Electric Indigo
        ]
      : [
          'rgba(0, 113, 227, ',   // Apple Blue (#0071e3)
          'rgba(99, 102, 241, ',  // Indigo
          'rgba(14, 165, 233, ',  // Sky
          'rgba(168, 85, 247, ',  // Violet
          'rgba(20, 184, 166, '   // Teal
        ];

    const initParticles = () => {
      particles = [];
      const areaFactor = density === 'high' ? 4500 : 7500;
      const maxParticles = density === 'high' ? 130 : 80;
      const count = Math.min(Math.floor((width * height) / areaFactor), maxParticles);

      for (let i = 0; i < count; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        const colorPrefix = colors[Math.floor(Math.random() * colors.length)];
        const baseAlpha = isDark ? 0.3 + Math.random() * 0.45 : 0.2 + Math.random() * 0.4;
        const baseSize = 1.8 + Math.random() * 2.8;

        particles.push({
          x,
          y,
          baseX: x,
          baseY: y,
          size: baseSize,
          baseSize,
          color: colorPrefix,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          alpha: baseAlpha,
          baseAlpha,
          pulsePhase: Math.random() * Math.PI * 2,
          pulseSpeed: 0.02 + Math.random() * 0.03
        });
      }
    };

    initParticles();

    // Render loop
    const render = () => {
      mouse.x += (mouse.targetX - mouse.x) * 0.06;
      mouse.y += (mouse.targetY - mouse.y) * 0.06;

      ctx.clearRect(0, 0, width, height);

      // 1. Draw Mouse Ambient Radial Spotlight
      const primaryGlow = ctx.createRadialGradient(
        mouse.x,
        mouse.y,
        0,
        mouse.x,
        mouse.y,
        Math.max(width, height) * 0.45
      );

      if (isDark) {
        primaryGlow.addColorStop(0, 'rgba(56, 189, 248, 0.14)');
        primaryGlow.addColorStop(0.35, 'rgba(99, 102, 241, 0.08)');
        primaryGlow.addColorStop(0.7, 'rgba(168, 85, 247, 0.03)');
        primaryGlow.addColorStop(1, 'rgba(2, 6, 23, 0)');
      } else {
        primaryGlow.addColorStop(0, 'rgba(0, 113, 227, 0.09)');
        primaryGlow.addColorStop(0.35, 'rgba(99, 102, 241, 0.05)');
        primaryGlow.addColorStop(0.7, 'rgba(168, 85, 247, 0.02)');
        primaryGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
      }

      ctx.fillStyle = primaryGlow;
      ctx.fillRect(0, 0, width, height);

      // Core soft cursor aura
      const coreGlow = ctx.createRadialGradient(
        mouse.x,
        mouse.y,
        0,
        mouse.x,
        mouse.y,
        160
      );

      if (isDark) {
        coreGlow.addColorStop(0, 'rgba(56, 189, 248, 0.22)');
        coreGlow.addColorStop(0.6, 'rgba(99, 102, 241, 0.08)');
        coreGlow.addColorStop(1, 'rgba(2, 6, 23, 0)');
      } else {
        coreGlow.addColorStop(0, 'rgba(0, 113, 227, 0.15)');
        coreGlow.addColorStop(0.6, 'rgba(99, 102, 241, 0.05)');
        coreGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
      }

      ctx.fillStyle = coreGlow;
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, 160, 0, Math.PI * 2);
      ctx.fill();

      // 2. Draw Floating & Interactive Antigravity Particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        p.baseX += p.vx;
        p.baseY += p.vy;

        if (p.baseX < 0) p.baseX = width;
        if (p.baseX > width) p.baseX = 0;
        if (p.baseY < 0) p.baseY = height;
        if (p.baseY > height) p.baseY = 0;

        // Gentle breathing pulse
        p.pulsePhase += p.pulseSpeed;
        const sizePulse = Math.sin(p.pulsePhase) * 0.4;
        p.size = Math.max(1, p.baseSize + sizePulse);

        const dx = mouse.x - p.baseX;
        const dy = mouse.y - p.baseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = 240;

        if (dist < maxDist) {
          const force = (1 - dist / maxDist) * 42;
          const angle = Math.atan2(dy, dx);
          p.x = p.baseX - Math.cos(angle) * force;
          p.y = p.baseY - Math.sin(angle) * force;
          p.alpha = Math.min(0.95, p.baseAlpha + (1 - dist / maxDist) * 0.45);
        } else {
          p.x += (p.baseX - p.x) * 0.05;
          p.y += (p.baseY - p.y) * 0.05;
          p.alpha += (p.baseAlpha + Math.sin(p.pulsePhase) * 0.1 - p.alpha) * 0.05;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${Math.max(0.1, p.alpha)})`;
        ctx.shadowBlur = dist < maxDist ? 14 : 4;
        ctx.shadowColor = `${p.color}0.7)`;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Connect nearby particles with subtle illuminated constellation lines
        if (dist < maxDist * 0.95) {
          for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const dx2 = p.x - p2.x;
            const dy2 = p.y - p2.y;
            const dist2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);

            if (dist2 < 130) {
              const lineAlpha = (1 - dist2 / 130) * (1 - dist / maxDist) * (isDark ? 0.35 : 0.25);
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.strokeStyle = isDark
                ? `rgba(56, 189, 248, ${lineAlpha})`
                : `rgba(0, 113, 227, ${lineAlpha})`;
              ctx.lineWidth = 0.85;
              ctx.stroke();
            }
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [theme, density]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0 transition-opacity duration-500"
    />
  );
};
