import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase, ExternalLink } from 'lucide-react';
import { TiltCard } from './TiltCard';

const experiences = [
  {
    role: 'Software Engineer',
    company: 'Trivik Technologies Private Limited',
    link: 'https://www.triviktech.com/',
    date: 'Mar 2026 – Present',
    location: 'Bengaluru, India',
    points: [
      'Worked as a Full Stack Developer using React.js, Spring Boot, and Python.',
      'Developed responsive and user-friendly web applications.',
      'Collaborated with team members to design, develop, and test application features.',
      'Integrated frontend and backend services using REST APIs.',
      'Participated in debugging, performance improvement, and deployment activities.'
    ],
    techStack: ['React.js', 'Spring Boot', 'Python', 'REST API', 'JavaScript']
  },
  {
    role: 'Java Full Stack Developer',
    company: 'Pentagon Space',
    date: 'Jan 2023 – Dec 2023',
    location: 'Bengaluru, India',
    points: [
      'Built scalable, high-performance web applications using Java SE/EE, Spring Boot, Hibernate, and React.js.',
      'Applied the Java Collections Framework and object-oriented design principles to develop full-stack features with SQL, HTML, CSS, JavaScript, and Bootstrap.'
    ],
    techStack: ['Java SE/EE', 'Spring Boot', 'Hibernate', 'React.js', 'SQL', 'Bootstrap']
  }
];

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="py-32 relative overflow-hidden bg-[#F9FAFB] dark:bg-[#0A0A0A] text-gray-900 dark:text-white">

      {/* Background ambient orbs */}
      <div aria-hidden="true" className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#F4845F] mix-blend-multiply dark:mix-blend-screen filter blur-[150px] opacity-40 dark:opacity-10 pointer-events-none animate-pulse"></div>
      <div aria-hidden="true" className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-[#6EB5FF] mix-blend-multiply dark:mix-blend-screen filter blur-[150px] opacity-40 dark:opacity-10 pointer-events-none" style={{ animation: 'pulse 4s infinite alternate-reverse' }}></div>

      {/* Animated Scrolling Background Text Watermark */}
      <div aria-hidden="true" className="absolute top-[30%] left-0 w-full overflow-hidden text-black/5 dark:text-white/5 transition-colors duration-1000 pointer-events-none select-none z-0">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="whitespace-nowrap"
        >
          <span className="font-black tracking-tight text-[100px] md:text-[180px] tracking-wide">
            EXPERIENCE • JOURNEY • EXPERIENCE • JOURNEY • EXPERIENCE • JOURNEY • 
          </span>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-8 relative z-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-32"
        >
          <motion.div
             animate={{ textShadow: ["0px 0px 0px rgba(232,130,180,0)", "0px 0px 25px rgba(232,130,180,0.6)", "0px 0px 0px rgba(232,130,180,0)"] }}
             transition={{ duration: 3, repeat: Infinity }}
          >
            <h2 className="font-black tracking-tight text-4xl sm:text-6xl uppercase text-gray-900 dark:text-white mb-6 drop-shadow-2xl">
              Journey
            </h2>
          </motion.div>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 120 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3, type: "spring" }}
            className="h-1.5 bg-gradient-to-r from-[#E882B4] to-[#6EB5FF] mx-auto rounded-full"
          />
        </motion.div>

        <div ref={containerRef} className="relative">
          {/* Scroll-driven Glowing central line */}
          <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-1.5 bg-black/5 dark:bg-white/5 transform md:-translate-x-1/2 rounded-full hidden sm:block overflow-hidden">
            <motion.div 
              className="w-full bg-gradient-to-b from-[#E882B4] to-[#6EB5FF] rounded-full shadow-[0_0_15px_#E882B4]"
              style={{ height: lineHeight }}
            />
          </div>

          <div className="space-y-12 md:space-y-32">
            {experiences.map((exp, i) => (
              <div key={i} className={`flex flex-col md:flex-row relative ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Timeline node */}
                <motion.div 
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  className="absolute left-[20px] md:left-1/2 top-10 w-6 h-6 rounded-full bg-[#F3F4F6] dark:bg-[#050505] border-4 border-[#E882B4] transform md:-translate-x-1/2 shadow-[0_0_20px_#E882B4] hidden sm:block z-20"
                >
                  <motion.div 
                    animate={{ scale: [1, 1.8, 1], opacity: [1, 0.3, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 bg-[#E882B4] rounded-full blur-[4px]"
                  />
                </motion.div>

                <div className="md:w-1/2 flex justify-center">
                  <TiltCard className="w-full sm:w-[90%] md:w-[85%] relative p-[2px] rounded-[2.5rem] overflow-hidden group sm:ml-12 md:ml-0">
                    <motion.div 
                      initial={{ opacity: 0, x: i % 2 === 0 ? 50 : -50, scale: 0.9 }}
                      whileInView={{ opacity: 1, x: 0, scale: 1 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
                      className="w-full h-full relative"
                    >
                      {/* Spinning Border Gradient */}
                      <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-[-100%] bg-[conic-gradient(from_90deg_at_50%_50%,#050505_0%,#E882B4_50%,#050505_100%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0" 
                      />

                      <div className="relative z-10 bg-[#ffffff]/60 dark:bg-[#030303]/98 backdrop-blur-3xl rounded-[2.5rem] p-8 sm:p-10 flex flex-col w-full h-full border border-black/5 dark:border-white/5 shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_30px_80px_rgba(0,0,0,0.95)]">
                        
                        {/* Ambient Inner Glow */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-[#E882B4]/10 rounded-full blur-[40px] group-hover:bg-[#E882B4]/20 transition-colors duration-700 pointer-events-none" />
                        
                        <div className="flex flex-wrap items-center gap-4 mb-6 relative z-20">
                          <span className="inline-block px-5 py-2 rounded-full bg-[#E882B4]/10 text-[#E882B4] text-xs font-bold uppercase tracking-widest border border-[#E882B4]/20 shadow-[0_0_15px_rgba(232,130,180,0.2)]">
                            {exp.date}
                          </span>
                          <div className="w-10 h-10 rounded-full bg-white dark:bg-[#111] group-hover:bg-[#E882B4] flex items-center justify-center border border-[#E882B4]/30 text-[#E882B4] group-hover:text-white transition-all shadow-sm">
                            <Briefcase size={18} />
                          </div>
                        </div>
                        
                        <div className="relative z-20">
                          <h3 className="font-black tracking-tight text-3xl sm:text-4xl uppercase tracking-wide mb-3 text-gray-800 dark:text-white/90 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">{exp.role}</h3>
                          <h4 className="text-xl font-bold mb-2 text-gray-600 dark:text-gray-300 group-hover:text-[#E882B4] transition-colors inline-block relative">
                            {exp.link ? (
                              <a href={exp.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center hover:underline group/link">
                                {exp.company}
                                <ExternalLink size={18} className="ml-2 opacity-70 group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-hover/link:text-black dark:group-hover/link:text-white transition-all" />
                              </a>
                            ) : (
                              exp.company
                            )}
                          </h4>
                          <p className="text-sm font-bold text-gray-500 mb-8 uppercase tracking-widest">{exp.location}</p>
                          
                          <ul className="space-y-4 mb-10">
                            {exp.points.map((point, j) => (
                              <motion.li 
                                key={j} 
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 + (j * 0.1) }}
                                className="text-gray-600 dark:text-gray-400 font-medium leading-relaxed flex items-start text-sm sm:text-base group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors"
                              >
                                <span className="mr-4 mt-2 w-2 h-2 bg-[#E882B4] rounded-full flex-shrink-0 shadow-[0_0_10px_#E882B4] group-hover:scale-150 transition-transform duration-300"></span>
                                {point}
                              </motion.li>
                            ))}
                          </ul>
                        </div>

                        {/* Tech Stack Floating Tags */}
                        <div className="flex flex-wrap gap-2.5 mt-auto pt-6 border-t border-black/5 dark:border-white/5 relative z-20">
                          {exp.techStack.map((tech, idx) => (
                            <motion.span 
                              key={idx}
                              initial={{ y: 0 }}
                              animate={{ y: [0, -4, 0] }}
                              transition={{ duration: 3, repeat: Infinity, delay: idx * 0.2, ease: "easeInOut" }}
                              className="px-3 py-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider rounded-lg bg-black/5 dark:bg-white/5 text-gray-700 dark:text-gray-300 border border-black/10 dark:border-white/10 hover:bg-[#E882B4] hover:text-white dark:hover:text-white hover:border-[#E882B4] hover:shadow-[0_0_15px_rgba(232,130,180,0.4)] transition-all duration-300 cursor-default shadow-sm"
                            >
                              {tech}
                            </motion.span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </TiltCard>
                </div>
                
                <div className="md:w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
