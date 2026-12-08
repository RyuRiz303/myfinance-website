MY FINANCE WEBSITE — PAKET AWAL

Isi paket:
- index.html, style.css, script.js: halaman pembeli responsif.
- assets/qris-dana.jpg: QRIS yang dikirim pemilik.
- functions/api/download.js: pemeriksaan password di server Cloudflare Pages.

PENTING:
Website belum online dan tombol download belum aktif sampai deployment dan konfigurasi selesai.
APK TIDAK dimasukkan ke folder publik agar tidak bisa diunduh siapa saja.
Jangan menaruh password di HTML/JavaScript. Fungsi server memeriksa secret DOWNLOAD_PASSWORD.

PERSIAPAN DEPLOY CLOUDFLARE PAGES:
1. Buat akun Cloudflare dan project Pages dari folder/repository ini.
2. Buat bucket R2 privat bernama misalnya myfinance-apk.
3. Upload APK milikmu ke bucket dengan object key tepat: MyFinance.apk.
4. Di Pages > Settings > Functions > R2 bucket bindings, buat binding bernama MYFINANCE_APK dan pilih bucket tadi.
5. Di Pages > Settings > Variables and Secrets, tambahkan secret DOWNLOAD_PASSWORD dengan password yang kamu buat sendiri.
6. Deploy ulang. Endpoint /api/download akan memeriksa password di server dan mengirim APK dari bucket privat.

GANTI PASSWORD:
Ubah secret DOWNLOAD_PASSWORD di pengaturan project Cloudflare, lalu redeploy jika diminta. Password lama tidak bisa membuka unduhan berikutnya. File yang sudah terlanjur diunduh pembeli tetap berada di perangkat mereka.

CATATAN BIAYA:
Paket ini memakai rancangan yang bisa dipasang pada layanan free-tier, tetapi kuota dan ketentuan layanan dapat berubah. R2/hosting perlu dicek pada dashboard Cloudflare sebelum dipakai; jangan menganggap layanan gratis tanpa batas.

QRIS:
Gambar QRIS berasal dari pemilik. Sebelum dipublikasikan, uji scan dari aplikasi pembayaran dan pastikan nama merchant serta nominal transaksi sesuai.

STATUS:
Ini adalah paket website awal, belum menjadi link publik. Dashboard admin visual, pengelolaan harga/QRIS, dan statistik download belum dibuat pada tahap ini.
