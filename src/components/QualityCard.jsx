import { motion } from 'framer-motion'

/**
 * A single Pinterest-style "why you're special" card.
 */
export default function QualityCard({ quality, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.4 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08, ease: 'easeOut' }}
      whileHover={{ y: -8, rotate: index % 2 === 0 ? -1.5 : 1.5 }}
      className="glass group flex flex-col items-start gap-3 rounded-soft p-6 shadow-glass"
    >
      <motion.span
        whileHover={{ scale: 1.2, rotate: 10 }}
        className="text-4xl"
      >
        {quality.emoji}
      </motion.span>
      <h3 className="font-display text-lg font-semibold text-plum-600 dark:text-cream">
        {quality.title}
      </h3>
      <p className="text-sm leading-relaxed text-plum-500/90 dark:text-lav-100">
        {quality.desc}
      </p>
    </motion.div>
  )
}
