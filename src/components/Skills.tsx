import { motion } from 'framer-motion';
import { TiltCard } from './TiltCard';

const skills = {
  'Programming Languages': ['Java', 'Python', 'JavaScript', 'SQL'],
  Frontend: ['React', 'HTML', 'CSS', 'Bootstrap'],
  'Backend & Frameworks': ['Spring Boot', 'Spring', 'Hibernate', 'Servlets', 'J2EE', 'JDBC'],
  'AI & Machine Learning': ['AI', 'Machine Learning (Basics)'],
  Database: ['MySQL', 'SQL'],
  'Tools & Version Control': ['Git', 'GitHub', 'Docker'],
};

const cardColors = [
  { from: 'from-[#6BBF7A]', to: 'to-[#4CA75B]', borderHover: 'hover:border-[#6BBF7A]/50', shadowHover: 'hover:shadow-[0_0_20px_rgba(107,191,122,0.4)]', colorFrom: '#6BBF7A', colorTo: '#4CA75B' }, // Green
  { from: 'from-[#6EB5FF]', to: 'to-[#3B82F6]', borderHover: 'hover:border-[#6EB5FF]/50', shadowHover: 'hover:shadow-[0_0_20px_rgba(110,181,255,0.4)]', colorFrom: '#6EB5FF', colorTo: '#3B82F6' }, // Blue
  { from: 'from-[#A78BFA]', to: 'to-[#7C3AED]', borderHover: 'hover:border-[#A78BFA]/50', shadowHover: 'hover:shadow-[0_0_20px_rgba(167,139,250,0.4)]', colorFrom: '#A78BFA', colorTo: '#7C3AED' }, // Purple
  { from: 'from-[#F472B6]', to: 'to-[#DB2777]', borderHover: 'hover:border-[#F472B6]/50', shadowHover: 'hover:shadow-[0_0_20px_rgba(244,114,182,0.4)]', colorFrom: '#F472B6', colorTo: '#DB2777' }, // Pink
  { from: 'from-[#F4845F]', to: 'to-[#EA580C]', borderHover: 'hover:border-[#F4845F]/50', shadowHover: 'hover:shadow-[0_0_20px_rgba(244,132,95,0.4)]', colorFrom: '#F4845F', colorTo: '#EA580C' }, // Orange
  { from: 'from-[#22D3EE]', to: 'to-[#0891B2]', borderHover: 'hover:border-[#22D3EE]/50', shadowHover: 'hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]', colorFrom: '#22D3EE', colorTo: '#0891B2' }  // Cyan
];

