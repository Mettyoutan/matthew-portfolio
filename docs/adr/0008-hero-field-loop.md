# Hero Field desktop sebagai pre-rendered video loop 15 detik

Status: accepted

Menetapkan bagaimana **Hero Field** dibuat hidup melalui loop ambient 15 detik tanpa
mengorbankan zero-JS, konsistensi ilustrasi, atau budget performa mobile di
`PRODUCT.md`.

## Konteks

Ilustrasi statis **Hero Field** sudah selaras dengan dunia visual Open Sky, tetapi
Matthew ingin adegan **Character** yang bekerja di atas bukit terasa lebih hidup:
angin berembus santai dari kanan ke kiri, beberapa daun gugur melintas tanpa
mengganggu pandangan, gerakan mengetik dua tangan yang terasa nyata, napas tenang,
kedipan mata, anggukan mikro saat membaca, dan kaki kanan yang turun santai selama
5 detik lalu terangkat kembali secara mulus.

Menjalankan animasi ini secara real-time di produksi (lewat WebGL2/Canvas) akan
melanggar komitmen static Server Component dan menambah beban runtime, sementara
meng-generate video penuh dengan model AI image-to-video berisiko mengubah ekspresi
wajah, garis laptop, dan konsistensi warna ilustrasi asli.

## Keputusan

- **Pre-rendered `<video>` di desktop saja (`>= 1024px`):** Hero menampilkan elemen
  `<video autoplay muted loop playsinline>` dengan `poster="/hero-field.webp"`,
  disembunyikan dari assistive technology (`aria-hidden="true"`), dan tidak memakai
  client component maupun dependency npm baru.
- **Format lokal ganda:** aset video lokal disediakan dalam `.webm` (utama) dan
  `.mp4` H.264 (fallback Safari/iOS) dengan target ukuran ringan.
- **Mobile & `prefers-reduced-motion` tetap statis:** viewport di bawah `1024px`
  dan pengguna dengan `prefers-reduced-motion: reduce` hanya menerima gambar statis
  `hero-field.webp` agar Lighthouse mobile (>= 90) dan LCP (< 2.5s) tetap aman.
- **Pipeline render hibrid 15 detik:** video final dirender dari pipeline 2D
  *articulated-rig* (potongan kaki kanan berporos di lutut) + *GPU shader* periodik
  (`2π · k · t / 15`) + daun vektor bergaya tinta senada, sehingga setiap garis dan
  warna tetap 100% setia pada ilustrasi asli dan sambungan `15.0s → 0.0s` sempurna.
- **Kontrak konten & glossary:** metadata video ditaruh di `src/content/site.ts`
  bersama data ilustrasi Hero, dan `GLOSSARY.md` tetap memakai istilah kanonik
  `Hero Field` tanpa menambah istilah baru.

## Considered Options

- **Live WebGL2 / Canvas shader di halaman produksi.** Ditolak: memaksa komponen
  Hero menjadi client component, menambah JavaScript runtime, dan membebani GPU
  pengunjung hanya untuk efek ambient.
- **Full-frame AI image-to-video.** Ditolak: berisiko menimbulkan *micro-flicker*,
  pergeseran garis wajah/laptop, dan sambungan loop yang harus diakali dengan
  crossfade.
- **Memutar video loop di mobile juga.** Ditolak: mengorbankan kuota data dan
  budget LCP mobile di `PRODUCT.md` untuk band gambar 4:3 yang kecil.
- **Mempertahankan Hero Field sepenuhnya statis.** Ditolak: gagal menjawab
  kebutuhan suasana hidup dan fokus bekerja yang diinginkan Matthew pada desktop.

## Consequences

- Halaman utama tetap 100% static Server Component tanpa JS klien tambahan dan tanpa
  dependency baru.
- File video lokal harus dijaga tetap ramping agar tidak membebani bandwidth awal
  desktop; perubahan gerakan di masa depan perlu me-render ulang file video melalui
  pipeline prototype.
- Spec implementasi lengkap tercatat pada GitHub issue #6.
