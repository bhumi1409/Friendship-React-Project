import { motion } from 'framer-motion'
import { FiGift, FiChevronDown } from 'react-icons/fi'
import FloatingHearts from './FloatingHearts.jsx'
import Sparkles from './Sparkles.jsx'

/**
 * The opening, full-screen "cover page" of the scrapbook.
 */
export default function Hero({ onOpenGift, friendName }) {
  return (
    <section className="snap-section relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-blush-200 via-lav-100 to-butter-200 px-6 text-center dark:from-plum-700 dark:via-plum-600 dark:to-plum-700">
      {/* ambient blobs */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-lav-300/40 blur-3xl animate-blob" />
      <div className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-blush-300/40 blur-3xl animate-blob" style={{ animationDelay: '2s' }} />

      <FloatingHearts count={14} />
      <Sparkles count={10} />

      <motion.p
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="mb-3 font-hand text-2xl text-plum-500 dark:text-butter-200 sm:text-3xl"
      >
        for {friendName} ✨
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 24, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.4, duration: 0.8, ease: 'backOut' }}
        className="font-display text-4xl font-semibold leading-tight text-plum-600 drop-shadow-sm dark:text-cream sm:text-6xl"
      >
        Happy Friendship Day{' '}
        <motion.span
          animate={{ scale: [1, 1.25, 1] }}
          transition={{ duration: 1.4, repeat: Infinity }}
          className="inline-block"
        >
          ❤️
        </motion.span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.6 }}
        className="mt-4 max-w-md font-body text-base text-plum-500/90 dark:text-lav-100 sm:text-lg"
      >
        A little surprise made just for you.
      </motion.p>

      <motion.button
        onClick={onOpenGift}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
        whileHover={{ scale: 1.06, y: -3 }}
        whileTap={{ scale: 0.95 }}
        className="ripple mt-10 flex items-center gap-2 rounded-full bg-gradient-to-r from-blush-400 to-lav-400 px-8 py-4 font-display text-lg font-medium text-white shadow-dreamyLg"
      >
        <FiGift />
        Open My Gift
        <span>🎁</span>
      </motion.button>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ delay: 1.5, duration: 1.6, repeat: Infinity }}
        className="absolute bottom-8 flex flex-col items-center text-plum-400 dark:text-lav-200"
      >
        <span className="mb-1 text-xs tracking-widest">SCROLL</span>
        <FiChevronDown size={20} />
      </motion.div>
    </section>
  )
}
