# Open Sky, bukan Warm studio

Status: accepted; di-amendemen sebagian oleh [ADR-0004](0004-hero-reframe.md)

Menggantikan [ADR-0002](0002-warm-studio-hero.md).

Di-amendemen oleh [ADR-0004](0004-hero-reframe.md): Section Rail dihapus dan
type system diganti. Dunia Open Sky dan paletnya tetap.

## Konteks

Warm studio dibangun di atas kertas sage yang hampir putih, aksen lime yang
terang, dan potret penuh warna Matthew. Matthew tidak nyaman memajang fotonya
sendiri, halaman terasa terlalu terang, dan rencana sembilan section menjanjikan
lebih banyak daripada isi yang tersedia. Referensi yang ia pilih bergerak ke
arah lain: langit biru yang tenang, bidang ilustrasi, karakter yang sedang
bekerja, dan permukaan cream yang hangat.

Ilustrasi baru sudah ada: Matthew berbaring di bukit rumput dengan laptop, di
bawah langit biru. Itu karakter yang ia ingin pakai sebagai penggantinya di
halaman.

## Keputusan

Dunia visual diganti dengan **Open Sky**:

- Kertas cream `#F4E9D6`, tinta `#221E18`, muted `#6B5F4E`, ochre `#C9A25E`,
  olive `#7E7A52`, dusk `#1E3A47`, rail `#EADCC4`, deep sky `#2F6278`.
- Bricolage Grotesque untuk display, Onest untuk body dan UI, Fraunces Italic
  untuk kalimat pendukung. Lime, lilac, electric blue, sage, tombol timbul, dan
  bayangan di konten dihentikan.
- Empat section: Hero, Work, About, Contact. Skills dan background masuk About;
  Certifications dan GitHub Contributions keluar dari scope pass ini.
- Karakter ilustrasi menggantikan Portrait di seluruh halaman. Foto tidak dikirim
  ke browser dan tidak ada lagi di content module.
- Hero memakai ilustrasi penuh di desktop, dengan scrim sewarna langit untuk
  kontras teks, dan rail cream di bawah gambar. Di mobile, teks duduk di panel
  deep sky, ilustrasi menjadi band 4:3, lalu rail ditumpuk.
- Tidak ada entrance animation, scroll choreography, kartu, atau tombol raised.
  Aksi berupa text link dengan target 44px.

Spec: GitHub issue #4.

## Considered Options

- **Mempertahankan Warm studio.** Ini menolak dua keluhan utama Matthew (foto dan
  kecerahan) dan membuat aset ilustrasi baru tidak terpakai.
- **Mencampur Warm studio dengan biru dan karakter.** Halaman akan punya dua
  bahasa visual: sage/lime/foto di satu sisi, langit/cream/ilustrasi di sisi
  lain. Ini hanya menunda penggantian.
- **Open Sky.** Dipilih karena menjawab foto, kecerahan, dan jumlah section
  sekaligus, memakai aset yang sudah ada, dan tetap memuat Work serta skills yang
  dibutuhkan recruiter.

## Consequences

- `public/portrait.jpg` dihapus dari bundle; `assets/my-profile-picture.jpeg`
  tetap menjadi sumber privat.
- Tiga project nyata (TechGadget, Wassist, Rentara) tampil dengan cover geometris
  authored, bukan screenshot palsu. Screenshot asli dapat menggantikan cover di
  pass berikutnya.
- Hero memakai satu ilustrasi 1376×768. Di layar 2x gambar akan sedikit soft;
  ini dicatat di DESIGN.md dan tidak diblok untuk pass ini.
- Teks kecil di atas ilustrasi wajib memakai scrim; tanpa scrim, horizon
  `#93C9C9` tidak lolos kontras.
- Satu font baru (Fraunces Italic) ditambahkan; tidak ada dependency baru dan
  tidak ada client component.
- DESIGN.md, PRODUCT.md, GLOSSARY.md, AGENTS.md, design metadata, dan surface
  brief ditulis ulang untuk Open Sky.
- Copy referensi tidak dipakai. Rail quote tetap opsional dan belum diisi.
