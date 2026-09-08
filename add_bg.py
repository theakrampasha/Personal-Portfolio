import os

# Files to update
files = [
    r'c:\Users\akram pasha\Desktop\Portfiol 4.0\src\components\Experience.tsx',
    r'c:\Users\akram pasha\Desktop\Portfiol 4.0\src\components\Projects.tsx',
    r'c:\Users\akram pasha\Desktop\Portfiol 4.0\src\components\Contact.tsx'
]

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

for filepath in files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Find the section tag
    if '<section id="experience"' in content:
        content = content.replace(
            '<section id="experience" className="py-32 relative overflow-hidden bg-[#050505] text-white">',
            '<section id="experience" className="py-32 relative overflow-hidden bg-[#050505] text-white">' + replacement_bg
        )
    elif '<section id="projects"' in content:
        content = content.replace(
            '<section id="projects" className="py-32 relative bg-[#050505] text-white">',
            '<section id="projects" className="py-32 relative overflow-hidden bg-[#050505] text-white">' + replacement_bg
        )
    elif '<section id="contact"' in content:
        content = content.replace(
            '<section id="contact" className="py-32 relative overflow-hidden bg-[#050505] text-white">',
            '<section id="contact" className="py-32 relative overflow-hidden bg-[#050505] text-white">' + replacement_bg
        )
        
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

print("Updated backgrounds")
