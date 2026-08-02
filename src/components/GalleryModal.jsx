import { AnimatePresence, motion } from 'framer-motion'
import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { useEffect, useCallback } from 'react'

/**
 * Fullscreen lightbox for the memory gallery, with prev/next/close and
 * a soft zoom-in transition.
 */
export default function GalleryModal({ photos, index, onClose, onPrev, onNext }) {
  const isOpen = index !== null
  const photo = isOpen ? photos[index] : null

  const handleKey = useCallback(
    (e) => {
      if (!isOpen) return
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    },
    [isOpen, onClose, onPrev, onNext]
  )

  useEffect(() => {
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [handleKey])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-plum-700/85 px-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.button
            onClick={onClose}
            whileTap={{ scale: 0.9 }}
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white"
            aria-label="Close"
          >
            <FiX size={20} />
          </motion.button>

          <motion.button
            onClick={(e) => { e.stopPropagation(); onPrev() }}
            whileTap={{ scale: 0.9 }}
            className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white sm:left-6"
            aria-label="Previous"
          >
            <FiChevronLeft size={22} />
          </motion.button>

          <motion.button
            onClick={(e) => { e.stopPropagation(); onNext() }}
            whileTap={{ scale: 0.9 }}
            className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white sm:right-6"
            aria-label="Next"
          >
            <FiChevronRight size={22} />
          </motion.button>

          <motion.div
            key={photo.id}
            initial={{ opacity: 0, scale: 0.75 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="max-w-sm rounded-soft-lg bg-white p-4 pb-6 shadow-dreamyLg dark:bg-plum-500"
          >
            <img
              src={photo.src}
              alt={photo.title}
              className="max-h-[60vh] w-full rounded-2xl object-cover"
            />
            <h3 className="mt-4 font-hand text-2xl text-plum-600 dark:text-cream">
              {photo.title}
            </h3>
            <p className="mt-1 text-sm text-plum-500/90 dark:text-lav-100">
              {photo.caption}
            </p>
            <p className="mt-3 text-xs text-plum-400 dark:text-lav-300">
              {index + 1} / {photos.length}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
