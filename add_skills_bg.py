with open(r'c:\Users\akram pasha\Desktop\Portfiol 4.0\src\components\Skills.tsx', 'r', encoding='utf-8') as f:
    content = f.read()

replacement_bg = """
      {/* Full-width Animated Background Gradient */}
      <motion.div
        animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 z-0 opacity-[0.05] pointer-events-none"
        style={{
          background: "linear-gradient(-45deg, #F4845F, #E882B4, #6EB5FF, #6BBF7A)",
          backgroundSize: "400% 400%",
        }}
      />
"""

if '<section id="skills"' in content:
    content = content.replace(
        '<section id="skills" className="py-32 relative overflow-hidden bg-[#050505] text-white">',
        '<section id="skills" className="py-32 relative overflow-hidden bg-[#050505] text-white">' + replacement_bg
    )

with open(r'c:\Users\akram pasha\Desktop\Portfiol 4.0\src\components\Skills.tsx', 'w', encoding='utf-8') as f:
    f.write(content)

print("Updated Skills background")
