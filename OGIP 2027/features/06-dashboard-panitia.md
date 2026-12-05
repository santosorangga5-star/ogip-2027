# Dashboard Panitia

Panitia memeriksa, memverifikasi, dan mengunduh data peserta dari satu layar.

## Spesifikasi

### Tujuan
Memberi panitia satu layar untuk memeriksa, memverifikasi, dan mengunduh data peserta agar pendaftaran OGIP 2027 selesai cepat dan rapi.
### Selesai bila
- Panitia bisa melihat daftar semua tim beserta status berkas dan status pembayaran yang terpisah.
- Panitia bisa membuka detail tim untuk memeriksa anggota, semua berkas, bukti bayar, dan riwayat verifikasi.
- Panitia bisa menyetujui atau meminta revisi berkas dan pembayaran dengan catatan yang terlihat oleh peserta.
- Panitia bisa mengunduh data peserta sesuai filter yang sedang aktif ke Excel atau CSV.
- Setiap perubahan status dari dashboard memicu notifikasi otomatis ke peserta.

## Sub-fitur: Daftar Tim & Filter

Melihat semua tim dan menyaringnya berdasarkan cabang lomba atau status.

### Tujuan
Panitia dapat menemukan tim yang perlu ditangani lewat daftar semua tim dan penyaringan berdasarkan cabang lomba atau status.
### Selesai bila
- Daftar tim menampilkan nama tim, cabang lomba, institusi, status berkas, dan status pembayaran secara terpisah.
- Panitia dapat menyaring berdasarkan cabang lomba dan status berkas atau pembayaran; hasil dan jumlah tim menyesuaikan filter.
- Setiap baris tim punya tombol jelas untuk membuka detail tim.

## Sub-fitur: Detail Tim

Membuka data anggota, seluruh berkas, bukti bayar, dan riwayat verifikasi.

### Tujuan
Panitia dapat memeriksa satu tim secara menyeluruh sebelum mengambil keputusan verifikasi.
### Selesai bila
- Halaman detail menampilkan data ketua dan anggota, termasuk jumlah anggota dan kategori tim.
- Semua berkas tiap anggota dapat dipratinjau per jenis berkas, begitu pula bukti bayar.
- Riwayat verifikasi menampilkan tindakan, catatan, waktu, dan panitia yang bertindak.

## Sub-fitur: Verifikasi Berkas

Menyetujui atau meminta revisi berkas peserta disertai catatan.

### Tujuan
Panitia dapat menyetujui atau meminta revisi berkas peserta dengan catatan yang jelas agar peserta tahu bagian yang harus diperbaiki.
### Selesai bila
- Panitia dapat menandai setiap berkas anggota sebagai disetujui atau perlu revisi.
- Saat meminta revisi, catatan wajib diisi dan tampil pada berkas terkait serta ringkasan peserta.
- Status berkas tim berubah sesuai keputusan dan tercatat di riwayat verifikasi.

## Sub-fitur: Verifikasi Pembayaran

Mencocokkan nominal dan mata uang, lalu menandai lunas atau meminta revisi.

### Tujuan
Panitia dapat mencocokkan pembayaran peserta dengan biaya yang berlaku lalu menetapkan status lunas atau perlu revisi.
### Selesai bila
- Detail pembayaran menampilkan nominal yang seharusnya, nominal dibayar, mata uang, pengirim, bank, tanggal transfer, dan bukti bayar.
- Panitia dapat menandai pembayaran sebagai Lunas atau Perlu Revisi.
- Saat meminta revisi, catatan wajib diisi dan status pembayaran tim berubah serta tercatat di riwayat verifikasi.

## Sub-fitur: Ekspor Peserta

Mengunduh data peserta ke Excel atau CSV sesuai filter yang sedang aktif.

### Tujuan
Panitia dapat mengunduh data peserta sesuai filter aktif untuk laporan dan tindak lanjut.
### Selesai bila
- Tombol ekspor tersedia di daftar tim dan mengikuti filter cabang lomba serta status yang sedang aktif.
- File unduhan berformat Excel atau CSV dan berisi data tim, anggota, status berkas, status pembayaran, serta informasi kontak yang relevan.
- Jika tidak ada data sesuai filter, panitia mendapat pesan jelas dan tidak menghasilkan file kosong.

## Task

### 1. Bangun halaman daftar tim panitia

### 2. Buat filter cabang lomba dan status

### 3. Bangun halaman detail tim panitia

### 4. Buat pratinjau berkas dan bukti bayar

### 5. Buat UI verifikasi berkas dengan catatan

### 6. Buat UI verifikasi pembayaran dan catatan

### 7. Buat tombol ekspor Excel dan CSV

### 8. Buat komponen riwayat verifikasi tim

### 9. Buat skema verifikasi dan riwayat migrasi

### 10. Buat otorisasi panitia dashboard admin

### 11. Buat endpoint daftar tim terfilter

### 12. Buat endpoint detail tim lengkap

### 13. Buat endpoint verifikasi berkas peserta

### 14. Buat endpoint verifikasi pembayaran peserta

### 15. Buat endpoint ekspor peserta terfilter

### 16. Buat notifikasi otomatis perubahan status
