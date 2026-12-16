import { useState } from 'react'
import { Building2, CheckCircle2, MapPin, Target, User } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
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
  fasilitasPhotos,
  profilParagraphs,
  siteInfo,
  strukturOrganisasi,
  visiMisi,
} from '@/data/siteData'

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
          <div className="grid gap-6 lg:grid-cols-12">
            <Card className="lg:col-span-7">
              <CardHeader>
                <CardTitle className="text-lg">Profil LKP Sang Siroju Lillah</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm leading-relaxed text-muted-foreground">
                {profilParagraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
                <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
                  {fasilitasPhotos.map((photo) => (
                    <div
                      key={photo.url}
                      className="group relative overflow-hidden rounded-xl border border-primary/20 bg-gradient-to-br from-[#083c77] via-[#1169b5] to-[#25adfb] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                    >
                      {/* Subtle grid texture & warm studio spotlight behind cutout */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_80%,rgba(255,255,255,0.34),transparent_65%)]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,0.8)_1px,transparent_1px)] [background-size:16px_16px]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#083c77]/45 to-transparent"
                      />
                      <div className="relative aspect-[16/10] overflow-hidden pt-2">
                        <img
                          src={photo.url}
                          alt={photo.title}
                          loading="lazy"
                          className="h-full w-full object-contain object-bottom drop-shadow-[0_10px_18px_rgba(4,32,68,0.5)] transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="lg:col-span-5">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Building2 className="h-5 w-5 text-brand" />
                  Fasilitas Lembaga
                </CardTitle>
                <CardDescription>
                  Sarana penunjang untuk mendukung kenyamanan dan efektivitas belajar.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                  {fasilitas.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2.5 rounded-lg border bg-background px-3 py-2 text-sm font-medium text-foreground"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-brand" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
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
