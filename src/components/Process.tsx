import { useRef, useCallback } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { useReducedMotion } from '../hooks/useReducedMotion'

const steps = [
  {
    number: '01',
    title: 'Take stock',
    body: 'Honest self-assessment tools help you identify where you are right now, without judgment or pressure.',
  },
  {
    number: '02',
    title: 'Find your footing',
    body: "Browse resources matched to what you're navigating, from articles to guided exercises.",
  },
  {
    number: '03',
    title: 'Build forward',
    body: 'Set personal goals, track progress, and reach out to professionals when you feel ready.',
  },
]

const SPRING = { stiffness: 240, damping: 22, mass: 0.5 }

/* ─── Small decorative water-drop bubbles (like in the reference) ─── */
const BUBBLES = [
  { size: 10, top: '12%',  left: '8%',   opacity: 0.70 },
  { size:  7, top: '8%',   left: '55%',  opacity: 0.55 },
  { size: 13, top: '72%',  left: '92%',  opacity: 0.65 },
  { size:  6, top: '85%',  left: '18%',  opacity: 0.50 },
  { size:  9, top: '40%',  left: '96%',  opacity: 0.60 },
  { size: 11, top: '92%',  left: '62%',  opacity: 0.55 },
  { size:  5, top: '22%',  left: '80%',  opacity: 0.45 },
]

interface GlassCardProps {
  step: typeof steps[number]
  index: number
  reduce: boolean
}

