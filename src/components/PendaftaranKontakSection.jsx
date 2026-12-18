import { useEffect, useState } from 'react'
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Textarea } from '@/components/ui/textarea'
import { Reveal } from '@/components/Reveal'
import { cabangList, kursusOptions, siteInfo } from '@/data/siteData'

const initialForm = {
  email: '',
  namaLengkap: '',
  nik: '',
  nisn: '',
  ttl: '',
  alamat: '',
  namaIbu: '',
  telepon: '',
  kursus: 'SD',
  pesan: '',
}

export function PendaftaranKontakSection({ selectedProgram }) {
  const [form, setForm] = useState(initialForm)
  const [submittedData, setSubmittedData] = useState(null)

  useEffect(() => {
    if (selectedProgram && kursusOptions.includes(selectedProgram)) {
      setForm((prev) => ({ ...prev, kursus: selectedProgram }))
    }
  }, [selectedProgram])

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSubmittedData({ ...form })
  }

  function buildWhatsAppUrl(data) {
    const lines = [
      'Halo LKP Sang Siroju Lillah, saya ingin mendaftar siswa baru:',
      `Nama Lengkap: ${data.namaLengkap}`,
      `Email: ${data.email}`,
      `NIK: ${data.nik || '-'}`,
      `NISN: ${data.nisn || '-'}`,
      `Tempat/Tgl Lahir: ${data.ttl}`,
      `Alamat: ${data.alamat}`,
      `Nama Ibu Kandung: ${data.namaIbu}`,
      `No. Telepon: ${data.telepon}`,
      `Kursus/Jenjang: ${data.kursus}`,
      `Pesan Tambahan: ${data.pesan || '-'}`,
    ]
    return `https://wa.me/${siteInfo.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`
  }

  return (
    <>
      <section
        id="pendaftaran"
        className="border-t bg-card py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal className="max-w-2xl">
            <Badge variant="brand">Pendaftaran Siswa</Badge>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Formulir Pendaftaran Siswa Baru
            </h2>
            <p className="mt-2 text-muted-foreground">
              Lengkapi data calon siswa di bawah ini. Setelah dikirim, ringkasan
              pendaftaran dapat langsung diteruskan ke WhatsApp resmi LKP SSL.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-start">
            <Reveal variant="left" className="lg:col-span-7">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Data Calon Peserta Didik</CardTitle>
                  <CardDescription>
                    Kami tunggu kedatangan kalian di {siteInfo.name}.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="namaLengkap">Nama Lengkap *</Label>
                    <Input
                      id="namaLengkap"
                      name="namaLengkap"
                      required
                      placeholder="Contoh: Ahmad Fauzan"
                      value={form.namaLengkap}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="email">Alamat Email *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="nama@email.com"
                      value={form.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="nik">NIK</Label>
                    <Input
                      id="nik"
                      name="nik"
                      inputMode="numeric"
                      placeholder="16 digit NIK"
                      value={form.nik}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="nisn">NISN</Label>
                    <Input
                      id="nisn"
                      name="nisn"
                      inputMode="numeric"
                      placeholder="10 digit NISN"
                      value={form.nisn}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="ttl">Tempat, Tanggal Lahir *</Label>
                    <Input
                      id="ttl"
                      name="ttl"
                      required
                      placeholder="Sidoarjo, 12 Mei 2015"
                      value={form.ttl}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="namaIbu">Nama Ibu Kandung *</Label>
                    <Input
                      id="namaIbu"
                      name="namaIbu"
                      required
                      placeholder="Nama lengkap ibu"
                      value={form.namaIbu}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="telepon">Nomor Telepon / WA *</Label>
                    <Input
                      id="telepon"
                      name="telepon"
                      type="tel"
                      required
                      placeholder="08xx-xxxx-xxxx"
                      value={form.telepon}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="kursus">Kursus / Jenjang *</Label>
                    <select
                      id="kursus"
                      name="kursus"
                      required
                      value={form.kursus}
                      onChange={handleChange}
                      className="flex h-10 w-full rounded-lg border border-input bg-card px-3 py-2 text-sm text-foreground shadow-2xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-brand"
                    >
                      {kursusOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="alamat">Alamat Lengkap *</Label>
                  <Textarea
                    id="alamat"
                    name="alamat"
                    required
                    rows={2}
                    placeholder="Jalan, RT/RW, Desa, Kecamatan"
                    value={form.alamat}
                    onChange={handleChange}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="pesan">Pesan Tambahan</Label>
                  <Textarea
                    id="pesan"
                    name="pesan"
                    rows={2}
                    placeholder="Pilihan cabang atau jadwal yang diinginkan (opsional)"
                    value={form.pesan}
                    onChange={handleChange}
                  />
                </div>

                    <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                      <Button
                        type="submit"
                        size="lg"
                        className="w-full sm:w-auto sm:flex-1"
                      >
                        <Send className="h-4 w-4" />
                        Kirim Pendaftaran
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="lg"
                        className="w-full sm:w-auto"
                        onClick={() => setForm(initialForm)}
                      >
                        Reset
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </Reveal>

            <Reveal variant="right" delay={120} className="lg:col-span-5">
              <Card className="overflow-hidden">
                <div className="aspect-[16/10] w-full overflow-hidden bg-muted">
                  <img
                    src={siteInfo.kontakPhoto}
                    alt={`Lokasi ${siteInfo.name}`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-lg">Informasi Kontak</CardTitle>
                  <CardDescription>
                    Hubungi admin kami untuk informasi jadwal, biaya, dan cabang terdekat.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    <div>
                      <p className="font-medium text-foreground">Alamat Utama</p>
                      <p className="mt-0.5 text-muted-foreground leading-relaxed">
                        {siteInfo.address}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    <div>
                      <p className="font-medium text-foreground">Telepon / WhatsApp</p>
                      <a
                        href={siteInfo.phoneHref}
                        className="text-primary hover:underline"
                      >
                        {siteInfo.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    <div>
                      <p className="font-medium text-foreground">Email</p>
                      <a
                        href={siteInfo.emailHref}
                        className="text-primary hover:underline"
                      >
                        {siteInfo.email}
                      </a>
                    </div>
                  </div>

                  <Separator />

                  <Button asChild variant="brand" size="lg" className="w-full font-semibold">
                    <a
                      href={siteInfo.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Hubungi via WhatsApp
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </Reveal>
          </div>
        </div>
      </section>

      <section
        id="kontak"
        className="border-t bg-background py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <Badge variant="brand">Lokasi &amp; Cabang</Badge>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Peta Lokasi &amp; {cabangList.length} Cabang LKP SSL
              </h2>
              <p className="mt-2 text-muted-foreground">
                Kunjungi cabang terdekat kami di wilayah Krian, Balongbendo,
                Prambon, dan sekitarnya di Kabupaten Sidoarjo.
              </p>
            </div>
            <Button asChild variant="outline" size="sm" className="w-fit shrink-0">
              <a
                href={siteInfo.mapsUrl}
                target="_blank"
                rel="noreferrer"
              >
                Buka di Google Maps
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          </Reveal>

          <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-start">
            <Reveal variant="left" className="grid gap-3 sm:grid-cols-2 lg:col-span-5">
              {cabangList.map((cabang, idx) => (
                <Card
                  key={cabang.name}
                  className={`transition-all duration-300 hover:border-brand/50 hover:shadow-sm ${
                    idx === cabangList.length - 1 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <CardContent className="flex items-start gap-3 p-3.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-secondary text-xs font-bold text-primary">
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-primary">
                        {cabang.name}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                        {cabang.address}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </Reveal>

            <Reveal variant="right" delay={120} className="lg:col-span-7">
              <Card className="overflow-hidden border-primary/15">
                <CardHeader className="flex flex-row items-center justify-between gap-2 border-b px-5 py-3.5">
                  <CardTitle className="flex items-center gap-2 text-sm sm:text-base">
                    <MapPin className="h-4 w-4 shrink-0 text-brand" />
                    LBB SSL Ponokawan, Krian
                  </CardTitle>
                  <Badge variant="secondary" className="shrink-0">
                    Lokasi Utama
                  </Badge>
                </CardHeader>
                <CardContent className="p-0">
                  <iframe
                    title="Peta Lokasi LBB SSL Ponokawan, Krian"
                    src={siteInfo.mapsEmbedUrl}
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-[340px] w-full border-0 sm:h-[360px]"
                  />
                </CardContent>
              </Card>
            </Reveal>
          </div>
        </div>
      </section>

      <Dialog
          open={Boolean(submittedData)}
          onOpenChange={(open) => !open && setSubmittedData(null)}
        >
          <DialogContent>
            {submittedData && (
              <>
                <DialogHeader>
                  <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <DialogTitle>Data Pendaftaran Siap Dikirim</DialogTitle>
                  <DialogDescription>
                    Terima kasih, {submittedData.namaLengkap}. Lanjutkan pengiriman
                    formulir ke WhatsApp resmi LKP Sang Siroju Lillah agar segera
                    diproses admin.
                  </DialogDescription>
                </DialogHeader>

                <div className="rounded-lg border bg-background p-4 text-sm space-y-1.5">
                  <p>
                    <span className="text-muted-foreground">Program:</span>{' '}
                    <span className="font-semibold text-primary">
                      {submittedData.kursus}
                    </span>
                  </p>
                  <p>
                    <span className="text-muted-foreground">Telepon:</span>{' '}
                    {submittedData.telepon}
                  </p>
                  <p>
                    <span className="text-muted-foreground">Email:</span>{' '}
                    {submittedData.email}
                  </p>
                </div>

                <div className="flex flex-col gap-2 sm:flex-row">
                  <Button asChild className="w-full sm:w-auto sm:flex-1">
                    <a
                      href={buildWhatsAppUrl(submittedData)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Kirim ke WhatsApp Admin
                    </a>
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full sm:w-auto"
                    onClick={() => setSubmittedData(null)}
                  >
                    Tutup
                  </Button>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
    </>
  )
}
