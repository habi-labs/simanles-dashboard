import {
  BookOpen,
  CheckCircle2,
  LogIn,
  MapPin,
  Users,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { OdometerNumber, Reveal, TextDecode } from '@/components/Reveal'
import { heroStats, siteInfo } from '@/data/siteData'

function renderStatValue(raw) {
  if (raw === '5–6') {
    return (
      <span className="inline-flex items-baseline gap-0.5">
        <OdometerNumber target={5} duration={950} />
        <span>–</span>
        <OdometerNumber target={6} duration={1100} />
      </span>
    )
  }
  if (raw === '7') return <OdometerNumber target={7} duration={1050} />
  if (raw === '>90%') return <OdometerNumber target={90} duration={1250} prefix=">" suffix="%" />
  if (raw === '3+') return <OdometerNumber target={3} duration={1000} suffix="+" />
  return raw
}

const heroHeadlineSegments = [
  { text: 'Bimbingan Belajar Personal untuk ' },
  { text: 'TK, SD, SMP, SMA', className: 'text-primary' },
  { text: ' & Kursus Terapan' },
]

export function Hero() {
  return (
    <section
      id="beranda"
      className="relative overflow-hidden border-b bg-card bg-grid-subtle"
    >
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-primary/10 blur-3xl [animation-delay:-3s]"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:py-14">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal immediate variant="left" className="lg:col-span-7">
            <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl lg:leading-[1.12]">
              <TextDecode segments={heroHeadlineSegments} duration={1250} />
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {siteInfo.heroDescription}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <a
                  href={siteInfo.loginUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <LogIn className="h-4 w-4" />
                  Login
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="#program">
                  <BookOpen className="h-4 w-4" />
                  Jelajahi Program
                </a>
              </Button>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-brand" />
                Gratis buku controlling &amp; membaca
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-brand" />
                Gratis mengaji Al-Qur’an
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-brand" />
                7 cabang aktif di Kabupaten Sidoarjo
              </span>
            </div>
          </Reveal>

          <Reveal immediate variant="scale" delay={140} className="lg:col-span-5">
            <Card className="overflow-hidden border-primary/15 shadow-lg">
              <div className="relative h-48 overflow-hidden bg-primary">
                <img
                  src={siteInfo.heroPhoto}
                  alt={`Suasana belajar ${siteInfo.name}`}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#083c77]/90 via-[#083c77]/45 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 px-6 py-4 text-white">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-sky-100">
                      {siteInfo.shortName} • Sidoarjo
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-medium backdrop-blur-xs">
                      <Users className="h-3.5 w-3.5" />
                      Kelas Kecil
                    </span>
                  </div>
                  <p className="mt-1.5 text-base font-bold leading-snug">
                    Pendampingan belajar yang nyaman, terukur, dan ramah anak.
                  </p>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="grid grid-cols-2 gap-4">
                  {heroStats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-lg border bg-background p-4"
                    >
                      <p className="text-2xl font-bold tracking-tight text-primary">
                        {renderStatValue(stat.value)}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-foreground">
                        {stat.label}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {stat.detail}
                      </p>
                    </div>
                  ))}
                </div>

                <Separator className="my-5" />

                <div className="flex items-center justify-between gap-3 text-sm">
                  <div>
                    <p className="font-semibold text-foreground">
                      Konsultasi Pendaftaran
                    </p>
                    <p className="text-xs text-muted-foreground">
                      WhatsApp Resmi: {siteInfo.phone}
                    </p>
                  </div>
                  <Button asChild variant="secondary" size="sm">
                    <a
                      href={siteInfo.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Chat WA
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
