import { motion } from 'motion/react'
import { useReducedMotion } from '../hooks/useReducedMotion'

const testimonials = [
  {
    quote:
      "I didn't expect to feel less alone just from reading. The resources here are written like someone actually gets it.",
    name: 'Amara Osei',
    role: 'Teacher, London',
    image: 'https://picsum.photos/seed/amara-portrait-warm/200/200',
    featured: true,
  },
  {
    quote:
      "Having crisis support links next to the articles changed how safe this whole space felt to me.",
    name: 'Tomasz Baran',
    role: 'Software engineer',
    image: null,
    featured: false,
  },
  {
    quote:
      "I used the therapy finder after months of putting it off. The filter options actually helped me commit.",
    name: 'Sofia Reyes',
    role: 'Graphic designer, Madrid',
    image: null,
    featured: false,
  },
]

export default function Testimonials() {
  const reduce = useReducedMotion()
  const featured = testimonials[0]
  const rest = testimonials.slice(1)

  return (
    <section className="bg-bg-base py-24 md:py-36 px-6 md:px-10 lg:px-20">
      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">

          {/* Featured quote — wide */}
          <motion.div
            className="md:col-span-7 bg-white rounded-2xl p-8 md:p-10 flex flex-col justify-between gap-8"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
          >
            <p
              className="text-[#1a1a1a] text-xl md:text-2xl font-light leading-relaxed tracking-[-0.01em]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              "{featured.quote}"
            </p>
            <div className="flex items-center gap-4">
              <img
                src={featured.image!}
                alt={featured.name}
                className="w-10 h-10 rounded-full object-cover bg-zinc-100"
                loading="lazy"
              />
              <div>
                <p className="text-[#1a1a1a] text-sm font-medium">{featured.name}</p>
                <p className="text-[#8e8e8e] text-xs">{featured.role}</p>
              </div>
            </div>
          </motion.div>

          {/* Two stacked smaller quotes */}
          <div className="md:col-span-5 flex flex-col gap-4">
            {rest.map((t, i) => (
              <motion.div
                key={t.name}
                className="bg-white rounded-2xl p-7 flex flex-col justify-between gap-6 flex-1"
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: 0.1 + i * 0.08 }}
              >
                <p className="text-[#1a1a1a] text-base font-light leading-relaxed">
                  "{t.quote}"
                </p>
                <div>
                  <p className="text-[#1a1a1a] text-sm font-medium">{t.name}</p>
                  <p className="text-[#8e8e8e] text-xs mt-0.5">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
