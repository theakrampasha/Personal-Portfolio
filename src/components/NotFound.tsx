import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';

export function NotFound() {
  useEffect(() => {
    document.title = '404 — Page Not Found | Akram Pasha';
    const robotsMeta = document.querySelector('meta[name="robots"]');
    if (robotsMeta) {
      robotsMeta.setAttribute('content', 'noindex, nofollow');
    }
  }, []);

  return (
    <main className="min-h-screen w-full bg-[#F9FAFB] dark:bg-[#0A0A0A] text-gray-900 dark:text-white flex flex-col items-center justify-center px-6 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#F4845F] mb-4">
        Error 404
      </p>
      <h1 className="font-anton text-6xl sm:text-8xl uppercase tracking-tight mb-4">
        Page Not Found
      </h1>
      <p className="text-gray-600 dark:text-gray-400 max-w-md mb-8 text-base sm:text-lg">
        The page you are looking for does not exist or has been moved.
      </p>
      <a
        href="/"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold text-xs uppercase tracking-widest hover:scale-105 transition-transform shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4845F]"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Back to Portfolio
      </a>
    </main>
  );
}
