import { motion } from 'framer-motion'
import videos from '../data/videos.json'
import VideoCard from './VideoCard.jsx'

export default function VideoMemories() {
  return (
    <section className="snap-section relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-lav-100 via-cream to-butter-100 px-6 py-20 dark:from-plum-700 dark:via-plum-600 dark:to-plum-700">
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.6 }}
        transition={{ duration: 0.6 }}
        className="mb-10 text-center"
      >
        <p className="font-hand text-2xl text-blush-500">moments in motion</p>
        <h2 className="font-display text-3xl font-semibold text-plum-600 dark:text-cream sm:text-4xl">
          Video Memories
        </h2>
      </motion.div>

      <div className="flex w-full max-w-4xl flex-wrap justify-center gap-6">
        {videos.map((video, i) => (
          <div key={video.id} className="w-full max-w-xs sm:w-72">
            <VideoCard video={video} index={i} />
          </div>
        ))}
      </div>
    </section>
  )
}
