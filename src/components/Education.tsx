import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from 'framer-motion';
import { Award } from 'lucide-react';

function TiltCard({ children, className, variants }: { children: React.ReactNode, className?: string, variants?: any }) {
  const ref = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 400, damping: 25 });
  const mouseYSpring = useSpring(y, { stiffness: 400, damping: 25 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);

  const glareX = useSpring(useMotionValue(50), { stiffness: 400, damping: 25 });
  const glareY = useSpring(useMotionValue(50), { stiffness: 400, damping: 25 });
  const background = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.06) 0%, transparent 60%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
    glareX.set((mouseX / width) * 100);
    glareY.set((mouseY / height) * 100);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    glareX.set(50);
    glareY.set(50);
  };
  
  return (
    <motion.div variants={variants} style={{ perspective: 1200 }} className="h-full w-full">
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY }}
        className={`h-full w-full ${className}`}
      >
        <motion.div className="absolute inset-0 z-30 pointer-events-none rounded-[2rem]" style={{ background }} />
        {children}
      </motion.div>
    </motion.div>
  );
}

export function Education() {
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="education" className="py-32 relative overflow-hidden bg-[#F9FAFB] dark:bg-[#0A0A0A] text-gray-900 dark:text-white">

      {/* Background ambient orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#F4845F] mix-blend-multiply dark:mix-blend-screen filter blur-[150px] opacity-40 dark:opacity-10 pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-[#6EB5FF] mix-blend-multiply dark:mix-blend-screen filter blur-[150px] opacity-40 dark:opacity-10 pointer-events-none" style={{ animation: 'pulse 4s infinite alternate-reverse' }}></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-8 relative z-20 flex flex-col gap-32">
        
        {/* Education Section */}
        <div className="flex flex-col">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 flex flex-col items-center text-center"
          >
            <h2 className="font-black tracking-tight text-4xl sm:text-5xl uppercase text-gray-900 dark:text-white mb-4 drop-shadow-2xl">
              Education
            </h2>
            <div className="w-16 h-1 bg-[#F4845F] rounded-full"></div>
          </motion.div>

          <div className="flex flex-col gap-8">
            {/* B.Sc */}
            <TiltCard 
              variants={itemVariants}
              className="group relative rounded-[2rem] overflow-hidden bg-white dark:bg-[#111] border border-black/5 dark:border-white/5 shadow-2xl transition-all duration-500 hover:shadow-[0_0_40px_rgba(244,132,95,0.15)] hover:-translate-y-2"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#F4845F] via-[#E882B4] to-[#6EB5FF] opacity-0 group-hover:opacity-10 transition-opacity duration-500" style={{ animation: 'spin 4s linear infinite' }}></div>
              <div className="absolute inset-[1px] bg-white dark:bg-[#111] rounded-[2rem] z-10"></div>
              
              <div className="relative z-20 p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div>
                  <span className="inline-block px-4 py-1.5 rounded-full bg-[#F4845F]/10 text-[#F4845F] text-xs font-bold uppercase tracking-widest mb-4 border border-[#F4845F]/20">
                    June 2022
                  </span>
                  <h3 className="font-black tracking-tight text-2xl sm:text-3xl mb-2 uppercase text-gray-800 dark:text-white/90 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">B.Sc. in PMCs</h3>
                  <h4 className="text-xl font-bold text-gray-600 dark:text-gray-300">KLE Society's S. Nijalingappa College</h4>
                  <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mt-2">Bengaluru</p>
                </div>
                
                <div className="inline-flex items-center px-5 py-3 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 shrink-0">
                  <span className="text-gray-500 dark:text-gray-400 mr-2 font-medium">CGPA:</span>
                  <span className="text-gray-900 dark:text-white font-bold text-xl">6.5/10</span>
                </div>
              </div>
            </TiltCard>

            {/* PUC */}
            <TiltCard 
              variants={itemVariants}
              className="group relative rounded-[2rem] overflow-hidden bg-white dark:bg-[#111] border border-black/5 dark:border-white/5 shadow-2xl transition-all duration-500 hover:shadow-[0_0_40px_rgba(244,132,95,0.15)] hover:-translate-y-2"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#F4845F] via-[#E882B4] to-[#6EB5FF] opacity-0 group-hover:opacity-10 transition-opacity duration-500" style={{ animation: 'spin 4s linear infinite' }}></div>
              <div className="absolute inset-[1px] bg-white dark:bg-[#111] rounded-[2rem] z-10"></div>
              
              <div className="relative z-20 p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div>
                  <span className="inline-block px-4 py-1.5 rounded-full bg-[#F4845F]/10 text-[#F4845F] text-xs font-bold uppercase tracking-widest mb-4 border border-[#F4845F]/20">
                    June 2018
                  </span>
                  <h3 className="font-black tracking-tight text-2xl sm:text-3xl mb-2 uppercase text-gray-800 dark:text-white/90 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">PUC (12th), PCMB</h3>
                  <h4 className="text-xl font-bold text-gray-600 dark:text-gray-300">BGS PU College</h4>
                  <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mt-2">Bengaluru</p>
                </div>
                
                <div className="inline-flex items-center px-5 py-3 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 shrink-0">
                  <span className="text-gray-500 dark:text-gray-400 mr-2 font-medium">Percentage:</span>
                  <span className="text-gray-900 dark:text-white font-bold text-xl">64%</span>
                </div>
              </div>
            </TiltCard>

            {/* SSLC */}
            <TiltCard 
              variants={itemVariants}
              className="group relative rounded-[2rem] overflow-hidden bg-white dark:bg-[#111] border border-black/5 dark:border-white/5 shadow-2xl transition-all duration-500 hover:shadow-[0_0_40px_rgba(244,132,95,0.15)] hover:-translate-y-2"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#F4845F] via-[#E882B4] to-[#6EB5FF] opacity-0 group-hover:opacity-10 transition-opacity duration-500" style={{ animation: 'spin 4s linear infinite' }}></div>
              <div className="absolute inset-[1px] bg-white dark:bg-[#111] rounded-[2rem] z-10"></div>
              
              <div className="relative z-20 p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div>
                  <span className="inline-block px-4 py-1.5 rounded-full bg-[#F4845F]/10 text-[#F4845F] text-xs font-bold uppercase tracking-widest mb-4 border border-[#F4845F]/20">
                    April 2016
                  </span>
                  <h3 className="font-black tracking-tight text-2xl sm:text-3xl mb-2 uppercase text-gray-800 dark:text-white/90 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">SSLC (10th)</h3>
                  <h4 className="text-xl font-bold text-gray-600 dark:text-gray-300">Vinayaka Vidyanikethan School</h4>
                  <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mt-2">Nelamangala</p>
                </div>
                
                <div className="inline-flex items-center px-5 py-3 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 shrink-0">
                  <span className="text-gray-500 dark:text-gray-400 mr-2 font-medium">Percentage:</span>
                  <span className="text-gray-900 dark:text-white font-bold text-xl">88%</span>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>

        {/* Certifications Section */}
        <div className="flex flex-col">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 flex flex-col items-center text-center"
          >
            <h2 className="font-black tracking-tight text-4xl sm:text-5xl uppercase text-gray-900 dark:text-white mb-4 drop-shadow-2xl">
              Certifications
            </h2>
            <div className="w-16 h-1 bg-[#6EB5FF] rounded-full"></div>
          </motion.div>

          <div tabIndex={0} className="w-full max-w-sm mx-auto group perspective-[1000px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6EB5FF] rounded-[2.5rem]">
            <motion.div 
              variants={itemVariants}
              className="relative w-full h-[450px] transition-all duration-1000 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] group-focus-within:[transform:rotateY(180deg)] shadow-2xl rounded-[2.5rem]"
            >
              
              {/* Front Face */}
              <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] rounded-[2.5rem] overflow-hidden bg-white dark:bg-[#111] border border-black/10 dark:border-white/10 flex flex-col items-center justify-center p-8 text-center shadow-inner">
                {/* Background Glow */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#6EB5FF] rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[60px] opacity-40 animate-pulse"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#A882FF] rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[60px] opacity-40 animate-pulse"></div>
                
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#6EB5FF]/20 to-[#A882FF]/20 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(110,181,255,0.2)]">
                  <Award className="w-12 h-12 text-[#6EB5FF]" />
                </div>
                
                <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#A882FF] mb-2">Certification</span>
                <h3 className="font-black tracking-tight text-3xl sm:text-4xl uppercase leading-tight bg-clip-text text-transparent bg-gradient-to-b from-gray-900 to-gray-600 dark:from-white dark:to-gray-400">
                  Full Stack<br/>Web Developer
                </h3>
                
                <p className="mt-8 text-sm font-medium text-gray-500 dark:text-gray-400 animate-pulse uppercase tracking-widest flex items-center gap-2">
                  Hover to Flip <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" /></svg>
                </p>
              </div>

              {/* Back Face */}
              <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-[2.5rem] overflow-hidden bg-white dark:bg-black border border-black/10 dark:border-white/10 flex flex-col items-center justify-center p-8 text-center shadow-2xl">
                {/* Holographic Border inside back face */}
                <div className="absolute inset-[-1px] rounded-[2.5rem] bg-gradient-to-r from-[#6EB5FF] via-[#A882FF] to-[#6EB5FF] opacity-50 z-0" style={{ animation: 'spin 4s linear infinite' }}></div>
                <div className="absolute inset-[2px] bg-white dark:bg-[#0a0a0a] rounded-[2.5rem] z-10 flex flex-col items-center justify-center p-8">
                  
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-widest">Issued By</span>
                  <div className="w-16 h-16 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 flex items-center justify-center mb-4 shadow-inner">
                    <svg className="w-8 h-8 text-[#A882FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                  </div>
                  <h4 className="text-2xl font-black text-gray-900 dark:text-white mb-8 tracking-wide">Pentagon Space</h4>
                  
                  <a 
                    href="https://drive.google.com/file/d/1sAn-e-SX3-G6Cyb6C_rrB1fllmTe7zgX/view" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="relative group/btn overflow-hidden inline-flex items-center justify-center px-8 py-4 rounded-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold uppercase tracking-wider transition-all duration-300 hover:scale-105 shadow-[0_0_20px_rgba(110,181,255,0.4)] hover:shadow-[0_0_30px_rgba(110,181,255,0.6)]"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      View Certificate
                      <svg className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                    </span>
                  </a>
                </div>
              </div>

            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
}