// Animated Border Card Component
function AnimatedCard({ category, items, index, colors }: { category: string, items: string[], index: number, colors: typeof cardColors[0] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative h-full"
    >
      <TiltCard className="relative p-[2px] rounded-[1.75rem] overflow-hidden group h-full flex flex-col shadow-xl hover:shadow-[0_0_40px_rgba(107,191,122,0.15)] transition-all duration-700">
        {/* Spinning Animated Border Gradient */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute inset-[-1000%] bg-[conic-gradient(from_90deg_at_50%_50%,#e5e7eb_0%,#e5e7eb_100%)] dark:bg-[conic-gradient(from_90deg_at_50%_50%,#050505_0%,#050505_100%)] transition-colors duration-500 opacity-100 dark:opacity-70"
          style={{ 
            backgroundImage: `conic-gradient(from 90deg at 50% 50%, transparent 0%, ${colors.colorFrom} 50%, transparent 100%)` 
          }} 
        />
        
        {/* Inner Card */}
        <div className="relative flex-1 bg-white/95 dark:bg-[#0a0a0a]/95 rounded-[1.6rem] p-8 flex flex-col justify-start items-start backdrop-blur-3xl overflow-hidden" style={{ transformStyle: "preserve-3d" }}>
          
          {/* Ambient Inner Glow */}
          <div className="absolute top-0 right-0 w-48 h-48 rounded-full blur-[50px] pointer-events-none opacity-10 group-hover:opacity-20 transition-opacity duration-700" style={{ transform: "translateZ(-10px)", backgroundColor: colors.colorFrom }} />
          <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full blur-[40px] pointer-events-none opacity-10 group-hover:opacity-20 transition-opacity duration-700" style={{ transform: "translateZ(-10px)", backgroundColor: colors.colorTo }} />

          <h3 className="font-black tracking-tight text-2xl sm:text-3xl mb-8 uppercase text-gray-800 dark:text-white/90 group-hover:text-gray-900 dark:group-hover:text-white group-hover:translate-x-2 transition-all duration-300 origin-left z-10" style={{ transform: "translateZ(30px)" }}>
            {category}
          </h3>
          
          <div className="flex flex-wrap gap-3 z-10" style={{ transform: "translateZ(40px)" }}>
            {items.map((skill, i) => {
              const directions = [
                "translate-y-full group-hover:translate-y-0",
                "-translate-y-full group-hover:translate-y-0",
                "translate-x-full group-hover:translate-x-0",
                "-translate-x-full group-hover:translate-x-0"
              ];
              
              return (
              <motion.div 
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.15, rotate: i % 2 === 0 ? 3 : -3 }}
                whileTap={{ scale: 0.9, rotate: 0 }}
                animate={{ y: [0, -3, 0] }} // Continuous floating
                //@ts-ignore
                transition={{ 
                  delay: 0.2 + (i * 0.05),
                  y: { duration: 2 + ((i % 4) * 0.5), repeat: Infinity, ease: "easeInOut", delay: (i % 3) * 0.3 },
                  scale: { type: "spring", stiffness: 400, damping: 15 },
                  rotate: { type: "spring", stiffness: 400, damping: 15 }
                }}
                className={`group relative px-5 py-2.5 bg-black/5 dark:bg-white/5 text-gray-700 dark:text-gray-300 rounded-xl text-sm font-bold tracking-wide border border-black/10 dark:border-white/10 overflow-hidden cursor-crosshair shadow-md transition-shadow duration-300 ${colors.borderHover} ${colors.shadowHover}`}
              >
                {/* Sweep up fill */}
                <div className={`absolute inset-0 bg-gradient-to-br ${colors.from} ${colors.to} transition-transform duration-300 ease-out z-0 ${directions[i % 4]}`}></div>

                
                {/* Content */}
                <div className="relative z-10 flex items-center gap-2 group-hover:text-white transition-colors duration-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-gray-400/50 dark:bg-gray-500/50 group-hover:bg-white/90 transition-colors duration-300 animate-pulse"></div>
                  {skill}
                </div>
              </motion.div>
              );
            })}
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="py-32 relative overflow-hidden bg-[#F9FAFB] dark:bg-[#0A0A0A] text-gray-900 dark:text-white">

      {/* Background ambient orbs */}
      <div aria-hidden="true" className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#F4845F] mix-blend-multiply dark:mix-blend-screen filter blur-[150px] opacity-40 dark:opacity-10 pointer-events-none animate-pulse"></div>
      <div aria-hidden="true" className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-[#6EB5FF] mix-blend-multiply dark:mix-blend-screen filter blur-[150px] opacity-40 dark:opacity-10 pointer-events-none" style={{ animation: 'pulse 4s infinite alternate-reverse' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-20">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <motion.div
             animate={{ textShadow: ["0px 0px 0px rgba(107,191,122,0)", "0px 0px 25px rgba(107,191,122,0.6)", "0px 0px 0px rgba(107,191,122,0)"] }}
             transition={{ duration: 3, repeat: Infinity }}
          >
            <h2 className="font-black tracking-tight text-4xl sm:text-6xl lg:text-7xl uppercase text-gray-900 dark:text-white mb-6 tracking-wide drop-shadow-2xl">
              Technical Arsenal
            </h2>
          </motion.div>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 120 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5, type: "spring" }}
            className="h-1.5 bg-gradient-to-r from-[#6BBF7A] to-[#F4845F] mx-auto rounded-full"
          />
        </motion.div>

        {/* Dense Grid Layout (No empty space) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {Object.entries(skills).map(([category, items], i) => (
            <AnimatedCard key={category} category={category} items={items} index={i} colors={cardColors[i % cardColors.length]} />
          ))}
        </div>
      </div>
    </section>
  );
}
