import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { FiHeart } from 'react-icons/fi'

/**
 * A section styled like a phone lock-screen notification.
 * Tapping the notification card advances to the letter.
 */
export default function Notification({ onOpen, friendName }) {
  const [tapped, setTapped] = useState(false)
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(interval)
  }, [])

  const handleTap = () => {
    setTapped(true)
    setTimeout(onOpen, 550)
  }

  return (
    <section className="snap-section relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-lav-100 to-blush-100 px-6 dark:from-plum-700 dark:to-plum-600">
      {/* phone-style status bar */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.6 }}
        transition={{ duration: 0.5 }}
        className="mb-10 text-center"
      >
        <p className="font-display text-5xl font-light text-plum-500 dark:text-cream sm:text-6xl">
          {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}
        </p>
        <p className="mt-1 text-sm text-plum-400 dark:text-lav-200">Friday, Friendship Day</p>
      </motion.div>

      <motion.button
        onClick={handleTap}
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: false, amount: 0.5 }}
        animate={
          tapped
            ? { scale: 0.94, opacity: 0.7 }
            : { y: [0, -6, 0] }
        }
        transition={
          tapped
            ? { duration: 0.3 }
            : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
        }
        whileTap={{ scale: 0.96 }}
        className="ripple glass flex w-full max-w-sm items-center gap-4 rounded-soft p-4 text-left shadow-glass"
      >
        <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blush-400 to-lav-400 text-white">
          <FiHeart size={22} />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <p className="font-display text-sm font-semibold text-plum-600 dark:text-cream">{friendName || 'Best Friend'}</p>
            <span className="text-xs text-plum-400 dark:text-lav-200">now</span>
          </div>
          <p className="mt-0.5 text-sm text-plum-500 dark:text-lav-100">You have a new message ❤️</p>
        </div>
      </motion.button>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: false, amount: 0.5 }}
        transition={{ delay: 0.4 }}
        className="mt-6 font-hand text-lg text-plum-400 dark:text-lav-200"
      >
        tap to read it
      </motion.p>
    </section>
  )
}
