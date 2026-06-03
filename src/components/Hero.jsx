import { motion } from 'framer-motion';
import PhotoFrame from './PhotoFrame';

const WORDS = ['MANOJ', 'SATIJA'];

export default function Hero() {
  return (
    <header
      className="relative min-h-screen flex items-center bg-[#f5f8ff] dark:bg-[#030817] overflow-hidden transition-colors duration-300"
      aria-label="Hero section"
    >
      {/* Large ghost background text */}
      <div className="absolute inset-0 flex items-center justify-end pr-4 pointer-events-none select-none overflow-hidden" aria-hidden="true">
        <p
          className="font-display font-bold leading-none tracking-tighter text-[22vw] text-[#c8d8f0] dark:text-[#07122a] transition-colors duration-300"
          style={{ lineHeight: 1 }}
        >
          MANOJ
        </p>
      </div>

      {/* Subtle grid lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04] dark:opacity-[0.06] transition-opacity duration-300"
        aria-hidden="true"
        style={{
          backgroundImage:
            'linear-gradient(rgba(56,189,248,1) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-28 pb-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">
        {/* ── Text column ── */}
        <div className="order-2 lg:order-1">
          {/* Label row */}
          <motion.div
            className="flex items-center gap-3 mb-10"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="font-body text-[#c9a84c] text-xs font-bold tracking-[0.4em]">01</span>
            <div className="w-10 h-px bg-[#c9a84c]/50" />
            <span className="font-body text-slate-500 text-xs tracking-[0.3em] uppercase">Portfolio</span>
          </motion.div>

          {/* Name – word-by-word slide-up */}
          <h1 className="font-display font-bold leading-[0.88] tracking-tight mb-10 text-6xl sm:text-7xl lg:text-[5.5rem]">
            {WORDS.map((word, i) => (
              <span key={word} className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.78, delay: 0.25 + i * 0.16, ease: [0.77, 0, 0.18, 1] }}
                >
                  {i === 0 ? (
                    <span className="text-gray-900 dark:text-white">{word}</span>
                  ) : (
                    // Outlined / stroke text for second word
                    <span
                      className="transition-colors duration-300"
                      style={{ color: 'transparent', WebkitTextStroke: '2px #c9a84c' }}
                    >
                      {word}
                    </span>
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Designation */}
          <motion.div
            className="flex items-center gap-3 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.72 }}
          >
            <div className="w-6 h-px bg-[#c9a84c]" />
            <p className="font-body text-[#c9a84c] text-sm tracking-wide">
              Founder &amp; Chairman | CEO, Globetech Group
            </p>
          </motion.div>

          {/* Bio extract */}
          <motion.p
            className="font-body text-slate-600 dark:text-slate-400 text-base leading-relaxed mb-10 max-w-md transition-colors duration-300"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.85 }}
          >
            A Marine Chief Engineer by qualification and an industry leader by
            experience. He has been at the forefront of the industry in a career
            spanning for almost four decades.
          </motion.p>

          {/* Tags */}
          <motion.div
            className="flex flex-wrap gap-2 mb-10"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.0 }}
          >
            {['British National', 'Based in UAE', '25+ Years'].map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-[#c9a84c]/10 border border-[#c9a84c]/25 rounded-sm text-[#c9a84c] text-xs font-body tracking-wide"
              >
                {tag}
              </span>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div
            className="flex items-center gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.15 }}
          >
            <a
              href="#about"
              className="group flex items-center gap-3 font-body font-semibold text-sm text-gray-900 dark:text-white hover:text-[#c9a84c] transition-colors duration-200"
            >
              <span className="w-10 h-10 rounded-full bg-[#c9a84c] flex items-center justify-center text-[#030817] group-hover:bg-[#e0c068] group-hover:shadow-[0_0_20px_rgba(201,168,76,0.4)] transition-all duration-300">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </span>
              Explore
            </a>
            <a
              href="https://www.linkedin.com/in/manoj-satija-88a67418/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-sm text-slate-500 hover:text-[#c9a84c] transition-colors duration-200 flex items-center gap-1"
            >
              LinkedIn
              <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
              </svg>
            </a>
          </motion.div>
        </div>

        {/* ── Photo column ── */}
        <motion.div
          className="order-1 lg:order-2 flex justify-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <div className="drift">
            <PhotoFrame label="Professional Photo" size="lg" />
          </div>
        </motion.div>
      </div>

      {/* Scroll hint — horizontal rule with text */}
      <motion.div
        className="absolute bottom-8 left-0 right-0 flex items-center px-8 gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        aria-hidden="true"
      >
        <div className="flex-1 h-px bg-gradient-to-r from-transparent to-[#c9a84c]/20" />
        <span className="font-body text-[10px] text-slate-500 tracking-[0.4em] uppercase">Scroll</span>
        <div className="flex-1 h-px bg-gradient-to-l from-transparent to-[#c9a84c]/20" />
      </motion.div>
    </header>
  );
}
