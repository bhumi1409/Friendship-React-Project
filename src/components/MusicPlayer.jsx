import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { FiPlay, FiPause, FiMusic } from 'react-icons/fi'
import songs from '../data/songs.json'

/**
 * A simple local music player that plays just one track: Savera.
 */
export default function MusicPlayer() {
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const audioRef = useRef(null)
  const song = songs[0]

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.play().catch(() => setPlaying(false))
    } else {
      audio.pause()
    }
  }, [playing])

  const onTimeUpdate = () => {
    const audio = audioRef.current
    if (!audio || !audio.duration) return
    setProgress((audio.currentTime / audio.duration) * 100)
    setDuration(audio.duration)
  }

  const seek = (e) => {
    const audio = audioRef.current
    if (!audio || !audio.duration) return
    const rect = e.currentTarget.getBoundingClientRect()
    const pct = (e.clientX - rect.left) / rect.width
    audio.currentTime = pct * audio.duration
  }

  const formatTime = (s) => {
    if (!s || Number.isNaN(s)) return '0:00'
    const m = Math.floor(s / 60)
    const sec = Math.floor(s % 60).toString().padStart(2, '0')
    return `${m}:${sec}`
  }

  return (
    <section className="snap-section relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-butter-100 via-cream to-blush-100 px-6 py-20 dark:from-plum-700 dark:via-plum-600 dark:to-plum-700">
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.6 }}
        transition={{ duration: 0.6 }}
        className="mb-10 text-center"
      >
        <p className="font-hand text-2xl text-blush-500">the soundtrack to us</p>
        <h2 className="font-display text-3xl font-semibold text-plum-600 dark:text-cream sm:text-4xl">
          Favorite Songs
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: false, amount: 0.4 }}
        transition={{ duration: 0.6 }}
        className="glass w-full max-w-md rounded-soft-lg p-6 shadow-dreamyLg sm:p-8"
      >
        <audio
          ref={audioRef}
          src="/assets/songs/cover-savera.mpeg"
          onTimeUpdate={onTimeUpdate}
          onEnded={() => setPlaying(false)}
          onError={() => setPlaying(false)}
        />

        <div className="flex items-center gap-4">
          <motion.img
            key={song.cover}
            src={song.cover}
            alt={song.title}
            initial={{ rotate: -8, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            className="h-20 w-20 rounded-2xl object-cover shadow-dreamy"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate font-display text-lg font-semibold text-plum-600 dark:text-cream">
              {song.title}
            </p>
            <p className="truncate text-sm text-plum-400 dark:text-lav-200">{song.artist}</p>
          </div>
          <FiMusic className="flex-shrink-0 text-plum-300" size={20} />
        </div>

        {/* progress bar */}
        <div
          onClick={seek}
          className="mt-6 h-2 w-full cursor-pointer overflow-hidden rounded-full bg-plum-100 dark:bg-plum-400"
        >
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-blush-400 to-lav-400"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="mt-1 flex justify-between text-xs text-plum-400 dark:text-lav-300">
          <span>{formatTime((progress / 100) * duration)}</span>
          <span>{formatTime(duration)}</span>
        </div>

        {/* controls */}
        <div className="mt-6 flex items-center justify-center">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setPlaying((p) => !p)}
            className="ripple flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-blush-400 to-lav-400 text-white shadow-dreamy"
          >
            {playing ? <FiPause size={22} /> : <FiPlay size={22} className="ml-0.5" />}
          </motion.button>
        </div>
      </motion.div>
    </section>
  )
}
