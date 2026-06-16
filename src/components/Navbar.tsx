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
    <header className="fixed top-0 left-0 w-full z-50 py-4 md:py-10 bg-gradient-to-b from-[#f1f1f1]/80 to-transparent backdrop-blur-[2px]">

      {/* ── Top bar ── */}
      <div className="max-w-7xl mx-auto px-5 md:px-10 flex items-center justify-between md:grid md:grid-cols-12">

        {/* Logo */}
        <div className="flex items-center gap-2.5 md:col-span-3">
          <svg width="24" height="24" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="9"  cy="9"  r="6.5" fill="#1a1a1a" />
            <circle cx="19" cy="9"  r="6.5" fill="#1a1a1a" />
            <circle cx="9"  cy="19" r="6.5" fill="#1a1a1a" />
            <circle cx="19" cy="19" r="6.5" fill="#1a1a1a" />
          </svg>
          <span
            className="text-[15px] font-medium tracking-tight text-[#1a1a1a] leading-none whitespace-nowrap"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            mėntality
          </span>
        </div>

        {/* Desktop nav links — center */}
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

        {/* Desktop right actions */}
        <div className="col-span-3 hidden md:flex items-center justify-end gap-3">
          <a
            href="#"
            className="text-[11px] text-zinc-500 hover:text-zinc-900 tracking-wide lowercase transition-colors duration-200"
          >
            find help
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-1 bg-[#1a1a1a] text-white text-[11px] tracking-wide px-3.5 py-1.5 rounded-full hover:bg-zinc-700 transition-colors duration-200"
          >
            get started →
          </a>
        </div>

        {/* Mobile: right side — "get started" pill + hamburger */}
        <div className="flex md:hidden items-center gap-3">
          <a
            href="#"
            className="inline-flex items-center gap-1 bg-[#1a1a1a] text-white text-[11px] tracking-wide px-3.5 py-1.5 rounded-full"
          >
            get started →
          </a>

          {/* Animated hamburger */}
          <button
            className="flex flex-col justify-center items-center w-9 h-9 gap-[5px] relative"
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

      {/* ── Mobile dropdown drawer ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="md:hidden mt-3 mx-4 rounded-2xl bg-white/90 backdrop-blur-xl border border-black/[0.06] shadow-lg overflow-hidden"
          >
            <nav className="flex flex-col divide-y divide-black/[0.05]">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: i * 0.05 }}
                  className="px-6 py-4 text-[14px] text-zinc-600 hover:text-zinc-900 hover:bg-black/[0.02] lowercase tracking-wide transition-colors duration-150"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="px-6 py-4">
                <a
                  href="#"
                  className="text-[13px] text-zinc-400 lowercase tracking-wide"
                >
                  find help
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
