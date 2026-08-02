import { motion } from 'framer-motion'
import { useRef, useState } from 'react'
import { FiPlay, FiPause } from 'react-icons/fi'

/**
 * A rounded video card with a poster image and play/pause overlay.
 * If the referenced .mp4 doesn't exist yet, it fails quietly and the
 * poster stays visible — swap in real footage under /public/assets/videos.
 */
export default function VideoCard({ video, index }) {
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [errored, setErrored] = useState(false)

  const toggle = () => {
    const el = videoRef.current
    if (!el) return
    if (playing) {
      el.pause()
      setPlaying(false)
    } else {
      el.play().then(() => setPlaying(true)).catch(() => setErrored(true))
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.35 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      className="glass overflow-hidden rounded-soft shadow-glass"
    >
      <div className="relative h-80 w-full overflow-hidden">
        {!errored && (
          <video
            ref={videoRef}
            src={video.src}
            poster={video.poster}
            className="h-full w-full object-cover"
            playsInline
            onEnded={() => setPlaying(false)}
            onError={() => setErrored(true)}
          />
        )}
        {errored && (
          <img src={video.poster} alt={video.title} className="h-full w-full object-cover" />
        )}

        <motion.button
          onClick={toggle}
          whileTap={{ scale: 0.9 }}
          className="ripple absolute inset-0 flex items-center justify-center bg-plum-700/20 transition-opacity hover:bg-plum-700/30"
          aria-label={playing ? 'Pause video' : 'Play video'}
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-plum-600 shadow-dreamy">
            {playing ? <FiPause size={22} /> : <FiPlay size={22} className="ml-0.5" />}
          </span>
        </motion.button>
      </div>

      <div className="p-4">
        <h3 className="font-hand text-xl text-plum-600 dark:text-cream">{video.title}</h3>
        <p className="mt-1 text-sm text-plum-500/90 dark:text-lav-100">{video.caption}</p>
      </div>
    </motion.div>
  )
}
