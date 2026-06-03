import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import SectionTag from './SectionTag';
import PhotoFrame from './PhotoFrame';

const stats = [
  { target: 25, suffix: '+', label: 'Years Experience' },
  { target: 3,  suffix: '',  label: 'Companies' },
  { target: 3,  suffix: '',  label: 'Countries' },
];

function useCountUp(target, enabled, duration = 1400) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!enabled) return;
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      setCount(Math.floor((1 - (1 - p) ** 3) * target));
      if (p < 1) requestAnimationFrame(step);
      else setCount(target);
    };
    requestAnimationFrame(step);
  }, [enabled, target, duration]);
  return count;
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 0.1, 0.25, 1] } },
};

function StatBadge({ stat }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const count = useCountUp(stat.target, inView);

  return (
    <div ref={ref} className="text-center py-8 px-4">
      <p className="font-display text-5xl sm:text-6xl font-bold text-[#c9a84c] mb-2">
        {count}{stat.suffix}
      </p>
      <p className="font-body text-xs text-slate-500 tracking-[0.25em] uppercase">{stat.label}</p>
    </div>
  );
}

export default function About() {
  const contentRef = useRef(null);
  const contentInView = useInView(contentRef, { once: true, margin: '-60px' });

  return (
    <section
      id="about"
      className="py-28 bg-[#eef3ff] dark:bg-[#05102a] transition-colors duration-300"
      aria-label="About Manoj Satija"
    >
      <div className="max-w-6xl mx-auto px-6">
        <SectionTag num="02" label="About" />

        {/* Heading */}
        <motion.h2
          className="font-display font-bold text-4xl sm:text-5xl text-gray-900 dark:text-white mb-16 transition-colors duration-300"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, ease: [0.77, 0, 0.18, 1] }}
        >
          Who Is{' '}
          <span style={{ color: 'transparent', WebkitTextStroke: '2px #c9a84c' }}>Manoj?</span>
        </motion.h2>

        {/* Two-column: photo + bio */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7 }}
          >
            <PhotoFrame label="Professional Photo" size="lg" />
          </motion.div>

          <motion.div
            ref={contentRef}
            variants={stagger}
            initial="hidden"
            animate={contentInView ? 'visible' : 'hidden'}
            className="space-y-6"
          >
            <motion.div
              variants={item}
              className="p-7 bg-white dark:bg-[#0a1832] rounded-xl border border-[#c9a84c]/10 hover:border-[#c9a84c]/30 transition-colors duration-300"
            >
              <p className="font-body text-slate-700 dark:text-slate-300 text-base leading-8 transition-colors duration-300">
                He is a CEO of Globetech Group headquartered in the UAE with over 25 years of experience.
                Chairman &amp; Founder of Valad Infotech, A Marine IT company in India, established in 2006.
                He is also an investor with a diversified wealth portfolio across multiple entities.
                Owns real estate assets in the UK, India and the UAE.
              </p>
            </motion.div>

            <motion.div
              variants={item}
              className="p-7 bg-white dark:bg-[#0a1832] rounded-xl border border-[#c9a84c]/10 hover:border-[#c9a84c]/30 transition-colors duration-300"
            >
              <p className="font-body text-slate-700 dark:text-slate-300 text-base leading-8 transition-colors duration-300">
                A Marine Chief Engineer by qualification and an industry leader by experience.
                He has been at the forefront of the industry in a career spanning for almost four decades.
                He established Globetech Group in 1998.
              </p>
            </motion.div>

            <motion.div variants={item} className="flex flex-wrap gap-2">
              {['English', 'Hindi', 'British National', 'Based in Dubai, UAE'].map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 bg-[#c9a84c]/8 border border-[#c9a84c]/20 rounded-sm text-[#c9a84c] text-xs font-body tracking-wide"
                >
                  {t}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Stats band */}
        <div className="bg-white dark:bg-[#0a1832] rounded-2xl border border-[#c9a84c]/10 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#c9a84c]/10 transition-colors duration-300">
          {stats.map((s) => <StatBadge key={s.label} stat={s} />)}
        </div>
      </div>
    </section>
  );
}
