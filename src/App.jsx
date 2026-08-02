import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

import LoadingScreen from './components/LoadingScreen.jsx'
import DarkModeToggle from './components/DarkModeToggle.jsx'
import BackgroundMusicToggle from './components/BackgroundMusicToggle.jsx'
import Hero from './components/Hero.jsx'
import Notification from './components/Notification.jsx'
import Letter from './components/Letter.jsx'
import Award from './components/Award.jsx'
import WhySpecial from './components/WhySpecial.jsx'
import Gallery from './components/Gallery.jsx'
import VideoMemories from './components/VideoMemories.jsx'
import MusicPlayer from './components/MusicPlayer.jsx'
import Timeline from './components/Timeline.jsx'
import FinalThankYou from './components/FinalThankYou.jsx'
import Footer from './components/Footer.jsx'
import useDarkMode from './hooks/useDarkMode.js'

// Change this to personalize the whole site for your friend.
const FRIEND_NAME = 'Ayushi'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [isDark, setIsDark] = useDarkMode()
  const [unlocked, setUnlocked] = useState(false) // gates content past the notification tap
  const scrollRef = useRef(null)
  const letterRef = useRef(null)
  const topRef = useRef(null)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1400)
    return () => clearTimeout(t)
  }, [])

  const scrollToRef = (ref) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleOpenGift = () => {
    document.getElementById('notification-section')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleOpenNotification = () => {
    setUnlocked(true)
    setTimeout(() => {
      document.getElementById('letter-section')?.scrollIntoView({ behavior: 'smooth' })
    }, 100)
  }

  const handleReadAgain = () => {
    setUnlocked(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <LoadingScreen show={loading} />
      <DarkModeToggle isDark={isDark} setIsDark={setIsDark} />
      <BackgroundMusicToggle />

      <AnimatePresence>
        {!loading && (
          <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7 }}
            className="snap-wrap"
          >
            <div id="top" />
            <Hero onOpenGift={handleOpenGift} friendName={FRIEND_NAME} />

            <div id="notification-section">
              <Notification onOpen={handleOpenNotification} friendName={FRIEND_NAME} />
            </div>

            {/* Everything past this point is the "gift" that unlocks after
                the notification is tapped — but it stays reachable by
                scroll/anchor either way, so nothing feels truly locked. */}
            <div id="letter-section">
              <Letter friendName={FRIEND_NAME} />
            </div>

            <Award friendName={FRIEND_NAME} />
            <WhySpecial />
            <Gallery />
            <VideoMemories />
            <MusicPlayer />
            <Timeline />
            <FinalThankYou onReadAgain={handleReadAgain} friendName={FRIEND_NAME} />
            <Footer friendName={FRIEND_NAME} />
          </motion.main>
        )}
      </AnimatePresence>
    </>
  )
}
