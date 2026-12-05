# Pendaftaran 5 Langkah

Ketua tim menyelesaikan pendaftaran dalam lima langkah berurutan tanpa ada bagian yang terlewat.

## Spesifikasi

### Tujuan
Membantu ketua tim menyelesaikan pendaftaran OGIP 2027 dalam lima langkah berurutan, dari memilih lomba sampai mengirim bukti pembayaran, tanpa ada bagian yang terlewat.

### Selesai bila
- Ketua tim hanya bisa maju ke langkah berikutnya setelah langkah sebelumnya valid dan tidak dapat melompati langkah.
- Cabang lomba terkunci setelah dikonfirmasi, dan perubahan hanya bisa dilakukan panitia.
- Data tim, anggota, lima berkas per anggota, dan bukti bayar dapat disimpan sebagai draft lalu dilanjutkan kapan saja.
- Status berkas dan status pembayaran tampil terpisah dengan keadaan Draft, Menunggu Verifikasi, Perlu Revisi, dan Terverifikasi/Lunas.
- Setelah dikirim, peserta melihat ringkasan status, catatan revisi bila ada, dan tombol perbaikan.

## Sub-fitur: Pilih Cabang Lomba

Memilih satu dari tujuh cabang lomba beserta biayanya, lalu terkunci setelah dikonfirmasi.

### Tujuan
Memungkinkan ketua tim memilih satu dari tujuh cabang lomba beserta biayanya, lalu mengunci pilihan tersebut setelah dikonfirmasi.

### Selesai bila
- Tujuh cabang lomba tampil dengan nama dan biaya sesuai kategori, dan peserta dapat memilih serta mengonfirmasi satu cabang.
- Setelah dikonfirmasi, cabang lomba terkunci dan tidak bisa diubah peserta; hanya panitia yang dapat mengubahnya.
- Peserta melihat penanda jelas cabang lomba yang sudah dipilih sebelum melanjutkan.

## Sub-fitur: Data Tim

Mengisi nama tim, institusi, kategori IDR/USD, dan jumlah anggota 3–5 orang.

### Tujuan
Mengumpulkan identitas tim dan kategori biaya agar pendaftaran sesuai dengan cabang lomba yang dipilih.

### Selesai bila
- Form menampilkan label yang selalu terlihat untuk Nama Tim, Institusi, Kategori Tim National/IDR atau International/USD, dan jumlah anggota 3, 4, atau 5 termasuk ketua.
- Pilihan kategori dan jumlah anggota tersimpan benar serta memengaruhi tampilan biaya dan daftar anggota berikutnya.
- Data wajib tidak bisa kosong dan pesan kesalahan tampil spesifik per field.

## Sub-fitur: Data Anggota

Melengkapi data tiap anggota, sementara data ketua terisi otomatis dari akun.

### Tujuan
Melengkapi data seluruh anggota tim, sementara data ketua terisi otomatis dari akun.

### Selesai bila
- Ketua tampil sebagai anggota pertama dengan data otomatis dari akun dan tidak perlu diisi ulang.
- Form menyediakan data anggota lain sesuai jumlah anggota yang dipilih, yaitu 3 sampai 5 orang termasuk ketua.
- Semua data anggota yang wajib terisi lengkap sebelum peserta bisa lanjut ke unggah berkas.

## Sub-fitur: Unggah 5 Berkas

Mengunggah lima berkas tiap anggota dengan pratinjau, progres, dan pengecilan gambar otomatis.

### Tujuan
Mengunggah lima berkas wajib untuk tiap anggota dengan pratinjau dan progres, sehingga kelengkapan berkas mudah dipantau.

### Selesai bila
- Tiap anggota memiliki lima slot berkas: Student ID Card Photo, Twibbon Proof, Social Media Follow, Instagram Story Share, dan Like and Repost.
- Berkas JPG/PNG/WebP maksimal 5 MB dapat dipratinjau, gambar dikecilkan otomatis, dan progres tampil per anggota serta per tim, misalnya 5/5.
- Panduan persiapan serta link Instagram dan Twibbon terlihat, dan progres dapat disimpan sebagai draft.

## Sub-fitur: Pembayaran

Melihat ringkasan biaya, menyalin nomor rekening sekali klik, lalu mengirim bukti bayar.

### Tujuan
Menampilkan biaya yang harus dibayar dan memungkinkan peserta mengirim bukti pembayaran untuk diverifikasi.

### Selesai bila
- Ringkasan biaya menampilkan cabang lomba, kategori, mata uang, dan nominal sesuai pilihan tim.
- Nomor rekening tampil dengan tombol salin sekali klik, disertai form pengirim dan unggah bukti bayar JPG/PNG/WebP/PDF maksimal 5 MB.
- Setelah dikirim, status pembayaran berubah menjadi Menunggu Verifikasi dan tampil terpisah dari status berkas.

## Task

### 1. Bangun halaman wizard pendaftaran lima langkah

### 2. Terapkan navigasi langkah berurutan terkunci

### 3. Buat langkah pilih cabang terkunci

### 4. Buat form data tim tervalidasi

### 5. Buat form anggota auto isi ketua

### 6. Buat slot lima berkas dan panduan

### 7. Tambahkan pratinjau progres dan kompresi gambar

### 8. Buat langkah pembayaran salin rekening

### 9. Buat ringkasan status dan tombol revisi

### 10. Terapkan simpan draft antar langkah

### 11. Buat skema tim anggota berkas pembayaran

### 12. Sediakan katalog tujuh cabang dan biaya

### 13. Buat API draft tim dan anggota

### 14. Kunci cabang setelah konfirmasi peserta

### 15. Buat API unggah dan validasi berkas

### 16. Buat API pembayaran dan bukti bayar

### 17. Buat API status terpisah dan revisi

### 18. Buat layanan verifikasi panitia dan catatan
