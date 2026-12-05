# OGIP 2027 — Portal Pendaftaran & Pembayaran Lomba

Base version: 0.1.0

Purpose: Portal pendaftaran tim 5 langkah berurutan, unggah 5 berkas wajib per anggota dengan auto-resize di browser, pembayaran dua mata uang (IDR & USD), serta dashboard verifikasi panitia untuk **Oil and Gas Intellectual Parade (OGIP) 2027 — HMTM Teknik Perminyakan UPN "Veteran" Yogyakarta**.

Changes from base:
- Identitas proyek diperbarui ke `ogip-2027` (`OGIP 2027`).
- Menambahkan 10 tabel domain PostgreSQL (`user_profiles`, `competitions`, `teams`, `team_members`, `member_documents`, `payments`, `verification_logs`, `announcements`, `schedules`, `notifications`) melalui migrasi Drizzle `0003`.
- Menambahkan permission `ogip: ["manage"]` pada sistem role Better Auth.
- Membangun alur peserta 5 langkah berurutan, status ganda terpisah (berkas & pembayaran), tautan grup komunitas per cabang lomba, pengumuman & jadwal, kompresi gambar otomatis di browser, dan dashboard verifikasi/pengaturan/ekspor CSV panitia.
- Menerapkan sistem desain UI/UX selaras dengan skill `ui-ux-pro-max` dan `unslop`.
