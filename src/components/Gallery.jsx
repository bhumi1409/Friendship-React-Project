import { motion } from 'framer-motion'
import { useState } from 'react'
import photos from '../data/photos.json'
import MemoryCard from './MemoryCard.jsx'
import GalleryModal from './GalleryModal.jsx'

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null)

  const close = () => setActiveIndex(null)
  const prev = () => setActiveIndex((i) => (i - 1 + photos.length) % photos.length)
  const next = () => setActiveIndex((i) => (i + 1) % photos.length)

  return (
    <section className="snap-section relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-blush-100 via-cream to-lav-100 px-6 py-20 dark:from-plum-700 dark:via-plum-600 dark:to-plum-700">
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.6 }}
        transition={{ duration: 0.6 }}
        className="mb-10 text-center"
      >
        <p className="font-hand text-2xl text-blush-500">a little scrapbook of</p>
        <h2 className="font-display text-3xl font-semibold text-plum-600 dark:text-cream sm:text-4xl">
          Memories
        </h2>
      </motion.div>

      <div className="grid w-full max-w-5xl grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
        {photos.map((photo, i) => (
          <MemoryCard key={photo.id} photo={photo} index={i} onOpen={setActiveIndex} />
        ))}
      </div>

      <GalleryModal photos={photos} index={activeIndex} onClose={close} onPrev={prev} onNext={next} />
    </section>
  )
}
