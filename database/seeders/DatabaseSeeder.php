<?php

namespace Database\Seeders;

use App\Models\Announcement;
use App\Models\Competition;
use App\Models\Schedule;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $catalog = [
            [
                'slug' => 'oil-rig-design',
                'code' => 'ORDC',
                'name' => 'International Oil Rig Design Competition',
                'description' => 'Perancangan struktur dan sistem operasi anjungan minyak lepas pantai maupun darat yang aman, efisien, dan ramah lingkungan.',
                'fee_idr' => 300000,
                'fee_usd' => 30,
                'shared_price_group' => false,
                'twibbon_guide_url' => 'https://www.instagram.com/ogip2027/',
                'community_group_url' => 'https://chat.whatsapp.com/ogip2027-ordc',
                'sort_order' => 1,
            ],
            [
                'slug' => 'plan-of-development',
                'code' => 'POD',
                'name' => 'International Plan of Development (POD) Competition',
                'description' => 'Penyusunan rencana pengembangan lapangan migas terpadu meliputi evaluasi subsurface, fasilitas permukaan, keekonomian, dan ESG.',
                'fee_idr' => 325000,
                'fee_usd' => 35,
                'shared_price_group' => false,
                'twibbon_guide_url' => 'https://www.instagram.com/ogip2027/',
                'community_group_url' => 'https://chat.whatsapp.com/ogip2027-pod',
                'sort_order' => 2,
            ],
            [
                'slug' => 'paper-poster-competition',
                'code' => 'PPC',
                'name' => 'International Paper & Poster Competition',
                'description' => 'Presentasi karya tulis ilmiah dan poster riset inovasi energi berkelanjutan di hadapan panelis industri dan akademisi.',
                'fee_idr' => 250000,
                'fee_usd' => 25,
                'shared_price_group' => true,
                'twibbon_guide_url' => 'https://www.instagram.com/ogip2027/',
                'community_group_url' => 'https://chat.whatsapp.com/ogip2027-ppc',
                'sort_order' => 3,
            ],
            [
                'slug' => 'mud-design',
                'code' => 'MDC',
                'name' => 'International Mud Design Competition',
                'description' => 'Formulasi dan optimasi sistem fluida pengeboran untuk menjaga kestabilan lubang sumur pada kondisi tekanan dan temperatur tinggi.',
                'fee_idr' => 275000,
                'fee_usd' => 28,
                'shared_price_group' => false,
                'twibbon_guide_url' => 'https://www.instagram.com/ogip2027/',
                'community_group_url' => 'https://chat.whatsapp.com/ogip2027-mdc',
                'sort_order' => 4,
            ],
            [
                'slug' => 'business-case',
                'code' => 'BCC',
                'name' => 'International Business Case Competition',
                'description' => 'Analisis strategi bisnis, transisi energi, dan kelayakan investasi korporasi energi global berbasis studi kasus nyata.',
                'fee_idr' => 250000,
                'fee_usd' => 25,
                'shared_price_group' => true,
                'twibbon_guide_url' => 'https://www.instagram.com/ogip2027/',
                'community_group_url' => 'https://chat.whatsapp.com/ogip2027-bcc',
                'sort_order' => 5,
            ],
            [
                'slug' => 'geothermal-case-study',
                'code' => 'GCSC',
                'name' => 'International Geothermal Case Study Competition',
                'description' => 'Studi kasus eksplorasi dan rekayasa pembangkit panas bumi untuk mendukung ketahanan energi bersih berkelanjutan.',
                'fee_idr' => 250000,
                'fee_usd' => 25,
                'shared_price_group' => true,
                'twibbon_guide_url' => 'https://www.instagram.com/ogip2027/',
                'community_group_url' => 'https://chat.whatsapp.com/ogip2027-gcsc',
                'sort_order' => 6,
            ],
            [
                'slug' => 'smart-competition',
                'code' => 'SMART',
                'name' => 'International Smart Competition',
                'description' => 'Kompetisi cerdas cermat cepat-tepat internasional seputar teknik reservoir, pengeboran, produksi, geologi, dan ekonomi energi.',
                'fee_idr' => 250000,
                'fee_usd' => 25,
                'shared_price_group' => true,
                'twibbon_guide_url' => 'https://www.instagram.com/ogip2027/',
                'community_group_url' => 'https://chat.whatsapp.com/ogip2027-smart',
                'sort_order' => 7,
            ],
            [
                'slug' => 'energy-debate',
                'code' => 'EDC',
                'name' => 'Energy Debate Competition',
                'description' => 'Debat parlemen kebijakan energi nasional yang mengasah ketajaman argumentasi dan solusi transisi energi.',
                'fee_idr' => 225000,
                'fee_usd' => 22,
                'shared_price_group' => false,
                'twibbon_guide_url' => 'https://www.instagram.com/ogip2027/',
                'community_group_url' => 'https://chat.whatsapp.com/ogip2027-edc',
                'sort_order' => 8,
            ],
        ];

        User::updateOrCreate(
            ['email' => 'admin@ogip2027.id'],
            [
                'name' => 'Panitia OGIP 2027',
                'phone' => '081200002027',
                'password' => 'adminogip2027',
                'must_set_password' => false,
                'role' => 'admin',
            ]
        );

        foreach ($catalog as $row) {
            Competition::updateOrCreate(
                ['slug' => $row['slug']],
                array_merge($row, ['is_active' => true])
            );
        }

        if (Announcement::count() === 0) {
            Announcement::create([
                'title' => 'Panduan Resmi Pendaftaran 5 Langkah OGIP 2027',
                'body' => 'Satu akun mewakili Ketua Tim untuk 1 cabang lomba yang dikunci permanen setelah dipilih. Siapkan 5 berkas gambar (JPG/PNG/WebP maks. 5 MB per berkas) untuk seluruh anggota tim (3–5 orang) sebelum melanjutkan ke pembayaran.',
                'is_pinned' => true,
                'published_at' => now(),
            ]);
        }

        if (Schedule::count() === 0) {
            Schedule::insert([
                [
                    'title' => 'Early Bird Registration',
                    'description' => 'Pendaftaran gelombang awal seluruh cabang kompetisi.',
                    'start_at' => '2027-01-24 08:00:00',
                    'end_at' => '2027-02-05 23:59:00',
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'title' => 'Regular Registration',
                    'description' => 'Pendaftaran gelombang utama dan verifikasi 5 berkas wajib.',
                    'start_at' => '2027-02-06 08:00:00',
                    'end_at' => '2027-02-20 23:59:00',
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'title' => 'Preliminary Submission & Selection',
                    'description' => 'Batas pengumpulan berkas penyisihan tiap cabang lomba.',
                    'start_at' => '2027-03-27 08:00:00',
                    'end_at' => '2027-04-05 23:59:00',
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'title' => 'Grand Opening, Competition Day & Awarding Night',
                    'description' => 'Babak final luring dan malam penganugerahan di UPN Veteran Yogyakarta.',
                    'start_at' => '2027-05-02 08:00:00',
                    'end_at' => '2027-05-03 22:00:00',
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
            ]);
        }
    }
}
