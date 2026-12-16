# LKP Sang Siroju Lillah — Website Resmi

Website profil & pendaftaran ulang untuk **LKP Sang Siroju Lillah (LBB SSL)**, lembaga pendidikan non-formal dan bimbingan belajar TK, SD, SMP, SMA serta kursus Bahasa Inggris dan Administrasi Komputer di Kabupaten Sidoarjo.

Dibangun ulang dengan antarmuka modern bergaya **shadcn/ui** menggunakan palet warna asli situs referensi (`#25adfb` sky blue & `#083c77` deep navy).

## Fitur Utama

- **Hero & Ringkasan Statistik**: tampilan split modern dengan penghitung angka animasi (`5–6 siswa/kelas`, `7 cabang`, `>90% kepuasan`, `3+ fasilitas gratis`).
- **Keunggulan & Metode Belajar**: kelas kecil, kegiatan intensif hari Minggu, gratis buku controlling, gratis buku membaca Jilid 1–3, gratis mengaji, dan kebersihan ruang belajar.
- **Program Pembelajaran**: filter tab (*Semua*, *Bimbel TK–SMA*, *Kursus & Intensif*), dialog detail materi, dan tombol daftar yang langsung memilih jenjang pada formulir pendaftaran.
- **Tentang Kami**:
  - *Profil & Fasilitas* dengan galeri foto transparan bertema sky blue.
  - *Visi & Misi*.
  - *Direktur & Cabang* dengan kartu profil pimpinan.
  - *Struktur Organisasi* dalam bentuk diagram **Tree** responsif.
- **Prestasi & Kepercayaan**: grid 3×2 capaian lembaga serta dokumentasi foto prestasi dengan lightbox.
- **Berita, Kegiatan & Galeri Foto**: filter kategori 1 baris (responsif & bisa digeser di mobile), modal pembaca artikel, dan lightbox foto.
- **Formulir Pendaftaran Siswa Baru**: terintegrasi langsung ke pesan WhatsApp admin (`0856-0601-0070`).
- **Lokasi & 7 Cabang + Google Maps**: peta interaktif **LBB SSL Ponokawan, Krian** beserta daftar cabang (Ponokawan, Karangpoh, Balongbendo, Watugolong, Prambon, Java Residence, Gondang).
- **Animasi Scroll & Mikro-interaksi**: scroll progress bar, *reveal on scroll* berbasis `IntersectionObserver`, *hover lift*, dan dukungan `prefers-reduced-motion`.

## Teknologi

- **React 19** + **Vite 6**
- **Tailwind CSS v4**
- **Radix UI** (`dialog`, `tabs`, `label`, `separator`, `slot`) + pola komponen **shadcn/ui**
- **Lucide React** (ikon)

## Palet Warna

| Peran | Hex |
| --- | --- |
| Brand Sky Blue | `#25adfb` |
| Primary Deep Navy | `#083c77` |
| Background | `#f5f5f5` |
| Card | `#ffffff` |
| Dark Footer | `#212529` |

## Struktur Folder

```text
├── public/
│   ├── favicon.png          # Icon web transparan LKP SSL
│   └── images/              # Aset foto lokal dari situs referensi
└── src/
    ├── components/
    │   ├── ui/              # Komponen dasar bergaya shadcn/ui
    │   ├── Navbar.jsx
    │   ├── Hero.jsx
    │   ├── KeunggulanSection.jsx
    │   ├── ProgramSection.jsx
    │   ├── TentangSection.jsx
    │   ├── PrestasiSection.jsx
    │   ├── BeritaGaleriSection.jsx
    │   ├── PendaftaranKontakSection.jsx
    │   ├── Footer.jsx
    │   └── Reveal.jsx
    ├── data/siteData.js     # Seluruh konten & daftar cabang
    ├── lib/utils.js         # Helper className (cn)
    ├── App.jsx
    ├── index.css            # Design tokens & animasi
    └── main.jsx
```

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Build produksi:

```bash
npm run build
npm run preview
```

## Catatan

- Alamat untuk 3 cabang tambahan (**Prambon**, **Java Residence**, **Gondang**) masih menggunakan alamat sementara di `src/data/siteData.js` dan dapat langsung diperbarui saat alamat resmi tersedia.
- Formulir pendaftaran meneruskan ringkasan data ke WhatsApp admin (belum terhubung ke backend/database).
