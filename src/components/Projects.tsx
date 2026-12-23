import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X } from 'lucide-react';
import pmsPoster from '../assets/project-posters/pms-poster.webp';
import hrPoster from '../assets/project-posters/hr-poster.webp';
import attendancePoster from '../assets/project-posters/attendance-poster.webp';
import travelPoster from '../assets/project-posters/travel-poster.webp';

interface ActiveVideoState {
  src: string;
  poster: string;
  title: string;
}

const projects = [
  {
    title: 'Performance Management System',
    date: 'Sep 2026 – Nov 2026',
    github: 'https://github.com/theakrampasha/Performance-Management-System',
    poster: pmsPoster,
    loadVideo: () => import('../assets/project videos/pms video.mp4').then((m) => m.default),
    points: [
      'Developed a web-based Performance Management System (PMS) to manage employee performance and evaluation workflows.',
      'Implemented KRA/KPI management, including KPI assignment, tracking, self-rating, and manager ratings.',
      'Built role-based employee and manager modules for employee management, team management, and performance reviews.',
      'Developed performance reports and dashboards to track KRA/KPI scores and overall employee performance.',
      'Implemented notifications, employee profiles, and review workflows to streamline the performance evaluation process.'
    ]
  },
  {
    title: 'HR Recruitment AI Portal',
    date: 'Jul 2026 – Aug 2026',
    github: 'https://github.com/theakrampasha/HR-Portal',
    poster: hrPoster,
    loadVideo: () => import('../assets/project videos/hr video.mp4').then((m) => m.default),
    points: [
      'Developed an AI-powered Recruitment and Resume Analyzer to streamline candidate screening and hiring workflows.',
      'Implemented resume upload, job description matching, ATS scoring, and candidate shortlisting.',
      'Built a Hiring Pipeline to track candidates across screening, interview, selection, and hiring stages.',
      'Developed candidate history, recruitment analytics, and reporting dashboards for monitoring hiring activities.',
      'Integrated Google Forms to collect candidate applications and streamline the recruitment process.'
    ]
  },
  {
    title: 'Attendance Management',
    date: 'Jun 2026 – Jul 2026',
    github: 'https://github.com/theakrampasha/Employee-Attendance-Management-System',
    poster: attendancePoster,
    loadVideo: () => import('../assets/project videos/Attendence video.mp4').then((m) => m.default),
    points: [
      'Built an AMS supporting employee check-in/out and working-hours tracking, with a leave management and approval workflow, using React.js, Spring Boot, and MySQL.',
      'Developed HR and employee dashboards with email notifications for attendance and leave status updates.'
    ]
  },
  {
    title: 'Travel Request & Booking',
    date: 'Apr 2026 – May 2026',
    github: 'https://github.com/theakrampasha/Travel-Request-',
    poster: travelPoster,
    loadVideo: () => import('../assets/project videos/travel video.mp4').then((m) => m.default),
    points: [
      'Developed a web-based Travel Management System to streamline business travel requests and approval workflows.',
      'Implemented trip booking, travel request management, and request verification for employees and managers.',
      'Built team roster and employee management features with role-based access.',
      'Developed financial overview and travel analytics dashboards to monitor travel expenses and request status.',
      'Implemented one-way and round-trip booking workflows with trip details and travel dates.'
    ]
  }
];

