import { useState, useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, Mouse, Download, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import { ThemeToggle } from './ThemeToggle';
import { useTheme } from './ThemeProvider';
import resumePdf from '../assets/Resume/Akram_Pasha_Resume_2026.pdf';

const IMAGES = [
  { src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/1.02464a56.png', bg: '#F4845F', panel: '#F79B7F' },
  { src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/3.4df853b4.png', bg: '#E882B4', panel: '#ED9DC4' },
  { src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/4.4457fbce.png', bg: '#6EB5FF', panel: '#8DC4FF' },
];

const Typewriter = ({ words }: { words: string[] }) => {
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    
    const i = loopNum % words.length;
    const fullText = words[i];

    if (!isDeleting && displayText.length < fullText.length) {
      timeout = setTimeout(() => {
        setDisplayText(fullText.slice(0, displayText.length + 1));
      }, 100);
    } else if (isDeleting && displayText.length > 0) {
      timeout = setTimeout(() => {
        setDisplayText(fullText.slice(0, displayText.length - 1));
      }, 50);
    } else if (!isDeleting && displayText.length === fullText.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2500);
    } else if (isDeleting && displayText.length === 0) {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, loopNum, words]);

  return (
    <span>
      {displayText}
      <motion.span 
        animate={{ opacity: [1, 0] }} 
        transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
      >
        |
      </motion.span>
    </span>
  );
};

const MagneticButton = ({ children, className, href, onClick }: any) => {
  const ref = useRef<HTMLAnchorElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.25, y: middleY * 0.25 });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      target="_blank"
      rel="noreferrer"
      onClick={onClick}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={className}
      whileHover="hover"
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.a>
  );
};

const ResumeButton = ({ href }: { href: string }) => {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isDownloading) return;
    
    setIsDownloading(true);
    
    // Play 3-second animation, then open the file
    setTimeout(() => {
      window.open(href, '_blank');
      setIsDownloading(false);
    }, 3000);
  };

  return (
    <MagneticButton 
      href={href} 
      onClick={handleClick}
      className="group relative flex items-center justify-center px-5 py-2.5 sm:px-6 sm:py-3 rounded-full overflow-hidden shadow-[0_10px_20px_rgba(0,0,0,0.1)] transition-all duration-500 cursor-pointer border border-black/20 dark:border-white/20 hover:border-white/40"
    >
      {/* Base Vibrant Gradient - Semi-transparent to blend with background */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#FF8A7A]/60 via-[#FF80B5]/60 to-[#9089FC]/60 backdrop-blur-xl transition-all duration-500 group-hover:opacity-100 opacity-90" />
      
      {/* Animated Shine Sweep on Hover */}
      <motion.div 
        className="absolute top-0 left-[-100%] w-[100%] h-full bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-[-20deg]"
        variants={{
          hover: { x: ["0%", "300%"] }
        }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Content wrapper */}
      <div className="relative z-10 flex items-center gap-3">
        {/* Text */}
        <span className="text-gray-900 dark:text-white font-bold text-[10px] sm:text-xs uppercase tracking-[0.1em] group-hover:tracking-[0.15em] transition-all duration-300 drop-shadow-sm min-w-[70px] text-center">
          {isDownloading ? "DOWNLOADING..." : "RESUME"}
        </span>

        {/* Icon & Ring Container */}
        <div className="relative flex items-center justify-center w-7 h-7 shrink-0">
          {/* Base Static Ring */}
          <div className={`absolute inset-0 rounded-full border border-black/20 dark:border-white transition-opacity duration-300 ${isDownloading ? 'opacity-20' : 'opacity-100'}`} />
          
          {/* Animated Hover Ring (Pulse outwards) */}
          {!isDownloading && (
            <motion.div 
              className="absolute inset-0 rounded-full border border-black/20 dark:border-white"
              variants={{ hover: { scale: 1.4, opacity: 0 } }}
              transition={{ duration: 1, repeat: Infinity, ease: "easeOut" }}
            />
          )}

          {/* 3-sec Click Progress Ring */}
          {isDownloading && (
            <svg className="absolute inset-0 w-full h-full -rotate-90 overflow-visible">
              <motion.circle 
                cx="14" cy="14" r="13" 
                fill="none" stroke="white" strokeWidth="1.5"
                strokeLinecap="round"
                strokeDasharray="82"
                initial={{ strokeDashoffset: 82 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 3, ease: "linear" }}
              />
            </svg>
          )}

          {/* Download Icon */}
          <motion.div
            animate={isDownloading ? { y: [0, -2, 0], scale: 1.1 } : {}}
            variants={{ hover: { y: [0, -2, 0] } }}
            transition={isDownloading ? { duration: 0.5, repeat: Infinity } : { duration: 1, repeat: Infinity }}
            className="flex items-center justify-center"
          >
            <Download size={13} strokeWidth={3} className="text-gray-900 dark:text-white drop-shadow-sm" />
          </motion.div>
        </div>
      </div>
    </MagneticButton>
  );
};

