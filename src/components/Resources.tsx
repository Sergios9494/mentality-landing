import { motion } from 'motion/react'
import { useReducedMotion } from '../hooks/useReducedMotion'

const articles = [
  {
    category: 'Anxiety',
    title: 'When anxiety feels physical',
    excerpt:
      'Understanding the link between body tension, shallow breathing, and anxious thought patterns.',
    readTime: '8 min',
    image: 'https://picsum.photos/seed/anxiety-body-nature-soft/800/520',
    featured: true,
  },
  {
    category: 'Therapy',
    title: 'Getting started with therapy',
    excerpt:
      'What to expect from your first session and how to find the right fit.',
    readTime: '6 min',
    image: 'https://picsum.photos/seed/therapy-first-session-light/600/400',
    featured: false,
  },
  {
    category: 'Mindfulness',
    title: 'Mindfulness without the noise',
    excerpt:
      'Practical techniques that work even when sitting still feels impossible.',
    readTime: '5 min',
    image: 'https://picsum.photos/seed/mindfulness-stillwater-calm/600/400',
    featured: false,
  },
]

export default function Resources() {
  const reduce = useReducedMotion()
  const featured = articles[0]
  const secondary = articles.slice(1)

  return (
    <section className="bg-white py-24 md:py-36 px-6 md:px-10 lg:px-20">
      <div className="max-w-7xl mx-auto">

        {/* Header row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <motion.p
              className="text-[10px] uppercase tracking-[0.22em] text-zinc-400 mb-2"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
            >
              further reading
            </motion.p>
            <motion.h2
              className="text-[clamp(1.8rem,3vw,3rem)] font-light leading-tight tracking-[-0.02em] text-[#1a1a1a]"
              style={{ fontFamily: 'var(--font-display)' }}
              initial={reduce ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.06 }}
            >
              From the resource library
            </motion.h2>
          </div>
          <motion.a
            href="#"
            className="text-xs text-zinc-500 hover:text-zinc-900 transition-colors whitespace-nowrap pb-1"
            initial={reduce ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            View all articles →
          </motion.a>
        </div>

        {/* Cards grid — featured wide (col-6) + 2 narrow (col-3 each) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">

          {/* Featured card */}
          <motion.a
            href="#"
            className="md:col-span-6 group flex flex-col rounded-2xl overflow-hidden bg-[#f7f7f8] hover:bg-zinc-100 transition-colors"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65 }}
          >
            <div className="overflow-hidden h-56 md:h-64">
              <img
                src={featured.image}
                alt={featured.title}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                loading="lazy"
              />
            </div>
            <div className="p-7 flex flex-col gap-3 flex-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-widest text-zinc-400">
                  {featured.category}
                </span>
                <span className="text-[10px] text-zinc-400">{featured.readTime}</span>
              </div>
              <h3
                className="text-[#1a1a1a] text-xl font-medium leading-snug"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {featured.title}
              </h3>
              <p className="text-[#8e8e8e] text-sm leading-relaxed">{featured.excerpt}</p>
            </div>
          </motion.a>

          {/* Two secondary cards stacked */}
          <div className="md:col-span-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-5">
            {secondary.map((article, i) => (
              <motion.a
                key={article.title}
                href="#"
                className="group flex flex-col rounded-2xl overflow-hidden bg-[#f7f7f8] hover:bg-zinc-100 transition-colors"
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: 0.1 + i * 0.08 }}
              >
                <div className="overflow-hidden h-36">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-5 flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-widest text-zinc-400">
                      {article.category}
                    </span>
                    <span className="text-[10px] text-zinc-400">{article.readTime}</span>
                  </div>
                  <h3
                    className="text-[#1a1a1a] text-base font-medium leading-snug"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {article.title}
                  </h3>
                  <p className="text-[#8e8e8e] text-xs leading-relaxed line-clamp-2">
                    {article.excerpt}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
