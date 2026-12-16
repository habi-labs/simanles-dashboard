import { useEffect, useState } from 'react'
import { GraduationCap, Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { siteInfo } from '@/data/siteData'

const navLinks = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Keunggulan', href: '#keunggulan' },
  { label: 'Program', href: '#program' },
  { label: 'Tentang Kami', href: '#tentang' },
  { label: 'Prestasi', href: '#prestasi' },
  { label: 'Berita', href: '#berita' },
  { label: 'Kontak', href: '#kontak' },
]

export function BrandLogo({ className = '' }) {
  const [imgFailed, setImgFailed] = useState(false)

  if (imgFailed) {
    return (
      <div
        className={`flex h-10 w-10 items-center justify-center rounded-lg ssl-gradient text-white shadow-xs ${className}`}
      >
        <GraduationCap className="h-5 w-5" />
      </div>
    )
  }

  return (
    <img
      src={siteInfo.logoUrl}
      alt={`Logo ${siteInfo.name}`}
      onError={() => setImgFailed(true)}
      className={`h-9 w-auto max-w-[230px] shrink-0 object-contain sm:h-10 sm:max-w-[260px] ${className}`}
    />
  )
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    function handleScroll() {
      const scrollTop = window.scrollY
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className="sticky top-0 z-40 w-full border-b border-t-[3px] border-t-brand bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#beranda" className="flex items-center shrink-0" aria-label={siteInfo.name}>
          <BrandLogo />
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigasi utama">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <a href="#pendaftaran">Daftar Siswa</a>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="lg:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t bg-card px-4 pb-4 pt-2 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Navigasi mobile">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary hover:text-primary"
              >
                {link.label}
              </a>
            ))}
            <Button asChild className="mt-2 w-full">
              <a href="#pendaftaran" onClick={() => setMobileOpen(false)}>
                Daftar Siswa Sekarang
              </a>
            </Button>
          </nav>
        </div>
      )}

      <div aria-hidden="true" className="h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-primary via-brand to-sky-400 transition-[width] duration-100 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </header>
  )
}
