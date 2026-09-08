import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from './ThemeProvider';

export function Preloader() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [isLoading, setIsLoading] = useState(true);
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    // Disable scroll while loading
    document.body.style.overflow = 'hidden';

    // Simulate fast loading progress
    const interval = setInterval(() => {
      setCounter(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsLoading(false);
            document.body.style.overflow = 'auto'; // Re-enable scroll
          }, 600); // Short pause at 100% before revealing
          return 100;
        }
        // Random increment for realistic loading feel
        return prev + Math.floor(Math.random() * 10) + 2;
      });
    }, 40);

    return () => {
      clearInterval(interval);
      document.body.style.overflow = 'auto';
    };
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <div className="fixed inset-0 z-[100] pointer-events-none">
          
          {/* Staggered Vertical Curtains */}
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ height: "100vh" }}
              exit={{ height: 0 }}
              transition={{ 
                duration: 0.8, 
                delay: i * 0.1, 
                ease: [0.76, 0, 0.24, 1] // Custom highly cinematic easing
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
            exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 flex flex-col items-center justify-center z-[101]"
          >
            {/* Split Text Animation */}
            <div className="overflow-hidden">
               <motion.h1 
                  initial={{ y: 150 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
                  className="font-anton text-7xl sm:text-9xl md:text-[150px] text-gray-900 dark:text-white tracking-widest uppercase leading-none m-0"
               >
                 AKRAM
               </motion.h1>
            </div>
            
            <div className="overflow-hidden mt-[-10px] md:mt-[-20px]">
               <motion.h1 
                  initial={{ y: -150 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
                  className="font-anton text-7xl sm:text-9xl md:text-[150px] text-transparent tracking-widest uppercase leading-none m-0 transition-colors duration-500"
                  style={{ WebkitTextStroke: isDark ? "2px rgba(255,255,255,0.8)" : "2px rgba(17,24,39,0.8)" }}
               >
                 PASHA
               </motion.h1>
            </div>
            
            {/* Loading Percentage */}
            <motion.div 
               className="absolute bottom-12 flex flex-col items-center"
            >
               <span className="font-mono text-sm sm:text-base tracking-[0.4em] text-[#6EB5FF] font-bold">
                 LOADING {counter}%
               </span>
               <div className="w-48 h-[2px] bg-black/5 dark:bg-white/10 mt-4 overflow-hidden">
                 <motion.div 
                   className="h-full bg-[#6EB5FF]"
                   initial={{ width: 0 }}
                   animate={{ width: `${counter}%` }}
                   transition={{ duration: 0.1 }}
                 />
               </div>
            </motion.div>
          </motion.div>

        </div>
      )}
    </AnimatePresence>
  );
}
