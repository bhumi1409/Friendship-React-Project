import { useMemo } from 'react'

/**
 * Tiny twinkling sparkle dots, scattered absolutely within a relative parent.
 */
export default function Sparkles({ count = 8, className = '' }) {
  const dots = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: 4 + Math.random() * 6,
        delay: Math.random() * 3,
      })),
    [count]
  )

  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden="true">
      {dots.map((d) => (
        <span
          key={d.id}
          className="absolute rounded-full bg-white animate-sparkle"
          style={{
            top: `${d.top}%`,
            left: `${d.left}%`,
            width: d.size,
            height: d.size,
            animationDelay: `${d.delay}s`,
            boxShadow: '0 0 8px 2px rgba(255,255,255,0.8)',
          }}
        />
      ))}
    </div>
  )
}
