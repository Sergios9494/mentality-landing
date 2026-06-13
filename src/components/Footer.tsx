import { InstagramLogo, TwitterLogo, LinkedinLogo } from '@phosphor-icons/react'

const nav = {
  Learn: ['Anxiety', 'Depression', 'Mindfulness', 'Sleep', 'Relationships'],
  'Get help': ['Find a therapist', 'Crisis support', 'Self-assessment', 'Daily check-in'],
  About: ['Our mission', 'Editorial standards', 'Privacy', 'Terms'],
}

export default function Footer() {
  return (
    <footer className="bg-bg-base border-t border-zinc-200/60 pt-16 md:pt-20 pb-10 px-6 md:px-10 lg:px-20">
      <div className="max-w-7xl mx-auto">

        {/* Top row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-x-8 gap-y-12 mb-16">

          {/* Brand column */}
          <div className="sm:col-span-2 md:col-span-3 flex flex-col gap-5">
            {/* Logo mark */}
            <div className="flex items-center gap-2.5">
              <svg width="22" height="22" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                <circle cx="9" cy="9" r="6.5" fill="#1a1a1a" />
                <circle cx="19" cy="9" r="6.5" fill="#1a1a1a" />
                <circle cx="9" cy="19" r="6.5" fill="#1a1a1a" />
                <circle cx="19" cy="19" r="6.5" fill="#1a1a1a" />
              </svg>
              <span
                className="text-[14px] font-medium text-[#1a1a1a] tracking-tight"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                mėntality
              </span>
            </div>

            <p className="text-xs text-[#8e8e8e] leading-relaxed max-w-[22ch]">
              Mental health tools for the everyday. Free to explore, always.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-4 mt-1">
              {[InstagramLogo, TwitterLogo, LinkedinLogo].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="text-zinc-400 hover:text-zinc-700 transition-colors"
                  aria-label={['Instagram', 'Twitter', 'LinkedIn'][i]}
                >
                  <Icon size={16} weight="regular" />
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {Object.entries(nav).map(([group, links]) => (
            <div key={group} className="md:col-span-3">
              <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-400 mb-5">
                {group}
              </p>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-xs text-zinc-500 hover:text-zinc-900 transition-colors leading-none"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        {/* Bottom rule + copyright */}
        <div className="border-t border-zinc-200/60 pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-[11px] text-zinc-400 leading-relaxed">
            &copy; 2024 mėntality. Educational purposes only. Not a substitute for professional care.
          </p>
          <p className="text-[11px] text-zinc-400">
            Built with intention.
          </p>
        </div>

      </div>
    </footer>
  )
}
