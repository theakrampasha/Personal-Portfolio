import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from './ThemeProvider';

export function Preloader() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [isLoading, setIsLoading] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return false;
    }
    return true;
  });
  const counterTextRef = useRef<HTMLSpanElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isLoading) return;
    document.body.style.overflow = 'hidden';

    let current = 0;
    let lastTime = performance.now();
    let rafId = 0;
    let exitTimeout: ReturnType<typeof setTimeout> | undefined;

    const tick = (now: number) => {
      if (now - lastTime >= 24) {
        lastTime = now;
        current = Math.min(100, current + 4);
        if (counterTextRef.current) {
          counterTextRef.current.textContent = `LOADING ${current}%`;
        }
        if (progressBarRef.current) {
          progressBarRef.current.style.width = `${current}%`;
        }
      }

      if (current >= 100) {
        exitTimeout = setTimeout(() => {
          setIsLoading(false);
          document.body.style.overflow = 'auto';
        }, 200);
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      if (exitTimeout) clearTimeout(exitTimeout);
      document.body.style.overflow = 'auto';
    };
  }, [isLoading]);

  return (
    <AnimatePresence>
      {isLoading && (
        <div className="fixed inset-0 z-[100] pointer-events-none" aria-hidden="true">
          {/* Staggered Vertical Curtains */}
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ height: "100vh" }}
              exit={{ height: 0 }}
              transition={{ 
                duration: 0.65, 
                delay: i * 0.07, 
                ease: [0.76, 0, 0.24, 1]
              }}
              className="absolute top-0 bg-[#F3F4F6] dark:bg-[#050505] border-r border-black/5 dark:border-white/5"
              style={{ 
                left: `${i * 20}vw`, 
                width: "20vw" 
              }}
            />
          ))}

          {/* Centered Content */}
          <motion.div
            exit={{ opacity: 0, scale: 0.94, filter: "blur(8px)" }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 flex flex-col items-center justify-center z-[101]"
          >
            {/* Split Text Animation */}
            <div className="overflow-hidden">
               <motion.span 
                  initial={{ y: 150 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
                  className="block font-anton text-7xl sm:text-9xl md:text-[150px] text-gray-900 dark:text-white tracking-widest uppercase leading-none m-0"
               >
                 AKRAM
               </motion.span>
            </div>
            
            <div className="overflow-hidden mt-[-10px] md:mt-[-20px]">
               <motion.span 
                  initial={{ y: -150 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
                  className="block font-anton text-7xl sm:text-9xl md:text-[150px] text-transparent tracking-widest uppercase leading-none m-0 transition-colors duration-500"
                  style={{ WebkitTextStroke: isDark ? "2px rgba(255,255,255,0.8)" : "2px rgba(17,24,39,0.8)" }}
               >
                 PASHA
               </motion.span>
            </div>
            
            {/* Loading Percentage */}
            <div className="absolute bottom-12 flex flex-col items-center">
               <span ref={counterTextRef} className="font-mono text-sm sm:text-base tracking-[0.4em] text-[#6EB5FF] font-bold">
                 LOADING 0%
               </span>
               <div className="w-48 h-[2px] bg-black/5 dark:bg-white/10 mt-4 overflow-hidden">
                 <div 
                   ref={progressBarRef}
                   className="h-full bg-[#6EB5FF] transition-[width] duration-75 ease-linear"
                   style={{ width: '0%' }}
                 />
               </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
