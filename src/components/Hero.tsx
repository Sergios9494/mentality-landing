import { motion } from 'motion/react'

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260603_132049_036591b8-6e92-4760-b94c-a7ea6eef315c.mp4'

/* ── Inline eye / pill UI element ── */
function EyePill() {
  return (
    <span
      className="inline-flex items-center justify-center align-middle mx-1"
      style={{
        width: 'clamp(16px, 4vw, 62px)',
        height: 'clamp(16px, 2.6vw, 34px)',
        border: '2px solid #1a1a1a',
        borderRadius: '9999px',
      }}
    >
      <span
        className="rounded-full bg-[#1a1a1a]"
        style={{
          width: 'clamp(4px, 0.55vw, 8px)',
          height: 'clamp(4px, 0.55vw, 8px)',
        }}
      />
    </span>
  )
}

export default function Hero() {
  return (
    <section className="relative min-h-[110vh] sm:min-h-[140vh] w-full flex flex-col items-center justify-start overflow-hidden bg-bg-base">

      {/* ── Background video ── */}
      <div className="absolute top-[15vh] sm:top-[20vh] left-0 w-full h-[72vh] sm:h-[120vh] z-0 pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-contain sm:object-cover opacity-100"
          src={VIDEO_URL}
        />
        {/* Top gradient fade into bg-base */}
        <div className="absolute top-0 left-0 w-full h-24 sm:h-32 bg-gradient-to-b from-bg-base to-transparent" />
      </div>

      {/* ── Edge anchors ── */}

      {/* Middle-right: language switcher pill — hidden on mobile to avoid overlap */}
      <div className="hidden sm:block absolute right-6 md:right-10 top-1/2 -translate-y-1/2 z-20">
        <div className="flex flex-col items-center gap-[3px]">
          <button className="group px-3 py-1.5 rounded-full bg-white/40 backdrop-blur-md border border-black/[0.08] shadow-sm hover:bg-white/60 transition-all duration-200">
            <span className="text-[10px] font-medium tracking-widest text-zinc-500 uppercase leading-none block">
              pl
            </span>
          </button>
          <div className="w-px h-4 bg-zinc-300/60" />
          <button className="group px-3 py-1.5 rounded-full bg-white/70 backdrop-blur-md border border-black/[0.08] shadow-sm hover:bg-white/90 transition-all duration-200">
            <span className="text-[10px] font-semibold tracking-widest text-zinc-800 uppercase leading-none block">
              en
            </span>
          </button>
        </div>
      </div>

      {/* Bottom-left: year — hidden on mobile */}
      <div className="hidden sm:block absolute bottom-8 left-6 md:left-10 z-20">
        <span className="text-[10px] text-zinc-400 tracking-widest font-light">2024</span>
      </div>

      {/* Bottom-right: descriptor — hidden on mobile */}
      <div className="hidden sm:block absolute bottom-8 right-6 md:right-10 z-20">
        <span className="text-[10px] text-zinc-400 tracking-widest font-light lowercase">mental health tools</span>
      </div>

      {/* ── Hero content ── */}
      <div className="max-w-7xl w-full mx-auto px-5 sm:px-8 md:px-16 lg:px-20 relative z-10 grid grid-cols-12 gap-x-4 md:gap-x-8 pt-[22vh] sm:pt-[30vh]">
        <div className="col-span-12 md:col-span-10 md:col-start-2">

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-[clamp(1.75rem,5.5vw,5.5rem)] font-light leading-[1.08] tracking-[-0.03em] mb-6 sm:mb-8 md:mb-10"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {/* "Remix:" accent */}
            <span className="text-[#1a1a1a] font-medium">Mentality offers</span>
            {' '}
            <span className="text-[#8e8e8e]">information</span>
            <br />
            <span className="text-[#8e8e8e]">and resources to help you manage</span>
            <br />
            <span className="text-[#8e8e8e]">
              your
              <EyePill />
              mental wellbeing.
            </span>
          </motion.h1>

          {/* Search pill */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <div className="bg-white rounded-[6px] border border-black/[0.05] p-1 pl-4 flex items-center shadow-sm max-w-sm">
              <input
                type="text"
                placeholder="Ask me anything..."
                className="flex-1 bg-transparent text-[13px] text-zinc-700 placeholder:text-zinc-400 outline-none min-w-0"
              />
              <button
                className="bg-[#1a1a1a] text-white w-9 h-9 rounded-full relative flex items-center justify-center flex-shrink-0 hover:bg-zinc-700 transition-colors duration-200"
                aria-label="Search"
              >
                {/* Chevron / arrow */}
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M2.5 7H11.5M11.5 7L7.5 3M11.5 7L7.5 11"
                    stroke="white"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
