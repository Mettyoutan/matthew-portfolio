# Hero poster: Archivo condensed, copy baru, scrim tipis

Status: accepted

Meng-amendemen [ADR-0004](0004-hero-reframe.md): type hero, copy, dan scrim.
Dunia Open Sky, palet, Section, dan Special Gothic untuk heading tetap.

## Konteks

Setelah halaman jadi, Matthew mengerjakan ulang Hero di FigCraft sebagai frame
terpisah. Perubahannya: headline jauh lebih besar dan condensed, copy baru,
whisper diganti warna yang lebih terang, dan scrim dibuat jauh lebih tipis agar
ilustrasi terbaca. Referensi type-nya Franklin Gothic Demi Cond, yang tidak
tersedia untuk web.

Frame itu juga memperlihatkan dua hal yang tidak boleh hilang: karakter dan
laptop tetap jadi fokus, dan blok teks tetap rata kiri pada 54rem seperti poster.

## Keputusan

- **Type hero.** Hero memakai Archivo variable 600 dengan width 78.5%, sebagai
  padanan terdekat Franklin Gothic Demi Cond. Ukuran 140/100 pada 1440 dan 64/46
  pada 390, tracking -0.031em. Special Gothic 700 tetap untuk heading Section,
  judul project, email, dan wordmark.
- **Copy.** Headline menjadi `look up.` / `stay curious.` — keputusan Matthew,
  menggantikan aturan ADR-0004 yang menolak copy referensi. Whisper tidak
  berubah.
- **Layout.** Desktop memakai padding atas 7.5rem dan bawah 8rem, jarak headline
  ke whisper 2.75rem, whisper ke aksi 1.5rem, dan slot whisper 3.75rem agar baris
  aksi tetap pada posisi Figma. Mobile memakai 24px dan 40px.
- **Scrim.** Top dusk 40%; kiri haze `#244655` 40% → sky 30% di tengah →
  transparan. Semua stop transparan memakai hue yang sama, bukan hitam.
  Whisper memakai `#B7C6C8`.
- **Konsekuensi kontras diterima.** Pada render 1440, cream di scrim baru berada
  di 2.3–4.1:1 dan whisper di 1.5–2.1:1. Matthew memilih komposisi ini setelah
  angka tersebut ditunjukkan. Semua teks di luar Hero tetap menargetkan AA.

## Considered Options

- **Franklin Gothic Demi Cond.** Tidak tersedia sebagai web font berlisensi di
  Google Fonts; self-host tidak punya berkas yang sah. Archivo 78.5% dipilih
  karena proporsi dan stroke-nya paling dekat.
- **Special Gothic 140.** Ditolak: terlalu lebar dan tidak memberi postur
  condensed yang diminta frame.
- **Scrim kuat seperti ADR-0004.** Ditolak: mengembalikan ilustrasi redup yang
  justru ingin dihindari. Kontras rendah dicatat sebagai keputusan pemilik.
- **Archivo untuk semua display.** Ditolak: heading Section sudah punya suara
  Special Gothic; menggantinya adalah scope baru.

## Consequences

- `Archivo` masuk lewat `next/font/google` dengan `axes: ["wdth"]` dan
  `weight: "variable"`; ini satu request font tambahan.
- Token baru: `--font-poster`, `--color-haze`, whisper `#B7C6C8`.
- `.hero-title` menyimpan ukuran, leading, tracking, dan width axis; `.whisper`
  tetap satu-satunya pemakai Caveat.
- Hero desktop tidak lagi memenuhi AA untuk teks kecil dan whisper. Ini
  terdokumentasi di PRODUCT dan DESIGN; jangan menurunkan scrim lagi tanpa
  keputusan baru.
- Frame FigCraft Desktop — 1440, Mobile — 390, dan frame Hero mandiri disamakan
  dengan keputusan ini.
- Hero sekarang berakhir tepat di batas viewport; Work tidak lagi naik 16px
  menimpa ilustrasi. Ini mengoreksi Work seam dari ADR-0004.
