import { motion } from 'framer-motion'
import { useMemo } from 'react'

/**
 * A soft field of drifting hearts used as ambient background decoration.
 * Purely decorative — sits behind content with pointer-events disabled.
 */
export default function FloatingHearts({ count = 12, className = '' }) {
  const hearts = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 14 + Math.random() * 22,
        delay: Math.random() * 6,
        duration: 8 + Math.random() * 10,
        emoji: ['💗', '💖', '💕', '🩷'][i % 4],
        opacity: 0.35 + Math.random() * 0.4,
      })),
    [count]
  )

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {hearts.map((h) => (
        <motion.span
          key={h.id}
          className="absolute select-none"
          style={{ left: `${h.left}%`, fontSize: h.size, opacity: h.opacity, bottom: '-10%' }}
          animate={{ y: ['0%', '-130vh'], rotate: [0, 15, -10, 0] }}
          transition={{
            duration: h.duration,
            delay: h.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {h.emoji}
        </motion.span>
      ))}
    </div>
  )
}
