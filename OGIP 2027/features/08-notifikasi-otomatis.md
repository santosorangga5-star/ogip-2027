# Notifikasi Otomatis

Peserta langsung diberi kabar lewat email atau WhatsApp setiap kali statusnya berubah.

## Spesifikasi

### Tujuan
Memberi tahu ketua tim secara otomatis lewat email atau WhatsApp setiap status berkas atau pembayaran berubah, agar peserta tidak perlu mengecek berulang dan tahu tindakan berikutnya.

### Selesai bila
- Setiap perubahan status berkas atau pembayaran memicu kabar otomatis ke ketua tim, tanpa aksi tambahan dari panitia.
- Isi kabar menyebut nama tim, cabang lomba, bagian yang berubah (berkas/pembayaran), status baru, dan catatan revisi bila ada.
- Kabar menyertakan tautan menuju halaman ringkasan tim agar peserta bisa langsung melihat detail dan memperbaiki bila perlu.
- Bila pengiriman lewat satu jalur gagal, peserta tetap menerima kabar lewat jalur lain yang tersedia.
- Panitia dapat melihat status terkirim/gagal tiap kabar untuk memastikan peserta benar-benar diberi tahu.

## Sub-fitur: Kabar Status Berkas

Memberi tahu saat berkas diverifikasi atau perlu revisi beserta catatannya.

### Tujuan
Memberi tahu ketua tim saat berkas anggota disetujui atau perlu revisi, termasuk catatan panitia, agar perbaikan menjadi jelas.

### Selesai bila
- Saat status berkas berubah menjadi perlu revisi, kabar memuat catatan panitia dan bagian berkas/anggota yang harus diperbaiki.
- Saat status berkas berubah menjadi terverifikasi, kabar menyatakan berkas sudah diterima.
- Kabar hanya dikirim untuk perubahan status berkas, tidak mencampur dengan status pembayaran.

## Sub-fitur: Kabar Pembayaran

Memberi tahu saat pembayaran dinyatakan lunas atau perlu diperbaiki.

### Tujuan
Memberi tahu ketua tim saat pembayaran dinyatakan lunas atau perlu diperbaiki, agar peserta tahu kelanjutan pendaftaran.

### Selesai bila
- Saat pembayaran perlu revisi, kabar memuat catatan panitia dan hal yang harus diperbaiki, seperti nominal, mata uang, atau bukti bayar.
- Saat pembayaran lunas, kabar menyatakan pembayaran sudah terverifikasi.
- Kabar pembayaran menampilkan nominal dan mata uang yang diverifikasi.

## Sub-fitur: Email & WhatsApp

Mengirim kabar lewat dua jalur agar peserta cepat mengetahuinya.

### Tujuan
Mengirim kabar status lewat email dan WhatsApp agar peserta cepat mengetahuinya di jalur yang paling sering dibuka.

### Selesai bila
- Peserta menerima kabar yang sama lewat email dan WhatsApp sesuai kontak pada akunnya.
- Bila salah satu jalur gagal, jalur lainnya tetap mengirim dan kegagalan tercatat.
- Isi pesan singkat, jelas, tanpa emoji, dan menyebut langkah berikutnya bagi peserta.

## Task

### 1. Bangun halaman monitor notifikasi admin

### 2. Buat kartu pratinjau kabar status berkas

### 3. Buat kartu pratinjau kabar pembayaran

### 4. Tambahkan filter status pengiriman admin

### 5. Tautkan pratinjau ke ringkasan tim

### 6. Buat tabel log notifikasi & migrasi

### 7. Buat service penyusun pesan status berkas

### 8. Buat service penyusun pesan pembayaran

### 9. Buat service pengiriman email dan WhatsApp

### 10. Catat kegagalan dan fallback pengiriman

### 11. Picu notifikasi saat status berkas berubah

### 12. Picu notifikasi saat status pembayaran berubah

### 13. Buat endpoint log notifikasi admin
