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

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  return (
    <>
      <header className="sticky top-2.5 z-40 mx-3 mt-2.5 max-w-6xl rounded-2xl border border-t-[3px] border-t-brand bg-card/95 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-card/85 sm:top-3 sm:mx-6 sm:mt-3 xl:mx-auto">
        <div className="flex h-15 items-center justify-between gap-4 px-4 sm:h-16 sm:px-5">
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

        <div className="relative lg:hidden">
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="rounded-xl bg-muted/70 border-border/70"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>

          {/* Compact origin-aware popup menu */}
          <nav
            aria-label="Navigasi mobile"
            aria-hidden={!mobileOpen}
            className={`absolute right-0 top-[calc(100%+0.5rem)] z-50 w-48 origin-top-right rounded-2xl border border-border/80 bg-card p-1.5 shadow-[0_12px_32px_-6px_rgba(0,0,0,0.14),0_4px_12px_-4px_rgba(0,0,0,0.06)] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              mobileOpen
                ? 'pointer-events-auto scale-100 opacity-100'
                : 'pointer-events-none scale-90 opacity-0'
            }`}
          >
            <div className="flex flex-col">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3.5 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-muted active:bg-muted"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        </div>
      </div>

        <div aria-hidden="true" className="h-[2px] w-full overflow-hidden rounded-b-2xl bg-transparent">
          <div
            className="h-full bg-gradient-to-r from-primary via-brand to-sky-400 transition-[width] duration-100 ease-out"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </header>

      {/* Transparent click-outside overlay */}
      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-30 bg-transparent lg:hidden"
        />
      )}
    </>
  )
}
