# Evolusi Open Sky ke Living Storybook interaktif

Status: accepted

Menetapkan evolusi arah visual dan interaktivitas portofolio dari Open Sky v1 statis (`docs/adr/0003-open-sky.md`, `0004`, `0006`, `0007`) menjadi pengalaman *Living Storybook × Interactive Engineering Showcase*, dengan tetap mempertahankan `Hero Field` dan video loop 15 detik (`docs/adr/0008-hero-field-loop.md`).

## Konteks

Pada implementasi Open Sky awal, area di bawah Hero terasa terlalu datar dan statis seperti baris resume polos: cover SVG wireframe tampak kosong, tipografi `Special Gothic` + `Inter` + `Caveat` terasa kaku dibanding kehangatan `assets/reference/calm-blue-hero.png`, batas panel langit Hero di mobile menyambung tajam ke ilustrasi, dan pengunjung tidak bisa merasakan cara kerja sistem backend/fullstack yang dibangun Matthew secara langsung.

Matthew memutuskan mengangkat batasan zero-JS/no-entrance-motion lama untuk membangun portofolio yang hangat, hidup, dan menunjukkan kualitas rekayasa secara interaktif tanpa mengorbankan keaslian fakta proyek maupun performa statis halaman.

## Keputusan

- **Lima keluarga font Google Fonts (SIL OFL, di-self-host via `next/font/google`):** `Archivo` (`wdth` variable, 80% stretch) untuk headline Hero, `Bricolage Grotesque` untuk heading Section dan `Wordmark`, `Onest` untuk body copy dan UI, `Courier Prime` untuk data/kode pada `Workflow Preview`, serta `La Belle Aurore` untuk `Whisper`. Ini menggantikan pasangan `Special Gothic` / `Inter` / `Caveat` (`ADR-0004` dan `ADR-0006` diperbarui).
- **Interaktivitas klien & pustaka `motion`:** Menambahkan dependensi `motion` yang dibungkus `<MotionConfig reducedMotion="user">` (`src/components/motion-provider.tsx`) sementara rute `/` tetap di-prerender statis (`○ /`).
  - **Work:** Tata letak asimetris 12 kolom (`Wassist` penuh di `paper-lifted`, `TechGadget` di `dusk`, `Rentara` di `olive-tint`), masing-masing dilengkapi `Workflow Preview` berdata sampel dan tombol `Inspect architecture` untuk membuka `Architecture Drawer`.
  - **About:** Jam Jakarta (`Asia/Jakarta`) langsung yang hydration-safe melalui `useEffect`, serta `Toolkit Index` interaktif yang menyorot proyek terkait di Work.
  - **Contact:** Panel `dusk` dengan aksi satu klik `Copy email` dan pengumuman `aria-live="polite"`.
- **Header dua lapis (`Hero` bar + `Floating Dock`):** Memisahkan bar `absolute` di atas langit Hero dari `Floating Dock` `fixed` (`max-w-2xl`) yang dianimasikan murni dengan `transform` dan `opacity` melalui `AnimatePresence`, dengan hysteresis berbasis posisi `#hero-title` (`<= 72px` masuk, `>= 132px` keluar; `aria-hidden` + `inert` pada bar Hero saat dock aktif).
- **Batas keaslian konten tetap:** Seluruh copy, proyek, dan data sampel `Workflow Preview` tersentralisasi di `src/content/site.ts`; tidak ada metrik, testimoni, atau klaim pemberi kerja buatan.

## Considered Options

- **Mempertahankan Open Sky v1 statis sepenuhnya.** Ditolak: section di bawah Hero terasa datar dan tidak memperlihatkan perilaku nyata dari proyek backend/webhook/domain-modeling yang dibangun.
- **Opsi B (Tactile Studio) atau Opsi C (Bold Editorial).** Ditolak: meninggalkan atau menggeser fokus dari `Hero Field` yang sudah disetujui Matthew.
- **Satu elemen header CSS `transition-all` yang me-morph dari lebar penuh ke kapsul `max-w-2xl`.** Ditolak setelah reproduksi di browser membuktikan CSS tidak bisa menginterpolasi `max-width: none <-> 672px` maupun `mx-auto`, memicu teleport horizontal `±512px` dalam 1 frame, snap `border`, serta menabrak `#hero-title` pada `scrollY > 100`.

## Consequences

- `package.json` menambahkan `motion`; komponen interaktif menggunakan `"use client"` sementara shell halaman (`src/app/page.tsx`) tetap me-render HTML statis lengkap.
- Perubahan istilah kanonik (`Floating Dock`, `Workflow Preview`, `Architecture Drawer`) dicatat di `GLOSSARY.md`.
- Cover SVG lama (`public/work/*.svg` dan field `Project.image` di `src/content/site.ts`) masih dipertahankan di disk sampai ada keputusan penghapusan terpisah.
