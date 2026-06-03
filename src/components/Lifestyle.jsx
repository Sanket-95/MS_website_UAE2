import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import SectionTag from './SectionTag';
import PhotoFrame from './PhotoFrame';

const clubs = [
  { name: 'Emirates Golf Club', location: 'Dubai, UAE' },
  { name: 'The Bombay Presidency Golf Club', location: 'Mumbai, India' },
];

export default function Lifestyle() {
  const clubsRef = useRef(null);
  const clubsInView = useInView(clubsRef, { once: true, margin: '-60px' });

  return (
    <section
      id="lifestyle"
      className="py-28 bg-[#eef3ff] dark:bg-[#05102a] transition-colors duration-300"
      aria-label="Lifestyle and Interests"
    >
      <div className="max-w-6xl mx-auto px-6">
        <SectionTag num="04" label="Lifestyle" />

        <motion.h2
          className="font-display font-bold text-4xl sm:text-5xl text-gray-900 dark:text-white mb-16 transition-colors duration-300"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, ease: [0.77, 0, 0.18, 1] }}
        >
          Lifestyle &amp;{' '}
          <span style={{ color: 'transparent', WebkitTextStroke: '2px #c9a84c' }}>Interests</span>
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: text + clubs */}
          <div>
            {/* Golf badge */}
            <motion.div
              className="inline-flex items-center gap-3 mb-8"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="w-10 h-10 rounded border border-[#c9a84c]/30 flex items-center justify-center">
                <svg className="w-5 h-5 text-[#c9a84c]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 3v1.5M3 21v-6m0 0 2.77-.693a9 9 0 016.208.682l.108.054a9 9 0 006.086.71l3.114-.732a48.524 48.524 0 01-.005-10.499l-3.11.732a9 9 0 01-6.085-.711l-.108-.054a9 9 0 00-6.208-.682L3 4.5M3 15V4.5" />
                </svg>
              </div>
              <span className="font-display font-bold text-2xl text-gray-900 dark:text-white transition-colors duration-300">
                Golf
              </span>
            </motion.div>

            {/* Club memberships */}
            <p className="font-body text-[#c9a84c] text-[10px] font-bold tracking-[0.35em] uppercase mb-6">
              Club Memberships
            </p>

            <div ref={clubsRef} className="space-y-3">
              {clubs.map((club, i) => (
                <motion.div
                  key={club.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={clubsInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="flex items-start gap-4 p-5 bg-white dark:bg-[#0a1832] rounded-xl border border-[#38bdf8]/10 hover:border-[#c9a84c]/30 transition-colors duration-300"
                >
                  <div className="w-px h-8 bg-[#c9a84c] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-display font-semibold text-gray-900 dark:text-white text-sm transition-colors duration-300">{club.name}</p>
                    <p className="font-body text-slate-500 text-xs mt-1">{club.location}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: two circular photo frames */}
          <motion.div
            className="grid grid-cols-2 gap-6 items-center"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <PhotoFrame label="Golf" size="sm" />
            <PhotoFrame label="Executive Lifestyle" size="sm" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
