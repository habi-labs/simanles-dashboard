import { useEffect, useRef, useState } from 'react'
import { Award, BookOpen, HeartHandshake, Medal, School, Trophy } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { prestasiList, prestasiPhotos } from '@/data/siteData'
import { OdometerNumber, Reveal } from '@/components/Reveal'

const icons = [School, Trophy, Medal, Award, BookOpen, HeartHandshake]

function SatisfactionRing() {
  const ref = useRef(null)
  const [filled, setFilled] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setFilled(true)
          observer.unobserve(el)
        }
      },
      { threshold: 0.25 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const radius = 32
  const circumference = 2 * Math.PI * radius
  const dashOffset = filled ? circumference * (1 - 0.92) : circumference

  return (
    <div ref={ref} className="relative flex h-20 w-20 shrink-0 items-center justify-center">
      <svg className="h-20 w-20 -rotate-90" viewBox="0 0 80 80" aria-hidden="true">
        <defs>
          <linearGradient id="ssl-ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#083c77" />
            <stop offset="100%" stopColor="#25adfb" />
          </linearGradient>
        </defs>
        <circle
          cx="40"
          cy="40"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="7"
          className="text-brand/20"
        />
        <circle
          cx="40"
          cy="40"
          r={radius}
          fill="none"
          stroke="url(#ssl-ring-grad)"
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          className="transition-[stroke-dashoffset] duration-1000 ease-out"
        />
      </svg>
      <span className="absolute text-sm font-extrabold tracking-tight text-primary">
        <OdometerNumber target={90} duration={1200} prefix=">" suffix="%" startOnView />
      </span>
    </div>
  )
}

export function PrestasiSection() {
  const [activePhoto, setActivePhoto] = useState(null)

  return (
    <section id="prestasi" className="border-y bg-card py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal variant="left" className="max-w-2xl">
            <Badge variant="brand">Prestasi &amp; Kepercayaan</Badge>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Rekam Jejak Prestasi Siswa &amp; Lembaga
            </h2>
            <p className="mt-2 text-muted-foreground leading-relaxed">
              Komitmen kami terhadap kualitas pembelajaran tercermin dari capaian
              akademik siswa, penghargaan daerah, dan program sosial pendidikan.
            </p>
          </Reveal>

          <Reveal variant="right" delay={100} className="w-full lg:w-auto lg:max-w-md">
            <Card className="border-brand/30 bg-gradient-to-br from-card via-secondary/60 to-accent/60 shadow-xs">
              <CardContent className="flex items-center gap-4 p-4 sm:px-5">
                <SatisfactionRing />
                <div>
                  <Badge variant="brand" className="mb-1 text-[10px]">
                    Survei Tahunan
                  </Badge>
                  <p className="text-sm font-bold text-primary">
                    Kepuasan Orang Tua &amp; Siswa
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                    Kepercayaan terhadap kualitas layanan bimbingan belajar LKP Sang Siroju Lillah.
                  </p>
                </div>
              </CardContent>
            </Card>
          </Reveal>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {prestasiList.map((item, idx) => {
            const Icon = icons[idx % icons.length]
            return (
              <Reveal key={item.title} delay={idx * 65}>
                <Card className="h-full transition-all duration-300 hover:-translate-y-1 hover:border-brand/50 hover:shadow-sm">
                  <CardHeader className="pb-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-primary">
                      <Icon className="h-4 w-4" />
                    </div>
                    <CardTitle className="mt-3 text-base">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="mt-10">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Dokumentasi Prestasi Siswa
          </p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {prestasiPhotos.map((photo, idx) => (
              <Reveal key={photo.url} variant="scale" delay={idx * 55}>
                <button
                  type="button"
                  onClick={() => setActivePhoto(photo)}
                  className="group block w-full overflow-hidden rounded-xl border bg-muted transition-all duration-300 hover:-translate-y-1 hover:border-brand/50 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-ring cursor-pointer"
                >
                  <img
                    src={photo.url}
                    alt={photo.title}
                    loading="lazy"
                    className="aspect-[3/4] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </button>
              </Reveal>
            ))}
          </div>
        </Reveal>

        <Dialog
          open={Boolean(activePhoto)}
          onOpenChange={(open) => !open && setActivePhoto(null)}
        >
          <DialogContent className="max-w-lg">
            {activePhoto && (
              <>
                <DialogHeader>
                  <DialogTitle>{activePhoto.title}</DialogTitle>
                  <DialogDescription>
                    Capaian peserta didik LKP Sang Siroju Lillah
                  </DialogDescription>
                </DialogHeader>
                <div className="overflow-hidden rounded-lg border bg-muted">
                  <img
                    src={activePhoto.url}
                    alt={activePhoto.title}
                    className="max-h-[70vh] w-full object-contain"
                  />
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  )
}
