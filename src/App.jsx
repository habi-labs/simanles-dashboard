import { useState } from 'react'
import { Navbar } from '@/components/Navbar'
import { Hero } from '@/components/Hero'
import { KeunggulanSection } from '@/components/KeunggulanSection'
import { ProgramSection } from '@/components/ProgramSection'
import { TentangSection } from '@/components/TentangSection'
import { PrestasiSection } from '@/components/PrestasiSection'
import { BeritaGaleriSection } from '@/components/BeritaGaleriSection'
import { PendaftaranKontakSection } from '@/components/PendaftaranKontakSection'
import { Footer } from '@/components/Footer'
si
export default function App() {
  const [selectedProgram, setSelectedProgram] = useState('')

  function handleSelectProgram(registerValue) {
    setSelectedProgram(registerValue)
    const el = document.getElementById('pendaftaran')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <KeunggulanSection />
        <ProgramSection onSelectProgram={handleSelectProgram} />
        <TentangSection />
        <PrestasiSection />
        <BeritaGaleriSection />
        <PendaftaranKontakSection selectedProgram={selectedProgram} />
      </main>
      <Footer />
    </div>
  )
}
