import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react'
import { BrandLogo } from '@/components/Navbar'
import { Separator } from '@/components/ui/separator'
import { siteInfo } from '@/data/siteData'

const footerLinks = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Keunggulan', href: '#keunggulan' },
  { label: 'Program Belajar', href: '#program' },
  { label: 'Tentang Kami', href: '#tentang' },
  { label: 'Prestasi', href: '#prestasi' },
  { label: 'Berita & Galeri', href: '#berita' },
  { label: 'Pendaftaran', href: '#pendaftaran' },
]

export function Footer() {
  return (
    <footer className="border-t-4 border-t-brand bg-brand-dark text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="inline-flex rounded-lg bg-white px-3 py-1.5 shadow-xs">
              <BrandLogo className="h-8 sm:h-9" />
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Lembaga pendidikan non-formal dan bimbingan belajar TK, SD, SMP, SMA,
              serta kursus Bahasa Inggris &amp; Administrasi Komputer di Krian dan
              Balongbendo, Sidoarjo.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {siteInfo.socials.map((soc) => (
                <a
                  key={soc.label}
                  href={soc.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-brand hover:text-white"
                >
                  {soc.label}
                  <ExternalLink className="h-3 w-3 opacity-70" />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-white">Navigasi</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-400 transition-colors hover:text-brand"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-white">Kontak Kami</h3>
            <ul className="mt-3 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                <span>{siteInfo.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-brand" />
                <a href={siteInfo.phoneHref} className="hover:text-white">
                  {siteInfo.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-brand" />
                <a href={siteInfo.emailHref} className="hover:text-white">
                  {siteInfo.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-slate-800" />

        <div className="flex flex-col items-center justify-between gap-2 text-xs text-slate-500 sm:flex-row">
          <p>Copyright © 2026 {siteInfo.name}. All Rights Reserved.</p>
          <p>Krian &amp; Balongbendo, Kabupaten Sidoarjo</p>
        </div>
      </div>
    </footer>
  )
}
