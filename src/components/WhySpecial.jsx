import { motion } from 'framer-motion'
import qualities from '../data/qualities.json'
import QualityCard from './QualityCard.jsx'

export default function WhySpecial() {
  return (
    <section className="snap-section relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-lav-100 via-cream to-blush-100 px-6 py-20 dark:from-plum-700 dark:via-plum-600 dark:to-plum-700">
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.6 }}
        transition={{ duration: 0.6 }}
        className="mb-10 text-center"
      >
        <p className="font-hand text-2xl text-blush-500">a few reasons why</p>
        <h2 className="font-display text-3xl font-semibold text-plum-600 dark:text-cream sm:text-4xl">
          You're Special
        </h2>
      </motion.div>

      <div className="grid w-full max-w-4xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {qualities.map((q, i) => (
          <QualityCard key={q.id} quality={q} index={i} />
        ))}
      </div>
    </section>
  )
}
