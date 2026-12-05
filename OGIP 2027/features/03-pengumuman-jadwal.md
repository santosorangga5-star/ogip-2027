# Pengumuman & Jadwal

Peserta membaca pengumuman panitia dan melihat tanggal penting cabang lombanya di satu tempat.

## Spesifikasi

### Tujuan
Peserta dapat membaca pengumuman panitia dan melihat tanggal penting cabang lombanya dalam satu tempat agar tidak ketinggalan informasi.

### Selesai bila
- Peserta dapat menemukan daftar pengumuman dan jadwal cabang lombanya dalam satu tempat yang mudah diakses dari area peserta.
- Daftar pengumuman menampilkan kabar global dan kabar khusus cabang lomba timnya, lengkap dengan judul, isi, dan waktu terbit.
- Jadwal tampil berurutan berdasarkan tanggal, dengan nama tahapan serta tanggal mulai dan tanggal selesai bila tersedia.
- Pengumuman penting tampil paling atas dan punya penanda yang mudah dikenali.
- Bila belum ada pengumuman atau jadwal, muncul pesan kosong yang jelas; informasi cabang lomba lain tidak ditampilkan.

## Sub-fitur: Pengumuman

Menampilkan kabar dari panitia, baik untuk semua peserta maupun khusus cabang lomba peserta.

### Tujuan
Menampilkan kabar dari panitia yang relevan bagi peserta, baik untuk semua peserta maupun khusus cabang lombanya.

### Selesai bila
- Peserta melihat daftar pengumuman global dan pengumuman khusus cabang lomba timnya, masing-masing dengan judul, isi, dan waktu terbit.
- Pengumuman dari cabang lomba lain tidak muncul untuk peserta tersebut.
- Bila belum ada pengumuman, tampil pesan kosong yang menjelaskan bahwa belum ada kabar.

## Sub-fitur: Jadwal Lomba

Menampilkan garis waktu tanggal penting cabang lomba secara berurutan dan mudah dibaca.

### Tujuan
Menampilkan tanggal penting cabang lomba peserta sebagai garis waktu berurutan yang mudah dibaca.

### Selesai bila
- Jadwal tampil urut dari tahapan paling awal ke paling akhir berdasarkan tanggal mulai.
- Setiap item menampilkan nama tahapan, tanggal mulai, dan tanggal selesai bila ada; keterangan tambahan tampil bila tersedia.
- Jadwal cabang lomba lain tidak ditampilkan; bila belum ada jadwal, muncul pesan kosong yang jelas.

## Sub-fitur: Pengumuman Penting

Menyematkan pengumuman terpenting di paling atas agar tidak tenggelam oleh kabar lain.

### Tujuan
Menyematkan pengumuman terpenting di paling atas agar tidak tenggelam oleh kabar lain.

### Selesai bila
- Pengumuman yang ditandai penting selalu muncul paling atas di daftar pengumuman.
- Pengumuman penting memiliki penanda visual yang jelas, misalnya label Penting, tanpa mengganggu keterbacaan.
- Bila ada lebih dari satu pengumuman penting, urutannya konsisten dan mudah dipindai.

## Task

### 1. Bangun halaman Pengumuman dan Jadwal peserta

### 2. Buat daftar pengumuman global dan cabang

### 3. Pin dan beri label pengumuman penting

### 4. Tampilkan state kosong daftar pengumuman

### 5. Buat timeline jadwal cabang peserta

### 6. Tampilkan state kosong jadwal lomba

### 7. Buat skema tabel pengumuman dan jadwal

### 8. Buat migrasi tabel pengumuman dan jadwal

### 9. Implementasikan service pengumuman untuk peserta

### 10. Implementasikan service jadwal untuk peserta

### 11. Buat endpoint API pengumuman peserta

### 12. Buat endpoint API jadwal peserta

### 13. Buat seed data pengumuman dan jadwal