function ProjectCard({
  proj,
  i,
  onPlayVideo,
}: {
  proj: (typeof projects)[0];
  i: number;
  onPlayVideo: (proj: (typeof projects)[0]) => void;
}) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, type: "spring", bounce: 0.4 }}
      className="sticky w-full bg-white/95 dark:bg-[#030303]/98 backdrop-blur-3xl border border-black/10 dark:border-white/5 rounded-[3rem] p-8 md:p-16 overflow-hidden shadow-[0_-20px_60px_rgba(0,0,0,0.8)] dark:shadow-[0_-30px_80px_rgba(0,0,0,0.95)] group"
      style={{
        top: `calc(15vh + ${i * 40}px)`,
        zIndex: i * 10
      }}
    >
      {/* Animated Glowing Orb Background */}
      <motion.div 
         animate={{ 
           scale: [1, 1.2, 1],
           x: [0, 50, 0], 
           y: [0, -30, 0] 
         }}
         transition={{ duration: 8 + i, repeat: Infinity, ease: "easeInOut" }}
         className="absolute -top-32 -right-32 w-96 h-96 bg-[#6EB5FF]/15 rounded-full blur-[100px] group-hover:bg-[#E882B4]/15 transition-colors duration-700 pointer-events-none"
      />
      
      {/* Content Layout */}
      <div className="relative z-10 flex flex-col lg:flex-row gap-12 lg:gap-24">
        
        {/* Left Column: Title and Date */}
        <div className="lg:w-2/5 flex flex-col justify-between">
           <div>
             <span className="text-[#6EB5FF] font-bold tracking-widest text-sm uppercase mb-6 block group-hover:text-[#E882B4] transition-colors duration-500">
               Project 0{i + 1}
             </span>
             <h3 className="font-black tracking-tight text-3xl md:text-4xl text-gray-900 dark:text-white uppercase leading-[1.1] drop-shadow-lg">
               {proj.title}
             </h3>
           </div>
           <div className="mt-8 lg:mt-24 flex flex-col items-start gap-6">
             <span className="inline-block px-5 py-2.5 rounded-full border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 text-gray-800 dark:text-white/90 text-sm font-bold tracking-widest uppercase backdrop-blur-md shadow-lg group-hover:border-[#6EB5FF]/30 transition-colors">
               {proj.date}
             </span>
             <div className="flex flex-wrap items-center gap-4">
               <motion.a 
                  href={proj.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label={`View ${proj.title} source code on GitHub`}
                  whileHover={{ scale: 1.1, rotate: -2 }}
                  whileTap={{ scale: 0.9, rotate: 2 }}
                  className="group/github relative inline-flex items-center gap-2 px-6 py-3 bg-black/5 dark:bg-white/5 text-gray-900 dark:text-white font-bold text-xs uppercase tracking-wider rounded-full transition-shadow duration-300 border border-black/20 dark:border-white/20 overflow-hidden shadow-lg hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                >
                  <div className="absolute inset-0 bg-gray-900 dark:bg-white translate-y-[100%] group-hover/github:translate-y-0 transition-transform duration-300 ease-out z-0"></div>
                  <div className="relative z-10 flex items-center gap-2 group-hover/github:text-white dark:group-hover/github:text-black transition-colors duration-300">
                    <svg aria-hidden="true" className="group-hover/github:scale-110 group-hover/github:-rotate-12 transition-transform duration-300" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                    View GitHub
                  </div>
                </motion.a>
                
                <motion.button 
                  type="button"
                  aria-label={`Watch ${proj.title} demo video`}
                  onClick={() => onPlayVideo(proj)}
                  whileHover={{ scale: 1.1, rotate: 2 }}
                  whileTap={{ scale: 0.9, rotate: -2 }}
                  className="group/demo relative inline-flex items-center justify-center px-6 py-3 bg-[#6EB5FF] text-black font-bold text-xs uppercase tracking-wider rounded-full transition-shadow duration-300 shadow-[0_0_20px_rgba(110,181,255,0.4)] hover:shadow-[0_0_35px_rgba(110,181,255,0.7)] overflow-hidden border border-[#6EB5FF]"
                >
                  <div className="absolute inset-0 bg-white translate-y-[100%] group-hover/demo:translate-y-0 transition-transform duration-300 ease-out z-0"></div>
                  <div className="relative z-10 flex items-center gap-2 group-hover/demo:text-[#3B82F6] transition-colors duration-300">
                    <Play size={16} className="fill-current group-hover/demo:scale-110 group-hover/demo:rotate-12 transition-transform duration-300" />
                    Demo Video
                  </div>
                </motion.button>
             </div>
           </div>
        </div>
        
        {/* Right Column: Bullet Points */}
        <div className="lg:w-3/5 flex flex-col justify-center">
           <ul className="space-y-6">
             {proj.points.map((point, j) => (
                <motion.li 
                  key={j}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + (j * 0.15), duration: 0.6 }}
                  className="text-base md:text-xl text-gray-500 dark:text-gray-400 font-medium leading-relaxed flex items-start group-hover:text-gray-600 dark:text-gray-300 transition-colors duration-500"
                >
                  <span className="mr-6 mt-3 w-2.5 h-2.5 bg-[#6EB5FF] rounded-full flex-shrink-0 shadow-[0_0_15px_#6EB5FF] group-hover:bg-[#E882B4] group-hover:shadow-[0_0_15px_#E882B4] transition-colors duration-500"></span>
                  {point}
                </motion.li>
             ))}
           </ul>
        </div>
      </div>
      
      {/* Animated Scrolling Background Text Watermark */}
      <div aria-hidden="true" className="absolute bottom-[-10%] left-0 w-full overflow-hidden text-black/5 dark:text-white/10 group-hover:text-black/20 dark:group-hover:text-white/20 transition-colors duration-1000 pointer-events-none select-none z-0">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
          className="whitespace-nowrap"
        >
          <span className="font-black tracking-tight text-[80px] md:text-[140px] tracking-wide">
            {proj.title} • {proj.title} • {proj.title} • 
          </span>
        </motion.div>
      </div>
    </motion.div>
  );
}

