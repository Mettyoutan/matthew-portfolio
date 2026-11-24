# Toolkit Index di About, bukan Section Rail

Status: accepted

Menjelaskan penggunaan ulang grammar rail di dalam About. Tidak mengubah
keputusan [ADR-0004](0004-hero-reframe.md) yang menghapus Section Rail dari
bawah Hero.

## Konteks

About adalah Section yang paling lemah setelah Open Sky. Bio-nya dibuka dengan
stack ("build full-stack systems in TypeScript and Java"), lalu Toolkit dan
Background disusun sebagai form CV: heading di kolom kiri, dua paragraf abu-abu,
tiga kolom comma list, dan tabel Background untuk satu baris pendidikan. Dunia
Open Sky — paper, hairline, type poster, tanda kecil — hilang selama lebih dari
satu viewport. Permintaan Matthew: About harus terasa seperti bagian dari halaman
yang sama, bukan lampiran CV, dan stack tidak boleh menjadi pembuka.

Referensi Open Sky punya rail cream empat kolom di bawah Hero. ADR-0004
menghapusnya karena isinya hanya mengulang Work/About/Contact dan menunda Work.
Tapi grammar-nya — satu bidang cream, hairline vertikal, label kecil, isi
ringkas — masih berguna kalau isinya konten nyata, bukan navigasi.

## Keputusan

- About memakai H2 thesis `The part before the code.` tanpa eyebrow. Bio menjadi
  satu paragraf yang membuka dengan cara kerja, bukan stack. Di About, stack
  hanya muncul di Toolkit Index.
- Di bawah bio ada `Get in touch` yang menuju Contact.
- Section ditutup oleh **Toolkit Index**: band cream full-bleed dengan empat
  kolom — Languages, Frameworks, Tools, Now — dipisahkan hairline 1px ink/10.
  Tidak ada nomor, ikon, kartu, pill, atau bayangan. Di bawah 1024px kolom
  bertumpuk dengan hairline horizontal.
- Now memuat BINUS University / Computer Science / Present. Blok Background dan
  labelnya keluar; tidak ada fakta baru.
- Toolkit Index adalah konten, bukan navigasi. Ia tidak mengembalikan Section
  Rail, tidak menambah tautan Section, dan tidak muncul di antara Hero dan Work.
- Tidak ada ilustrasi karakter kedua, ikon pictorial, dependency, client
  component, font, atau gambar baru.

## Considered Options

- **Mempertahankan Toolkit dan Background seperti sekarang.** Ditolak: itu akar
  keluhan; stack tetap menjadi pembuka dan Section tetap terasa seperti CV.
- **Mengembalikan Section Rail di bawah Hero.** Ditolak: mengulang ADR-0004.
  Isinya akan menduplikasi nav dan memakan viewport tanpa konten baru.
- **Membuat seluruh About menjadi cream.** Ditolak: band adalah index, bukan
  ground Section. Seluruh Section cream akan mengubah ritme paper → cream →
  dusk dan membuat About terasa seperti panel terpisah.
- **Memakai ikon pictorial atau nomor 01–04.** Ditolak: ikon referensi adalah
  ilustrasi tangan yang tidak kita punya; ikon library akan menjadi bahasa
  ketiga. Nomor dekoratif hanya menambah template, bukan informasi. Label kolom
  sudah cukup.
- **Dua paragraf bio.** Ditolak: paragraf kedua hanya mengulang metode atau
  memuji situs sendiri. Satu paragraf lebih jujur; detail personal ditambahkan
  hanya kalau Matthew memberi faktanya.
- **Mempertahankan heading `About.`** Ditolak: itu label navigasi, bukan thesis,
  dan kolom kiri tetap kosong. **`How I work.`** juga ditolak: terlalu aman dan
  tidak menyambung kalimat pertama bio. **`The part before the code.`** dipilih
  karena menjadi thesis bio dan memberi massa pada kolom kiri.

## Consequences

- About mendapat beat visual tanpa ilustrasi baru; H2 dan index yang membawa.
- Stack ada di satu tempat. Mengubah tool cukup satu edit di content module.
- Label dan blok Background hilang dari DOM; Now menggantikannya. Istilah
  Background masuk daftar avoid di glossary.
- Token `rail` kembali dipakai sebagai band konten di dalam About. Section lain
  tidak boleh memakainya sebagai navigasi atau rail di bawah Hero.
- Kontras: ink di rail 12.5:1; muted di rail 4.6:1. Label 12px memakai muted,
  jadi berada tepat di atas ambang AA.
- Tidak ada dependency, client component, gambar, atau font baru; halaman tetap
  static.
- GLOSSARY, DESIGN, PRODUCT, dan AGENTS diperbarui. Spec: GitHub issue #5.
