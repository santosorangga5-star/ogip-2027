# PRD — Project Requirements Document

## 1. Overview

**Produk:** Portal Pendaftaran & Pembayaran Lomba **OGIP 2027** (Oil and Gas Intellectual Parade 2027) — HMTM Teknik Perminyakan UPN "Veteran" Yogyakarta.

**Masalah yang diselesaikan**
Saat ini pendaftaran lomba berskala internasional seperti OGIP biasanya dilakukan lewat formulir manual, pengumpulan berkas via chat/grup, dan konfirmasi pembayaran yang tersebar. Akibatnya:
- Peserta harus mengulang kirim berkas karena tidak tahu berkas mana yang kurang atau ditolak.
- Panitia kewalahan mencocokkan bukti transfer dengan data tim, terutama karena ada dua mata uang (IDR dan USD).
- Informasi jadwal, pengumuman, dan grup komunitas tiap cabang lomba mudah tenggelam di chat.

**Tujuan utama aplikasi**
1. Menyediakan satu alur pendaftaran **5 langkah berurutan** yang jelas dan tidak bisa terlewat, dari daftar akun sampai pembayaran terverifikasi.
2. Memisahkan **status berkas** dan **status pembayaran** agar peserta tahu persis bagian mana yang perlu diperbaiki.
3. Memberi panitia satu dashboard untuk memverifikasi berkas & pembayaran, mengelola harga per cabang lomba, menyebarkan pengumuman/jadwal, dan mengekspor data peserta.
4. Menjaga komunikasi tetap rapi lewat notifikasi otomatis dan link grup komunitas per cabang lomba.

**Nilai yang diharapkan:** pendaftaran OGIP 2027 selesai tanpa bolak-balik chat, data peserta rapi dan siap diekspor, serta pengalaman peserta terasa profesional karena mewakili event internasional.

---

## 2. Requirements

### Kebutuhan Fungsional
- **R-01 Autentikasi Ketua Tim** — daftar akun (Nama Lengkap, Email, No. WA, Password) dan login; hanya pemilik akun yang bisa mengelola timnya.
- **R-02 Satu akun = satu tim di satu cabang lomba** — setelah cabang lomba dipilih di Langkah 2, pilihan tersebut **dikunci permanen**. Perubahan hanya bisa dilakukan panitia.
- **R-03 Alur 5 langkah wajib berurutan** — pengguna tidak bisa melompat ke langkah berikutnya sebelum langkah sebelumnya valid.
- **R-04 Data tim & anggota** — Nama Tim, Institusi, Kategori Tim (National Team / IDR atau International Team / USD), dan jumlah anggota 3, 4, atau 5 orang termasuk Ketua.
- **R-05 Unggah 5 berkas per anggota** — Student ID Card Photo, Twibbon Proof, Social Media Follow, Instagram Story Share, Like and Repost. Format JPG/PNG/WebP (bukti bayar juga menerima PDF), maksimal 5 MB, dengan *auto-resize* gambar di browser dan indikator progres (mis. 5/5).
- **R-06 Simpan Draft** — peserta bisa menyimpan progres dan melanjutkan kapan saja.
- **R-07 Pembayaran** — ringkasan biaya sesuai cabang lomba + kategori, info rekening dengan salin 1-klik, form dan unggah bukti bayar.
- **R-08 Harga fleksibel** — nominal per cabang lomba bisa berbeda atau sama, tersedia versi **IDR** dan **USD**, dan **dapat diubah panitia dari halaman admin** tanpa mengubah kode.
- **R-09 Verifikasi panitia** — verifikasi berkas dan verifikasi pembayaran secara terpisah, masing-masing dengan catatan revisi.
- **R-10 Pengumuman & jadwal** — panitia dapat menerbitkan pengumuman (global atau per cabang) serta jadwal lomba.
- **R-11 Ekspor data peserta** — ke Excel/CSV dengan filter lomba dan status.
- **R-12 Notifikasi otomatis** — email/WhatsApp setiap kali status berkas atau pembayaran berubah.
- **R-13 Link grup komunitas** — tiap cabang lomba punya link gabung grup (WhatsApp/Telegram) untuk info lanjutan.

