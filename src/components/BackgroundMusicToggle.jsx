import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { FiMusic } from 'react-icons/fi'

/**
 * Floating toggle that plays a soft ambient loop in the background.
 * Replace /assets/songs/ambient.mp3 with a real track — until then this
 * fails silently so the button still works as a UI affordance.
 */
export default function BackgroundMusicToggle() {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const audio = new Audio('/assets/songs/ambient.mp3')
    audio.loop = true
    audio.volume = 0.35
    audioRef.current = audio
    return () => audio.pause()
  }, [])

  const toggle = () => {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
      setPlaying(false)
    } else {
      audio.play().catch(() => {
        // No audio file yet — swallow the error, keep the UI usable.
      })
      setPlaying(true)
    }
  }

  return (
    <motion.button
      onClick={toggle}
      whileTap={{ scale: 0.9 }}
      aria-label="Toggle background music"
      aria-pressed={playing}
      className="ripple fixed right-4 top-[68px] z-50 flex h-11 w-11 items-center justify-center rounded-full glass shadow-dreamy text-plum-500 dark:text-butter-200"
    >
      <motion.div
        animate={playing ? { rotate: 360 } : { rotate: 0 }}
        transition={playing ? { duration: 3, repeat: Infinity, ease: 'linear' } : { duration: 0.3 }}
      >
        <FiMusic size={18} />
      </motion.div>
      {playing && (
        <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-blush-300/50" />
      )}
    </motion.button>
  )
}
