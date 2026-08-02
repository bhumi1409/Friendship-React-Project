import { motion, AnimatePresence } from 'framer-motion'

/**
 * Full-screen loading veil shown briefly on first paint, so the site
 * "unwraps" like a gift instead of popping in unstyled.
 */
export default function LoadingScreen({ show }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-br from-blush-200 via-lav-100 to-butter-200"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
        >
          <motion.div
            initial={{ scale: 0.6, rotate: -10, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: 'backOut' }}
            className="text-7xl"
          >
            🎁
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mt-5 font-display text-plum-500 text-lg tracking-wide"
          >
            wrapping up something sweet
            <motion.span
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 1.2, repeat: Infinity }}
            >
              …
            </motion.span>
          </motion.p>
          <div className="mt-6 h-1.5 w-40 overflow-hidden rounded-full bg-white/50">
            <motion.div
              className="h-full bg-gradient-to-r from-blush-400 to-lav-400"
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
