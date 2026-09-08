with open(r'c:\Users\akram pasha\Desktop\Portfiol 4.0\src\components\Education.tsx', 'r', encoding='utf-8') as f:
    content = f.read()

replacement = """          <div className="flex flex-col gap-6">
            {/* B.Sc */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="bg-white/5 backdrop-blur-xl rounded-[2rem] p-8 sm:p-10 border border-white/10 hover:border-[#F4845F]/50 transition-colors duration-300 relative group overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#F4845F]/0 to-[#F4845F]/0 group-hover:from-[#F4845F]/10 group-hover:to-transparent transition-all duration-500"></div>
              
              <div className="relative z-10">
                <span className="inline-block px-3 py-1 rounded-full bg-[#F4845F]/20 text-[#F4845F] text-xs font-bold uppercase tracking-wider mb-6 border border-[#F4845F]/20">
                  Jun 2018 – Jun 2022
                </span>
                <h3 className="font-black tracking-tight text-2xl sm:text-3xl mb-3 uppercase text-white/90 group-hover:text-white transition-colors">B.Sc.</h3>
                <h4 className="text-xl font-bold mb-3 text-gray-300">KLE Society's S. Nijalingappa College</h4>
                <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-6">Bengaluru</p>
                
                <div className="inline-flex items-center px-4 py-2 rounded-lg bg-white/5 border border-white/10">
                  <span className="text-gray-400 mr-2">CGPA:</span>
                  <span className="text-white font-bold text-lg">6.4/10 (64%)</span>
                </div>
              </div>
            </motion.div>

            {/* PUC */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white/5 backdrop-blur-xl rounded-[2rem] p-8 sm:p-10 border border-white/10 hover:border-[#F4845F]/50 transition-colors duration-300 relative group overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#F4845F]/0 to-[#F4845F]/0 group-hover:from-[#F4845F]/10 group-hover:to-transparent transition-all duration-500"></div>
              <div className="relative z-10">
                <h3 className="font-black tracking-tight text-2xl sm:text-3xl mb-3 uppercase text-white/90 group-hover:text-white transition-colors">PUC (12th), PCMB</h3>
                <h4 className="text-xl font-bold mb-6 text-gray-300">BGS PU College</h4>
                <div className="inline-flex items-center px-4 py-2 rounded-lg bg-white/5 border border-white/10">
                  <span className="text-gray-400 mr-2">Percentage:</span>
                  <span className="text-white font-bold text-lg">64%</span>
                </div>
              </div>
            </motion.div>

            {/* SSLC */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white/5 backdrop-blur-xl rounded-[2rem] p-8 sm:p-10 border border-white/10 hover:border-[#F4845F]/50 transition-colors duration-300 relative group overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#F4845F]/0 to-[#F4845F]/0 group-hover:from-[#F4845F]/10 group-hover:to-transparent transition-all duration-500"></div>
              <div className="relative z-10">
                <h3 className="font-black tracking-tight text-2xl sm:text-3xl mb-3 uppercase text-white/90 group-hover:text-white transition-colors">SSLC (10th)</h3>
                <h4 className="text-xl font-bold mb-6 text-gray-300">Vinayaka Vidyanikethan School</h4>
                <div className="inline-flex items-center px-4 py-2 rounded-lg bg-white/5 border border-white/10">
                  <span className="text-gray-400 mr-2">Percentage:</span>
                  <span className="text-white font-bold text-lg">88%</span>
                </div>
              </div>
            </motion.div>
          </div>"""

content = content.replace(
'''          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="bg-white/5 backdrop-blur-xl rounded-[2rem] p-8 sm:p-10 border border-white/10 hover:border-[#F4845F]/50 transition-colors duration-300 relative group overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#F4845F]/0 to-[#F4845F]/0 group-hover:from-[#F4845F]/10 group-hover:to-transparent transition-all duration-500"></div>
            
            <div className="relative z-10">
              <span className="inline-block px-3 py-1 rounded-full bg-[#F4845F]/20 text-[#F4845F] text-xs font-bold uppercase tracking-wider mb-6 border border-[#F4845F]/20">
                Jun 2018 – Jun 2022
              </span>
              <h3 className="font-black tracking-tight text-2xl sm:text-3xl mb-3 uppercase text-white/90 group-hover:text-white transition-colors">B.Sc.</h3>
              <h4 className="text-xl font-bold mb-3 text-gray-300">KLE Society's S. Nijalingappa College</h4>
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-6">Bengaluru</p>
              
              <div className="inline-flex items-center px-4 py-2 rounded-lg bg-white/5 border border-white/10">
                <span className="text-gray-400 mr-2">CGPA:</span>
                <span className="text-white font-bold text-lg">6.4/10 (64%)</span>
              </div>
            </div>
          </motion.div>''',
replacement
)

with open(r'c:\Users\akram pasha\Desktop\Portfiol 4.0\src\components\Education.tsx', 'w', encoding='utf-8') as f:
    f.write(content)

print("Updated Education entries")
