import { motion } from 'framer-motion'
import timeline from '../data/timeline.json'

export default function Timeline() {
  return (
    <section className="snap-section relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-blush-100 via-cream to-lav-100 px-6 py-20 dark:from-plum-700 dark:via-plum-600 dark:to-plum-700">
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.6 }}
        transition={{ duration: 0.6 }}
        className="mb-12 text-center"
      >
        <p className="font-hand text-2xl text-blush-500">our story so far</p>
        <h2 className="font-display text-3xl font-semibold text-plum-600 dark:text-cream sm:text-4xl">
          Friendship Timeline
        </h2>
      </motion.div>

      <div className="relative w-full max-w-md">
        {/* vertical line */}
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
          style={{ originY: 0 }}
          className="absolute left-[27px] top-2 h-[calc(100%-16px)] w-[3px] rounded-full bg-gradient-to-b from-blush-300 via-lav-300 to-butter-300 sm:left-1/2 sm:-translate-x-1/2"
        />

        <div className="space-y-10">
          {timeline.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className={`relative flex items-start gap-4 sm:w-1/2 ${
                i % 2 === 0 ? 'sm:pr-8' : 'sm:ml-auto sm:pl-8'
              }`}
            >
              <motion.div
                whileInView={{ scale: [0.5, 1.2, 1] }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ duration: 0.6 }}
                className={`z-10 flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blush-400 to-lav-400 font-display text-xs font-semibold text-white shadow-dreamy sm:absolute sm:top-0 ${
                  i % 2 === 0 ? 'sm:-right-7' : 'sm:-left-7'
                }`}
              >
                {item.year}
              </motion.div>
              <div className="glass ml-2 flex-1 rounded-soft p-4 shadow-glass sm:ml-0">
                <h3 className="font-display text-base font-semibold text-plum-600 dark:text-cream">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-plum-500/90 dark:text-lav-100">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
