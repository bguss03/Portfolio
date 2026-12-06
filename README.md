# Personal Portfolio — Ananda Bagus Shevchenko

Website portofolio pribadi milik **Ananda Bagus Shevchenko** — *Front-End Developer* & *Full-Stack Enthusiast*, mahasiswa Universitas Semarang dengan latar belakang Rekayasa Perangkat Lunak. Aplikasi web ini menampilkan profil diri, daftar keahlian dan *tools*, galeri proyek, sertifikat, akses unduh resume, serta halaman kontak.

![React](https://img.shields.io/badge/React-19.1.0-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7.0-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![DaisyUI](https://img.shields.io/badge/DaisyUI-5.0-5A0EF8?style=flat-square&logo=daisyui&logoColor=white)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

---

## Fitur Utama

- **Dark & Light Mode**: Tombol pengubah tema di navbar dengan deteksi otomatis preferensi sistem (`prefers-color-scheme`) dan penyimpanan status tema di `localStorage`.
- **Navigasi Responsif & Animasi**: Navbar tetap (*fixed*) dengan efek *backdrop blur*, menu mobile layar penuh, serta tombol *hamburger* beranimasi menggunakan Framer Motion.
- **Hero Section**: Animasi teks mengetik (`TextType` berbasis GSAP) serta tombol akses langsung ke file Resume PDF (`Get Resume`).
- **Profil & Keahlian (`About`, `Tools` & `Skills`)**: Menampilkan ringkasan latar belakang serta daftar *tools*, bahasa pemrograman, *framework*, *library*, dan *database* yang digunakan.
- **Galeri Proyek & Sertifikat Interaktif**:
  - Menampilkan proyek unggulan di halaman utama dan daftar lengkap seluruh proyek pada rute `/project`.
  - Modal pratinjau detail untuk setiap proyek (lengkap dengan tautan situs/repositori jika tersedia) dan sertifikat pada bagian **Certificate**.
- **Halaman Kontak & 404**:
  - Halaman formulir kontak (`/contact`) — *catatan: integrasi pengiriman pesan ke backend/layanan email masih dalam tahap pengembangan*.
  - Halaman `404 Not Found` untuk menangani rute yang tidak ditemukan, disertai komponen `ScrollToTop` otomatis saat berpindah halaman.
- **Animasi Scroll**: Efek transisi elemen saat menggulir halaman menggunakan **AOS (Animate On Scroll)**.

---

## Teknologi yang Digunakan

| Kategori | Teknologi |
| :--- | :--- |
| **Core** | React 19, TypeScript 5.8, Vite 7 |
| **Routing** | React Router DOM v7 |
| **Styling & UI** | Tailwind CSS v4 (`@tailwindcss/vite`), DaisyUI v5, Material Tailwind |
| **Ikon** | Remix Icon, Heroicons, React Icons (`react-icons`, `@react-icons/all-files`) |
| **Animasi** | AOS (Animate On Scroll), Framer Motion, GSAP |
| **Linting** | ESLint 9, TypeScript ESLint, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh` |
| **Deployment** | Vercel (`vercel.json` SPA rewrites) |

---

## Struktur Proyek

```text
Portfolio/
├── public/                     # Aset statis publik
├── src/
│   ├── assets/
│   │   ├── AnimatedContent/    # Komponen animasi konten
│   │   ├── ScrollReveal/       # Komponen animasi scroll reveal
│   │   ├── ShinyText/          # Komponen efek teks berkilau
│   │   ├── TextType/           # Komponen efek mengetik berbasis GSAP
│   │   ├── file/               # Dokumen PDF (Resume, CV, Sertifikat)
│   │   └── images/             # Gambar proyek, ikon skill/tools, foto, dan sertifikat
│   ├── Components/
│   │   ├── Layout/             # Komponen layout & section halaman utama
│   │   │   ├── Navbar.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── Tentang.tsx
│   │   │   ├── Toolss.tsx
│   │   │   ├── Projek.tsx
│   │   │   ├── Sertifikat.tsx
│   │   │   └── Footer.tsx
│   │   ├── Pages/              # Halaman rute aplikasi
│   │   │   ├── ProjectAll.tsx
│   │   │   ├── Contact.tsx
│   │   │   └── NotFound.tsx
│   │   └── ScrollToTop.tsx     # Reset posisi scroll saat berpindah rute
│   ├── App.tsx                 # Definisi rute dan inisialisasi AOS
│   ├── data.ts                 # Data terpusat (Tools, listSkill, Project, Certificate)
│   ├── index.css               # Konfigurasi gaya global & Tailwind CSS
│   └── main.tsx                # Entry point React & BrowserRouter
├── eslint.config.js            # Konfigurasi ESLint
├── index.html                  # Template HTML utama
├── package.json                # Daftar dependensi dan skrip npm
├── vercel.json                 # Konfigurasi rewrite SPA untuk Vercel
└── vite.config.ts              # Konfigurasi Vite dan plugin Tailwind CSS
```

---

## Memulai (Getting Started)

### Prasyarat

- **Node.js** (disarankan versi 18 atau lebih baru)
- **npm** (terpasang bersama Node.js)

### Instalasi & Menjalankan Secara Lokal

1. **Clone repositori ini:**
   ```bash
   git clone https://github.com/bguss03/Portfolio.git
   cd Portfolio
   ```

2. **Pasang seluruh dependensi:**
   ```bash
   npm install
   ```

3. **Jalankan server pengembangan:**
   ```bash
   npm run dev
   ```

4. Buka browser dan akses URL lokal yang ditampilkan di terminal (umumnya `http://localhost:5173`).

---

## Skrip yang Tersedia

| Perintah | Deskripsi |
| :--- | :--- |
| `npm run dev` | Menjalankan server pengembangan lokal menggunakan Vite. |
| `npm run build` | Menjalankan pengecekan tipe TypeScript (`tsc -b`) dan mem-build aplikasi untuk produksi (`vite build`). |
| `npm run preview` | Menjalankan pratinjau lokal dari hasil build produksi di folder `dist/`. |
| `npm run lint` | Memeriksa seluruh kode proyek menggunakan ESLint. |

---

## Kustomisasi Konten

Sebagian besar konten portofolio dikelola secara terpusat sehingga mudah diperbarui:

- **Proyek, Keahlian, Tools & Sertifikat**: Edit file `src/data.ts` untuk menambah, mengubah, atau menyembunyikan item pada array `Tools`, `listSkill`, `Project`, dan `Certificate`.
- **Resume / CV PDF**: Ganti atau tambahkan file PDF pada folder `src/assets/file/`, lalu sesuaikan import-nya di `src/Components/Layout/Hero.tsx`.
- **Aset Gambar**: Simpan gambar proyek, logo teknologi, atau sertifikat di `src/assets/images/` dan impor di `src/data.ts`.

---

## Deployment

Proyek ini sudah siap untuk di-deploy ke **Vercel**. File `vercel.json` telah dikonfigurasi dengan aturan *rewrite* SPA:

```json
{
  "rewrites": [
    {
      "source": "/((?!api/|.*\\..*).*)",
      "destination": "/index.html"
    }
  ]
}
```

Konfigurasi ini memastikan navigasi langsung atau *refresh* pada rute *client-side* seperti `/project` dan `/contact` tetap diarahkan ke `index.html` tanpa menghasilkan error 404 dari server.

---

## Kontak & Author

**Ananda Bagus Shevchenko**

- **GitHub**: [github.com/bguss03](https://github.com/bguss03)
- **LinkedIn**: [Ananda Bagus Shevchenko](https://www.linkedin.com/in/ananda-bagus-shevchenko-5b392a301/)
- **Email**: [anandabagus601@gmail.com](mailto:anandabagus601@gmail.com)