### Kebutuhan Non-Fungsional
- **NFR-01** Mobile-first; target sentuh minimal 44px; label form selalu terlihat (bukan placeholder-only).
- **NFR-02** Palet: 1 ramp netral + 1 aksen energi, rasio kontras minimal 4.5:1; tanpa gradient ungu, glow, atau emoji.
- **NFR-03** Grid 4px; nomor langkah ditampilkan dalam font monospace (01–05).
- **NFR-04** Keamanan: peserta hanya bisa mengakses data timnya sendiri; akses panitia dibatasi permission Better Auth.
- **NFR-05** Berkas disimpan di object storage, bukan di database; database hanya menyimpan metadata & URL.
- **NFR-06** Semua input divalidasi di server (Zod) sebelum masuk service layer.
- **NFR-07** Riwayat verifikasi tersimpan (siapa, kapan, catatan) untuk audit.

---

## 3. Core Features

### A. Akun & Autentikasi Peserta
- Halaman awal ringkas: panduan visual 5 langkah + tombol **Daftar Akun Ketua Tim** dan **Login**.
- Registrasi ketua tim: Nama Lengkap, Email, No. WA, Password.
- Login/logout, sesi aman, dan penguncian akses: peserta hanya melihat tim miliknya.

### B. Alur Pendaftaran 5 Langkah (Berurutan)
- **01 — Pilih Lomba:** memilih 1 dari 7 cabang: International Paper & Poster, International Oil Rig Design, International Mud Design, International Smart Competition, International Business Case, Plan of Development (POD), International Geothermal Case Study. Setelah dikonfirmasi, pilihan **terkunci**.
- **02 — Team Information:** Nama Tim, Institusi, Kategori Tim (IDR/USD), dan jumlah anggota (3/4/5 termasuk ketua).
- **03 — Team Members & Berkas:** data ketua otomatis terisi dari akun; daftar anggota dibuat sesuai jumlah yang dipilih; panduan persiapan 5 berkas + link IG @ogip2027, @hmtm.upnyk, dan panduan Twibbon.
- **04 — Unggah Berkas:** 5 slot berkas per anggota dengan preview, validasi format & ukuran, auto-resize gambar di browser, indikator progres per anggota dan per tim, serta **Simpan Draft**.
- **05 — Pembayaran:** ringkasan biaya (cabang + kategori + mata uang), info rekening + salin 1-klik, form pengirim, unggah bukti bayar, lalu kirim untuk diverifikasi.
- **Indikator status ganda:** status berkas dan status pembayaran ditampilkan terpisah dengan 4 keadaan: **Draft, Menunggu Verifikasi, Perlu Revisi, Terverifikasi/Lunas**.
- **Halaman ringkasan tim:** satu layar yang menampilkan status kedua jalur, catatan revisi panitia, dan tombol perbaikan.

### C. Sisi Panitia (Admin)
- Dashboard daftar tim dengan filter per cabang lomba dan per status (berkas/pembayaran).
- Detail tim: data anggota, seluruh berkas (preview), bukti bayar, riwayat verifikasi.
- Verifikasi berkas: setujui atau minta revisi + catatan.
- Verifikasi pembayaran: cocokkan nominal & mata uang, setujui (Lunas) atau minta revisi + catatan.
- **Manajemen harga:** atur nominal per cabang lomba untuk kategori National (IDR) dan International (USD), termasuk menandai cabang yang harganya sama.
- Manajemen pengumuman & jadwal lomba.
- **Ekspor peserta ke Excel/CSV** sesuai filter aktif.
- Manajemen link grup komunitas per cabang lomba.

### D. Komunikasi & Informasi
- **Pengumuman** dari panitia (global atau per cabang) yang tampil di dashboard peserta.
- **Jadwal lomba** (timeline tanggal penting) per cabang.
- **Notifikasi otomatis** via email/WhatsApp saat status berkas atau pembayaran berubah, termasuk saat ada catatan revisi.
- **Link gabung grup komunitas** tiap cabang lomba, ditampilkan jelas setelah tim terdaftar.

### E. Standar UI/UX
- Tampilan tegas, teknis, ramah; satu aksen energi kontras tinggi di atas ramp netral.
- Nomor langkah monospace 01–05, grid 4px, mobile-first, target sentuh ≥44px.
- Label form selalu terlihat, pesan error spesifik per field, tanpa emoji/gradient ungu/glow.

---

## 4. User Flow

