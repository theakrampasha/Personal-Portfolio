import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionTemplate, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { Award } from 'lucide-react';
import { FaJava, FaReact, FaPython, FaHtml5, FaCss3Alt, FaJs, FaBootstrap, FaDatabase, FaBrain, FaRobot } from 'react-icons/fa';
import { SiSpringboot, SiMysql, SiHibernate } from 'react-icons/si';

const SKILLS = [
  { name: 'Java', icon: FaJava, color: '#F4845F' },
  { name: 'Spring Boot', icon: SiSpringboot, color: '#6BBF7A' },
  { name: 'React.js', icon: FaReact, color: '#6EB5FF' },
  { name: 'Python', icon: FaPython, color: '#E882B4' },
  { name: 'MySQL', icon: SiMysql, color: '#A8E29C' },
  { name: 'HTML5', icon: FaHtml5, color: '#E34F26' },
  { name: 'CSS3', icon: FaCss3Alt, color: '#1572B6' },
  { name: 'JavaScript', icon: FaJs, color: '#F7DF1E' },
  { name: 'Bootstrap', icon: FaBootstrap, color: '#7952B3' },
  { name: 'Hibernate', icon: SiHibernate, color: '#59666C' },
  { name: 'SQL', icon: FaDatabase, color: '#336791' },
  { name: 'AI', icon: FaBrain, color: '#FF7043' },
  { name: 'ML', icon: FaRobot, color: '#4DB6AC' },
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

function DockIcon({ skill, mouseX }: { skill: any, mouseX: any }) {
  const ref = useRef<HTMLDivElement>(null);
  
  const distance = useTransform(mouseX, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });
  
  const widthSync = useTransform(distance, [-120, 0, 120], [35, 70, 35]);
  const width = useSpring(widthSync, { mass: 0.1, stiffness: 150, damping: 12 });
  
  return (
    <motion.div
      ref={ref}
      style={{ width, height: width }}
      className="relative flex items-center justify-center rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-[0_10px_30px_rgba(0,0,0,0.1)] dark:shadow-[0_10px_30px_rgba(0,0,0,0.3)] group cursor-pointer overflow-visible z-10 hover:z-50 shrink-0"
      whileHover={{ 
        borderColor: skill.color,
        boxShadow: `0 10px 30px -10px ${skill.color}80, inset 0 0 15px ${skill.color}20` 
      }}
    >
      <skill.icon aria-hidden="true" style={{ color: skill.color }} className="w-1/2 h-1/2 drop-shadow-md transition-transform group-hover:scale-110" />
      
      {/* Tooltip */}
      <span className="absolute -top-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[10px] font-black tracking-widest uppercase whitespace-nowrap bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-3 py-1.5 rounded-lg shadow-xl pointer-events-none">
        {skill.name}
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-zinc-900 dark:bg-white rotate-45" />
      </span>
    </motion.div>
  );
}

function TechDock() {
  const mouseX = useMotionValue(Infinity);
  
  return (
    <div 
      onMouseMove={(e) => mouseX.set(e.pageX)} 
      onMouseLeave={() => mouseX.set(Infinity)}
      className="flex items-end gap-1.5 sm:gap-2 h-24 sm:h-28 px-4 pb-3 sm:px-6 sm:pb-4 rounded-3xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 w-full max-w-full overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
    >
      {SKILLS.map((skill) => (
        <DockIcon key={skill.name} skill={skill} mouseX={mouseX} />
      ))}
    </div>
  );
}

function SpotlightCard({ children, className = "" }: { children: React.ReactNode, className?: string }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div
      className={`group relative overflow-hidden rounded-[2.5rem] bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl ${className}`}
      onMouseMove={handleMouseMove}
    >
      {/* Background radial gradient */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-[2.5rem] opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              rgba(244, 132, 95, 0.15),
              transparent 80%
            )
          `,
        }}
      />
      {/* Border radial gradient */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-[2.5rem] opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              400px circle at ${mouseX}px ${mouseY}px,
              rgba(244, 132, 95, 0.6),
              transparent 80%
            )
          `,
        }}
      />
      
      {/* Inner background to mask the border gradient except at the edges */}
      <div className="absolute inset-[1px] rounded-[calc(2.5rem-1px)] bg-white/90 dark:bg-zinc-950/90 backdrop-blur-3xl z-0"></div>
      
      <div className="relative z-10 h-full">
        {children}
      </div>
    </div>
  );
}


