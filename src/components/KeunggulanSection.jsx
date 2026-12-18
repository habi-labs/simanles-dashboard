import { useRef, useState } from 'react'
import {
  BookMarked,
  BookOpenCheck,
  CalendarClock,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Sparkles,
  Users,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Reveal } from '@/components/Reveal'
import { keunggulan } from '@/data/siteData'

const iconMap = {
  'small-class': Users,
  intensive: CalendarClock,
  controlling: ClipboardCheck,
  reading: BookOpenCheck,
  mengaji: BookMarked,
  clean: Sparkles,
}

function getCircularOffset(index, activeIndex, total) {
  let diff = index - activeIndex
  if (diff > total / 2) diff -= total
  if (diff < -total / 2) diff += total
  return diff
}

export function KeunggulanSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const touchStartX = useRef(null)
  const total = keunggulan.length

  function prev() {
    setActiveIndex((i) => (i - 1 + total) % total)
  }

  function next() {
    setActiveIndex((i) => (i + 1) % total)
  }

  function handleTouchStart(e) {
    touchStartX.current = e.touches[0].clientX
  }

  function handleTouchEnd(e) {
    if (touchStartX.current === null) return
    const dx = e.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(dx) > 40) {
      if (dx < 0) next()
      else prev()
    }
  }

  return (
    <section
      id="keunggulan"
      className="mx-auto max-w-6xl overflow-hidden px-4 py-16 sm:px-6 sm:py-20"
    >
      <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <Badge variant="brand">Metode &amp; Keunggulan</Badge>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Mengapa Memilih LKP Sang Siroju Lillah?
          </h2>
          <p className="mt-2 text-muted-foreground">
            Kami menjaga kenyamanan belajar dengan kelas kecil, evaluasi rutin untuk orang tua,
            serta pembiasaan karakter dan mengaji.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={prev}
            aria-label="Keunggulan sebelumnya"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="min-w-[3.2rem] text-center text-xs font-semibold tabular-nums text-muted-foreground">
            {activeIndex + 1} / {total}
          </span>
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={next}
            aria-label="Keunggulan berikutnya"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </Reveal>

      <div
        className="relative mt-10 h-[310px] select-none sm:h-[290px]"
        style={{ perspective: '1200px' }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {keunggulan.map((item, idx) => {
          const offset = getCircularOffset(idx, activeIndex, total)
          const abs = Math.abs(offset)
          const isCenter = offset === 0
          const Icon = iconMap[item.key] || Sparkles
          const isFree = item.badge === 'Gratis'

          const translateX = offset * 52
          const scale = abs === 0 ? 1 : abs === 1 ? 0.87 : 0.74
          const rotateY = offset * -8
          const opacity = abs === 0 ? 1 : abs === 1 ? 0.72 : abs === 2 ? 0.34 : 0
          const zIndex = 30 - abs * 10
          const pointerEvents = abs <= 2 ? 'auto' : 'none'

          return (
            <div
              key={item.key}
              onClick={() => {
                if (!isCenter) setActiveIndex(idx)
              }}
              style={{
                zIndex,
                opacity,
                pointerEvents,
                transform: `translate(-50%, -50%) translateX(${translateX}%) scale(${scale}) rotateY(${rotateY}deg)`,
                transition:
                  'transform 520ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease',
              }}
              className={`absolute left-1/2 top-1/2 w-[88%] max-w-[380px] ${
                isCenter ? 'cursor-default' : 'cursor-pointer'
              }`}
            >
              <Card
                className={`h-full transition-shadow duration-300 ${
                  isCenter
                    ? 'border-brand/60 shadow-xl ring-1 ring-brand/20'
                    : 'border-border/80 shadow-sm hover:border-brand/40'
                }`}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-lg transition-colors ${
                        isCenter
                          ? 'bg-primary text-white'
                          : 'bg-secondary text-primary'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <Badge variant={isFree ? 'brand' : 'secondary'}>
                      {item.badge}
                    </Badge>
                  </div>
                  <CardTitle className="mt-4 text-base text-foreground sm:text-lg">
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            </div>
          )
        })}
      </div>

      <div className="mt-4 flex items-center justify-center gap-2">
        {keunggulan.map((item, idx) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`Pilih ${item.title}`}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
              idx === activeIndex
                ? 'w-7 bg-primary'
                : 'w-2 bg-border hover:bg-brand/60'
            }`}
          />
        ))}
      </div>
    </section>
  )
}
