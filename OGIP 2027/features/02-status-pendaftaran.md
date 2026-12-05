# Status Pendaftaran

Peserta melihat status berkas dan pembayaran secara terpisah serta memperbaiki bagian yang perlu revisi.

## Spesifikasi

### Tujuan
Peserta dapat melihat kondisi pendaftarannya secara utuh dan tahu persis bagian mana yang perlu diperbaiki tanpa menebak-nebak.
### Selesai bila
- Halaman ringkasan tim menampilkan status berkas dan status pembayaran sebagai dua jalur terpisah dengan label Draft, Menunggu Verifikasi, Perlu Revisi, atau Terverifikasi/Lunas.
- Setiap jalur status menyertakan keterangan singkat tentang kondisi saat ini dan tindakan berikutnya bagi peserta.
- Bila ada revisi, peserta melihat catatan panitia yang menyebut bagian yang perlu diperbaiki beserta tombol menuju perbaikan.
- Progres pendaftaran dapat disimpan sebagai draft dan dilanjutkan kembali tanpa mengulang data yang sudah terisi.
- Setelah perbaikan dikirim ulang, status jalur terkait berubah menjadi Menunggu Verifikasi dan peserta menerima konfirmasi pengiriman.

## Sub-fitur: Status Ganda

Menampilkan status berkas dan status pembayaran sendiri-sendiri dalam empat keadaan yang jelas.

### Tujuan
Peserta dapat membedakan kondisi berkas dan pembayaran secara jelas karena keduanya diperiksa dan disetujui secara terpisah.
### Selesai bila
- Halaman menampilkan dua bagian terpisah berlabel Status Berkas dan Status Pembayaran, masing-masing memakai salah satu dari empat keadaan: Draft, Menunggu Verifikasi, Perlu Revisi, atau Terverifikasi/Lunas.
- Perbedaan keadaan ditandai dengan teks dan penanda visual selain warna, serta tetap terbaca jelas di layar ponsel.
- Ringkasan di bagian atas menunjukkan jalur mana yang sudah selesai dan jalur mana yang masih perlu tindakan peserta.

## Sub-fitur: Catatan Revisi

Menampilkan catatan panitia per berkas atau pembayaran agar perbaikan tepat sasaran.

### Tujuan
Peserta mengetahui persis bagian yang ditolak panitia sehingga perbaikan dilakukan pada berkas atau pembayaran yang tepat.
### Selesai bila
- Catatan panitia tampil menempel pada berkas atau pembayaran yang dimaksud, bukan sebagai pesan umum di halaman terpisah.
- Setiap catatan menyebutkan bagian yang perlu diperbaiki, alasan singkat dari panitia, dan waktu revisi diminta.
- Bagian yang tidak memiliki catatan tidak menampilkan pesan kosong atau teks yang membingungkan.

## Sub-fitur: Simpan Draft

Menyimpan progres pendaftaran dan melanjutkannya kapan saja tanpa mengulang dari awal.

### Tujuan
Peserta dapat menghentikan pengisian sementara dan melanjutkannya nanti tanpa kehilangan data yang sudah dimasukkan.
### Selesai bila
- Tombol Simpan Draft tersedia selama proses pengisian dan memberi konfirmasi bahwa progres berhasil disimpan.
- Saat peserta kembali, data tim, data anggota, dan berkas yang sudah diunggah termuat kembali pada langkah terakhir yang dikerjakan.
- Menyimpan draft tidak mengubah status menjadi Menunggu Verifikasi sampai peserta benar-benar mengirim pendaftaran.

## Sub-fitur: Kirim Ulang

Mengirim kembali berkas atau bukti bayar yang sudah diperbaiki untuk diverifikasi ulang.

### Tujuan
Peserta dapat mengirim kembali berkas atau bukti bayar yang sudah diperbaiki agar panitia memeriksanya ulang.
### Selesai bila
- Tombol kirim ulang hanya aktif setelah berkas atau bukti bayar yang diminta revisi sudah diganti.
- Setelah dikirim, status jalur terkait berubah menjadi Menunggu Verifikasi dan tombol tidak dapat ditekan berulang kali.
- Peserta melihat konfirmasi bahwa perbaikan sudah terkirim dan sedang menunggu pemeriksaan panitia.

## Task

### 1. Bangun halaman ringkasan status pendaftaran tim

### 2. Buat komponen kartu status berkas dan pembayaran

### 3. Buat ringkasan jalur selesai dan perlu tindakan

### 4. Buat komponen catatan revisi inline per bagian

### 5. Buat aksi kirim ulang dengan pembatasan tombol

### 6. Tambahkan tombol simpan draft dan konfirmasinya

### 7. Muat kembali draft terakhir saat halaman dibuka

### 8. Buat skema status berkas dan pembayaran tim

### 9. Buat tabel catatan revisi per bagian

### 10. Buat tabel draft progres pendaftaran

### 11. Buat endpoint ringkasan status pendaftaran tim

### 12. Buat endpoint simpan draft pendaftaran

### 13. Buat endpoint kirim ulang berkas revisi

### 14. Validasi Zod dan cegah kirim ulang ganda

### 15. Batasi akses status hanya pada tim sendiri
