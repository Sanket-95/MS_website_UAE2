import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import SectionTag from './SectionTag';

const companies = [
  {
    name: 'Globetech Group',
    location: 'Dubai, UAE',
    industry: 'Shipping / Marine Technical Services',
    role: 'Chief Executive Officer',
    established: '1998',
    website: 'https://www.globetechgroup.net/',
  },
  {
    name: 'Valad Infotech Solutions',
    location: 'Mumbai, India',
    industry: 'Marine IT / IT-Enabled Services',
    role: 'Founder & Chairman',
    established: '2006',
    website: 'https://valadinfotech.com/',
  },
  {
    name: 'Globetech Group Limited',
    location: 'BVI',
    industry: 'Marine Investment / Shipping Assets',
    role: 'Owner',
    established: '2008',
    website: null,
  },
];

function CompanyRow({ company, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.12, ease: [0.25, 0.1, 0.25, 1] }}
      className="group relative border-b border-[#38bdf8]/10 hover:bg-[#e8efff] dark:hover:bg-[#0a1832]/70 transition-colors duration-300 px-6 py-8"
      aria-label={`Company: ${company.name}`}
    >
      {/* Animated gold left border on hover */}
      <motion.div
        className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#c9a84c]"
        initial={{ scaleY: 0 }}
        whileHover={{ scaleY: 1 }}
        transition={{ duration: 0.25, ease: [0.77, 0, 0.18, 1] }}
        style={{ transformOrigin: 'top' }}
        aria-hidden="true"
      />

      <div className="flex flex-col sm:flex-row sm:items-center gap-5">
        {/* Big number */}
        <span className="font-display text-5xl font-bold text-slate-200 dark:text-[#071232] group-hover:text-[#c9a84c]/25 transition-colors duration-300 select-none w-16 shrink-0">
          0{index + 1}
        </span>

        {/* Company name + details */}
        <div className="flex-1 min-w-0">
          <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white group-hover:text-[#c9a84c] transition-colors duration-300 mb-1 truncate">
            {company.name}
          </h3>
          <p className="font-body text-slate-500 text-sm">
            {company.location} &nbsp;·&nbsp; {company.industry}
          </p>
        </div>

        {/* Right column */}
        <div className="sm:text-right shrink-0">
          <p className="font-body text-sm text-slate-600 dark:text-slate-400 transition-colors duration-300 mb-1">{company.role}</p>
          <p className="font-body text-xs text-[#c9a84c] tracking-widest font-semibold">EST. {company.established}</p>
        </div>

        {/* Link arrow */}
        <div className="shrink-0 w-8 text-center">
          {company.website ? (
            <a
              href={company.website}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${company.name}`}
              className="inline-flex w-8 h-8 rounded-full border border-[#c9a84c]/20 items-center justify-center text-slate-400 group-hover:text-[#c9a84c] group-hover:border-[#c9a84c]/60 hover:bg-[#c9a84c]/10 transition-all duration-200"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
              </svg>
            </a>
          ) : (
            <span className="font-body text-xs text-slate-600 italic">Private</span>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Companies() {
  return (
    <section
      id="companies"
      className="py-28 bg-[#f5f8ff] dark:bg-[#030817] transition-colors duration-300"
      aria-label="Companies and Portfolio"
    >
      <div className="max-w-6xl mx-auto px-6">
        <SectionTag num="03" label="Companies" />

        <motion.h2
          className="font-display font-bold text-4xl sm:text-5xl text-gray-900 dark:text-white mb-4 transition-colors duration-300"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, ease: [0.77, 0, 0.18, 1] }}
        >
          Companies &amp;{' '}
          <span style={{ color: 'transparent', WebkitTextStroke: '2px #c9a84c' }}>Ventures</span>
        </motion.h2>

        <motion.p
          className="font-body text-slate-500 text-sm mb-14 max-w-md"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          Three entities across three countries — shipping, technology, and investment.
        </motion.p>

        {/* List */}
        <div className="border-t border-[#38bdf8]/10 rounded-xl overflow-hidden bg-white dark:bg-transparent transition-colors duration-300">
          {companies.map((c, i) => (
            <CompanyRow key={c.name} company={c} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
