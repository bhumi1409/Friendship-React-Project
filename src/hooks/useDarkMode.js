import { useEffect, useState } from 'react'

/**
 * Small hook that toggles a `dark` class on <html> and
 * remembers the visitor's choice for next time.
 */
export default function useDarkMode() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return false
    const saved = window.localStorage.getItem('friendship-gift-theme')
    if (saved) return saved === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    const root = document.documentElement
    if (isDark) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    window.localStorage.setItem('friendship-gift-theme', isDark ? 'dark' : 'light')
  }, [isDark])

  return [isDark, setIsDark]
}
