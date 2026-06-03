import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaLinkedin, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import SectionTag from './SectionTag';

const contactItems = [
  {
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
    label: 'Business Email',
    value: 'ms@globetechgroup.net',
    href: 'mailto:ms@globetechgroup.net',
  },
  {
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
    label: 'Valad Infotech',
    value: 'manoj.satija@valadinfotech.com',
    href: 'mailto:manoj.satija@valadinfotech.com',
  },
  {
    icon: <FaWhatsapp className="w-4 h-4" aria-hidden="true" />,
    label: 'Phone / WhatsApp',
    value: '+971 502988575',
    href: 'https://wa.me/971502988575',
  },
  {
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
    label: 'Address',
    value: '4203, Bahar 1, JBR, Dubai, UAE',
    href: null,
  },
];

const socials = [
  { icon: <FaLinkedin className="w-5 h-5" />, label: 'LinkedIn', href: 'https://www.linkedin.com/in/manoj-satija-88a67418/', active: true },
  { icon: <FaInstagram className="w-5 h-5" />, label: 'Instagram', href: null, active: false },
  { icon: <FaXTwitter className="w-5 h-5" />, label: 'X / Twitter', href: null, active: false },
];

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};
const rowItem = {
  hidden: { opacity: 0, x: -18 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] } },
};

export default function Contact() {
  const listRef = useRef(null);
  const listInView = useInView(listRef, { once: true, margin: '-60px' });

  return (
    <section
      id="contact"
      className="py-28 bg-[#f5f8ff] dark:bg-[#030817] transition-colors duration-300"
      aria-label="Contact Manoj Satija"
    >
      <div className="max-w-4xl mx-auto px-6">
        <SectionTag num="05" label="Contact" />

        {/* Bold heading */}
        <motion.h2
          className="font-display font-bold leading-none mb-4 text-gray-900 dark:text-white transition-colors duration-300"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.77, 0, 0.18, 1] }}
        >
          <span className="block text-5xl sm:text-6xl">GET IN</span>
          <span
            className="block text-5xl sm:text-6xl"
            style={{ color: 'transparent', WebkitTextStroke: '2px #c9a84c' }}
          >
            TOUCH.
          </span>
        </motion.h2>

        {/* Divider */}
        <motion.div
          className="h-px bg-gradient-to-r from-[#c9a84c]/40 to-transparent mb-14 mt-10"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.77, 0, 0.18, 1] }}
          style={{ transformOrigin: 'left' }}
        />

        {/* Contact rows */}
        <motion.div
          ref={listRef}
          variants={stagger}
          initial="hidden"
          animate={listInView ? 'visible' : 'hidden'}
          className="space-y-3 mb-14"
        >
          {contactItems.map((item) => (
            <motion.div
              key={item.label}
              variants={rowItem}
              className="flex items-start gap-5 p-5 bg-white dark:bg-[#0a1832] rounded-xl border border-[#38bdf8]/10 hover:border-[#c9a84c]/30 group transition-colors duration-300"
            >
              <div className="text-[#c9a84c] mt-0.5 shrink-0">{item.icon}</div>
              <div>
                <p className="font-body text-slate-500 text-[10px] tracking-widest uppercase mb-1">{item.label}</p>
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="font-body text-gray-900 dark:text-slate-200 text-sm hover:text-[#c9a84c] transition-colors duration-200"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="font-body text-gray-900 dark:text-slate-200 text-sm transition-colors duration-300">{item.value}</p>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Socials */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex items-center gap-4"
        >
          <span className="font-body text-[10px] text-slate-500 tracking-[0.3em] uppercase">Connect</span>
          <div className="flex gap-3">
            {socials.map((s) => (
              <div key={s.label} className="flex flex-col items-center gap-1.5">
                {s.active ? (
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-10 h-10 rounded border border-[#c9a84c]/30 flex items-center justify-center text-[#c9a84c] hover:bg-[#c9a84c] hover:text-[#030817] hover:border-[#c9a84c] transition-all duration-300"
                  >
                    {s.icon}
                  </a>
                ) : (
                  <div
                    aria-label={`${s.label} — Coming Soon`}
                    className="w-10 h-10 rounded border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-400 dark:text-slate-700 cursor-not-allowed transition-colors duration-300"
                  >
                    {s.icon}
                  </div>
                )}
                <span className={`font-body text-[9px] tracking-wider ${s.active ? 'text-slate-500' : 'text-slate-600 dark:text-slate-700'}`}>
                  {s.active ? s.label : 'Soon'}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
