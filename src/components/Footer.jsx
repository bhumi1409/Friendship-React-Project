import { motion } from 'framer-motion'

export default function Footer({ friendName }) {
  return (
    <footer className="relative flex w-full flex-col items-center gap-2 bg-plum-600 py-8 text-center text-lav-100">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: false, amount: 0.6 }}
        className="font-hand text-xl"
      >
        made with 💌 for {friendName || 'the best friend'} anyone could ask for
      </motion.p>
      <p className="text-xs text-lav-300">Friendship Day, every day.</p>
    </footer>
  )
}
