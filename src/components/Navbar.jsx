import { useEffect, useState } from 'react'
import { GraduationCap, LogIn, Menu, X } from 'lucide-react'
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
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileOpen])

  return (
    <>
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
            <a href={siteInfo.loginUrl} target="_blank" rel="noreferrer">
              <LogIn className="h-4 w-4" />
              Login
            </a>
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

        <div aria-hidden="true" className="h-[2px] w-full bg-transparent">
          <div
            className="h-full bg-gradient-to-r from-primary via-brand to-sky-400 transition-[width] duration-100 ease-out"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </header>

      {/* Mobile slide-in drawer from the right */}
      <div
        aria-hidden={!mobileOpen}
        onClick={() => setMobileOpen(false)}
        className={`fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-[2px] transition-opacity duration-300 lg:hidden ${
          mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />
      <aside
        aria-label="Navigasi mobile"
        aria-hidden={!mobileOpen}
        className={`fixed inset-y-0 right-0 z-50 flex w-72 max-w-[82vw] flex-col border-l bg-card shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
          mobileOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b px-4">
          <span className="text-sm font-bold text-primary">Menu</span>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setMobileOpen(false)}
            aria-label="Tutup menu"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        <nav className="flex flex-1 flex-col gap-1 overflow-y-auto p-4">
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
        </nav>

        <div className="border-t p-4">
          <Button asChild className="w-full">
            <a
              href={siteInfo.loginUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMobileOpen(false)}
            >
              <LogIn className="h-4 w-4" />
              Login Portal
            </a>
          </Button>
        </div>
      </aside>
    </>
  )
}