### Alur Peserta (Ketua Tim)
1. **Buka halaman awal** — melihat panduan visual 5 langkah, lalu memilih **Daftar Akun** (atau **Login** bila sudah punya akun).
2. **Langkah 01 — Pilih Lomba** — membaca daftar 7 cabang beserta biaya IDR/USD, memilih satu, lalu mengonfirmasi. Pilihan dikunci.
3. **Langkah 02 — Team Information** — mengisi Nama Tim, Institusi, Kategori Tim, dan jumlah anggota (3–5).
4. **Langkah 03 — Data Anggota** — ketua terisi otomatis dari akun; mengisi data anggota lain sesuai jumlah.
5. **Langkah 04 — Unggah Berkas** — membaca panduan 5 berkas, membuka link IG & Twibbon, lalu mengunggah 5 berkas per anggota. Progres tampil (mis. 5/5). Bisa **Simpan Draft** dan lanjut nanti.
6. **Langkah 05 — Pembayaran** — melihat ringkasan biaya, menyalin nomor rekening dengan 1 klik, melakukan transfer, lalu mengisi form dan mengunggah bukti bayar.
7. **Kirim Pendaftaran** — status berubah menjadi *Menunggu Verifikasi* (berkas dan pembayaran terpisah).
8. **Pantau status** — jika *Perlu Revisi*, peserta melihat catatan panitia, memperbaiki berkas/pembayaran, lalu mengirim ulang.
9. **Terverifikasi/Lunas** — peserta menerima notifikasi email/WhatsApp, melihat pengumuman & jadwal, dan bergabung ke **grup komunitas cabang lomba**.

### Alur Panitia (Admin)
1. Login ke area admin (permission khusus).
2. Melihat dashboard tim; memfilter berdasarkan cabang lomba dan status.
3. Membuka detail tim → memeriksa berkas per anggota → menyetujui atau meminta revisi + catatan.
4. Memeriksa bukti bayar → mencocokkan nominal & mata uang → menyetujui (Lunas) atau meminta revisi + catatan.
5. Menerbitkan pengumuman dan jadwal lomba.
6. Mengubah nominal biaya per cabang lomba (IDR/USD) bila diperlukan.
7. Mengekspor data peserta ke Excel/CSV untuk kebutuhan laporan.
8. Setiap perubahan status otomatis memicu notifikasi ke peserta.

---

## 5. Architecture

**Gambaran sistem**
Aplikasi satu kesatuan berbasis Next.js App Router. Semua permintaan data melewati lapisan terkontrol:

`UI (React Server/Client Component)` → `API Route` → `Validasi Zod` → `Service Layer (aturan bisnis)` → `Drizzle ORM` → `PostgreSQL`

- **Auth** ditangani Better Auth (email + password), dengan `role` peserta/panitia dan permission khusus untuk aksi admin.
- **Berkas** (berkas anggota & bukti bayar) di-resize di browser, lalu diunggah ke object storage; database hanya menyimpan URL, nama file, ukuran, dan tipe.
- **Notifikasi** dikirim lewat *queue*/job ringan setelah status berubah (email via Resend, WhatsApp via penyedia gateway).
- **Aturan kunci:** satu `user` hanya boleh memiliki satu `team`, dan `team` terikat pada satu `competition` yang tidak bisa diubah peserta.

```mermaid
flowchart LR
    subgraph Klien
        P[Peserta - Mobile First]
        A[Panitia - Admin]
    end

    subgraph "Next.js App (Vercel)"
        UI[UI: App Router + Tailwind v4 + shadcn/ui]
        API[API Routes]
        Z[Validasi Zod]
        SVC[Service Layer: aturan bisnis & permission]
        NOT[Notifikasi: Email & WhatsApp]
    end

    subgraph Data
        ORM[Drizzle ORM]
        DB[(PostgreSQL)]
        ST[(Object Storage Berkas)]
    end

    P --> UI
    A --> UI
    UI --> API --> Z --> SVC
    SVC --> ORM --> DB
    SVC --> ST
    SVC --> NOT --> P
    NOT --> A
```