export function About() {
  return (
    <section id="about" className="py-24 sm:py-32 relative overflow-hidden bg-[#F9FAFB] dark:bg-[#0A0A0A] flex flex-col justify-center min-h-screen">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-20 w-full mb-12">
        
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 backdrop-blur-md mb-6 shadow-[0_0_15px_rgba(244,132,95,0.1)]">
            <Award className="w-4 h-4 text-[#F4845F]" />
            <span className="font-bold text-[#F4845F] tracking-widest uppercase text-xs sm:text-sm">Who I Am</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight drop-shadow-lg text-zinc-900 dark:text-white mb-6">
            About Me
          </h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 120 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3, type: "spring" }}
            className="h-1.5 bg-gradient-to-r from-[#F4845F] to-[#E882B4] mx-auto rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 auto-rows-[minmax(350px,auto)]">
          
          {/* Card 1: Bio */}
          <SpotlightCard className="lg:col-span-2 p-10 flex flex-col justify-center">
            <h3 className="text-3xl font-black mb-6 text-zinc-900 dark:text-white tracking-tight h-9">
              <span className="sr-only">Java Full Stack Developer, Python Developer, Frontend Developer, Backend Developer</span>
              <span aria-hidden="true">
                <Typewriter words={[
                  "Java Full Stack Developer",
                  "Python Developer",
                  "Frontend Developer",
                  "Backend Developer"
                ]} />
              </span>
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400 text-xl leading-relaxed font-medium">
              <span className="text-zinc-900 dark:text-zinc-200 font-bold">Software Engineer &amp; Java Full Stack Developer</span> with around 1 year of professional experience building scalable web and AI-powered applications. I work across the full development lifecycle, from designing robust backend services and database solutions to building responsive and user-friendly frontend interfaces. With hands-on experience in <span className="text-zinc-900 dark:text-zinc-200 font-bold">Java, Spring Boot, React.js, Python, and MySQL</span>, I focus on writing clean, maintainable code and delivering practical solutions that meet business requirements.
            </p>
          </SpotlightCard>

          {/* Card 2: Tech Stack Cluster */}
          <SpotlightCard className="lg:col-span-1 p-4 sm:p-8 flex flex-col items-center justify-center text-center group/stack overflow-hidden relative">
            <h3 className="font-black text-2xl uppercase tracking-widest text-zinc-900 dark:text-white mb-2 relative z-20">Tech Stack</h3>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm font-medium relative z-20 mb-12">Hover icons to magnify</p>
            
            <TechDock />
          </SpotlightCard>

        </div>
      </div>

      {/* Infinite Scrolling Marquee */}
      <div aria-hidden="true" className="mt-20 w-full overflow-hidden flex bg-black/5 dark:bg-white/[0.02] border-y border-black/10 dark:border-white/10 py-6 sm:py-8 relative">
        {/* Fading Edges */}
        <div className="absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-[#F0F2F5] dark:from-[#0A0A0A] to-transparent z-10 pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-[#F0F2F5] dark:from-[#0A0A0A] to-transparent z-10 pointer-events-none"></div>
        
        <motion.div
          className="flex whitespace-nowrap shrink-0 w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        >
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex gap-12 sm:gap-24 items-center pr-12 sm:pr-24">
              {[
                "End-to-End Delivery", 
                "Full Stack Development", 
                "Clean Architecture", 
                "Scalable Solutions", 
                "API Integration", 
                "Database Design", 
                "High Performance"
              ].map((item, j) => (
                <div key={j} className="flex items-center gap-12 sm:gap-24">
                  <span className="text-xl sm:text-4xl font-black uppercase tracking-[0.15em] text-transparent bg-clip-text bg-gradient-to-br from-zinc-400 to-zinc-800 dark:from-zinc-500 dark:to-zinc-300 opacity-70 hover:opacity-100 transition-opacity duration-300 cursor-default">
                    {item}
                  </span>
                  <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-gradient-to-r from-orange-400 to-pink-500 shadow-[0_0_10px_rgba(249,115,22,0.5)]"></div>
                </div>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
