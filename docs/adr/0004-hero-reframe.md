# Hero tanpa Section Rail, dengan Special Gothic

Status: accepted

Menggantikan sebagian [ADR-0003](0003-open-sky.md): Section Rail dan type system.
Dunia Open Sky, palet, dan empat Section tetap.

## Konteks

ADR-0003 memilih Open Sky dengan Bricolage Grotesque, Onest, Fraunces Italic,
dan Section Rail cream di bawah Hero. Setelah halaman jadi, rail itu mengulang
tiga tautan yang sudah ada di header: Work, About, Contact. Di halaman referensi,
rail bekerja karena isinya destinasi konten yang tidak muncul di tempat lain
(Journal, Places, Moments); di halaman ini isinya hanya indeks navigasi, jadi ia
menunda Work tanpa menambah pilihan.

Referensi yang dipilih Matthew bergerak lebih jauh: headline grotesque yang
tebal dan rapat, satu baris handwriting di bawahnya, aksi micro-caps, lalu work
langsung setelah hero. Prototype tiga family memilih Special Gothic; weight 400
terlalu ringan di ukuran display, 700 cocok. Studi warna memilih teal pucat
`#A9C1C3` untuk whisper, karena teal gelap referensi hilang di scrim gelap.
Studi spacing memilih blok yang naik sedikit dengan jarak 24px ke whisper dan
48px ke aksi.

## Keputusan

- **Section Rail dihapus.** Tidak ada indeks cream di antara Hero dan Work.
  Komponen, data, ikon, label, dan istilah glossary-nya ikut dihapus.
- **Work menjadi transisi.** Section Work naik 16px di atas ilustrasi dengan
  radius atas 24px dan `bg-paper`; heading Work adalah hal pertama setelah seam.
- **Type system baru.** Special Gothic 700 untuk display, Inter untuk body/UI,
  Caveat untuk satu whisper. Bricolage, Onest, dan Fraunces keluar.
- **Whisper.** Satu kalimat `full-stack developer in the making — sketch to
  production.` di Caveat 24px, warna `#A9C1C3`, maksimum 32rem, 24px di bawah
  headline dan 48px di atas aksi pada desktop.
- **Hero.** Headline dua baris eksplisit, blok maksimum 54rem, padding desktop
  7.5rem atas / 6rem bawah, aksi 12px uppercase dengan panah.
- **Nav tetap.** Wordmark kiri, Work/About/Contact kanan. Referensi tidak punya
  wordmark, tetapi portfolio ini membutuhkan nama; tiga tautan tidak bisa
  dipecah 2 + mark + 2.
- **Special Gothic loader.** `adjustFontFallback: false` dan `fallback:
  ["Arial"]`, karena Next 16.4.6 belum punya metrik fallback untuk font ini.

## Considered Options

- **Mempertahankan Section Rail.** Ditolak: isinya menduplikasi nav, dan
  halaman menjadi lebih lambat sampai Work.
- **Mengisi rail dengan konten nyata.** Ditolak: belum ada Journal/Notes; membuat
  satu Section baru hanya untuk membenarkan rail adalah scope baru.
- **Hapus rail, pertahankan Bricolage/Onest.** Ditolak: Matthew memilih suara
  display dari referensi; Special Gothic 700 memberi ketebalan yang tidak
  dimiliki Bricolage di hero ini.
- **Special Gothic untuk body juga.** Ditolak: ini display face; body 17px dan
  paragraf About akan jelek. Inter tetap body/UI.
- **Warna whisper literal `#2F5A6B`.** Ditolak: di scrim gelap separuh kalimat
  tidak terbaca. `#A9C1C3` mempertahankan hue dan desaturasi referensi dengan
  nilai yang bisa dibaca di background kita.

## Consequences

- `src/components/section-rail.tsx` dihapus; `rail`, `RailItem`, `RailQuote`,
  `labels.explore`, `accessibility.sectionIndexLabel`, `RailIcon`, `WorkIcon`,
  dan `AboutIcon` ikut keluar.
- Hero dan Work berubah; tetap empat Section. Tidak ada dependency baru.
- `adjustFontFallback: false` menghilangkan warning Next; fallback memakai Arial
  tanpa size-adjust. Jika nanti butuh fallback yang teradjust, pindah ke
  `next/font/local`.
- Whisper 24px mengukur 3.55:1 di langit mobile (AA large text); di ujung paling
  terang scrim desktop turun di bawah 3:1. Ini diterima sebagai suara rendah
  kontras dari referensi; cek ulang kalau copy bertambah atau blok bergeser.
- `hero-field.webp` 2752×1536 dan `quality={90}` dari pass aset tetap dipakai;
  ADR ini tidak mengubah aset.
- GLOSSARY, DESIGN, dan PRODUCT diperbarui. Prototype `/prototype/type` dihapus
  setelah pass; verdict dan screenshot menjadi catatan, bukan route produksi.
