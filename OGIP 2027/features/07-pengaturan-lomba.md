# Pengaturan Lomba

Panitia mengatur harga tiap cabang, menerbitkan pengumuman dan jadwal, serta memperbarui tautan grup.

## Spesifikasi

### Tujuan
Memberi panitia satu tempat untuk mengatur biaya tiap cabang lomba, menerbitkan pengumuman dan jadwal, serta memperbarui tautan grup komunitas, sehingga informasi yang dilihat peserta selalu akurat tanpa perlu mengubah kode.
### Selesai bila
- Panitia bisa membuka satu halaman pengaturan lomba yang mengelompokkan empat urusan: harga (IDR & USD), pengumuman & jadwal, dan tautan grup per cabang lomba.
- Perubahan harga, pengumuman, jadwal, dan tautan grup yang disimpan panitia langsung tampil di sisi peserta pada cabang lomba yang sesuai.
- Setiap daftar cabang lomba di halaman ini menampilkan nama cabang dan statusnya secara ringkas, dengan label tombol aksi yang jelas (mis. "Simpan", "Terbitkan", "Perbarui tautan").
- Hanya panitia yang bisa mengakses halaman ini; peserta tidak melihat menu maupun tombol pengaturan apa pun.
- Setiap perubahan tersimpan menampilkan konfirmasi berhasil atau pesan error yang spesifik, tanpa halaman kosong saat data belum ada.

## Sub-fitur: Harga IDR & USD

Mengatur nominal biaya per cabang lomba untuk kategori nasional dan internasional.

### Tujuan
Memungkinkan panitia menetapkan nominal biaya tiap cabang lomba untuk kategori nasional (IDR) dan internasional (USD) agar ringkasan biaya peserta selalu benar.
### Selesai bila
- Panitia melihat daftar semua cabang lomba dengan dua kolom nominal: National (IDR) dan International (USD), lengkap dengan format angka yang mudah dibaca (mis. 150.000 dan 25).
- Panitia bisa mengubah nominal pada satu cabang lalu menyimpan, dan nominal baru langsung dipakai pada ringkasan biaya peserta berikutnya.
- Nominal kosong atau tidak valid ditolak dengan pesan error spesifik di kolom terkait, dan perubahan tersimpan menampilkan konfirmasi berhasil.
- Harga yang sedang berlaku ditandai jelas sehingga panitia tahu versi mana yang dipakai peserta.

## Sub-fitur: Salin Harga

Menandai cabang yang harganya sama agar pengisian biaya lebih cepat.

### Tujuan
Mempercepat pengisian biaya dengan menandai cabang lomba yang harganya sama agar panitia tidak mengetik nominal berulang.
### Selesai bila
- Panitia bisa menandai beberapa cabang lomba sebagai "harga sama" lalu mengisi satu nominal IDR dan satu nominal USD untuk kelompok tersebut sekaligus.
- Setelah disimpan, semua cabang dalam kelompok tersebut menampilkan nominal yang identik di daftar harga.
- Cabang yang ditandai sebagai harga sama terlihat berbeda dari yang diatur sendiri, dan penandaannya bisa dilepas kembali sehingga cabang itu bisa diatur terpisah.

## Sub-fitur: Terbitkan Pengumuman & Jadwal

Menerbitkan pengumuman dan jadwal untuk semua cabang atau satu cabang saja.

### Tujuan
Memberi panitia cara menerbitkan pengumuman dan jadwal untuk semua cabang sekaligus atau hanya untuk satu cabang, agar informasi penting sampai ke peserta yang tepat.
### Selesai bila
- Panitia bisa membuat pengumuman dengan judul dan isi, memilih cakupan "semua cabang" atau satu cabang tertentu, lalu menerbitkannya.
- Panitia bisa menambah jadwal berisi nama tahapan, keterangan opsional, tanggal mulai, dan tanggal selesai, dengan cakupan yang sama.
- Pengumuman dan jadwal yang terbit langsung tampil di sisi peserta sesuai cakupannya, dan yang bersifat global tampil untuk semua peserta.
- Daftar pengumuman dan jadwal yang sudah terbit bisa dilihat panitia beserta cakupannya, dan bisa diubah atau dihapus.

## Sub-fitur: Tautan Grup

Memperbarui tautan grup komunitas tiap cabang lomba.

### Tujuan
Memungkinkan panitia memperbarui tautan grup komunitas tiap cabang lomba agar peserta selalu bergabung ke grup yang benar.
### Selesai bila
- Panitia melihat daftar cabang lomba beserta tautan grup yang sedang aktif, dengan kolom isian untuk menggantinya.
- Setelah disimpan, tautan baru tampil di sisi peserta pada cabang lomba terkait, dan tautan lama tidak lagi ditampilkan.
- Tautan yang formatnya tidak valid ditolak dengan pesan error spesifik, dan penyimpanan berhasil menampilkan konfirmasi.
- Cabang lomba yang belum punya tautan ditandai jelas agar panitia tahu mana yang masih perlu diisi.

## Task

### 1. Buat halaman pengaturan lomba dengan data tiruan

### 2. Buat tabel harga IDR USD tiruan

### 3. Buat penanda salin harga tiruan

### 4. Buat form terbit pengumuman tiruan

### 5. Buat form jadwal lomba tiruan

### 6. Buat daftar tautan grup tiruan

### 7. Buat guard akses panitia tiruan

### 8. Buat skema harga cabang dan migrasi

### 9. Buat skema kelompok harga dan migrasi

### 10. Buat skema pengumuman jadwal dan migrasi

### 11. Buat skema tautan grup dan migrasi

### 12. Buat API harga cabang dengan Zod

### 13. Buat API kelompok salin harga

### 14. Buat API CRUD pengumuman

### 15. Buat API CRUD jadwal

### 16. Buat API perbarui tautan grup

### 17. Amankan API pengaturan khusus panitia
