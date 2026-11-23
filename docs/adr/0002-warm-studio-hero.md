# Warm studio, bukan issued drawing

Status: superseded by [ADR-0003](0003-open-sky.md)

Menggantikan [ADR-0001](0001-poster-layout.md).

Hero dan sistem visual diganti dengan Warm studio: kertas sage, tinta gelap,
aksen lime, Bricolage Grotesque untuk display, Onest untuk body, dan komposisi
split dengan potret penuh warna. Issued Drawing — vellum, graphite, oxide red,
sheet, index, dan proximity snap — dihentikan.

Arah lama terasa dingin dan teknis. Ia memposisikan Matthew sebagai mahasiswa
dengan daftar stack, padahal audiensnya lebih luas: kolaborator, klien, teman
sejawat, dan recruiter. Bukti pertama harus menunjukkan desain sekaligus
kemampuan full-stack, bukan sekadar teknologi yang pernah dipakai.

Pass ini hanya membangun hero dan footer kontak. About dikeluarkan dari route
untuk sementara agar halaman tidak mencampur dua dunia visual; salinan About
tetap disimpan di content module dan akan dibangun ulang di pass berikutnya.

## Considered Options

- Memperhalus Issued Drawing: identitasnya tetap salah, jadi hanya menunda
  penggantian.
- Mencampur kedua arah: halaman kehilangan satu bahasa visual.
- Warm studio: dipilih karena sesuai brief, memakai aset yang ada, dan bisa
  membuktikan desain serta engineering dalam satu viewport.

## Consequences

- Komponen drawing, route specimen desain, dan route prototipe dihapus.
- Tidak ada sheet numbering, snap, atau entrance animation. Halaman mengalir
  normal; motion hanya di hover dan focus.
- Hero memakai shell 1240px dengan gutter 24px di mobile dan 28px dari desktop.
- Section berikutnya mewarisi token, tipe, dan shell Warm studio.
- PRODUCT.md, GLOSSARY.md, DESIGN.md, `.impeccable/design.json`, surface brief,
  dan AGENTS.md diperbarui agar sesi berikutnya tidak membangun arah lama.
