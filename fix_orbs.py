import os
import re

components_dir = "src/components"
files_to_update = [
    "About.tsx",
    "Skills.tsx",
    "Experience.tsx",
    "Projects.tsx",
    "Education.tsx",
    "Contact.tsx",
]

replacements = {
    # Fix mix blend mode and opacity for light mode on background orbs
    r'mix-blend-screen filter blur-\[150px\] opacity-10': 'mix-blend-multiply dark:mix-blend-screen filter blur-[150px] opacity-40 dark:opacity-10',
    # Fix the Education certifications orb
    r'mix-blend-screen filter blur-\[100px\] opacity-10': 'mix-blend-multiply dark:mix-blend-screen filter blur-[100px] opacity-40 dark:opacity-10',
    # Fix the Education certifications card gradient
    r'bg-gradient-to-br from-\[\#111\] to-\[\#0a0a0a\]': 'bg-white dark:bg-gradient-to-br dark:from-[#111] dark:to-[#0a0a0a]',
}

for filename in files_to_update:
    filepath = os.path.join(components_dir, filename)
    if not os.path.exists(filepath):
        continue
        
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
        
    for pattern, replacement in replacements.items():
        content = re.sub(pattern, replacement, content)
        
    # Extra safety replace
    content = content.replace("bg-white dark:bg-white dark:bg-gradient-to-br dark:from-[#111] dark:to-[#0a0a0a]", "bg-white dark:bg-gradient-to-br dark:from-[#111] dark:to-[#0a0a0a]")
        
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)
        
print("Fixed orbs and certification section.")
