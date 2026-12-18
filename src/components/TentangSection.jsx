import { useState } from 'react'
import {
  BookOpen,
  Building2,
  Car,
  ChevronLeft,
  ChevronRight,
  Droplets,
  GraduationCap,
  Languages,
  Layers,
  Library,
  MapPin,
  Monitor,
  MoonStar,
  Sparkles,
  Target,
  User,
  UserCheck,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Reveal } from '@/components/Reveal'
import {
  cabangList,
  fasilitas,
  profilParagraphs,
  siteInfo,
  strukturOrganisasi,
  visiMisi,
} from '@/data/siteData'

const facilityIconMap = {
  'Ruang Pembelajaran': BookOpen,
  'Ruang Komputer': Monitor,
  'Ruang Instruktur': UserCheck,
  'Ruang Lab Bahasa': Languages,
  'Ruang Baca': Library,
  Toilet: Sparkles,
  'Kamar Mandi': Droplets,
  Musolla: MoonStar,
  'Area Parkir': Car,
}

const facilityDetails = {
  'Ruang Pembelajaran': 'Kelas nyaman berkapasitas 5–6 siswa agar fokus belajar terjaga.',
  'Ruang Komputer': 'Perangkat praktik langsung untuk kursus Administrasi Komputer.',
  'Ruang Instruktur': 'Area persiapan materi dan konsultasi akademik bersama tentor.',
  'Ruang Lab Bahasa': 'Fasilitas penunjang praktik komunikasi & presentasi Bahasa Inggris.',
  'Ruang Baca': 'Koleksi buku bacaan dan buku membaca Jilid 1–3 untuk siswa.',
  Toilet: 'Kebersihan terjaga dengan jadwal piket dan kerja bakti rutin.',
  'Kamar Mandi': 'Fasilitas sanitasi bersih dan terawat untuk seluruh peserta didik.',
  Musolla: 'Sarana ibadah nyaman sekaligus mendukung program gratis mengaji.',
  'Area Parkir': 'Lahan parkir aman dan tertata bagi pengantar maupun siswa.',
}

function FacilityToastStack() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const total = fasilitas.length

  function nextToast() {
    setActiveIndex((i) => (i + 1) % total)
  }

  function prevToast() {
    setActiveIndex((i) => (i - 1 + total) % total)
  }

  const ordered = fasilitas.map((name, i) => ({
    name,
    originalIndex: i,
    offset: (i - activeIndex + total) % total,
  }))

  return (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-muted-foreground">
          {expanded
            ? 'Klik item untuk menyorot fasilitas'
            : 'Klik kartu toast untuk geser fasilitas'}
        </span>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="h-7 px-2.5 text-xs"
          onClick={() => setExpanded((v) => !v)}
        >
          <Layers className="h-3.5 w-3.5" />
          {expanded ? 'Tumpuk' : `Lihat Semua (${total})`}
        </Button>
      </div>

      {expanded ? (
        <div className="max-h-[300px] space-y-2 overflow-y-auto pr-1">
          {fasilitas.map((item, idx) => {
            const Icon = facilityIconMap[item] || GraduationCap
            const isActive = idx === activeIndex
            return (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setActiveIndex(idx)
                  setExpanded(false)
                }}
                className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition-all cursor-pointer ${
                  isActive
                    ? 'border-brand/60 bg-secondary/60 shadow-xs'
                    : 'bg-background hover:border-brand/40 hover:bg-secondary/30'
                }`}
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-white">
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-foreground">{item}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {facilityDetails[item]}
                  </p>
                </div>
              </button>
            )
          })}
        </div>
      ) : (
        <div className="relative h-[230px] select-none">
          {ordered
            .filter((t) => t.offset < 5)
            .sort((a, b) => b.offset - a.offset)
            .map((toast) => {
              const Icon = facilityIconMap[toast.name] || GraduationCap
              const isFront = toast.offset === 0
              const translateY = toast.offset * 16
              const scale = 1 - toast.offset * 0.045
              const opacity = 1 - toast.offset * 0.16

              return (
                <button
                  key={toast.name}
                  type="button"
                  onClick={() => {
                    if (isFront) nextToast()
                    else setActiveIndex(toast.originalIndex)
                  }}
                  style={{
                    zIndex: 20 - toast.offset,
                    opacity,
                    transform: `translateY(${translateY}px) scale(${scale})`,
                    transition:
                      'transform 380ms cubic-bezier(0.22, 1, 0.36, 1), opacity 320ms ease',
                  }}
                  className={`absolute inset-x-0 top-0 flex w-full items-start gap-3.5 rounded-xl border bg-card p-4 text-left origin-top cursor-pointer ${
                    isFront
                      ? 'border-brand/50 shadow-lg ring-1 ring-brand/15'
                      : 'border-border/90 shadow-sm hover:border-brand/40'
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      isFront
                        ? 'ssl-gradient text-white'
                        : 'bg-secondary text-primary'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-bold text-foreground">
                        {toast.name}
                      </p>
                      <Badge variant="brand" className="text-[10px] shrink-0">
                        {toast.originalIndex + 1}/{total}
                      </Badge>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {facilityDetails[toast.name]}
                    </p>
                  </div>
                </button>
              )
            })}
        </div>
      )}

      <div className="flex items-center justify-between border-t pt-3">
        <span className="text-xs font-medium text-primary">
          {fasilitas[activeIndex]}
        </span>
        <div className="flex items-center gap-1.5">
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="h-8 w-8"
            onClick={prevToast}
            aria-label="Fasilitas sebelumnya"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="h-8 w-8"
            onClick={nextToast}
            aria-label="Fasilitas berikutnya"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}

