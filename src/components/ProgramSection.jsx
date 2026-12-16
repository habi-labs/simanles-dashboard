import { useState } from 'react'
import { ArrowRight, Check, GraduationCap, Laptop, Languages } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Reveal } from '@/components/Reveal'
import { programList } from '@/data/siteData'

function getProgramIcon(id) {
  if (id === 'komputer') return Laptop
  if (id === 'bahasa-inggris') return Languages
  return GraduationCap
}

function ProgramGrid({ items, onSelectDetail, onChooseProgram }) {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {items.map((prog, idx) => {
        const Icon = getProgramIcon(prog.id)
        return (
          <Reveal key={prog.id} delay={(idx % 3) * 70}>
            <Card className="flex h-full flex-col transition-all duration-300 hover:-translate-y-1 hover:border-brand/50 hover:shadow-md">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between gap-2">
                <Badge variant={prog.category === 'kursus' ? 'default' : 'brand'}>
                  {prog.level}
                </Badge>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </div>
              <CardTitle className="mt-3 text-lg text-foreground">
                {prog.title}
              </CardTitle>
              <CardDescription>{prog.description}</CardDescription>
            </CardHeader>

            <CardContent className="flex-1">
              <ul className="space-y-2 text-sm text-foreground/90">
                {prog.materials.slice(0, 3).map((m) => (
                  <li key={m} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    <span>{m}</span>
                  </li>
                ))}
                {prog.materials.length > 3 && (
                  <li className="text-xs font-medium text-muted-foreground pl-6">
                    +{prog.materials.length - 3} materi lainnya
                  </li>
                )}
              </ul>
            </CardContent>

            <CardFooter className="gap-2 pt-2">
              <Button
                variant="outline"
                size="sm"
                className="flex-1"
                onClick={() => onSelectDetail(prog)}
              >
                Detail Materi
              </Button>
              <Button
                size="sm"
                className="flex-1"
                onClick={() => onChooseProgram(prog.registerValue)}
              >
                Daftar
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </CardFooter>
            </Card>
          </Reveal>
        )
      })}
    </div>
  )
}

export function ProgramSection({ onSelectProgram }) {
  const [selected, setSelected] = useState(null)

  const bimbel = programList.filter((p) => p.category === 'bimbel')
  const kursus = programList.filter((p) => p.category === 'kursus')

  return (
    <section id="program" className="border-y bg-card py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Badge variant="brand">Program Pembelajaran</Badge>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Pilihan Bimbingan Belajar &amp; Kursus
            </h2>
            <p className="mt-2 text-muted-foreground">
              Program disesuaikan dengan jenjang sekolah dan kebutuhan keterampilan
              mulai dari kelas baca hingga persiapan perguruan tinggi dan dunia kerja.
            </p>
          </div>
        </Reveal>

        <Tabs defaultValue="semua" className="mt-8">
          <TabsList>
            <TabsTrigger value="semua">Semua ({programList.length})</TabsTrigger>
            <TabsTrigger value="bimbel">Bimbel TK–SMA ({bimbel.length})</TabsTrigger>
            <TabsTrigger value="kursus">Kursus &amp; Intensif ({kursus.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="semua">
            <ProgramGrid
              items={programList}
              onSelectDetail={setSelected}
              onChooseProgram={onSelectProgram}
            />
          </TabsContent>
          <TabsContent value="bimbel">
            <ProgramGrid
              items={bimbel}
              onSelectDetail={setSelected}
              onChooseProgram={onSelectProgram}
            />
          </TabsContent>
          <TabsContent value="kursus">
            <ProgramGrid
              items={kursus}
              onSelectDetail={setSelected}
              onChooseProgram={onSelectProgram}
            />
          </TabsContent>
        </Tabs>

        <Dialog open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)}>
          <DialogContent>
            {selected && (
              <>
                <DialogHeader>
                  <Badge variant="brand" className="w-fit mb-2">
                    {selected.level}
                  </Badge>
                  <DialogTitle>{selected.title}</DialogTitle>
                  <DialogDescription>{selected.description}</DialogDescription>
                </DialogHeader>

                <div className="rounded-lg border bg-background p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-3">
                    Materi Pembelajaran
                  </p>
                  <ul className="space-y-2 text-sm text-foreground">
                    {selected.materials.map((m) => (
                      <li key={m} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  className="w-full"
                  onClick={() => {
                    const value = selected.registerValue
                    setSelected(null)
                    onSelectProgram(value)
                  }}
                >
                  Daftar {selected.title}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  )
}
