import { useEffect, useRef, useState } from 'react'
import TextScramble from '@twistezo/react-text-scramble'

/**
 * Triggers @twistezo/react-text-scramble when the element scrolls into view.
 * Respects prefers-reduced-motion by rendering static text.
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

  return (
    <span ref={containerRef} className={className}>
      {hasEntered && !prefersReducedMotion ? (
        <TextScramble
          texts={texts}
          letterSpeed={letterSpeed}
          nextLetterSpeed={nextLetterSpeed}
          pauseTime={pauseTime}
        />
      ) : (
        texts[0]
      )}
    </span>
  )
}

export default ScrollScramble