```mermaid
sequenceDiagram
    autonumber
    actor P as Ketua Tim
    participant UI as Next.js UI
    participant API as API Route + Zod
    participant SVC as Service Layer
    participant DB as PostgreSQL (Drizzle)
    participant ST as Object Storage
    participant N as Notifikasi (Email/WA)
    actor AD as Panitia

    P->>UI: Daftar akun / Login (Better Auth)
    UI->>API: POST /api/auth
    API->>SVC: validasi + buat user (role: peserta)
    SVC->>DB: simpan users

    P->>UI: Langkah 01 - pilih 1 cabang lomba
    UI->>API: POST /api/teams {competition_id}
    API->>SVC: cek aturan 1 akun = 1 tim
    SVC->>DB: buat teams + team_members (ketua)
    Note over DB: competition_id dikunci permanen

    P->>UI: Langkah 02-03 - data tim & anggota
    UI->>API: PATCH /api/teams/:id
    SVC->>DB: update teams, tambah team_members

    P->>UI: Langkah 04 - unggah 5 berkas per anggota
    UI->>UI: auto-resize gambar di browser
    UI->>API: POST /api/teams/:id/documents
    API->>ST: simpan berkas
    SVC->>DB: simpan member_documents (status: draft)

    P->>UI: Langkah 05 - bayar & unggah bukti
    UI->>API: POST /api/teams/:id/payments
    API->>ST: simpan bukti bayar
    SVC->>DB: payments (menunggu verifikasi)
    SVC->>N: notifikasi "menunggu verifikasi"
    N-->>P: Email / WhatsApp

    AD->>API: Verifikasi berkas & pembayaran
    API->>SVC: cek permission admin
    SVC->>DB: update status + verification_logs (catatan revisi)
    SVC->>N: notifikasi perubahan status
    N-->>P: Email / WhatsApp + link grup komunitas
```

---

## 6. Database Schema

### `users`
| Field | Tipe | Kegunaan |
|---|---|---|
| id | text (PK) | ID unik pengguna (Better Auth) |
| name | text | Nama lengkap |
| email | text (unique) | Email login |
| phone | text | No. WhatsApp untuk notifikasi |
| password_hash | text | Kata sandi terenkripsi (dikelola Better Auth) |
| role | enum(`peserta`,`panitia`) | Membedakan akses |
| created_at / updated_at | timestamp | Jejak waktu |

### `sessions`
| Field | Tipe | Kegunaan |
|---|---|---|
| id | text (PK) | ID sesi |
| user_id | text (FK → users) | Pemilik sesi |
| token | text | Token sesi |
| expires_at | timestamp | Masa berlaku |

### `competitions`
| Field | Tipe | Kegunaan |
|---|---|---|
| id | text (PK) | ID cabang lomba |
| slug | text (unique) | Contoh: `international-mud-design` |
| name | text | Nama cabang lomba |
| description | text | Deskripsi singkat |
| community_group_url | text | Link gabung grup komunitas cabang |
| is_active | boolean | Tampil/tidak di pilihan langkah 01 |
| sort_order | integer | Urutan tampil |

### `competition_prices`
| Field | Tipe | Kegunaan |
|---|---|---|
| id | text (PK) | ID harga |
| competition_id | text (FK → competitions) | Cabang lomba terkait |
| category | enum(`national`,`international`) | Menentukan IDR atau USD |
| currency | enum(`IDR`,`USD`) | Mata uang |
| amount | numeric(12,2) | Nominal biaya (bisa diubah admin) |
| is_active | boolean | Versi harga yang berlaku |
| updated_by | text (FK → users) | Admin terakhir yang mengubah |

### `teams`
| Field | Tipe | Kegunaan |
|---|---|---|
| id | text (PK) | ID tim |
| leader_user_id | text (FK → users, unique) | Ketua tim; unik → satu akun satu tim |
| competition_id | text (FK → competitions) | Cabang lomba yang dikunci |
| team_name | text | Nama tim |
| institution | text | Institusi asal |
| category | enum(`national`,`international`) | Menentukan tampilan IDR/USD |
| member_count | integer | 3, 4, atau 5 |
| documents_status | enum(`draft`,`menunggu_verifikasi`,`perlu_revisi`,`terverifikasi`) | Status jalur berkas |
| payment_status | enum(`draft`,`menunggu_verifikasi`,`perlu_revisi`,`lunas`) | Status jalur pembayaran |
| group_url_snapshot | text | Link grup yang ditampilkan ke tim |
| submitted_at | timestamp | Waktu kirim pendaftaran |
| created_at / updated_at | timestamp | Jejak waktu |

### `team_members`
| Field | Tipe | Kegunaan |
|---|---|---|
| id | text (PK) | ID anggota |
| team_id | text (FK → teams) | Tim pemilik |
| user_id | text (FK → users, nullable) | Terisi bila anggota ini adalah ketua |
| full_name | text | Nama lengkap anggota |
| email | text (nullable) | Email anggota (opsional) |
| phone | text (nullable) | Kontak anggota (opsional) |
| is_leader | boolean | Penanda ketua tim |
| position | integer | Urutan tampil (1–5) |

