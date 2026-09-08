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
    "Preloader.tsx",
]

replacements = {
    # Fix cards background
    r'bg-\[\#111\]': 'bg-white dark:bg-[#111]',
    r'bg-\[\#0a0a0a\]/95': 'bg-white/95 dark:bg-[#0a0a0a]/95',
    r'bg-\[\#0a0a0a\]/90': 'bg-white/90 dark:bg-[#0a0a0a]/90',
    r'bg-\[\#0a0a0a\](?!/)': 'bg-white dark:bg-[#0a0a0a]',
    # Fix border 
    r'border-white/5': 'border-black/5 dark:border-white/5',
}

for filename in files_to_update:
    filepath = os.path.join(components_dir, filename)
    if not os.path.exists(filepath):
        continue
        
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
        
    for pattern, replacement in replacements.items():
        content = re.sub(r'(?<!dark:)' + pattern, replacement, content)
        
    # Prevent duplicate replacements just in case
    content = content.replace("bg-white dark:bg-white dark:bg-[#111]", "bg-white dark:bg-[#111]")
    content = content.replace("bg-white/95 dark:bg-white/95 dark:bg-[#0a0a0a]/95", "bg-white/95 dark:bg-[#0a0a0a]/95")
    content = content.replace("bg-white/90 dark:bg-white/90 dark:bg-[#0a0a0a]/90", "bg-white/90 dark:bg-[#0a0a0a]/90")
    content = content.replace("bg-white dark:bg-white dark:bg-[#0a0a0a]", "bg-white dark:bg-[#0a0a0a]")
    content = content.replace("border-black/5 dark:border-black/5 dark:border-white/5", "border-black/5 dark:border-white/5")
    
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)
        
print("Updated cards for light mode.")
