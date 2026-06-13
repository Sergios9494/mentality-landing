import { motion } from 'motion/react'
import { useReducedMotion } from '../hooks/useReducedMotion'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 22 } as const,
  whileInView: { opacity: 1, y: 0 } as const,
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] as const },
})

// Monochrome + dark-overlay image style to match the meditative, atmospheric reference
const imgStyle: React.CSSProperties = {
  filter: 'grayscale(100%) brightness(0.55) contrast(1.15)',
}

export default function Services() {
  const reduce = useReducedMotion()
  const anim = (delay = 0) => reduce ? {} : fadeUp(delay)

  return (
    <section className="bg-bg-base py-24 md:py-36 px-6 md:px-10 lg:px-20">
      <div className="max-w-7xl mx-auto">

        {/* Eyebrow */}
        <motion.p
          className="text-[10px] uppercase tracking-[0.22em] text-zinc-400 mb-8"
          {...anim()}
        >
          what we offer
        </motion.p>

        {/* Bento grid — 4 tiles, row1: 7+5, row2: 5+7 */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">

          {/* Tile 1 — wide, full atmospheric image */}
          <motion.div
            className="md:col-span-7 relative overflow-hidden rounded-2xl h-72 md:h-80 cursor-default"
            {...anim(0)}
          >
            <img
              src="https://picsum.photos/seed/serene-person-forest-mist/900/550"
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
              style={imgStyle}
              loading="lazy"
            />
            {/* Soft vignette from bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />
            <div className="absolute bottom-0 left-0 p-7 md:p-8">
              <h3
                className="text-white text-xl md:text-2xl font-medium mb-2 leading-snug max-w-xs"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Learn to read your emotional patterns
              </h3>
              <p className="text-white/60 text-sm leading-relaxed max-w-sm">
                Assessments and daily check-ins designed with clinical input.
              </p>
            </div>
          </motion.div>

          {/* Tile 2 — narrow, page-toned bg (no green) */}
          <motion.div
            className="md:col-span-5 rounded-2xl h-72 md:h-80 p-7 md:p-8 flex flex-col justify-between"
            style={{ backgroundColor: '#E4E5EE' }}
            {...anim(0.08)}
          >
            {/* Small brand-green pulse dot — accent only */}
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#9fff00]" />
              <span className="text-[10px] uppercase tracking-widest text-zinc-400">24 / 7</span>
            </div>
            <div>
              <h3
                className="text-[#1a1a1a] text-xl font-medium mb-2"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Immediate support
              </h3>
              <p className="text-[#8e8e8e] text-sm leading-relaxed">
                Verified crisis resources, available any hour of any day.
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-1 mt-5 text-[#1a1a1a] text-xs font-medium hover:opacity-60 transition-opacity"
              >
                Get help now →
              </a>
            </div>
          </motion.div>

          {/* Tile 3 — medium, atmospheric image full-cover */}
          <motion.div
            className="md:col-span-5 relative overflow-hidden rounded-2xl"
            style={{ minHeight: '17rem' }}
            {...anim(0.14)}
          >
            <img
              src="https://picsum.photos/seed/botanical-plants-dark-lush/700/500"
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
              style={imgStyle}
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/5" />
            <div className="absolute bottom-0 left-0 p-6 md:p-7">
              <h3
                className="text-white text-lg font-medium mb-1.5"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Guided mindfulness
              </h3>
              <p className="text-white/55 text-sm leading-relaxed">
                Short daily practices grounded in CBT and mindfulness-based therapy.
              </p>
            </div>
          </motion.div>

          {/* Tile 4 — wide, dark bg consistent with page's CTA / button palette */}
          <motion.div
            className="md:col-span-7 bg-[#1a1a1a] rounded-2xl p-7 md:p-8 flex flex-col justify-between"
            style={{ minHeight: '17rem' }}
            {...anim(0.2)}
          >
            <p className="text-zinc-600 text-[10px] uppercase tracking-widest">directory</p>
            <div>
              <h3
                className="text-white text-xl md:text-2xl font-medium mb-3 leading-snug max-w-sm"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Find a therapist that fits
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed max-w-sm">
                A curated directory of licensed professionals, filterable by specialty, language, and location.
              </p>
            </div>
            <a
              href="#"
              className="self-start mt-6 inline-flex items-center gap-2 bg-white text-[#1a1a1a] text-xs font-medium px-4 py-2.5 rounded-full hover:bg-zinc-100 transition-colors"
            >
              Browse directory →
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
