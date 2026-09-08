import re

with open(r'c:\Users\akram pasha\Desktop\Portfiol 4.0\src\components\About.tsx', 'r', encoding='utf-8') as f:
    content = f.read()

# Replace imports and add TiltCard
import_replacement = """import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from 'framer-motion';
import { Code2, Server, Database, Globe, Layers, Award } from 'lucide-react';

function TiltCard({ children, className, variants }: { children: React.ReactNode, className?: string, variants?: any }) {
  const ref = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 400, damping: 25 });
  const mouseYSpring = useSpring(y, { stiffness: 400, damping: 25 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);

  const glareX = useSpring(useMotionValue(50), { stiffness: 400, damping: 25 });
  const glareY = useSpring(useMotionValue(50), { stiffness: 400, damping: 25 });
  const background = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.06) 0%, transparent 60%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
    glareX.set((mouseX / width) * 100);
    glareY.set((mouseY / height) * 100);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    glareX.set(50);
    glareY.set(50);
  };

  // Extract grid column classes if they are in className so they don't get broken by the wrapper
  const isColSpan2 = className?.includes('lg:col-span-2');
  const isColSpan3 = className?.includes('lg:col-span-3');
  const wrapperClass = isColSpan2 ? 'lg:col-span-2' : (isColSpan3 ? 'lg:col-span-3' : '');
  
  return (
    <motion.div variants={variants} style={{ perspective: 1200 }} className={`h-full ${wrapperClass}`}>
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY }}
        className={`h-full w-full ${className?.replace('lg:col-span-2', '').replace('lg:col-span-3', '')}`}
      >
        <motion.div className="absolute inset-0 z-30 pointer-events-none rounded-3xl" style={{ background }} />
        {children}
      </motion.div>
    </motion.div>
  );
}
"""

content = re.sub(
    r"import \{ motion \} from 'framer-motion';\nimport \{ Code2, Server, Database, Globe, Layers, Award \} from 'lucide-react';",
    import_replacement,
    content
)

# Replace opening tags
content = content.replace(
    '''<motion.div \n            variants={itemVariants}\n            className="group relative lg:col-span-2''',
    '''<TiltCard \n            variants={itemVariants}\n            className="group relative lg:col-span-2'''
)

content = content.replace(
    '''<motion.div \n            variants={itemVariants}\n            className="group relative rounded-3xl''',
    '''<TiltCard \n            variants={itemVariants}\n            className="group relative rounded-3xl'''
)

content = content.replace(
    '''<motion.div \n            variants={itemVariants}\n            className="group relative lg:col-span-3''',
    '''<TiltCard \n            variants={itemVariants}\n            className="group relative lg:col-span-3'''
)

# Replace closing tags for those 3 cards
content = content.replace(
'''              </p>
            </div>
          </motion.div>

          {/* Card 2''',
'''              </p>
            </div>
          </TiltCard>

          {/* Card 2'''
)

content = content.replace(
'''              </div>
            </div>
          </motion.div>

          {/* Card 3''',
'''              </div>
            </div>
          </TiltCard>

          {/* Card 3'''
)

content = content.replace(
'''              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>''',
'''              </div>
            </div>
          </TiltCard>
        </motion.div>
      </div>'''
)

with open(r'c:\Users\akram pasha\Desktop\Portfiol 4.0\src\components\About.tsx', 'w', encoding='utf-8') as f:
    f.write(content)

print("Updated About.tsx with 3D Tilt Cards!")
