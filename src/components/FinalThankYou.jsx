import { motion, useInView } from 'framer-motion'
import { useEffect, useRef } from 'react'
import confetti from 'canvas-confetti'
import { FiRotateCcw } from 'react-icons/fi'
import FloatingHearts from './FloatingHearts.jsx'

export default function FinalThankYou({ onReadAgain, friendName }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })

  useEffect(() => {
    if (!inView) return
    const colors = ['#ffb3d1', '#c9b3f7', '#ffe58a', '#f96ba3']
    confetti({ particleCount: 90, spread: 80, origin: { y: 0.6 }, colors })
    const t = setTimeout(() => {
      confetti({ particleCount: 60, spread: 100, origin: { y: 0.4 }, colors })
    }, 400)
    return () => clearTimeout(t)
  }, [inView])

  return (
    <section
      ref={ref}
      className="snap-section relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-blush-200 via-lav-200 to-butter-200 px-6 text-center dark:from-plum-700 dark:via-plum-600 dark:to-plum-700"
    >
      <FloatingHearts count={16} />

      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: [0, 1.3, 1] }}
        viewport={{ once: false, amount: 0.6 }}
        transition={{ duration: 0.8, ease: 'backOut' }}
        className="text-8xl"
      >
        ❤️
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.5 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="mt-6 max-w-lg font-display text-2xl font-semibold leading-snug text-plum-600 dark:text-cream sm:text-3xl"
      >
        Thank you for every memory, {friendName || 'friend'}.
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.5 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="mt-3 max-w-md font-hand text-2xl text-plum-500 dark:text-lav-100"
      >
        You'll always have a special place in my heart.
      </motion.p>

      <motion.button
        onClick={onReadAgain}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.5 }}
        transition={{ delay: 0.7, duration: 0.6 }}
        whileHover={{ scale: 1.06, y: -3 }}
        whileTap={{ scale: 0.95 }}
        className="ripple mt-10 flex items-center gap-2 rounded-full bg-gradient-to-r from-plum-500 to-lav-400 px-7 py-3.5 font-display text-base font-medium text-white shadow-dreamyLg"
      >
        <FiRotateCcw />
        Read Again
        <span>❤️</span>
      </motion.button>
    </section>
  )
}
