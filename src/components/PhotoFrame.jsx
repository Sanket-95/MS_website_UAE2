import { motion } from 'framer-motion';

export default function PhotoFrame({ label = 'Photo Coming Soon', size = 'lg' }) {
  const dim = size === 'lg'
    ? 'w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80'
    : 'w-40 h-40 sm:w-48 sm:h-48';

  return (
    <div className={`relative ${dim} mx-auto`}>
      {/* Outer SVG arc – gold, rotates clockwise */}
      <motion.svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 100 100"
        animate={{ rotate: 360 }}
        transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="arcGoldA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%"   stopColor="#c9a84c" stopOpacity="1" />
            <stop offset="100%" stopColor="#c9a84c" stopOpacity="0" />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r="47" fill="none"
          stroke="url(#arcGoldA)" strokeWidth="1.5"
          strokeDasharray="90 205" strokeLinecap="round" />
      </motion.svg>

      {/* Inner SVG arc – ocean blue, rotates counter-clockwise, slower */}
      <motion.svg
        className="absolute inset-[10%] w-[80%] h-[80%]"
        viewBox="0 0 100 100"
        animate={{ rotate: -360 }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        aria-hidden="true"
      >
        <circle cx="50" cy="50" r="46" fill="none"
          stroke="rgba(56,189,248,0.35)" strokeWidth="1"
          strokeDasharray="50 240" strokeLinecap="round" />
      </motion.svg>

      {/* Static inner content */}
      <div className="absolute inset-[14%] rounded-full bg-[#dce9ff] dark:bg-[#0a1832] border border-[#c9a84c]/15 flex flex-col items-center justify-center transition-colors duration-300">
        {/* Diamond accent */}
        <div className="w-5 h-5 border border-[#c9a84c]/40 rotate-45 mb-3" aria-hidden="true" />

        {/* Person outline icon */}
        <svg
          className="w-8 h-8 text-[#c9a84c] opacity-25 mb-2"
          fill="none" stroke="currentColor" strokeWidth={1}
          viewBox="0 0 24 24" aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round"
            d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
        </svg>

        <p className="text-[#c9a84c] text-[8px] font-body font-medium tracking-[0.2em] uppercase opacity-40 text-center px-3 leading-4">
          {label}
        </p>
      </div>
    </div>
  );
}