### `member_documents`
| Field | Tipe | Kegunaan |
|---|---|---|
| id | text (PK) | ID berkas |
| team_member_id | text (FK → team_members) | Anggota pemilik berkas |
| doc_type | enum(`student_id`,`twibbon`,`social_follow`,`ig_story`,`like_repost`) | Jenis dari 5 berkas wajib |
| file_url | text | Lokasi berkas di object storage |
| file_name | text | Nama file asli |
| file_size | integer | Ukuran (byte) |
| mime_type | text | JPG/PNG/WebP |
| status | enum(`draft`,`menunggu_verifikasi`,`perlu_revisi`,`terverifikasi`) | Status per berkas |
| admin_note | text (nullable) | Catatan revisi dari panitia |
| uploaded_at | timestamp | Waktu unggah |

### `payments`
| Field | Tipe | Kegunaan |
|---|---|---|
| id | text (PK) | ID pembayaran |
| team_id | text (FK → teams) | Tim yang membayar |
| competition_price_id | text (FK → competition_prices) | Acuan nominal yang berlaku |
| amount | numeric(12,2) | Nominal yang dibayar |
| currency | enum(`IDR`,`USD`) | Mata uang |
| sender_name | text | Nama pemilik rekening pengirim |
| sender_bank | text | Bank asal |
| paid_at | date | Tanggal transfer |
| proof_file_url | text | Bukti bayar (JPG/PNG/WebP/PDF) |
| status | enum(`draft`,`menunggu_verifikasi`,`perlu_revisi`,`lunas`) | Status pembayaran |
| admin_note | text (nullable) | Catatan revisi |
| verified_by | text (FK → users, nullable) | Panitia yang memverifikasi |
| verified_at | timestamp (nullable) | Waktu verifikasi |
| created_at | timestamp | Jejak waktu |

### `verification_logs`
| Field | Tipe | Kegunaan |
|---|---|---|
| id | text (PK) | ID log |
| team_id | text (FK → teams) | Tim terkait |
| target_type | enum(`berkas`,`pembayaran`) | Objek yang diverifikasi |
| target_id | text | ID berkas/pembayaran terkait |
| action | enum(`setujui`,`minta_revisi`) | Keputusan panitia |
| note | text (nullable) | Catatan revisi |
| admin_id | text (FK → users) | Panitia yang bertindak |
| created_at | timestamp | Waktu tindakan |

### `announcements`
| Field | Tipe | Kegunaan |
|---|---|---|
| id | text (PK) | ID pengumuman |
| title | text | Judul |
| body | text | Isi pengumuman |
| competition_id | text (FK → competitions, nullable) | Null = pengumuman global |
| is_pinned | boolean | Tampil paling atas |
| published_at | timestamp | Waktu terbit |
| created_by | text (FK → users) | Panitia pembuat |

### `schedules`
| Field | Tipe | Kegunaan |
|---|---|---|
| id | text (PK) | ID jadwal |
| competition_id | text (FK → competitions, nullable) | Null = jadwal umum |
| title | text | Nama tahapan (mis. "Batas pendaftaran") |
| description | text (nullable) | Keterangan |
| start_at | timestamp | Mulai |
| end_at | timestamp (nullable) | Selesai |

### `notifications`
| Field | Tipe | Kegunaan |
|---|---|---|
| id | text (PK) | ID notifikasi |
| user_id | text (FK → users) | Penerima |
| channel | enum(`email`,`whatsapp`) | Jalur pengiriman |
| event | enum(`berkas_berubah`,`pembayaran_berubah`,`pengumuman_baru`) | Pemicu |
| message | text | Isi pesan |
| status | enum(`pending`,`terkirim`,`gagal`) | Status kirim |
| sent_at | timestamp (nullable) | Waktu terkirim |

