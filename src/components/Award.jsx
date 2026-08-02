import { motion } from 'framer-motion'
import { FiDownload } from 'react-icons/fi'
import Sparkles from './Sparkles.jsx'

/**
 * Draws the certificate onto an offscreen canvas and triggers a PNG
 * download — keeps the "Download Certificate" button working with
 * zero backend and no extra image libraries.
 */
function downloadCertificate(friendName) {
  const canvas = document.createElement('canvas')
  canvas.width = 1200
  canvas.height = 850
  const ctx = canvas.getContext('2d')

  // background
  const bg = ctx.createLinearGradient(0, 0, 1200, 850)
  bg.addColorStop(0, '#ffd0e3')
  bg.addColorStop(0.5, '#ded0fb')
  bg.addColorStop(1, '#fff0b8')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, 1200, 850)

  // inner card
  ctx.fillStyle = 'rgba(255,251,246,0.94)'
  ctx.strokeStyle = '#c9a7eb'
  ctx.lineWidth = 6
  roundRect(ctx, 60, 60, 1080, 730, 32)
  ctx.fill()
  ctx.stroke()

  // inner dashed border
  ctx.setLineDash([10, 8])
  ctx.strokeStyle = '#e6b6cf'
  ctx.lineWidth = 2
  roundRect(ctx, 90, 90, 1020, 670, 24)
  ctx.stroke()
  ctx.setLineDash([])

  // ribbon badge
  ctx.beginPath()
  ctx.fillStyle = '#f9b73f'
  ctx.arc(600, 195, 70, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#ffffff'
  ctx.font = '64px "Segoe UI Emoji", sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText('🏆', 600, 220)

  // ribbon tails
  ctx.fillStyle = '#f9b73f'
  ctx.beginPath()
  ctx.moveTo(560, 250)
  ctx.lineTo(560, 320)
  ctx.lineTo(585, 295)
  ctx.lineTo(610, 320)
  ctx.lineTo(610, 250)
  ctx.closePath()
  ctx.fill()
  ctx.beginPath()
  ctx.moveTo(590, 250)
  ctx.lineTo(590, 320)
  ctx.lineTo(615, 295)
  ctx.lineTo(640, 320)
  ctx.lineTo(640, 250)
  ctx.closePath()
  ctx.fill()

  // headline
  ctx.fillStyle = '#54397a'
  ctx.font = '600 46px Georgia, serif'
  ctx.fillText('Certificate of Lifetime Bestie-ship', 600, 400)

  ctx.font = 'italic 24px Georgia, serif'
  ctx.fillStyle = '#6b4e8e'
  ctx.fillText('This certificate is proudly awarded to', 600, 460)

  ctx.font = '600 58px "Brush Script MT", cursive'
  ctx.fillStyle = '#f96ba3'
  ctx.fillText(friendName || 'My Best Friend', 600, 545)

  ctx.font = '22px Georgia, serif'
  ctx.fillStyle = '#54397a'
  wrapText(
    ctx,
    'for endless laughter, unwavering support, and being the kind of friend everyone hopes to find.',
    600,
    600,
    760,
    32
  )

  ctx.font = '18px Georgia, serif'
  ctx.fillStyle = '#8760b8'
  ctx.fillText('Valid for: forever  •  Signed with love ❤️', 600, 700)

  const link = document.createElement('a')
  link.download = 'lifetime-bestie-certificate.png'
  link.href = canvas.toDataURL('image/png')
  link.click()
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ')
  let line = ''
  let curY = y
  words.forEach((word, i) => {
    const test = line + word + ' '
    if (ctx.measureText(test).width > maxWidth && i > 0) {
      ctx.fillText(line, x, curY)
      line = word + ' '
      curY += lineHeight
    } else {
      line = test
    }
  })
  ctx.fillText(line, x, curY)
}

export default function Award({ friendName }) {
  return (
    <section className="snap-section relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-butter-100 via-cream to-lav-100 px-6 py-20 dark:from-plum-700 dark:via-plum-600 dark:to-plum-700">
      <Sparkles count={14} />

      <motion.div
        initial={{ opacity: 0, scale: 0.85, rotate: -3 }}
        whileInView={{ opacity: 1, scale: 1, rotate: -1 }}
        viewport={{ once: false, amount: 0.4 }}
        transition={{ duration: 0.7, ease: 'backOut' }}
        className="relative w-full max-w-xl rounded-soft-lg border-4 border-dashed border-plum-200 bg-cream/95 p-8 text-center shadow-dreamyLg dark:bg-plum-500/90 dark:border-lav-300/40 sm:p-12"
      >
        <motion.div
          initial={{ scale: 0, rotate: -30 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ delay: 0.2, duration: 0.6, ease: 'backOut' }}
          className="mx-auto -mt-16 mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-butter-300 to-blush-300 text-4xl shadow-dreamy"
        >
          🏆
        </motion.div>

        <p className="font-display text-sm uppercase tracking-[0.2em] text-plum-400 dark:text-lav-200">
          Certificate of
        </p>
        <h2 className="mt-1 font-display text-3xl font-semibold text-plum-600 dark:text-cream sm:text-4xl">
          Lifetime Bestie Award
        </h2>

        <p className="mt-6 font-hand text-2xl text-plum-500 dark:text-lav-100">
          proudly awarded to
        </p>
        <p className="mt-2 font-hand text-4xl text-blush-500 sm:text-5xl">
          {friendName || 'My Best Friend'}
        </p>

        <p className="mx-auto mt-6 max-w-sm text-sm text-plum-500/90 dark:text-lav-200">
          For endless laughter, unwavering support, and being the kind of
          friend everyone hopes to find.
        </p>

        <div className="mt-8 flex items-center justify-center gap-3 text-xs text-plum-400 dark:text-lav-300">
          <span>Valid for: forever</span>
          <span>•</span>
          <span>Signed with love ❤️</span>
        </div>

        <motion.button
          onClick={() => downloadCertificate(friendName)}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          className="ripple mx-auto mt-8 flex items-center gap-2 rounded-full bg-gradient-to-r from-plum-500 to-lav-400 px-6 py-3 font-display text-sm font-medium text-white shadow-dreamy"
        >
          <FiDownload />
          Download Certificate
        </motion.button>
      </motion.div>
    </section>
  )
}
