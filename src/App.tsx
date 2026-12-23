import { lazy, Suspense } from 'react';
import { MotionConfig } from 'framer-motion';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { Hero } from './components/Hero';
import { ThemeProvider } from './components/ThemeProvider';

const About = lazy(() => import('./components/About').then((m) => ({ default: m.About })));
const Skills = lazy(() => import('./components/Skills').then((m) => ({ default: m.Skills })));
const Experience = lazy(() => import('./components/Experience').then((m) => ({ default: m.Experience })));
const Projects = lazy(() => import('./components/Projects').then((m) => ({ default: m.Projects })));
const Education = lazy(() => import('./components/Education').then((m) => ({ default: m.Education })));
const Contact = lazy(() => import('./components/Contact').then((m) => ({ default: m.Contact })));
const ScrollToTop = lazy(() => import('./components/ScrollToTop').then((m) => ({ default: m.ScrollToTop })));
const NotFound = lazy(() => import('./components/NotFound').then((m) => ({ default: m.NotFound })));

function App() {
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '/';
  const isKnownRoute = pathname === '/' || pathname === '/index.html';

  if (!isKnownRoute) {
    return (
      <ThemeProvider>
        <MotionConfig reducedMotion="user">
          <Suspense fallback={null}>
            <NotFound />
          </Suspense>
        </MotionConfig>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <div className="w-full min-h-screen bg-[#F9FAFB] dark:bg-[#0A0A0A] text-gray-900 dark:text-white selection:bg-[#F4845F] selection:text-white overflow-hidden md:cursor-none transition-colors duration-500">
          <a
            href="#about"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#F4845F] focus:text-white focus:font-bold focus:text-xs focus:uppercase focus:tracking-widest focus:shadow-xl"
          >
            Skip to main content
          </a>
          <CustomCursor />
          <Preloader />
          <Hero />
          <main id="main-content">
            <Suspense fallback={null}>
              <About />
              <Skills />
              <Experience />
              <Projects />
              <Education />
              <Contact />
            </Suspense>
          </main>
          <Suspense fallback={null}>
            <ScrollToTop />
          </Suspense>
        </div>
      </MotionConfig>
    </ThemeProvider>
  );
}

export default App;
