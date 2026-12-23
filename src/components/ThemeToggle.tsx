import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from './ThemeProvider';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={isDark}
      className={`relative w-[60px] h-8 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-300 shadow-inner focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4845F] ${
        isDark ? 'bg-white/10 border border-white/20' : 'bg-gray-200 border border-black/5'
      }`}
    >
      <motion.div
        className="w-6 h-6 bg-white rounded-full shadow-[0_2px_5px_rgba(0,0,0,0.2)] flex items-center justify-center overflow-hidden z-10"
        layout
        transition={{ type: "spring", stiffness: 700, damping: 30 }}
        animate={{
          x: isDark ? 26 : 0
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {isDark ? (
            <motion.div
              key="moon"
              initial={{ y: -20, opacity: 0, rotate: -90 }}
              animate={{ y: 0, opacity: 1, rotate: 0 }}
              exit={{ y: 20, opacity: 0, rotate: 90 }}
              transition={{ duration: 0.15 }}
            >
              <Moon size={14} className="text-slate-700" strokeWidth={2.5} aria-hidden="true" />
            </motion.div>
          ) : (
            <motion.div
              key="sun"
              initial={{ y: 20, opacity: 0, rotate: 90 }}
              animate={{ y: 0, opacity: 1, rotate: 0 }}
              exit={{ y: -20, opacity: 0, rotate: -90 }}
              transition={{ duration: 0.15 }}
            >
              <Sun size={14} className="text-orange-500" strokeWidth={2.5} aria-hidden="true" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </button>
  );
}
