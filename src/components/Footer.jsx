export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="py-10 bg-[#eef3ff] dark:bg-[#05102a] border-t border-[#c9a84c]/10 transition-colors duration-300"
      aria-label="Footer"
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="font-display font-bold text-gray-900 dark:text-white text-lg tracking-wide transition-colors duration-300">
            MANOJ SATIJA
          </p>
          <p className="font-body text-[#c9a84c] text-xs tracking-[0.25em] uppercase mt-1">
            Founder &amp; Chairman · CEO, Globetech Group
          </p>
        </div>
        <p className="font-body text-slate-500 dark:text-slate-600 text-xs transition-colors duration-300">
          &copy; {year} Manoj Satija. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
