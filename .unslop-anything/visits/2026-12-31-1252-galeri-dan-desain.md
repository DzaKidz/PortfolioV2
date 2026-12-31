# Galeri dan desain portofolio

Pengunjung bisa memilih jenis karya, membuka detail, menutupnya, lalu beralih kategori. Sebelumnya gambar poster mengambil klik di tengah tombol tutup.

Cakupan situs portofolio Next.js. Beranda, navigasi atas, galeri, profil dan kontak. Alur utama dari beranda ke karya lalu kontak. Pemeriksaan awal dari kode dan browser sebelum perbaikan dialog. Penilaian manual tiap aspek dari 4.

| Aspek | Awal | Akhir | Dasar |
| --- | --- | --- | --- |
| Alur | 2 | 4 | app/globals.css, tombol tutup kini berada di atas gambar. |
| Keakuratan | 3 | 3 | app/portfolio/page.tsx, jumlah karya menyertakan studi kasus frontend. Informasi personal mengikuti data pemilik. |
| Web | 3 | 4 | components/Header.tsx, navbar fixed di atas, menu dan pemilih bahasa dapat digunakan. |
| Interaksi | 2 | 4 | app/portfolio/page.tsx, tombol kategori dan kembali dari zoom berfungsi dengan mouse dan sentuhan. |
| Akses | 2 | 3 | app/portfolio/page.tsx, aria-pressed, role status, Enter dan Spasi untuk gambar. Belum ada uji pembaca layar. |
| Identitas | 3 | 4 | app/page.tsx, foto pribadi, proyek tim dan catatan proses menggantikan susunan kartu generik. |

Total 15 ke 22 dari 24. Nilai ini penilaian editorial.

Pengujian Chromium 1366 desktop dan emulasi sentuh 375. Lima filter ditekan satu per satu, kategori hasil diperiksa. Tombol tutup detail, Escape, tampilan penuh dan pemfilteran ulang berhasil. Desktop dan mobile berganti bahasa di GlassTabs. Tampilan beranda, galeri, kontak dan profil pada 1280 dan 375. Build produksi dan TypeScript lulus. Uji pengembang headless tanpa GPU kadang memerlukan beberapa detik per interaksi. Performa perangkat belum diprofilkan.

Pemeriksaan sambungan mencatat 33 dari 33 tautan, 4 dari 4 bidang dan 39 dari 39 id. Perbedaan handler setLang berasal dari pemindahan onClick ke onValueChange pada GlassTabs. Perubahan ini mengikuti persetujuan menggunakan sistem resmi. Detektor menandai klik overlay, gambar zoom, hover lama dan beberapa gaya global. Overlay juga memiliki tombol tutup dan Escape. Foto dapat diakses dari keyboard. Liquid Glass dipilih pengguna untuk kontrol interaktif. Delapan file sumber diperiksa terhadap registry.

Belum ada uji HP fisik, Safari, pembaca layar, zoom browser 200%, pengiriman WhatsApp, pengukuran performa produksi atau peninjau terpisah.
