# OGIP 2027 — Portal Pendaftaran & Pembayaran Lomba

Portal resmi pendaftaran tim, unggah berkas, konfirmasi pembayaran (IDR & USD), dan verifikasi panitia untuk **Oil and Gas Intellectual Parade (OGIP) 2027** — HMTM Teknik Perminyakan UPN "Veteran" Yogyakarta.

Dokumen spesifikasi lengkap tersedia di [PRD.md](PRD.md) dan folder [features/](features/).

## Menjalankan Secara Lokal

Pastikan **Docker Desktop** sedang menyala, lalu jalankan di folder ini:

```sh
npm run dev
```

Buka `http://localhost:3001` di browser:
1. Klik **Daftar akun ketua tim** (`/sign-up`) dan isi Nama Lengkap, Email, Nomor WhatsApp, serta Kata Sandi.
2. Selesaikan 5 langkah pendaftaran di `/app` (Pilih 1 dari 7 cabang lomba → Informasi tim & kuota 3–5 anggota → Data anggota → Unggah 5 berkas wajib → Pembayaran).

## Mengangkat Akun Menjadi Panitia (Admin)

Setelah membuat akun di aplikasi, jalankan perintah berikut di terminal folder `OGIP 2027`:

```sh
npm run role:set -- email-panitia@kampus.ac.id admin
```

Setelah itu akun tersebut dapat membuka **Dashboard Panitia** di `/admin` untuk memverifikasi berkas & pembayaran, mengubah harga IDR/USD (termasuk fitur *Harga Sama*), menerbitkan pengumuman & jadwal, mengatur tautan grup komunitas, memantau notifikasi, serta mengekspor peserta ke CSV/Excel.
