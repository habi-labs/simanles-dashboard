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
 * Mechanical odometer rolling-digit animation (supports numbers, prefix, suffix, and view trigger).
 */
export function OdometerNumber({
  target,
  prefix = '',
  suffix = '',
  startOnView = false,
  duration = 1100,
}) {
  const ref = useRef(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setActive(true)
      return
    }

    if (!startOnView) {
      const raf = requestAnimationFrame(() => setActive(true))
      return () => cancelAnimationFrame(raf)
    }

    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true)
          observer.unobserve(el)
        }
      },
      { threshold: 0.25 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [startOnView])

  const digits = String(target).split('')

  return (
    <span ref={ref} className="inline-flex items-baseline tabular-nums leading-none">
      {prefix && <span>{prefix}</span>}
      {digits.map((ch, idx) => {
        const num = Number(ch)
        if (Number.isNaN(num)) return <span key={idx}>{ch}</span>
        const stepDuration = duration + idx * 140
        return (
          <span
            key={idx}
            className="relative inline-block h-[1.08em] overflow-hidden align-baseline"
          >
            <span
              className="flex flex-col transition-transform ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transitionDuration: `${stepDuration}ms`,
                transform: active ? `translateY(-${num * 10}%)` : 'translateY(0%)',
              }}
            >
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
                <span key={d} className="block h-[1.08em] leading-[1.08em]">
                  {d}
                </span>
              ))}
            </span>
          </span>
        )
      })}
      {suffix && <span>{suffix}</span>}
    </span>
  )
}

const DECODE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

/**
 * Progressive text-decode effect across segmented spans (preserves highlight styling).
 */
export function TextDecode({ segments, duration = 1200 }) {
  const fullText = segments.map((s) => s.text).join('')
  const [revealedCount, setRevealedCount] = useState(0)
  const [tick, setTick] = useState(0)

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setRevealedCount(fullText.length)
      return
    }

    const total = fullText.length
    let start = null
    let rafId = null

    function frame(ts) {
      if (!start) start = ts
      const progress = Math.min((ts - start) / duration, 1)
      setRevealedCount(Math.floor(progress * total))
      setTick((t) => t + 1)
      if (progress < 1) {
        rafId = requestAnimationFrame(frame)
      }
    }

    rafId = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(rafId)
  }, [fullText, duration])

  let globalIndex = 0

  return (
    <>
      {segments.map((seg, sIdx) => {
        const chars = seg.text.split('').map((ch, cIdx) => {
          const pos = globalIndex++
          if (ch === ' ' || ch === ',' || ch === '&' || pos < revealedCount) {
            return ch
          }
          // Deterministic scramble per tick so characters visibly cycle before locking
          const glyphIdx = (pos * 7 + tick + cIdx) % DECODE_CHARS.length
          return DECODE_CHARS[glyphIdx]
        })
        return (
          <span key={sIdx} className={seg.className}>
            {chars.join('')}
          </span>
        )
      })}
    </>
  )
}
