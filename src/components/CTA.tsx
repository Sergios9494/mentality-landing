import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { ArrowUpRight } from '@phosphor-icons/react'
import Hls from 'hls.js'

const HLS_SRC = 'https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8'

export default function CTA() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const hlsRef = useRef<Hls | null>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (Hls.isSupported()) {
      const hls = new Hls({ autoStartLoad: true, startLevel: -1 })
      hlsRef.current = hls
      hls.loadSource(HLS_SRC)
      hls.attachMedia(video)
      return () => {
        hls.destroy()
        hlsRef.current = null
      }
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      // Safari: native HLS
      video.src = HLS_SRC
    }
  }, [])

  return (
    <section className="relative overflow-hidden" style={{ backgroundColor: '#EDEEF5' }}>

      {/* Top fade — blends Resources (white) into video section */}
      <div
        className="absolute top-0 left-0 right-0 z-[2] pointer-events-none"
        style={{
          height: '220px',
          background: 'linear-gradient(to bottom, #ffffff 0%, transparent 100%)',
        }}
      />

      {/* HLS video */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
        aria-hidden="true"
      />

      {/* Dark scrim so text is always legible */}
      <div className="absolute inset-0 z-[1] bg-black/52 pointer-events-none" />

      {/* Bottom fade — blends video into footer's bg-bg-base */}
      <div
        className="absolute bottom-0 left-0 right-0 z-[2] pointer-events-none"
        style={{
          height: '200px',
          background: 'linear-gradient(to top, #EDEEF5 0%, transparent 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 py-28 sm:py-40 md:py-52 px-5 sm:px-8 md:px-16 lg:px-24 text-center">

        {/* Headline */}
        <motion.h2
          className="font-light leading-[1.0] tracking-[-0.035em] text-white max-w-3xl mx-auto mb-4 sm:mb-5"
          style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem,6.5vw,7rem)' }}
          initial={reduce ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        >
          Your mind deserves the right support.
        </motion.h2>

        {/* Subtext */}
        <motion.p
          className="text-white/55 text-base md:text-lg leading-relaxed max-w-md mx-auto mb-10"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
        >
          Browse tools, resources, and guidance — free, with no account required.
        </motion.p>

        {/* Buttons */}
        <motion.div
          className="flex items-center justify-center gap-4 flex-wrap"
          initial={reduce ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Primary — liquid glass */}
          <a
            href="#"
            className="liquid-glass rounded-full px-6 py-3 text-sm font-medium text-white flex items-center gap-2 hover:bg-white/10 active:scale-[0.97] transition-all duration-200"
          >
            Explore resources
            <ArrowUpRight size={16} weight="bold" />
          </a>

          {/* Secondary — solid white (matches nav "get started" feel) */}
          <a
            href="#"
            className="bg-white text-[#1a1a1a] rounded-full px-6 py-3 text-sm font-medium flex items-center gap-2 hover:bg-white/90 active:scale-[0.97] transition-all duration-200"
          >
            Find a therapist
            <ArrowUpRight size={15} weight="bold" />
          </a>
        </motion.div>

      </div>
    </section>
  )
}
