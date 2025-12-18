import React, { useEffect, useRef } from 'react';
import { Particle } from '../types';

interface ExplosionProps {
  trigger: boolean;
  onComplete: () => void;
}

const Explosion: React.FC<ExplosionProps> = ({ trigger, onComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!trigger || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Resize canvas to full screen
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particles: Particle[] = [];
    const particleCount = 1200; // Increased for cinematic density
    // Expanded palette: Panther Red, Bright White, Deep Black, Dark Red, Metallic Gray
    const colors = ['#D90429', '#FFFFFF', '#000000', '#FF4D4D', '#8B0000', '#2B2B2B', '#A0A0A0'];

    // Initialize particles from center
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      
      // Dynamic physics: Split into "shockwave" (fast, small) and "debris" (slow, heavy)
      const isShockwave = Math.random() < 0.2;
      const baseSpeed = isShockwave ? (Math.random() * 40 + 30) : (Math.random() * 25 + 5);
      const size = isShockwave ? (Math.random() * 3 + 1) : (Math.random() * 10 + 3);
      
      particles.push({
        x: centerX,
        y: centerY,
        vx: Math.cos(angle) * baseSpeed,
        vy: Math.sin(angle) * baseSpeed,
        life: 1.0 + Math.random() * 0.4, // Varied lifespan
        color: colors[Math.floor(Math.random() * colors.length)],
        size: size,
        shape: Math.random() > 0.6 ? 'square' : 'circle', // More digital/tech feel
        angle: angle
      });
    }

    let animationFrameId: number;

    const render = () => {
      if (!ctx) return;
      
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      let activeParticles = 0;

      particles.forEach((p) => {
        if (p.life > 0) {
          activeParticles++;
          
          // Blast wave physics: Add outward acceleration that decays with life
          // This simulates the sustained force of the explosion pushing particles outward
          const blastImpulse = 1.5 * p.life; 
          p.vx += Math.cos(p.angle) * blastImpulse;
          p.vy += Math.sin(p.angle) * blastImpulse;

          // Physics update
          p.x += p.vx;
          p.y += p.vy;
          
          // Drag calculation
          // Slightly increased drag to counteract the continuous acceleration, creating a "burst then coast" feel
          p.vx *= 0.92; 
          p.vy *= 0.92;
          
          p.vy += 0.35; // Gravity
          p.life -= 0.01 + Math.random() * 0.01; // Random decay

          // Drawing
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.fillStyle = p.color;

          if (p.shape === 'square') {
            ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
          } else {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size / 2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      });

      if (activeParticles > 0) {
        animationFrameId = requestAnimationFrame(render);
      } else {
        onComplete();
      }
    };

    render();

    const handleResize = () => {
        if (canvasRef.current) {
            canvasRef.current.width = window.innerWidth;
            canvasRef.current.height = window.innerHeight;
        }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [trigger, onComplete]);

  if (!trigger) return null;

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 z-50 pointer-events-none print:hidden"
      style={{ mixBlendMode: 'screen' }}
    />
  );
};

export default Explosion;