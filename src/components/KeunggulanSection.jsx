import {
  BookMarked,
  BookOpenCheck,
  CalendarClock,
  ClipboardCheck,
  Sparkles,
  Users,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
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

export function KeunggulanSection() {
  return (
    <section id="keunggulan" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <Reveal className="max-w-2xl">
        <Badge variant="brand">Metode &amp; Keunggulan</Badge>
        <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Mengapa Memilih LKP Sang Siroju Lillah?
        </h2>
        <p className="mt-2 text-muted-foreground">
          Kami menjaga kenyamanan belajar dengan kelas kecil, evaluasi rutin untuk orang tua,
          serta pembiasaan karakter dan mengaji.
        </p>
      </Reveal>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {keunggulan.map((item, idx) => {
          const Icon = iconMap[item.key] || Sparkles
          const isFree = item.badge === 'Gratis'
          return (
            <Reveal key={item.key} delay={idx * 70}>
              <Card className="group h-full transition-all duration-300 hover:-translate-y-1 hover:border-brand/50 hover:shadow-md">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <Badge variant={isFree ? 'brand' : 'secondary'}>
                      {item.badge}
                    </Badge>
                  </div>
                  <CardTitle className="mt-4 text-base text-foreground">
                    {item.title}
                  </CardTitle>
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
    </section>
  )
}
