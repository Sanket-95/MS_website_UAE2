import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function SectionTag({ num, label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <div ref={ref} className="flex items-center gap-4 mb-14">
      <motion.span
        className="font-body text-[#c9a84c] text-xs font-bold tracking-[0.3em]"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.4 }}
      >
        {num}
      </motion.span>

      <motion.div
        className="flex-1 h-px bg-gradient-to-r from-[#c9a84c]/50 to-transparent"
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 0.85, ease: [0.77, 0, 0.18, 1], delay: 0.08 }}
        style={{ transformOrigin: 'left' }}
      />

      <motion.span
        className="font-body text-[10px] text-slate-500 tracking-[0.35em] uppercase"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.4, delay: 0.45 }}
      >
        {label}
      </motion.span>
    </div>
  );
}
