import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'

const navLinks = [
  { label: 'service', href: '#' },
  { label: 'patient resources', href: '#' },
  { label: 'about us', href: '#' },
  { label: 'education center', href: '#' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 w-full z-50 py-6 md:py-10 bg-gradient-to-b from-[#f1f1f1]/80 to-transparent backdrop-blur-[2px]">
      <div className="grid grid-cols-12 max-w-7xl mx-auto px-6 md:px-10 items-center">

        {/* Logo — cols 1-3 */}
        <div className="col-span-3 flex items-center gap-2.5">
          {/* Geometric flower / clover SVG */}
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="9"  cy="9"  r="6.5" fill="#1a1a1a" />
            <circle cx="19" cy="9"  r="6.5" fill="#1a1a1a" />
            <circle cx="9"  cy="19" r="6.5" fill="#1a1a1a" />
            <circle cx="19" cy="19" r="6.5" fill="#1a1a1a" />
          </svg>
          <span
            className="text-[15px] font-medium tracking-tight text-[#1a1a1a] leading-none"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            mėntality
          </span>
        </div>

        {/* Nav links — cols 4-9 */}
        <nav className="col-span-6 hidden md:flex items-center justify-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[11px] text-zinc-500 hover:text-zinc-900 tracking-wide lowercase transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right actions — cols 10-12 */}
        <div className="col-span-3 flex items-center justify-end gap-3">
          <a
            href="#"
            className="hidden md:inline text-[11px] text-zinc-500 hover:text-zinc-900 tracking-wide lowercase transition-colors duration-200"
          >
            find help
          </a>
          <a
            href="#"
            className="hidden md:inline-flex items-center gap-1 bg-[#1a1a1a] text-white text-[11px] tracking-wide px-3.5 py-1.5 rounded-full hover:bg-zinc-700 transition-colors duration-200"
          >
            get started →
          </a>

          {/* Hamburger toggle */}
          <button
            className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-[5px] relative"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <motion.span
              className="block h-[1.5px] w-5 bg-[#1a1a1a] rounded-full origin-center"
              animate={menuOpen ? { rotate: 45, y: 6.5 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
            />
            <motion.span
              className="block h-[1.5px] w-5 bg-[#1a1a1a] rounded-full"
              animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.2 }}
            />
            <motion.span
              className="block h-[1.5px] w-5 bg-[#1a1a1a] rounded-full origin-center"
              animate={menuOpen ? { rotate: -45, y: -6.5 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
            />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="md:hidden mt-4 mx-4 rounded-2xl bg-white/80 backdrop-blur-xl border border-black/[0.06] shadow-lg overflow-hidden"
          >
            <nav className="flex flex-col divide-y divide-black/[0.04]">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="px-6 py-4 text-[13px] text-zinc-600 hover:text-zinc-900 hover:bg-black/[0.02] lowercase tracking-wide transition-colors duration-150"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <div className="px-6 py-4 flex items-center justify-between">
                <a href="#" className="text-[13px] text-zinc-500 lowercase tracking-wide">
                  find help
                </a>
                <a
                  href="#"
                  className="inline-flex items-center gap-1 bg-[#1a1a1a] text-white text-[12px] tracking-wide px-4 py-2 rounded-full"
                >
                  get started →
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
