import { motion, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

function getLetterText(friendName) {
  return `Dear ${friendName || 'Best Friend'},

Thank you for being part of my life.

No matter where life takes us,
you'll always be my favorite person.

Love,
❤️`
}

/**
 * A paper "letter" that types itself out once it scrolls into view.
 */
export default function Letter({ friendName }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const [typed, setTyped] = useState('')

  useEffect(() => {
    if (!inView) return
    const letterText = getLetterText(friendName)
    let i = 0
    const interval = setInterval(() => {
      i += 1
      setTyped(letterText.slice(0, i))
      if (i >= letterText.length) clearInterval(interval)
    }, 28)
    return () => clearInterval(interval)
  }, [inView, friendName])

  return (
    <section
      ref={ref}
      className="snap-section relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-blush-100 via-cream to-lav-100 px-6 py-20 dark:from-plum-600 dark:via-plum-700 dark:to-plum-700"
    >
      <motion.div
        initial={{ opacity: 0, y: 40, rotate: -2 }}
        whileInView={{ opacity: 1, y: 0, rotate: -1.5 }}
        viewport={{ once: false, amount: 0.4 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="relative w-full max-w-lg rounded-soft-lg bg-cream p-8 shadow-dreamyLg dark:bg-plum-500 sm:p-12"
        style={{ backgroundImage: 'none' }}
      >
        {/* washi tape */}
        <span className="washi -top-3 left-8 -rotate-6 rounded bg-lav-300" />
        <span className="washi -right-4 -top-3 rotate-6 rounded bg-blush-300" />

        <div className="paper-lines">
          <p className="whitespace-pre-line font-hand text-2xl leading-9 text-plum-600 dark:text-cream sm:text-3xl sm:leading-10">
            {typed}
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.7, repeat: Infinity }}
              className="inline-block w-[2px] translate-y-1 bg-plum-400"
            >
              &nbsp;
            </motion.span>
          </p>
        </div>
      </motion.div>
    </section>
  )
}
