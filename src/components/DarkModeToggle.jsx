import { motion } from 'framer-motion'
import { FiMoon, FiSun } from 'react-icons/fi'

/**
 * Floating pill switch that flips the site between the light scrapbook
 * theme and a cozy dark version of the same palette.
 */
export default function DarkModeToggle({ isDark, setIsDark }) {
  return (
    <motion.button
      onClick={() => setIsDark((d) => !d)}
      whileTap={{ scale: 0.9 }}
      aria-label="Toggle dark mode"
      className="ripple fixed right-4 top-4 z-50 flex h-11 w-11 items-center justify-center rounded-full glass shadow-dreamy text-plum-500 dark:text-butter-200"
    >
      <motion.div
        key={isDark ? 'moon' : 'sun'}
        initial={{ rotate: -90, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        transition={{ duration: 0.35 }}
      >
        {isDark ? <FiMoon size={18} /> : <FiSun size={18} />}
      </motion.div>
    </motion.button>
  )
}