export function Hero() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Preload images
    IMAGES.forEach((img) => {
      const image = new Image();
      image.src = img.src;
    });
  }, []);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Autoplay carousel every 3 seconds
  useEffect(() => {
    const autoPlay = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % IMAGES.length);
    }, 3000);
    return () => clearInterval(autoPlay);
  }, [activeIndex]);

  const navigate = (direction: 'next' | 'prev') => {
    if (isAnimating) return;
    setIsAnimating(true);
    
    if (direction === 'next') {
      setActiveIndex((prev) => (prev + 1) % IMAGES.length);
    } else {
      setActiveIndex((prev) => (prev + IMAGES.length - 1) % IMAGES.length);
    }
    
    setTimeout(() => setIsAnimating(false), 650);
  };

  const getRoleStyle = (index: number) => {
    const role = 
      index === activeIndex ? 'center' :
      index === (activeIndex + IMAGES.length - 1) % IMAGES.length ? 'left' :
      index === (activeIndex + 1) % IMAGES.length ? 'right' :
      'back';

    const baseStyle = {
      transition: 'transform 650ms cubic-bezier(0.4,0,0.2,1), filter 650ms cubic-bezier(0.4,0,0.2,1), opacity 650ms cubic-bezier(0.4,0,0.2,1), left 650ms cubic-bezier(0.4,0,0.2,1), height 650ms cubic-bezier(0.4,0,0.2,1), bottom 650ms cubic-bezier(0.4,0,0.2,1)',
      willChange: 'transform, filter, opacity, left, height, bottom',
    };

    switch (role) {
      case 'center':
        return {
          ...baseStyle,
          transform: `translateX(-50%) scale(${isMobile ? 1.25 : 1.68})`,
          filter: 'blur(0px)',
          opacity: 1,
          zIndex: 20,
          left: '50%',
          height: isMobile ? '60%' : '92%',
          bottom: isMobile ? '22%' : '0',
        };
      case 'left':
        return {
          ...baseStyle,
          transform: 'translateX(-50%) scale(1)',
          filter: 'blur(2px)',
          opacity: 0.85,
          zIndex: 10,
          left: isMobile ? '20%' : '30%',
          height: isMobile ? '16%' : '28%',
          bottom: isMobile ? '32%' : '12%',
        };
      case 'right':
        return {
          ...baseStyle,
          transform: 'translateX(-50%) scale(1)',
          filter: 'blur(2px)',
          opacity: 0.85,
          zIndex: 10,
          left: isMobile ? '80%' : '70%',
          height: isMobile ? '16%' : '28%',
          bottom: isMobile ? '32%' : '12%',
        };
      case 'back':
        return {
          ...baseStyle,
          transform: 'translateX(-50%) scale(1)',
          filter: 'blur(4px)',
          opacity: 1,
          zIndex: 5,
          left: '50%',
          height: isMobile ? '13%' : '22%',
          bottom: isMobile ? '32%' : '12%',
        };
      default:
        return baseStyle;
    }
  };

  return (
    <div 
      ref={containerRef}
      className={`relative w-full overflow-hidden ${isDark ? 'bg-[#0A0A0A]' : ''}`}
      style={{
        backgroundColor: !isDark ? IMAGES[activeIndex].bg : undefined,
        transition: 'background-color 650ms cubic-bezier(0.4,0,0.2,1)',
        fontFamily: "'Inter', sans-serif"
      }}
    >
      <div className="relative w-full overflow-hidden" style={{ height: '100vh' }}>
        
        {/* Background ambient orbs mapped to carousel colors */}
        <div 
          className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] rounded-full mix-blend-screen filter blur-[150px] opacity-[0.15] pointer-events-none transition-colors duration-1000"
          style={{ backgroundColor: IMAGES[activeIndex].bg }}
        />
        <div 
          className="absolute bottom-[-20%] right-[-10%] w-[50vw] h-[50vw] rounded-full mix-blend-screen filter blur-[150px] opacity-[0.15] pointer-events-none transition-colors duration-1000"
          style={{ backgroundColor: IMAGES[(activeIndex + 1) % IMAGES.length].bg }}
        />

        {/* Grain overlay */}
        <div className="absolute inset-0 pointer-events-none z-50 opacity-40" style={{ backgroundSize: '200px 200px' }}>
          <svg className="w-full h-full opacity-[0.08]">
            <filter id="noise">
              <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" stitchTiles="stitch" />
            </filter>
            <rect width="100%" height="100%" filter="url(#noise)" />
          </svg>
        </div>

        {/* Giant ghost text */}
        <div className="absolute inset-x-0 flex items-center pointer-events-none select-none overflow-hidden" style={{ top: '18%', zIndex: 2 }}>
          <motion.div 
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="flex whitespace-nowrap"
          >
            {IMAGES.map((_, i) => (
              <h1 
                key={i}
                className="font-anton text-gray-900 dark:text-white uppercase m-0 leading-none opacity-20 mix-blend-overlay px-8"
                style={{ 
                  fontSize: 'clamp(90px, 28vw, 380px)', 
                  fontWeight: 900, 
                  letterSpacing: '-0.02em',
                }}
              >
                AKRAM PASHA
              </h1>
            ))}
          </motion.div>
        </div>

        {/* Top-left brand label */}
        <div className="absolute top-6 left-4 sm:top-8 sm:left-8 z-60 font-semibold uppercase text-gray-900 dark:text-white opacity-90 text-xs tracking-[0.18em]">
          AKRAM PASHA
        </div>

        {/* Top-right Navigation & Badge */}
        <div className="absolute top-6 right-4 sm:top-8 sm:right-8 z-60 flex flex-col sm:flex-row items-end sm:items-center gap-4 sm:gap-6">
          <nav className="hidden lg:flex items-center gap-8 bg-black/5 dark:bg-black/20 backdrop-blur-md px-8 py-3 rounded-full border border-black/20 dark:border-white/20 shadow-xl">
            {['About', 'Skills', 'Experience', 'Projects', 'Contact'].map((item) => (
               <a 
                 key={item} 
                 href={`#${item.toLowerCase()}`} 
                 className="text-gray-600 dark:text-white/70 hover:text-gray-900 dark:hover:text-white text-xs font-bold uppercase tracking-widest transition-colors hover:scale-105 transform"
               >
                 {item}
               </a>
            ))}
          </nav>
          
          <a href="#contact" className="flex items-center gap-2 bg-black/5 dark:bg-black/20 backdrop-blur-md px-4 py-2 sm:px-5 sm:py-3 rounded-full border border-black/20 dark:border-white/20 shadow-xl cursor-pointer hover:bg-[#6BBF7A]/20 hover:border-[#6BBF7A]/50 transition-colors">
            <div className="w-2 h-2 rounded-full bg-[#6BBF7A] animate-pulse shadow-[0_0_8px_#6BBF7A]"></div>
            <span className="text-gray-900 dark:text-white text-xs font-bold uppercase tracking-wider opacity-90">Hire Me</span>
          </a>
          <ThemeToggle />
        </div>



        {/* Carousel */}
        <div className="absolute inset-0 z-3" style={{ zIndex: 3 }}>
          {IMAGES.map((img, index) => (
            <div 
              key={index}
              className="absolute pointer-events-none"
              style={{
                aspectRatio: '0.6 / 1',
                ...getRoleStyle(index)
              }}
            >
              <img 
                src={img.src} 
                draggable="false"
                className="w-full h-full object-contain object-bottom pointer-events-auto"
                alt="Figurine"
              />
            </div>
          ))}
        </div>

        {/* Bottom-left text + nav buttons */}
        <div className="absolute bottom-12 left-4 sm:bottom-32 sm:left-24 z-60 max-w-[600px]" style={{ zIndex: 60 }}>
          <div className="mb-6 sm:mb-8">
            <motion.h2 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="font-anton uppercase text-5xl sm:text-7xl text-gray-900 dark:text-white mb-2 sm:mb-4 drop-shadow-2xl" 
              style={{ letterSpacing: '0.02em', lineHeight: 1 }}
            >
              Akram Pasha
            </motion.h2>
            <p className="text-lg sm:text-2xl text-gray-800 dark:text-white/90 drop-shadow-md font-medium tracking-wide h-8 mb-4">
              <Typewriter words={[
                "Java Full Stack Developer",
                "Python Developer",
                "Frontend Developer",
                "Backend Developer"
              ]} />
            </p>
          </div>
          
          {/* Action Links */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="flex flex-wrap items-center gap-4 mb-10 sm:mb-12"
          >
            {/* Fully Animated Resume Button */}
            <ResumeButton href={resumePdf} />

            {/* Social Links */}
            {[
              { href: "https://www.linkedin.com/in/akrampasha/", icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>, color: 'from-[#0077B5] to-[#00A0DC]' },
              { href: "https://github.com/theakrampasha?tab=repositories", icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>, color: 'from-[#333333] to-[#555555]' },
              { href: "#contact", icon: <Mail size={20} strokeWidth={2.5} />, color: 'from-[#FF4B4B] to-[#D32F2F]' },
              { href: "https://wa.me/917411120632?text=Hi%20Akram%20Pasha,%20I%20am%20reaching%20out%20regarding%20a%20career%20opportunity.", icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>, color: 'from-[#25D366] to-[#128C7E]' }
            ].map((social, i) => (
              <motion.a 
                key={i}
                href={social.href} 
                target={social.href.startsWith('#') ? "_self" : "_blank"} 
                rel="noreferrer" 
                whileHover={{ scale: 1.1, y: -4 }}
                whileTap={{ scale: 0.85, rotate: -10 }}
                className="group relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 bg-black/5 dark:bg-black/20 backdrop-blur-md border border-black/20 dark:border-white/20 text-gray-900 dark:text-white rounded-full overflow-hidden shadow-xl cursor-pointer transition-colors"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${social.color} translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-out`}></div>
                <div className="relative z-10 group-hover:text-white group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  {social.icon}
                </div>
              </motion.a>
            ))}
          </motion.div>

          <div className="flex gap-4 sm:gap-6">
            <motion.button 
              onClick={() => navigate('prev')}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="group relative w-14 h-14 sm:w-16 sm:h-16 rounded-full border border-black/20 dark:border-white/30 bg-black/5 dark:bg-black/10 backdrop-blur-md flex items-center justify-center text-gray-900 dark:text-white cursor-pointer overflow-hidden shadow-xl"
            >
              <div className="absolute inset-0 bg-white translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
              <ArrowLeft size={28} strokeWidth={2.5} className="relative z-10 group-hover:text-black group-hover:-translate-x-1 transition-all duration-300" />
            </motion.button>
            <motion.button 
              onClick={() => navigate('next')}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="group relative w-14 h-14 sm:w-16 sm:h-16 rounded-full border border-black/20 dark:border-white/30 bg-black/5 dark:bg-black/10 backdrop-blur-md flex items-center justify-center text-gray-900 dark:text-white cursor-pointer overflow-hidden shadow-xl"
            >
              <div className="absolute inset-0 bg-white translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
              <ArrowRight size={28} strokeWidth={2.5} className="relative z-10 group-hover:text-black group-hover:translate-x-1 transition-all duration-300" />
            </motion.button>
          </div>
        </div>

        {/* Bottom-right link */}
        <div className="absolute bottom-6 right-4 sm:bottom-20 sm:right-10 z-60" style={{ zIndex: 60 }}>
          <motion.a 
            href="#about"
            whileHover="hover"
            whileTap={{ scale: 0.95 }}
            className="group flex items-center text-gray-900 dark:text-white font-anton uppercase no-underline opacity-95 transition-all duration-300"
            style={{ 
              fontSize: 'clamp(20px, 4vw, 56px)', 
              fontWeight: 400, 
              letterSpacing: '-0.02em', 
              lineHeight: 1 
            }}
          >
            DISCOVER IT
            <motion.div
              variants={{
                hover: { x: [0, 15, 0], transition: { repeat: Infinity, duration: 1 } }
              }}
            >
              <ArrowRight className="ml-2 w-5 h-5 sm:ml-4 sm:w-10 sm:h-10 group-hover:text-[#F4845F] transition-colors" strokeWidth={2.5} />
            </motion.div>
          </motion.a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-60 flex-col items-center gap-2 opacity-70 hidden sm:flex">
          <span className="text-gray-900 dark:text-white text-xs font-bold uppercase tracking-widest drop-shadow-md">Scroll</span>
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <Mouse className="text-gray-900 dark:text-white w-6 h-6 drop-shadow-md" />
          </motion.div>
        </div>

      </div>
    </div>
  );
}
