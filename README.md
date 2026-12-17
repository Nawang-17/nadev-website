# NADEV Website

Website portofolio multi-halaman untuk NADEV Website. Dibuat dengan HTML, CSS, dan JavaScript tanpa framework atau proses build.

## Menjalankan

Buka `index.html` langsung di browser, atau jalankan server statis dari folder proyek, misalnya:

```bash
python -m http.server 8000
```

Kemudian kunjungi `http://localhost:8000`.

## Struktur

- Halaman utama: `index.html`, `tentang.html`, `projek.html`, `pelayanan.html`, dan `kontak.html`
- Demo konsep: folder `demo/`
- Informasi customer: folder `customer/`
- Detail layanan: folder `layanan/`
- Pemesanan: folder `order/`
- Gaya dan skrip: folder `assets/css/` dan `assets/js/`
- Logo transparan yang digunakan website: `img/logo-transparent.png`
- Preview Store, POS, dan Event: gambar terkait di folder `img/`
- Markup komponen referensi: folder `components/`

Navigasi, konten halaman, dan footer dirender oleh JavaScript agar konsisten di seluruh halaman. Halaman customer pada versi ini bersifat statis; akun pelanggan dan status privat memerlukan backend dan autentikasi.
Demo NADEV Store, NADEV POS, dan Event Registration ditautkan ke website live masing-masing.

Pilihan tema tersedia dalam mode Ikuti sistem, Terang, dan Gelap; preferensi disimpan di browser.

## Sebelum dipublikasikan

Nomor WhatsApp NADEV diatur ke `081803318800` (format tautan internasional `6281803318800`), email `nawangaditiya9ft@gmail.com`, dan Instagram `@nadev.website` pada `assets/js/navigation.js`. Perbarui jam pelayanan sesuai operasional NADEV. `components/` berisi markup referensi; komponen aktif dirender oleh JavaScript.

Formulir pemesanan dan kontak menyiapkan pesan lalu membuka WhatsApp; formulir tidak menyimpan atau mengirim data ke server. Demo adalah prototipe konsep, bukan sistem transaksi live.
