import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { ThemeProvider } from './components/ThemeProvider';
import { ScrollToTop } from './components/ScrollToTop';

function App() {
  return (
    <ThemeProvider>
      <div className="w-full min-h-screen bg-[#F9FAFB] dark:bg-[#0A0A0A] text-gray-900 dark:text-white selection:bg-[#F4845F] selection:text-white overflow-hidden cursor-none transition-colors duration-500">
        <CustomCursor />
        <Preloader />
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
        <ScrollToTop />
      </div>
    </ThemeProvider>
  );
}

export default App;
