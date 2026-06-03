import { Suspense, lazy, useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Hero from './components/Hero';

const About     = lazy(() => import('./components/About'));
const Companies = lazy(() => import('./components/Companies'));
const Lifestyle = lazy(() => import('./components/Lifestyle'));
const Contact   = lazy(() => import('./components/Contact'));
const Footer    = lazy(() => import('./components/Footer'));

const NAV_LINKS = [
  { href: '#about',     label: 'About' },
  { href: '#companies', label: 'Companies' },
  { href: '#lifestyle', label: 'Lifestyle' },
  { href: '#contact',   label: 'Contact' },
];

function Fallback() {
  return (
    <div className="py-28 flex items-center justify-center">
      <div className="w-8 h-8 rounded-full border-2 border-[#c9a84c]/30 border-t-[#c9a84c] animate-spin" />
    </div>
  );
}

function SunIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
    </svg>
  );
}
function MoonIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
    </svg>
  );
}

export default function App() {
  const [isDark,        setIsDark]        = useState(true);
  const [menuOpen,      setMenuOpen]      = useState(false);
  const [scrolled,      setScrolled]      = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 640) setMenuOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Nav: transparent when at top, fills on scroll
  const navFill = scrolled
    ? isDark
      ? 'bg-[#030817]/92 backdrop-blur-md shadow-[0_1px_0_rgba(201,168,76,0.1)]'
      : 'bg-[#f5f8ff]/94 backdrop-blur-md shadow-[0_1px_0_rgba(201,168,76,0.15)]'
    : 'bg-transparent';

  const logoColor  = isDark || !scrolled ? 'text-white'   : 'text-gray-900';
  const linkColor  = isDark || !scrolled ? 'text-slate-300' : 'text-slate-600';
  const hamColor   = isDark || !scrolled ? 'text-slate-300' : 'text-slate-700';
  const toggleColor = isDark ? 'border-[#c9a84c]/40 text-[#c9a84c]' : 'border-[#c9a84c]/50 text-[#a07a30]';

  return (
    <>
      {/* Scroll progress bar */}
      <div className="fixed top-0 left-0 right-0 z-[60] h-[2px] pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-[#c9a84c] via-[#38bdf8] to-[#c9a84c]"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* ── Nav ── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${navFill}`}
        aria-label="Main navigation"
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo – full name */}
          <a
            href="#"
            className={`font-display font-bold text-base tracking-wider hover:text-[#c9a84c] transition-colors duration-200 ${logoColor}`}
          >
            MANOJ SATIJA
          </a>

          <div className="flex items-center gap-3">
            {/* Desktop links */}
            <ul className="hidden sm:flex items-center gap-1 list-none m-0 p-0">
              {NAV_LINKS.map((link, i) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`relative font-body text-sm px-4 py-1.5 rounded-full hover:text-[#c9a84c] transition-colors duration-200 ${linkColor}`}
                  >
                    <span className="font-body text-[10px] text-[#c9a84c] font-bold mr-1">0{i + 1}</span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Dark / Light toggle */}
            <button
              onClick={() => setIsDark((p) => !p)}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className={`w-9 h-9 rounded-full border flex items-center justify-center hover:bg-[#c9a84c]/10 transition-all duration-300 ${toggleColor}`}
            >
              {isDark ? <SunIcon /> : <MoonIcon />}
            </button>

            {/* Hamburger – mobile */}
            <button
              onClick={() => setMenuOpen((p) => !p)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className={`sm:hidden flex flex-col justify-center items-center gap-[5px] w-9 h-9 hover:text-[#c9a84c] transition-colors duration-200 ${hamColor}`}
            >
              <span className={`block w-5 h-0.5 bg-current rounded-full transition-all duration-300 origin-center ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
              <span className={`block w-5 h-0.5 bg-current rounded-full transition-all duration-300 ${menuOpen ? 'opacity-0 scale-x-0' : ''}`} />
              <span className={`block w-5 h-0.5 bg-current rounded-full transition-all duration-300 origin-center ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
            </button>
          </div>
        </div>
      </nav>

      {/* ── Slide-from-right mobile menu ── */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Dark backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-[55] bg-[#030817]/75 backdrop-blur-sm"
              onClick={() => setMenuOpen(false)}
            />

            {/* Side panel */}
            <motion.div
              key="panel"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.77, 0, 0.18, 1] }}
              className="fixed top-0 right-0 bottom-0 w-72 z-[60] bg-[#030817] dark:bg-[#030817] border-l border-[#c9a84c]/15 flex flex-col"
            >
              {/* Close X */}
              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="absolute top-5 right-5 w-9 h-9 rounded-full border border-slate-700 flex items-center justify-center text-slate-400 hover:text-[#c9a84c] hover:border-[#c9a84c]/40 transition-all duration-200"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Brand in panel */}
              <div className="px-8 pt-16 pb-8 border-b border-slate-800">
                <p className="font-display font-bold text-white text-sm tracking-wider">MANOJ SATIJA</p>
                <p className="font-body text-[#c9a84c] text-[10px] tracking-widest uppercase mt-1">CEO, Globetech Group</p>
              </div>

              {/* Links – slide in from right */}
              <ul className="flex flex-col px-8 py-6 gap-1 list-none m-0 flex-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.07, duration: 0.3 }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-3 py-3.5 font-body text-slate-300 hover:text-[#c9a84c] transition-colors duration-200 border-b border-slate-800 text-base"
                    >
                      <span className="font-body text-[10px] text-[#c9a84c] font-bold tracking-[0.2em]">0{i + 1}</span>
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>

              {/* Bottom decoration */}
              <div className="px-8 py-6">
                <div className="h-px bg-gradient-to-r from-[#c9a84c]/30 to-transparent mb-4" />
                <p className="font-body text-slate-700 text-[10px] tracking-wider">British National · Based in UAE</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <main>
        <Hero />
        <Suspense fallback={<Fallback />}><About /></Suspense>
        <Suspense fallback={<Fallback />}><Companies /></Suspense>
        <Suspense fallback={<Fallback />}><Lifestyle /></Suspense>
        <Suspense fallback={<Fallback />}><Contact /></Suspense>
      </main>

      <Suspense fallback={null}><Footer /></Suspense>

      {/* Back to top */}
      <AnimatePresence>
        {scrolled && (
          <motion.button
            key="top"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="fixed bottom-8 right-8 z-50 w-11 h-11 rounded border border-[#c9a84c]/40 bg-[#030817]/80 dark:bg-[#030817]/80 text-[#c9a84c] flex items-center justify-center hover:bg-[#c9a84c] hover:text-[#030817] hover:border-[#c9a84c] transition-all duration-300 backdrop-blur-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5L12 3m0 0l7.5 7.5M12 3v18" />
            </svg>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
