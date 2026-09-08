import os
import re

files = [
    r'c:\Users\akram pasha\Desktop\Portfiol 4.0\src\components\Skills.tsx',
    r'c:\Users\akram pasha\Desktop\Portfiol 4.0\src\components\Experience.tsx',
    r'c:\Users\akram pasha\Desktop\Portfiol 4.0\src\components\Projects.tsx',
    r'c:\Users\akram pasha\Desktop\Portfiol 4.0\src\components\Contact.tsx'
]

bg_orbs = """
      {/* Background ambient orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#F4845F] mix-blend-screen filter blur-[150px] opacity-10 pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-[#6EB5FF] mix-blend-screen filter blur-[150px] opacity-10 pointer-events-none" style={{ animation: 'pulse 4s infinite alternate-reverse' }}></div>

      """

for filepath in files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Find the section ID
    match = re.search(r'<section id="([^"]+)"', content)
    if match:
        section_id = match.group(1)
        
        # Regex to find everything from <section ... > up to <div className="max-w-
        # We use re.DOTALL to match across newlines
        pattern = r'<section id="' + section_id + r'"[^>]*>.*?<div className="max-w-(7xl|6xl)'
        
        def replacer(m):
            return f'<section id="{section_id}" className="py-32 relative overflow-hidden bg-[#0A0A0A] text-white">\n{bg_orbs}<div className="max-w-{m.group(1)}'
        
        new_content = re.sub(pattern, replacer, content, flags=re.DOTALL)
        
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Updated {filepath}")
