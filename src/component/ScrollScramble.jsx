import { useEffect, useRef, useState } from 'react'
import { createTextScramble } from '@twistezo/react-text-scramble'

/**
 * Triggers @twistezo/react-text-scramble (via createTextScramble) when the element
 * scrolls into view. Avoids the package's pre-built jsxDEV wrapper in production builds.
 */
const ScrollScramble = ({
  texts,
  className = '',
  letterSpeed = 35,
  nextLetterSpeed = 80,
  pauseTime = 3500,
}) => {
  const containerRef = useRef(null)
  const [hasEntered, setHasEntered] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (e) => setPrefersReducedMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const el = containerRef.current
    if (!el || hasEntered) return

    if (typeof IntersectionObserver === 'undefined') {
      setHasEntered(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasEntered(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [hasEntered])

  useEffect(() => {
    const el = containerRef.current
    if (!el || !hasEntered || prefersReducedMotion) return

    const animator = createTextScramble(el, {
      texts,
      letterSpeed,
      nextLetterSpeed,
      pauseTime,
    })

    return () => {
      animator.destroy()
    }
  }, [hasEntered, prefersReducedMotion, texts, letterSpeed, nextLetterSpeed, pauseTime])

  return (
    <span ref={containerRef} className={className}>
      {texts[0]}
    </span>
  )
}

export default ScrollScramble