function DirectorAvatar() {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return (
      <div className="flex h-36 w-36 shrink-0 items-center justify-center rounded-2xl border-4 border-card bg-secondary text-primary shadow-md">
        <User className="h-14 w-14" />
      </div>
    )
  }
  return (
    <img
      src={siteInfo.director.photoUrl}
      alt={siteInfo.director.name}
      onError={() => setFailed(true)}
      className="h-36 w-36 shrink-0 rounded-2xl border-4 border-card bg-muted object-cover object-[44%_20%] shadow-lg ring-1 ring-primary/15"
    />
  )
}

export function TentangSection() {
  return (
    <section id="tentang" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <Reveal className="max-w-2xl">
        <Badge variant="brand">Tentang Kami</Badge>
        <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Profil Lembaga, Visi Misi &amp; Pengelola
        </h2>
        <p className="mt-2 text-muted-foreground">
          Mengenal lebih dekat LKP Sang Siroju Lillah, fasilitas belajar, arah visi misi,
          jajaran pengelola, serta lokasi cabang kami.
        </p>
      </Reveal>

      <Tabs defaultValue="profil" className="mt-8">
        <TabsList>
          <TabsTrigger value="profil">Profil &amp; Fasilitas</TabsTrigger>
          <TabsTrigger value="visi-misi">Visi &amp; Misi</TabsTrigger>
          <TabsTrigger value="pengelola">Direktur &amp; Cabang</TabsTrigger>
          <TabsTrigger value="struktur">Struktur Organisasi</TabsTrigger>
        </TabsList>

        <TabsContent value="profil">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
            <Card className="flex flex-col overflow-hidden border-primary/15 lg:col-span-7">
              <div className="ssl-gradient px-6 py-5 text-white">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/25 bg-white p-1.5 shadow-md">
                    <img
                      src="/favicon.png"
                      alt={`Logo ${siteInfo.name}`}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="inline-flex items-center rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-sky-50">
                      {siteInfo.shortName} • Sidoarjo
                    </span>
                    <h3 className="mt-1.5 text-lg font-bold leading-snug text-white sm:text-xl">
                      Profil {siteInfo.name}
                    </h3>
                    <p className="text-xs text-sky-100">{siteInfo.tagline}</p>
                  </div>
                </div>
              </div>

              <CardContent className="flex flex-1 flex-col justify-between gap-6 p-6">
                <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
                  {profilParagraphs.map((paragraph, idx) => (
                    <p
                      key={paragraph.slice(0, 24)}
                      className={
                        idx === 0
                          ? 'border-l-2 border-brand pl-3.5 font-medium text-foreground/90'
                          : ''
                      }
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-3 border-t pt-5">
                  <div className="rounded-lg bg-background p-3 text-center">
                    <p className="text-sm font-bold text-primary">TK – SMA</p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                      Bimbel Akademik
                    </p>
                  </div>
                  <div className="rounded-lg bg-background p-3 text-center">
                    <p className="text-sm font-bold text-primary">2 Kursus</p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                      Inggris &amp; Komputer
                    </p>
                  </div>
                  <div className="rounded-lg bg-background p-3 text-center">
                    <p className="text-sm font-bold text-primary">
                      {cabangList.length} Cabang
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                      Kab. Sidoarjo
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="flex flex-col border-primary/15 lg:col-span-5">
              <CardHeader className="border-b bg-secondary/35 pb-4">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Building2 className="h-5 w-5 text-brand" />
                    Fasilitas Lembaga
                  </CardTitle>
                  <Badge variant="brand">{fasilitas.length} Sarana</Badge>
                </div>
                <CardDescription>
                  Sarana penunjang untuk mendukung kenyamanan dan efektivitas belajar.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1 p-5">
                <FacilityToastStack />
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="visi-misi">
          <div className="grid gap-6 lg:grid-cols-12">
            <Card className="border-primary/20 ssl-gradient text-white lg:col-span-5">
              <CardHeader>
                <Badge className="w-fit bg-white/15 text-white border-white/25">
                  <Target className="h-3.5 w-3.5" />
                  Visi
                </Badge>
                <CardTitle className="mt-3 text-xl text-white">
                  Arah &amp; Tujuan Lembaga
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-sky-50 sm:text-base">
                  {visiMisi.visi}
                </p>
              </CardContent>
            </Card>

            <Card className="lg:col-span-7">
              <CardHeader>
                <CardTitle className="text-lg">Misi Utama</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {visiMisi.misi.map((item, idx) => (
                  <div
                    key={item.title}
                    className="flex gap-3.5 rounded-lg border bg-background p-4"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                      {idx + 1}
                    </span>
                    <div>
                      <h4 className="text-sm font-semibold text-foreground">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="pengelola">
          <div className="grid gap-6 lg:grid-cols-12">
            <Card className="overflow-hidden border-primary/15 lg:col-span-5">
              <div className="relative h-28 ssl-gradient">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/10 blur-xl"
                />
                <Badge className="absolute left-5 top-4 border-white/25 bg-white/15 text-white backdrop-blur-xs">
                  Pimpinan Lembaga
                </Badge>
              </div>

              <CardContent className="relative px-6 pb-6 pt-0 text-center">
                <div className="-mt-16 flex justify-center">
                  <DirectorAvatar />
                </div>

                <h4 className="mt-4 text-lg font-extrabold tracking-tight text-foreground">
                  {siteInfo.director.name}
                </h4>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-primary">
                  {siteInfo.director.role}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {siteInfo.director.birth}
                </p>

                <div className="mx-auto my-4 h-0.5 w-14 rounded-full bg-brand/60" />

                <p className="text-sm leading-relaxed text-muted-foreground">
                  {siteInfo.director.bio}
                </p>
              </CardContent>
            </Card>

            <Card className="lg:col-span-7">
              <CardHeader>
                <CardTitle className="text-lg">Lokasi {cabangList.length} Cabang LKP SSL</CardTitle>
                <CardDescription>
                  Hadir lebih dekat di wilayah Krian, Balongbendo, Prambon, dan sekitarnya.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-3 sm:grid-cols-2">
                {cabangList.map((cabang) => (
                  <div
                    key={cabang.name}
                    className="rounded-lg border bg-background p-4"
                  >
                    <div className="flex items-center gap-2 text-primary">
                      <MapPin className="h-4 w-4 text-brand shrink-0" />
                      <h4 className="text-sm font-bold">{cabang.name}</h4>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {cabang.address}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="struktur">
          <div className="rounded-xl border bg-card p-5 sm:p-8">
            {(() => {
              const byRole = (name) =>
                strukturOrganisasi.find((item) => item.role === name)

              const kepala = byRole('Kepala LKP')
              const wakil = byRole('Wakil Kepala LKP')

              const branches = [
                {
                  head: byRole('Koordinator Program'),
                  children: [byRole('Kepala Pengajaran'), byRole('Pengajar')],
                },
                {
                  head: byRole('Koordinator Administrasi'),
                  children: [byRole('Staf Administrasi')],
                },
                {
                  head: byRole('Koordinator Humas dan Pemasaran'),
                  children: [],
                },
                {
                  head: byRole('Koordinator Sarana dan Prasarana'),
                  children: [byRole('Staf Kebersihan dan Keamanan')],
                },
              ]

              const NodeCard = ({ item, tone = 'default' }) => {
                if (!item) return null
                const styles =
                  tone === 'root'
                    ? 'ssl-gradient text-white border-transparent shadow-md'
                    : tone === 'vice'
                      ? 'border-brand/40 bg-secondary/80 text-foreground shadow-xs'
                      : tone === 'branch'
                        ? 'border-primary/25 bg-card text-foreground shadow-xs hover:border-brand/60'
                        : 'border-border bg-background text-foreground hover:border-brand/40'

                return (
                  <div
                    className={`w-full rounded-xl border p-4 text-left transition-all duration-200 ${styles}`}
                  >
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                        tone === 'root'
                          ? 'bg-white/20 text-white'
                          : 'bg-secondary text-primary'
                      }`}
                    >
                      {item.tier}
                    </span>
                    <h4
                      className={`mt-2 text-sm font-bold leading-snug ${
                        tone === 'root' ? 'text-white' : 'text-primary'
                      }`}
                    >
                      {item.role}
                    </h4>
                    <p
                      className={`mt-1.5 text-xs leading-relaxed ${
                        tone === 'root' ? 'text-sky-50' : 'text-muted-foreground'
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                )
              }

              return (
                <div className="flex flex-col items-center">
                  {/* Level 1: Kepala LKP */}
                  <div className="w-full max-w-sm">
                    <NodeCard item={kepala} tone="root" />
                  </div>

                  {/* Stem L1 -> L2 */}
                  <div aria-hidden="true" className="h-7 w-0.5 bg-brand/50" />

                  {/* Level 2: Wakil Kepala LKP */}
                  <div className="w-full max-w-sm">
                    <NodeCard item={wakil} tone="vice" />
                  </div>

                  {/* Stem L2 -> horizontal rail */}
                  <div aria-hidden="true" className="h-7 w-0.5 bg-brand/50" />

                  {/* Level 3: 4 Branch columns with connector rail on desktop */}
                  <div className="relative w-full">
                    {/* Horizontal rail connecting center of col 1 to center of col 4 */}
                    <div
                      aria-hidden="true"
                      className="hidden lg:block absolute top-0 left-[12.5%] right-[12.5%] h-0.5 bg-brand/50"
                    />

                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-4">
                      {branches.map((branch) => (
                        <div
                          key={branch.head?.role}
                          className="relative flex flex-col items-center lg:pt-6"
                        >
                          {/* Vertical drop from horizontal rail */}
                          <div
                            aria-hidden="true"
                            className="hidden lg:block absolute top-0 left-1/2 -translate-x-1/2 h-6 w-0.5 bg-brand/50"
                          />

                          <NodeCard item={branch.head} tone="branch" />

                          {branch.children.length > 0 && (
                            <div className="flex w-full flex-col items-center">
                              {branch.children.map((child) => (
                                <div
                                  key={child?.role}
                                  className="flex w-full flex-col items-center"
                                >
                                  <div
                                    aria-hidden="true"
                                    className="h-5 w-0.5 bg-border"
                                  />
                                  <div className="w-full pl-4 lg:pl-0 border-l-2 border-brand/30 lg:border-l-0">
                                    <NodeCard item={child} tone="leaf" />
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })()}
          </div>
        </TabsContent>
      </Tabs>
    </section>
  )
}
