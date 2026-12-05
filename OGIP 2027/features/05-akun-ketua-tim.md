# Akun Ketua Tim

Ketua tim membuat akun, masuk, dan hanya bisa mengelola tim miliknya sendiri.

## Spesifikasi

### Tujuan
Memberi ketua tim cara membuat akun, masuk dan keluar, memulihkan kata sandi, serta mengelola hanya tim miliknya sendiri agar pendaftaran aman dan terkendali.
### Selesai bila
- Pengguna dapat mendaftar dengan Nama Lengkap, Email, No. WA, dan Kata Sandi; label form selalu terlihat dan error muncul pada field terkait.
- Pengguna dapat login dan logout; setelah keluar, halaman data tim tidak bisa dibuka lagi tanpa login ulang.
- Pengguna dapat meminta reset kata sandi lewat email terdaftar dan menetapkan kata sandi baru.
- Peserta yang sudah masuk hanya melihat dan mengubah data tim miliknya; akses ke data tim lain ditolak dengan pesan yang jelas.

## Sub-fitur: Daftar Akun

Mendaftar dengan nama lengkap, email, nomor WhatsApp, dan kata sandi.

### Tujuan
Ketua tim dapat membuat akun baru dengan data yang valid agar bisa memulai pendaftaran lomba.
### Selesai bila
- Form menampilkan Nama Lengkap, Email, No. WA, dan Kata Sandi dengan label selalu terlihat serta target sentuh minimal 44px.
- Email dan nomor WhatsApp divalidasi formatnya; email yang sudah terdaftar ditolak dengan pesan spesifik.
- Setelah berhasil daftar, pengguna diarahkan masuk ke alur pendaftaran dan akunnya tersimpan.

## Sub-fitur: Login & Logout

Masuk dan keluar dari akun dengan sesi yang aman.

### Tujuan
Ketua tim dapat masuk ke akun dan keluar dengan aman agar sesi akses tetap terkendali.
### Selesai bila
- Form login memiliki field Email dan Kata Sandi berlabel jelas; kredensial salah menampilkan pesan yang tidak membocorkan detail sensitif.
- Setelah login berhasil, pengguna diarahkan ke halaman lanjutan sesuai status timnya.
- Tombol Logout tersedia; setelah keluar, halaman data tim tidak bisa dibuka lagi tanpa login ulang.

## Sub-fitur: Reset Kata Sandi

Memulihkan akses akun saat kata sandi lupa lewat email terdaftar.

### Tujuan
Ketua tim yang lupa kata sandi dapat memulihkan akses melalui email terdaftar tanpa bantuan panitia.
### Selesai bila
- Halaman Lupa Kata Sandi menerima email dan selalu memberi pesan netral tentang pengiriman tautan reset.
- Tautan reset mengarah ke halaman penetapan kata sandi baru dengan validasi panjang dan konfirmasi kata sandi.
- Setelah kata sandi baru disimpan, pengguna dapat login dengan kata sandi baru dan tautan lama tidak bisa dipakai ulang.

## Sub-fitur: Akses Data Tim Sendiri

Memastikan peserta hanya dapat melihat dan mengubah data timnya sendiri.

### Tujuan
Membatasi peserta agar hanya dapat melihat dan mengubah data tim miliknya sehingga data tim lain tetap aman.
### Selesai bila
- Setelah login, peserta hanya melihat tim yang terhubung dengan akunnya; tidak ada daftar tim lain.
- Percobaan membuka atau mengubah data tim lain ditolak dan menampilkan pesan akses tidak diizinkan.
- Perubahan data tim hanya tersimpan pada tim milik pengguna yang sedang masuk.

## Task

### 1. Bangun layout akun ketua tim tiruan

### 2. Buat halaman form pendaftaran akun

### 3. Buat halaman login dan logout tiruan

### 4. Buat halaman data tim sendiri tiruan

### 5. Buat halaman reset kata sandi tiruan

### 6. Buat skema akun pengguna dan tim

### 7. Konfigurasi Better Auth dan sesi login

### 8. Buat API pendaftaran akun dengan Zod

### 9. Buat API login logout dan proteksi sesi

### 10. Buat API akses data tim sendiri

### 11. Buat alur reset kata sandi backend
