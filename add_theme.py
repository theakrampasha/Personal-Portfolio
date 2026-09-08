import os
import re

components_dir = "src/components"
files_to_update = [
    "Hero.tsx",
    "About.tsx",
    "Skills.tsx",
    "Experience.tsx",
    "Projects.tsx",
    "Education.tsx",
    "Contact.tsx",
    "Preloader.tsx",
    "CustomCursor.tsx",
]

replacements = {
    # Backgrounds
    r'bg-\[#0A0A0A\]': 'bg-[#F9FAFB] dark:bg-[#0A0A0A]',
    r'bg-\[#050505\]': 'bg-[#F3F4F6] dark:bg-[#050505]',
    # Text colors
    r'text-white(?!/)': 'text-gray-900 dark:text-white',
    r'text-white/90': 'text-gray-800 dark:text-white/90',
    r'text-white/80': 'text-gray-700 dark:text-white/80',
    r'text-white/70': 'text-gray-600 dark:text-white/70',
    r'text-white/60': 'text-gray-500 dark:text-white/60',
    r'text-white/50': 'text-gray-500 dark:text-white/50',
    r'text-white/40': 'text-gray-400 dark:text-white/40',
    r'text-gray-300': 'text-gray-600 dark:text-gray-300',
    r'text-gray-400': 'text-gray-500 dark:text-gray-400',
    # Borders
    r'border-white/10': 'border-black/10 dark:border-white/10',
    r'border-white/20': 'border-black/20 dark:border-white/20',
    r'border-white/30': 'border-black/20 dark:border-white/30',
    r'border-white(?!/)': 'border-black/20 dark:border-white',
    # Glass backgrounds
    r'bg-white/5': 'bg-black/5 dark:bg-white/5',
    r'bg-white/10': 'bg-black/5 dark:bg-white/10',
    r'bg-black/20': 'bg-black/5 dark:bg-black/20',
    r'bg-black/10': 'bg-black/5 dark:bg-black/10',
}

for filename in files_to_update:
    filepath = os.path.join(components_dir, filename)
    if not os.path.exists(filepath):
        continue
        
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
        
    for pattern, replacement in replacements.items():
        # Only replace if the target class is not already part of a dark: variant
        # This is a bit tricky with regex, but we can assume running this once is fine
        content = re.sub(r'(?<!dark:)' + pattern, replacement, content)
        
    # Fix double text-gray-900 issues if any
    content = content.replace("text-gray-900 dark:text-gray-900 dark:text-white", "text-gray-900 dark:text-white")
    content = content.replace("bg-[#F9FAFB] dark:bg-[#F9FAFB] dark:bg-[#0A0A0A]", "bg-[#F9FAFB] dark:bg-[#0A0A0A]")
    content = content.replace("border-black/20 dark:border-black/20 dark:border-white", "border-black/20 dark:border-white")
    content = content.replace("text-gray-900 dark:text-gray-900 dark:text-white/90", "text-gray-900 dark:text-white/90")
    content = content.replace("text-gray-900 dark:text-white/70", "text-gray-600 dark:text-white/70") # manual cleanup
    
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)
        
print("Updated all components for light/dark mode.")