export function Projects() {
  const [activeVideo, setActiveVideo] = useState<ActiveVideoState | null>(null);

  const handleOpenVideo = async (proj: (typeof projects)[0]) => {
    const src = await proj.loadVideo();
    setActiveVideo({
      src,
      poster: proj.poster,
      title: proj.title,
    });
  };

  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveVideo(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeVideo]);

  return (
    <section id="projects" className="py-32 relative overflow-hidden bg-[#F9FAFB] dark:bg-[#0A0A0A] text-gray-900 dark:text-white">

      {/* Background ambient orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#F4845F] mix-blend-multiply dark:mix-blend-screen filter blur-[150px] opacity-40 dark:opacity-10 pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-[#6EB5FF] mix-blend-multiply dark:mix-blend-screen filter blur-[150px] opacity-40 dark:opacity-10 pointer-events-none" style={{ animation: 'pulse 4s infinite alternate-reverse' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-32"
        >
          <motion.div
             animate={{ textShadow: ["0px 0px 0px rgba(110,181,255,0)", "0px 0px 25px rgba(110,181,255,0.6)", "0px 0px 0px rgba(110,181,255,0)"] }}
             transition={{ duration: 4, repeat: Infinity }}
          >
            <h2 className="font-black tracking-tight text-4xl sm:text-6xl lg:text-7xl uppercase text-gray-900 dark:text-white mb-6 tracking-wide">
              Selected Works
            </h2>
          </motion.div>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 120 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5, type: "spring" }}
            className="h-1.5 bg-gradient-to-r from-[#6EB5FF] to-[#E882B4] mx-auto rounded-full"
          />
        </motion.div>

        {/* Sticky Deck Layout */}
        <div className="flex flex-col relative pb-32">
          {projects.map((proj, i) => (
            <ProjectCard key={i} proj={proj} i={i} onPlayVideo={handleOpenVideo} />
          ))}
        </div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeVideo.title} demo video`}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 bg-black/80 backdrop-blur-md"
            onClick={() => setActiveVideo(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-5xl aspect-video bg-black rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                type="button"
                aria-label="Close video modal"
                onClick={() => setActiveVideo(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 hover:bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-colors focus-visible:outline-2 focus-visible:outline-white"
              >
                <X size={24} aria-hidden="true" />
              </button>
              <video 
                src={activeVideo.src} 
                poster={activeVideo.poster}
                controls 
                autoPlay 
                playsInline
                preload="none"
                className="w-full h-full object-contain bg-black"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
