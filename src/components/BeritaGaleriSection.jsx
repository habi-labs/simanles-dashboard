import { useState } from 'react'
import { ArrowUpRight, Calendar, Image as ImageIcon } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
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
import { beritaList, galleryPhotos } from '@/data/siteData'

function GalleryCard({ photo, onOpen }) {
  const [failed, setFailed] = useState(false)

  return (
    <button
      type="button"
      onClick={() => onOpen(photo)}
      className="group overflow-hidden rounded-xl border bg-card text-left transition-all hover:border-brand/60 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-ring cursor-pointer"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
        {failed ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted-foreground">
            <ImageIcon className="h-7 w-7 opacity-60" />
            <span className="text-xs px-3 text-center">Dokumentasi LKP SSL</span>
          </div>
        ) : (
          <img
            src={photo.url}
            alt={photo.title}
            loading="lazy"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover object-[50%_22%] transition-transform duration-300 group-hover:scale-105"
          />
        )}
      </div>
      <div className="px-4 py-3">
        <p className="truncate text-sm font-medium text-foreground">{photo.title}</p>
      </div>
    </button>
  )
}

export function BeritaGaleriSection() {
  const [category, setCategory] = useState('Semua')
  const [activeArticle, setActiveArticle] = useState(null)
  const [activePhoto, setActivePhoto] = useState(null)

  const categories = ['Semua', 'Berita', 'Kegiatan', 'Pengumuman']
  const filteredBerita =
    category === 'Semua'
      ? beritaList
      : beritaList.filter((item) => item.category === category)

  return (
    <section id="berita" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <Reveal className="max-w-2xl">
        <Badge variant="brand">Informasi &amp; Dokumentasi</Badge>
        <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Berita, Kegiatan &amp; Galeri
        </h2>
        <p className="mt-2 text-muted-foreground">
          Kabar terbaru, pengumuman akademik, dan dokumentasi aktivitas belajar di
          LKP Sang Siroju Lillah.
        </p>
      </Reveal>

      <Tabs defaultValue="berita" className="mt-8">
        <TabsList>
          <TabsTrigger value="berita">Berita &amp; Pengumuman</TabsTrigger>
          <TabsTrigger value="galeri">Galeri Foto</TabsTrigger>
        </TabsList>

        <TabsContent value="berita">
          <div className="no-scrollbar mb-6 flex flex-nowrap gap-2 overflow-x-auto pb-1">
            {categories.map((cat) => (
              <Button
                key={cat}
                type="button"
                size="sm"
                className="shrink-0"
                variant={category === cat ? 'default' : 'outline'}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </Button>
            ))}
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredBerita.map((item, idx) => (
              <Reveal key={item.id} delay={(idx % 3) * 70}>
                <Card
                  className={`flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-brand/50 hover:shadow-md ${
                    item.featured ? 'border-brand/40' : ''
                  }`}
                >
                  {item.image && (
                    <div className="aspect-[16/10] w-full overflow-hidden bg-muted">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover object-[50%_25%] transition-transform duration-300 hover:scale-105"
                      />
                    </div>
                  )}
                  <CardHeader className="pb-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant={item.featured ? 'default' : 'brand'}>
                        {item.category}
                      </Badge>
                      <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Calendar className="h-3.5 w-3.5" />
                        {item.date}
                      </span>
                    </div>
                    <CardTitle className="mt-3 line-clamp-2 text-base leading-snug">
                      {item.title}
                    </CardTitle>
                    <CardDescription className="line-clamp-3">
                      {item.excerpt}
                    </CardDescription>
                  </CardHeader>
                  <CardFooter className="mt-auto pt-0">
                    <Button
                      type="button"
                      variant="link"
                      className="h-auto p-0 text-primary"
                      onClick={() => setActiveArticle(item)}
                    >
                      Baca selengkapnya
                      <ArrowUpRight className="h-4 w-4" />
                    </Button>
                  </CardFooter>
                </Card>
              </Reveal>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="galeri">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {galleryPhotos.map((photo) => (
              <GalleryCard key={photo.url} photo={photo} onOpen={setActivePhoto} />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      <Dialog
        open={Boolean(activeArticle)}
        onOpenChange={(open) => !open && setActiveArticle(null)}
      >
        <DialogContent className="max-w-xl">
          {activeArticle && (
            <>
              <DialogHeader>
                <div className="mb-2 flex items-center gap-2">
                  <Badge variant="brand">{activeArticle.category}</Badge>
                  <span className="text-xs text-muted-foreground">
                    {activeArticle.date}
                  </span>
                </div>
                <DialogTitle>{activeArticle.title}</DialogTitle>
                <DialogDescription className="sr-only">
                  Artikel lengkap dari LKP Sang Siroju Lillah
                </DialogDescription>
              </DialogHeader>
              {activeArticle.image && (
                <div className="overflow-hidden rounded-lg border bg-muted">
                  <img
                    src={activeArticle.image}
                    alt={activeArticle.title}
                    className="max-h-60 w-full object-cover"
                  />
                </div>
              )}
              <div className="space-y-3 text-sm leading-relaxed text-foreground/90">
                {activeArticle.content.map((p) => (
                  <p key={p.slice(0, 20)}>{p}</p>
                ))}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Dialog
        open={Boolean(activePhoto)}
        onOpenChange={(open) => !open && setActivePhoto(null)}
      >
        <DialogContent className="max-w-2xl">
          {activePhoto && (
            <>
              <DialogHeader>
                <DialogTitle>{activePhoto.title}</DialogTitle>
                <DialogDescription>
                  Dokumentasi kegiatan LKP Sang Siroju Lillah
                </DialogDescription>
              </DialogHeader>
              <div className="overflow-hidden rounded-lg border bg-muted">
                <img
                  src={activePhoto.url}
                  alt={activePhoto.title}
                  className="max-h-[65vh] w-full object-contain"
                />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