```mermaid
erDiagram
    users ||--o| teams : "menjadi ketua"
    users ||--o{ sessions : "memiliki"
    users ||--o{ notifications : "menerima"
    users ||--o{ verification_logs : "mencatat"
    competitions ||--o{ teams : "diikuti"
    competitions ||--o{ competition_prices : "punya harga"
    competitions ||--o{ announcements : "punya"
    competitions ||--o{ schedules : "punya"
    teams ||--|{ team_members : "berisi"
    teams ||--o{ payments : "membayar"
    teams ||--o{ verification_logs : "terkait"
    team_members ||--o{ member_documents : "mengunggah"
    competition_prices ||--o{ payments : "menjadi acuan"

    users {
        text id PK
        text name
        text email
        text phone
        text password_hash
        text role
    }
    sessions {
        text id PK
        text user_id FK
        text token
        timestamp expires_at
    }
    competitions {
        text id PK
        text slug
        text name
        text community_group_url
        boolean is_active
    }
    competition_prices {
        text id PK
        text competition_id FK
        text category
        text currency
        numeric amount
    }
    teams {
        text id PK
        text leader_user_id FK
        text competition_id FK
        text team_name
        text institution
        text category
        int member_count
        text documents_status
        text payment_status
    }
    team_members {
        text id PK
        text team_id FK
        text full_name
        boolean is_leader
        int position
    }
    member_documents {
        text id PK
        text team_member_id FK
        text doc_type
        text file_url
        text status
        text admin_note
    }
    payments {
        text id PK
        text team_id FK
        text competition_price_id FK
        numeric amount
        text currency
        text proof_file_url
        text status
        text admin_note
    }
    verification_logs {
        text id PK
        text team_id FK
        text target_type
        text action
        text note
        text admin_id FK
    }
    announcements {
        text id PK
        text title
        text body
        text competition_id FK
        timestamp published_at
    }
    schedules {
        text id PK
        text competition_id FK
        text title
        timestamp start_at
    }
    notifications {
        text id PK
        text user_id FK
        text channel
        text event
        text status
    }
```

---

## 7. Tech Stack

| Lapisan | Pilihan | Alasan |
|---|---|---|
| **Frontend** | **Next.js (App Router)** + **Tailwind CSS v4** + **shadcn/ui** + **Lucide** + **Motion** | Sesuai starter yang sudah dipilih; App Router memudahkan pemisahan area peserta & admin; shadcn/ui mempercepat form bertahap yang konsisten dan mudah diakses. |
| **Bahasa & Validasi** | **TypeScript** + **Zod** | Satu skema validasi dipakai di form dan di server, mengurangi berkas/field yang lolos tanpa lengkap. |
| **Backend** | **API Routes Next.js** → **Service Layer** | Alur `API Route → Zod → Service → Drizzle` menjaga aturan bisnis (kunci satu cabang, status ganda) tetap di satu tempat, tidak tersebar di komponen. |
| **Autentikasi** | **Better Auth** | Mendukung role & permission untuk memisahkan peserta dan panitia tanpa membangun sistem sendiri. |
| **Database** | **PostgreSQL** | Butuh data relasional (tim–anggota–berkas–pembayaran) dan laporan agregat untuk ekspor; andal untuk pendaftaran bersamaan. |
| **ORM & Migrasi** | **Drizzle ORM** + drizzle-kit | Tipe aman, migrasi jelas, cocok dengan skema yang banyak relasi. |
| **Penyimpanan Berkas** | **Object Storage (Vercel Blob / S3-compatible)** | Berkas gambar & PDF tidak disimpan di database; auto-resize dilakukan di browser sebelum unggah agar hemat kuota. |
| **Notifikasi Email** | **Resend** (atau SMTP sejenis) | Pengiriman email transaksional dengan template status. |
| **Notifikasi WhatsApp** | **Gateway WhatsApp pihak ketiga** (mis. Fonnte/Wablas) | Peserta Indonesia lebih responsif lewat WA; bisa dimatikan jika belum siap. |
| **Ekspor Data** | **Library CSV/Excel** di sisi server | Panitia dapat mengunduh data peserta sesuai filter. |
| **Deployment** | **Vercel** (app) + **Neon / Supabase** (PostgreSQL) | Deploy otomatis dari Git, mendukung App Router, dan database terkelola tanpa maintenance server. |
| **Monitoring** | **Vercel Analytics** + logging error (Sentry opsional) | Memantau kegagalan unggah/verifikasi sejak versi pertama. |

**Catatan penerapan:** mulai dari satu aplikasi Next.js dengan dua area terpisah — `(peserta)` untuk alur 5 langkah dan `(admin)` untuk panitia. Rilis pertama fokus pada alur pendaftaran + verifikasi + pengumuman/jadwal + ekspor + notifikasi + link grup komunitas.