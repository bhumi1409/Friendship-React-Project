import { motion } from 'framer-motion'

/**
 * A single polaroid-style memory card in the gallery grid.
 */
export default function MemoryCard({ photo, index, onOpen }) {
  const tilt = index % 2 === 0 ? -2.5 : 2.5

  return (
    <motion.button
      onClick={() => onOpen(index)}
      initial={{ opacity: 0, y: 30, rotate: 0 }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
      whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
      whileTap={{ scale: 0.97 }}
      className="group relative w-full rounded-2xl bg-white p-3 pb-6 text-left shadow-dreamy transition-shadow hover:shadow-dreamyLg dark:bg-plum-500"
    >
      <div className="relative overflow-hidden rounded-xl">
        <img
          src={photo.src}
          alt={photo.title}
          loading="lazy"
          className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100">
          <span className="p-3 text-xs font-medium text-white">Tap to view ✨</span>
        </div>
      </div>
      <p className="mt-3 truncate font-hand text-lg text-plum-600 dark:text-cream">
        {photo.title}
      </p>
    </motion.button>
  )
}
