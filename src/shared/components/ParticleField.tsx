import { useEffect, useRef } from 'react';

export function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // High performance resize
    let w = canvas.width = window.innerWidth;
    let h = canvas.height = window.innerHeight;

    let resizeTimeout: number | undefined;
    const handleResize = () => {
      if (resizeTimeout) cancelAnimationFrame(resizeTimeout);
      resizeTimeout = requestAnimationFrame(() => {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
      });
    };
    window.addEventListener('resize', handleResize, { passive: true });

    const particles: {x: number, y: number, r: number, vx: number, vy: number}[] = [];
    // Canvas cannot read var(), so resolve the live token value (§2.1).
    const tokenColor = getComputedStyle(document.documentElement)
      .getPropertyValue('--text2')
      .trim();
    const config = {
      count: window.innerWidth > 1000 ? 150 : 75,
      speed: 0.3,
      color: tokenColor || getComputedStyle(document.body).color
    };

    for(let i = 0; i < config.count; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 2 + 0.5,
        vx: (Math.random() - 0.5) * config.speed * 2,
        vy: (Math.random() - 0.5) * config.speed * 2
      });
    }

    let animationFrameId: number;

    const draw = () => {
      if (document.hidden) return;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = config.color;
      
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        
        if(p.x < 0) p.x = w;
        if(p.x > w) p.x = 0;
        if(p.y < 0) p.y = h;
        if(p.y > h) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    const handleVisibility = () => {
      if (!document.hidden) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = requestAnimationFrame(draw);
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
      cancelAnimationFrame(animationFrameId);
      if (resizeTimeout) cancelAnimationFrame(resizeTimeout);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 z-0 pointer-events-none opacity-50 mix-blend-screen"
    />
  );
}