function GlassCard({ step, index, reduce }: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const spotRef = useRef<HTMLDivElement>(null)

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x    = useSpring(rawX, SPRING)
  const y    = useSpring(rawY, SPRING)
  const rotateX = useTransform(y, [-0.5, 0.5], [ 10, -10])
  const rotateY = useTransform(x, [-0.5, 0.5], [-10,  10])

  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (reduce) return
    const el = cardRef.current
    if (!el) return
    const r  = el.getBoundingClientRect()
    rawX.set((e.clientX - r.left) / r.width  - 0.5)
    rawY.set((e.clientY - r.top)  / r.height - 0.5)
    if (spotRef.current) {
      spotRef.current.style.left    = `${e.clientX - r.left}px`
      spotRef.current.style.top     = `${e.clientY - r.top}px`
      spotRef.current.style.opacity = '1'
    }
  }, [reduce, rawX, rawY])

  const onLeave = useCallback(() => {
    rawX.set(0)
    rawY.set(0)
    if (spotRef.current) spotRef.current.style.opacity = '0'
  }, [rawX, rawY])

  const stagger = ['', 'md:mt-14', 'md:mt-28'] as const

  return (
    <motion.div
      className={`relative ${stagger[index]}`}
      style={{ perspective: '1000px' }}
      initial={reduce ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85, delay: index * 0.14, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={reduce
          ? { minHeight: '290px' }
          : { rotateX, rotateY, transformStyle: 'preserve-3d', minHeight: '290px' }
        }
        className="relative overflow-hidden rounded-[20px] cursor-default select-none"
      >

        {/* ── Truly transparent glass fill ── */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'rgba(255,255,255,0.18)',
            backdropFilter: 'blur(22px) saturate(110%) brightness(1.06)',
            WebkitBackdropFilter: 'blur(22px) saturate(110%) brightness(1.06)',
          }}
        />

        {/* ── Chrome-silver gradient border ── */}
        <div
          className="absolute inset-0 rounded-[20px] pointer-events-none"
          style={{
            padding: '1px',
            background: [
              'linear-gradient(145deg,',
              'rgba(255,255,255,0.90) 0%,',
              'rgba(255,255,255,0.55) 25%,',
              'rgba(210,213,230,0.25) 55%,',
              'rgba(255,255,255,0.60) 80%,',
              'rgba(255,255,255,0.85) 100%)',
            ].join(' '),
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />

        {/* ── Bright top rim highlight ── */}
        <div
          className="absolute top-0 left-8 right-8 pointer-events-none"
          style={{
            height: '1px',
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,1) 25%, rgba(255,255,255,1) 75%, transparent)',
          }}
        />

        {/* ── Left rim highlight ── */}
        <div
          className="absolute top-8 bottom-8 left-0 pointer-events-none"
          style={{
            width: '1px',
            background: 'linear-gradient(180deg, transparent, rgba(255,255,255,0.7) 30%, rgba(255,255,255,0.7) 70%, transparent)',
          }}
        />

        {/* ── Cursor spotlight ── */}
        <div
          ref={spotRef}
          className="absolute pointer-events-none"
          style={{
            width: '260px',
            height: '260px',
            borderRadius: '50%',
            transform: 'translate(-50%,-50%)',
            background: 'radial-gradient(circle, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0.20) 40%, transparent 68%)',
            opacity: 0,
            transition: 'opacity 0.25s ease',
          }}
        />

        {/* ── Box shadow (depth under glass) ── */}
        <div
          className="absolute inset-0 rounded-[20px] pointer-events-none"
          style={{
            boxShadow: [
              '0 8px 32px rgba(150,153,185,0.28)',
              '0 2px 8px rgba(150,153,185,0.18)',
              'inset 0 2px 4px rgba(255,255,255,0.55)',
              'inset 0 -1px 2px rgba(180,183,210,0.30)',
            ].join(', '),
          }}
        />

        {/* ── Content ── */}
        <div className="relative z-10 p-8 md:p-9 flex flex-col" style={{ minHeight: '290px' }}>
          <span
            style={{
              fontSize: '10px',
              fontWeight: 500,
              letterSpacing: '0.26em',
              textTransform: 'uppercase' as const,
              color: 'rgba(40,42,65,0.35)',
            }}
          >
            {step.number}
          </span>

          <div className="mt-10 flex flex-col gap-3 flex-1">
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.3rem, 1.9vw, 1.6rem)',
                fontWeight: 500,
                lineHeight: 1.15,
                letterSpacing: '-0.018em',
                color: 'rgba(20,22,45,0.88)',
              }}
            >
              {step.title}
            </h3>
            <p
              style={{
                fontSize: '0.875rem',
                lineHeight: 1.7,
                color: 'rgba(40,42,65,0.52)',
              }}
            >
              {step.body}
            </p>
          </div>

          <div
            style={{
              marginTop: '2rem',
              height: '1px',
              width: '1.75rem',
              background: 'rgba(40,42,65,0.18)',
            }}
          />
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Process() {
  const reduce = useReducedMotion()

  return (
    <section
      className="relative overflow-hidden py-32 md:py-44 px-6 md:px-10 lg:px-20"
      style={{
        /* Chrome / liquid-silver base */
        background: [
          /* Bright white highlight — top-left (key light) */
          'radial-gradient(ellipse 65% 55% at 5% 5%,   rgba(255,255,255,0.96) 0%, transparent 58%)',
          /* Secondary highlight — top-right */
          'radial-gradient(ellipse 50% 40% at 88% 8%,  rgba(245,246,252,0.82) 0%, transparent 52%)',
          /* Soft shadow — bottom-left */
          'radial-gradient(ellipse 60% 50% at 8%  92%, rgba(178,181,208,0.72) 0%, transparent 55%)',
          /* Mid-tone fill — centre */
          'radial-gradient(ellipse 80% 60% at 50% 54%, rgba(208,211,230,0.65) 0%, transparent 58%)',
          /* Bright bounce — bottom-right */
          'radial-gradient(ellipse 45% 40% at 95% 95%, rgba(238,240,250,0.80) 0%, transparent 52%)',
          /* Subtle warm mid — left-centre */
          'radial-gradient(ellipse 40% 55% at 2%  50%, rgba(220,222,238,0.55) 0%, transparent 55%)',
          /* Chrome base gradient */
          'linear-gradient(145deg, #BEC1D6 0%, #C8CBE0 20%, #D5D8EC 42%, #CACCDF 62%, #C2C5DA 82%, #BBBECE 100%)',
        ].join(', '),
      }}
    >

      {/* ── Decorative water-drop bubbles (matching reference) ── */}
      {BUBBLES.map((b, i) => (
        <div
          key={i}
          className="absolute pointer-events-none rounded-full"
          style={{
            width:  b.size,
            height: b.size,
            top:    b.top,
            left:   b.left,
            opacity: b.opacity,
            background: 'radial-gradient(circle at 35% 35%, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.40) 45%, rgba(200,205,225,0.20) 100%)',
            boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.9), 0 1px 4px rgba(150,155,190,0.25)',
            border: '0.5px solid rgba(255,255,255,0.70)',
          }}
        />
      ))}

      {/* ── Top edge: smooth blend from site bg (#EDEEF5) into chrome ── */}
      <div
        className="absolute top-0 left-0 right-0 pointer-events-none z-10"
        style={{
          height: '100px',
          background: 'linear-gradient(to bottom, #EDEEF5 0%, transparent 100%)',
        }}
      />

      {/* ── Bottom edge: chrome → site bg ── */}
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none z-10"
        style={{
          height: '100px',
          background: 'linear-gradient(to top, #EDEEF5 0%, transparent 100%)',
        }}
      />

      {/* ── Content ── */}
      <div className="relative z-20 max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-16 md:mb-20 max-w-xl">
          <motion.p
            style={{
              fontSize: '10px',
              fontWeight: 500,
              letterSpacing: '0.22em',
              textTransform: 'uppercase' as const,
              color: 'rgba(40,42,70,0.40)',
              marginBottom: '1rem',
            }}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            how it works
          </motion.p>

          <motion.h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.2rem, 3.8vw, 4rem)',
              fontWeight: 300,
              lineHeight: 1.05,
              letterSpacing: '-0.025em',
              color: 'rgba(18,20,44,0.90)',
            }}
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.07, ease: [0.16, 1, 0.3, 1] }}
          >
            From awareness<br />to action
          </motion.h2>

          <motion.p
            style={{
              marginTop: '1rem',
              fontSize: '0.9rem',
              lineHeight: 1.7,
              color: 'rgba(40,42,70,0.50)',
            }}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            Three stages that work with your pace, not against it.
          </motion.p>
        </div>

        {/* Glass cards — diagonal cascade */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 md:items-start">
          {steps.map((step, i) => (
            <GlassCard key={step.number} step={step} index={i} reduce={reduce} />
          ))}
        </div>

      </div>
    </section>
  )
}
