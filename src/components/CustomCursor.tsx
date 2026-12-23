import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [isPointer, setIsPointer] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Motion values for the inner dot
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const cursorXSpring = useSpring(cursorX, { damping: 25, stiffness: 400, mass: 0.5 });
  const cursorYSpring = useSpring(cursorY, { damping: 25, stiffness: 400, mass: 0.5 });

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const activate = () => setIsActive(true);
    window.addEventListener('mousemove', activate, { once: true, passive: true });
    return () => window.removeEventListener('mousemove', activate);
  }, []);

  useEffect(() => {
    if (!isActive || window.matchMedia('(pointer: coarse)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: { x: number, y: number, size: number, color: string, life: number, velocityX: number, velocityY: number }[] = [];
    const colors = ['#F4845F', '#E882B4', '#6EB5FF', '#6BBF7A', '#FFFFFF'];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    let mouseX = -100;
    let mouseY = -100;
    let lastMouseX = -100;
    let lastMouseY = -100;
    let needsRender = false;
    let animationFrameId: number | null = null;

    const scheduleRender = () => {
      if (animationFrameId === null) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      // Calculate speed for particle generation
      const dx = mouseX - lastMouseX;
      const dy = mouseY - lastMouseY;
      const distance = Math.sqrt(dx*dx + dy*dy);
      
      // Spawn particles when moving
      if (distance > 1) {
        const count = Math.min(Math.floor(distance / 4), 6); // Max 6 particles per frame to prevent lag
        for(let i=0; i<count; i++) {
           particles.push({
             x: mouseX + (Math.random() - 0.5) * 15,
             y: mouseY + (Math.random() - 0.5) * 15,
             size: Math.random() * 3 + 1.5,
             color: colors[Math.floor(Math.random() * colors.length)],
             life: 1,
             velocityX: (Math.random() - 0.5) * 2 - (dx * 0.02), // Slight drag opposite to mouse movement
             velocityY: (Math.random() - 0.5) * 2 - (dy * 0.02) + 0.5 // Slight drag + gravity
           });
        }
      }
      lastMouseX = mouseX;
      lastMouseY = mouseY;
      needsRender = true;
      scheduleRender();
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      setIsPointer(Boolean(target.closest('a, button, [role="button"], input, textarea, select')));
    };

    window.addEventListener('mousemove', moveCursor, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });

    const render = () => {
      animationFrameId = null;
      if (!needsRender && particles.length === 0) return;

      // Clear the canvas completely each frame
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // 1. Draw ambient spotlight following the cursor
      if (mouseX > 0 && mouseY > 0) {
        const gradient = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 400);
        gradient.addColorStop(0, 'rgba(255, 255, 255, 0.04)');
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      // 2. Draw trailing particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.life;
        ctx.shadowBlur = 12;
        ctx.shadowColor = p.color;
        ctx.fill();
        
        // Physics update
        p.x += p.velocityX;
        p.y += p.velocityY;
        p.life -= 0.015; // Fade out speed
      }
      
      // Reset canvas context state
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      
      // Remove dead particles
      particles = particles.filter(p => p.life > 0);
      needsRender = false;
      if (particles.length > 0) {
        scheduleRender();
      }
    };

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('resize', resize);
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [isActive, cursorX, cursorY]);

  if (typeof window === 'undefined' || !isActive) return null;

  return (
    <>
      {/* Canvas for Particles & Spotlight */}
      <canvas 
        ref={canvasRef} 
        className="fixed inset-0 pointer-events-none z-[9998] hidden md:block"
      />

      {/* Outer Glow / Ring (Follows with Spring physics) */}
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 rounded-full border border-black/20 dark:border-white/30 pointer-events-none z-[9999] mix-blend-screen hidden md:block"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: '-50%',
          translateY: '-50%',
          scale: isPointer ? 1.8 : 1,
          backgroundColor: isPointer ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
          borderColor: isPointer ? 'rgba(255, 255, 255, 0.8)' : 'rgba(255, 255, 255, 0.3)',
        }}
        transition={{ scale: { type: "spring", stiffness: 300, damping: 20 } }}
      />
      
      {/* Inner Dot (Instant track) */}
      <motion.div
        className="fixed top-0 left-0 w-2.5 h-2.5 bg-white rounded-full pointer-events-none z-[10000] hidden md:block shadow-[0_0_15px_white]"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          scale: isPointer ? 0 : 1,
        }}
        transition={{ scale: { type: "spring", stiffness: 300, damping: 20 } }}
      />
    </>
  );
}
