# Hero follow-up: ink whisper and text-decoration exits

Status: accepted

Meng-amendemen [ADR-0005](0005-hero-poster.md): warna whisper, rhythm hero
desktop, dan underline aksi. Dunia Open Sky, palet, Section, dan type hero tetap.

## Konteks

Matthew mengubah frame Desktop — 1440 di FigCraft setelah pass ADR-0005:

- Whisper dipindah dari teal `#B7C6C8` ke ink gelap 65%, di-set pada kotak
  378px sehingga menjadi dua baris dengan baris kedua dimulai oleh em dash.
- Leading headline desktop naik dari 100 ke 110 pada 140px.
- Jarak headline → whisper menjadi 32px dan whisper → aksi 50px.
- Underline aksi tidak lagi berupa rectangle terpisah: ia menjadi
  `text-decoration` pada label saja, ochre solid, offset 3px, thickness 1px.

Frame Mobile — 390 tidak berubah: whisper tetap teal 24px dan rhythm lama.

## Keputusan

- **Whisper.** Pertahankan Caveat 24px (frame memakai Lucida Handwriting 18px,
  yang tidak tersedia sebagai web font berlisensi). Di desktop warnanya menjadi
  `color-mix(Field Ink 65%)`, measure 18.5rem supaya pecah baris sama dengan
  frame, dan tetap memakai slot 60px. Mobile tidak berubah.
- **Headline.** Leading desktop menjadi 0.786 (110/140); mobile tetap 0.714.
- **Rhythm desktop.** Headline → whisper 32px; whisper → aksi 48px (frame 50px,
  dibulatkan ke skala spacing).
- **Aksi.** Underline pindah dari anchor ke `<span>` label: ochre solid, 1px,
  offset 3px. Panah dan gap tidak ikut bergaris. Hover tetap menjadi
  currentColor dengan transisi 150ms.
- **Scope.** Perubahan hanya berlaku dari 1024px. Frame Mobile yang tidak
  diubah tetap menjadi acuan di bawah breakpoint itu.

## Konsekuensi

- Kontras whisper desktop naik dari 1.5–2.1:1 ke sekitar 3.2:1 pada sampel
  scrim; ini menyentuh ambang AA large text. Pemilik memilih komposisi ini.
- `--container-whisper` (18.5rem) menjadi token baru; `--color-whisper` tetap
  dipakai di mobile.
- Underline label-only berlaku juga untuk link project di Work karena keduanya
  memakai `.text-link`.
- DESIGN.md dan PRODUCT.md diperbarui; tidak ada dependency baru.
