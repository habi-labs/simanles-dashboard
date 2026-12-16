import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

/**
 * Scroll-reveal wrapper using IntersectionObserver (no extra animation deps).
 * Variants: 'up' | 'left' | 'right' | 'scale'
 */
export function Reveal({
  children,
  className = '',
  variant = 'up',
  delay = 0,
  immediate = false,
  ...props
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(immediate)

  useEffect(() => {
    if (immediate) return
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(el)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [immediate])

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(
        'reveal',
        `reveal-${variant}`,
        visible && 'reveal-visible',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

/**
 * Animates a numeric value once mounted (supports prefix/suffix like ">90%" or "3+").
 */
export function CountUp({ target, duration = 1100, prefix = '', suffix = '' }) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setValue(target)
      return
    }

    let start = null
    let rafId = null

    function step(timestamp) {
      if (!start) start = timestamp
      const progress = Math.min((timestamp - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(eased * target))
      if (progress < 1) {
        rafId = requestAnimationFrame(step)
      }
    }

    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [target, duration])

  return (
    <span>
      {prefix}
      {value}
      {suffix}
    </span>
  )
}
