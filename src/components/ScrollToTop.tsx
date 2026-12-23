import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const { scrollYProgress } = useScroll();
  
  const pathLength = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0, y: 50, transition: { duration: 0.2 } }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className="fixed bottom-8 right-8 z-[100]"
        >
          <motion.button
            type="button"
            aria-label="Scroll to top"
            onClick={scrollToTop}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative flex items-center justify-center w-14 h-14 rounded-full cursor-pointer outline-none isolate focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6EB5FF]"
          >
            {/* Soft glowing background behind the button */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#6EB5FF]/40 to-[#3B82F6]/40 dark:from-[#3B82F6]/40 dark:to-[#E882B4]/40 blur-[8px] group-hover:blur-[12px] group-hover:opacity-80 transition-all duration-500 -z-20" />
            
            {/* Main glassmorphism button surface */}
            <div className="absolute inset-0 rounded-full bg-white/60 dark:bg-slate-900/60 backdrop-blur-md border border-white/60 dark:border-white/10 shadow-lg -z-10 group-hover:bg-white/90 dark:group-hover:bg-slate-800/80 transition-colors duration-300" />

            {/* Scroll Progress Ring SVG */}
            <svg
              aria-hidden="true"
              className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none drop-shadow-sm"
              viewBox="0 0 100 100"
            >
              {/* Background track */}
              <circle
                cx="50"
                cy="50"
                r="46"
                className="fill-none stroke-gray-300/40 dark:stroke-gray-600/40"
                strokeWidth="4"
              />
              {/* Animated progress indicator */}
              <motion.circle
                cx="50"
                cy="50"
                r="46"
                className="fill-none stroke-blue-500 dark:stroke-pink-500"
                strokeWidth="4"
                strokeLinecap="round"
                style={{ pathLength }}
              />
            </svg>

            {/* Inner hover glow */}
            <div className="absolute inset-1 rounded-full bg-gradient-to-tr from-blue-400/0 to-blue-400/0 group-hover:from-blue-400/10 group-hover:to-pink-400/10 dark:group-hover:from-blue-500/20 dark:group-hover:to-pink-500/20 transition-colors duration-500 -z-10" />

            {/* Animated Arrow Icon */}
            <motion.div
              animate={{ y: [0, -3, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="relative z-10 text-blue-600 dark:text-pink-400 drop-shadow-sm group-hover:text-blue-700 dark:group-hover:text-pink-300 transition-colors duration-300"
            >
              <ArrowUp size={24} className="stroke-[2.5px]" aria-hidden="true" />
            </motion.div>

            {/* Ripple effect on hover/active */}
            <div className="absolute inset-0 rounded-full border border-blue-400/0 group-hover:border-blue-400/30 dark:group-hover:border-pink-400/30 group-hover:scale-125 opacity-0 group-hover:opacity-100 transition-all duration-500 -z-10" />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
