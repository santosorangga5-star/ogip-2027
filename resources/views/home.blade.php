@extends('layouts.derrick')
@section('title', 'OGIP 2027 — 19th Oil & Gas Intellectual Parade')

@php
    $branches = [
        [
            'slug' => 'paper-poster-competition',
            'index' => '01.',
            'name' => 'International Paper Poster Competition',
            'category' => 'Business & Research',
            'team_size' => '3–5 orang',
            'detail' => 'Karya tulis ilmiah dan poster inovatif seputar efisiensi produksi, transisi energi, dan keberlanjutan sektor migas.',
        ],
        [
            'slug' => 'oil-rig-design',
            'index' => '02.',
            'name' => 'International Oil Rig Design Competition',
            'category' => 'Engineering',
            'team_size' => '3–5 orang',
            'detail' => 'Perancangan struktur anjungan lepas pantai yang tangguh, efisien, dan memenuhi standar keselamatan industri.',
        ],
        [
            'slug' => 'mud-design',
            'index' => '03.',
            'name' => 'International Mud Design Competition',
            'category' => 'Engineering',
            'team_size' => '3–5 orang',
            'detail' => 'Formulasi lumpur pemboran ramah lingkungan yang optimal untuk tantangan tekanan dan temperatur tinggi.',
        ],
        [
            'slug' => 'plan-of-development',
            'index' => '04.',
            'name' => 'International Plan of Development Competition',
            'category' => 'Engineering',
            'team_size' => '3–5 orang',
            'detail' => 'Penyusunan rencana pengembangan lapangan migas terpadu mulai dari karakterisasi reservoir hingga keekonomian.',
        ],
        [
            'slug' => 'energy-debate',
            'index' => '05.',
            'name' => 'Energy Debate Competition',
            'category' => 'Business & Research',
            'team_size' => '3–5 orang',
            'detail' => 'Adu argumen strategis terkait kebijakan energi nasional, ketahanan pasokan, dan masa depan dekarbonisasi.',
        ],
        [
            'slug' => 'business-case',
            'index' => '06.',
            'name' => 'International Business Case Competition',
            'category' => 'Business & Research',
            'team_size' => '3–5 orang',
            'detail' => 'Penyusunan strategi bisnis dan transformasi perusahaan energi dalam menghadapi dinamika pasar global.',
        ],
        [
            'slug' => 'geothermal-case-study',
            'index' => '07.',
            'name' => 'International Geothermal Case Study Competition',
            'category' => 'Business & Research',
            'team_size' => '3–5 orang',
            'detail' => 'Pemecahan studi kasus eksplorasi, pemanfaatan, dan pengembangan energi panas bumi secara berkelanjutan.',
        ],
        [
            'slug' => 'smart-competition',
            'index' => '08.',
            'name' => 'International Smart Competition',
            'category' => 'Engineering',
            'team_size' => '3–5 orang',
            'detail' => 'Uji cepat ketangkasan ilmu teknik perminyakan, geosains, serta wawasan industri migas dan energi global.',
        ],
    ];

    $feeLookup = collect($ogip['competitions'] ?? [])->keyBy('slug');

    $eventsList = [
        [
            'index' => '01.',
            'title' => 'Petroleum Act for Social',
            'meta' => 'Februari 2027 · Yogyakarta',
            'detail' => 'Program pengabdian masyarakat yang menumbuhkan empati, kepedulian sosial, serta aksi nyata mahasiswa energi bagi lingkungan sekitar.',
        ],
        [
            'index' => '02.',
            'title' => 'Company Visit',
            'meta' => 'Mei 2027 · Industri Migas',
            'detail' => 'Kunjungan langsung ke fasilitas perusahaan energi dan migas untuk melihat proses operasional lapangan serta teknologi industri secara nyata.',
        ],
        [
            'index' => '03.',
            'title' => 'CEO Talk',
            'meta' => '2 Mei 2027 · Yogyakarta',
            'detail' => 'Forum dialog eksklusif bersama pimpinan industri energi dan praktisi migas mengenai ketahanan energi, kepemimpinan, serta transisi berkelanjutan.',
        ],
        [
            'index' => '04.',
            'title' => 'Software Training',
            'meta' => 'Maret 2027 · Workshop Teknis',
            'detail' => 'Pelatihan aplikatif perangkat lunak teknik perminyakan dan pemodelan reservoir guna memperkuat kompetensi praktis mahasiswa.',
        ],
        [
            'index' => '05.',
            'title' => 'Grand Opening',
            'meta' => '1 Mei 2027 · UPN "Veteran" Yogyakarta',
            'detail' => 'Seremoni pembukaan resmi 19th Oil & Gas Intellectual Parade yang menyambut seluruh finalis dan delegasi universitas nasional maupun internasional.',
        ],
        [
            'index' => '06.',
            'title' => 'Awarding Night',
            'meta' => '3 Mei 2027 · Malam Puncak',
            'detail' => 'Malam penganugerahan juara dari seluruh 8 cabang kompetisi internasional sekaligus perayaan penutupan rangkaian OGIP 2027.',
        ],
    ];

    $timelineItems = [
        ['step' => '01.', 'date' => 'Jan 24, 2027', 'status' => 'OPEN', 'phase' => 'Registration Open', 'detail' => 'Registration period for all 8 international competitions.'],
        ['step' => '02.', 'date' => 'Feb 5, 2027', 'status' => 'UPCOMING', 'phase' => 'Petroleum Act for Social I', 'detail' => 'Fostering empathy and social responsibility through direct community action.'],
        ['step' => '03.', 'date' => 'Feb 14, 2027', 'status' => 'UPCOMING', 'phase' => 'Petroleum Act for Social II', 'detail' => 'Continuing empathy-driven outreach and environmental engagement with local communities.'],
        ['step' => '04.', 'date' => 'Feb 28, 2027', 'status' => 'UPCOMING', 'phase' => 'Registration Close', 'detail' => 'Last day to register your team for all OGIP 2027 competitions.'],
        ['step' => '05.', 'date' => 'Mar 14, 2027', 'status' => 'UPCOMING', 'phase' => 'Software Training & Technical Meeting', 'detail' => 'Practical petroleum engineering software workshop and official competition briefing.'],
        ['step' => '06.', 'date' => 'Apr 10, 2027', 'status' => 'UPCOMING', 'phase' => 'Preliminary & Finalist Announcement', 'detail' => 'Evaluation of preliminary submissions and official announcement of Grand Finalists.'],
        ['step' => '07.', 'date' => 'May 1, 2027', 'status' => 'UPCOMING', 'phase' => 'Company Visit & Grand Opening', 'detail' => 'Industry site visit and the official opening ceremony welcoming all delegates in Yogyakarta.'],
        ['step' => '08.', 'date' => 'May 2 – 3, 2027', 'status' => 'MAIN EVENT', 'phase' => 'Grand Final, CEO Talk & Awarding Night', 'detail' => 'Final competition rounds across 8 branches, executive CEO Talk, and Awarding Night with Rp 80.500.000+ total prize.'],
    ];

    $faqItems = [
        [
            'q' => 'Siapa saja yang diperbolehkan mengikuti OGIP 2027?',
            'a' => 'Seluruh mahasiswa aktif jenjang D3, D4, maupun S1 dari perguruan tinggi negeri dan swasta di Indonesia maupun internasional (3–5 anggota per tim dari institusi yang sama).',
        ],
        [
            'q' => 'Apakah satu universitas dapat mengirimkan lebih dari satu tim?',
            'a' => 'Ya, setiap universitas dapat mengirimkan lebih dari satu tim di cabang yang sama maupun berbeda selama setiap anggota hanya terdaftar pada satu tim.',
        ],
        [
            'q' => 'Bagaimana alur pendaftaran pada portal OGIP 2027?',
            'a' => 'Klik tombol "Buka dashboard tim", buat akun Ketua Tim, pilih 1 cabang lomba (dikunci permanen), lengkapi data 3–5 anggota, unggah 5 berkas gambar (auto-resize), lalu selesaikan pembayaran IDR/USD.',
        ],
        [
            'q' => 'Di mana rangkaian Grand Final OGIP 2027 akan dilaksanakan?',
            'a' => 'Grand Final dilaksanakan secara luring pada 2 – 3 Mei 2027 di Yogyakarta bersama HMTM Teknik Perminyakan UPN "Veteran" Yogyakarta.',
        ],
    ];
@endphp

@section('custom_hero')
{{-- Screen 1: Sticky Full-Viewport Offshore Rig Hero (matching mainframe.zip Hero.tsx) --}}
<section class="sticky top-0 z-[1] flex min-h-[100dvh] flex-col justify-end overflow-hidden px-5 pt-24 pb-8 sm:px-8 sm:pb-12 md:pb-14 lg:px-12 xl:px-14">
    <div id="ogip-hero-inner" class="relative z-10 flex w-full flex-col gap-6 will-change-transform lg:flex-row lg:items-end lg:justify-between lg:gap-8">
        <div class="max-w-xl">
            <p class="liquid-glass-text mb-2 text-[13px] tracking-wide text-white/90 sm:text-[15px]">
                19th Oil &amp; Gas Intellectual Parade · &ldquo;Rise Beyond&rdquo;
            </p>

            <p id="ogip-typewriter"
               aria-label="Kompetisi teknik perminyakan dan energi tingkat nasional serta internasional oleh HMTM UPN Veteran Yogyakarta."
               class="liquid-glass-text mb-3 min-h-[68px] text-[clamp(18px,3.2vw,25px)] leading-[1.35] font-normal text-white">
                <span id="ogip-typewriter-text"></span><span id="ogip-typewriter-cursor" aria-hidden="true" class="animate-blink ml-[2px] inline-block h-[1.1em] w-[2px] bg-white align-middle"></span>
            </p>

            <p class="liquid-glass-text mb-5 text-[13px] text-white/85 sm:mb-6 sm:text-[15px]">
                Diselenggarakan pada 2 – 3 Mei 2027 di Yogyakarta.
            </p>

            <div class="flex flex-wrap gap-2">
                @auth
                    <a href="{{ route('dashboard', [], false) }}"
                       class="inline-flex min-h-11 items-center justify-center rounded-full border border-white bg-white px-5 text-[13px] font-medium whitespace-nowrap text-slate-950 shadow-sm transition-colors duration-200 hover:bg-white/85 sm:text-[15px]">
                        Buka dashboard tim &rarr;
                    </a>
                @else
                    <a href="{{ route('sign-up', [], false) }}"
                       data-open-dashboard-modal
                       class="inline-flex min-h-11 items-center justify-center rounded-full border border-white bg-white px-5 text-[13px] font-medium whitespace-nowrap text-slate-950 shadow-sm transition-colors duration-200 hover:bg-white/85 sm:text-[15px]">
                        Buka dashboard tim &rarr;
                    </a>
                @endauth

                <a href="#competitions" data-scroll-target="competitions"
                   class="liquid-glass-pill inline-flex min-h-11 items-center justify-center rounded-full px-5 text-[13px] font-medium whitespace-nowrap text-white transition-all duration-200 sm:text-[15px]">
                    Lihat 8 cabang lomba
                </a>

                <a href="#timeline" data-scroll-target="timeline"
                   class="liquid-glass-pill inline-flex min-h-11 items-center justify-center rounded-full px-5 text-[13px] whitespace-nowrap text-white transition-all duration-200 sm:text-[15px]">
                    Grand Final · 2 – 3 Mei 2027
                </a>
            </div>
        </div>

        <aside aria-label="Ringkasan pendaftaran dan hadiah OGIP 2027"
               class="liquid-glass-card liquid-glass-text w-full max-w-[360px] shrink-0 rounded-[24px] p-5 sm:rounded-[28px] sm:p-6">
            <div class="flex items-center justify-between gap-3 border-b border-white/25 pb-4">
                <span class="text-[13px] whitespace-nowrap text-white/85">Status pendaftaran</span>
                <span id="ogip-countdown" class="text-[13px] font-medium whitespace-nowrap text-white tabular-nums">
                    Early Bird · 47h 21j 32m
                </span>
            </div>

            <div class="border-b border-white/25 py-5">
                <p class="mb-1 text-[13px] text-white/85">Total hadiah kompetisi</p>
                <p class="text-[30px] leading-tight font-medium tracking-tight text-white tabular-nums">
                    Rp 80.500.000+
                </p>
            </div>

            <div class="grid grid-cols-2 gap-4 pt-4">
                <div>
                    <p class="mb-0.5 text-[12px] text-white/80">Cabang lomba</p>
                    <p class="text-[16px] font-medium text-white">8 Cabang</p>
                </div>
                <div>
                    <p class="mb-0.5 text-[12px] text-white/80">Grand Final</p>
                    <p class="text-[16px] font-medium whitespace-nowrap text-white">2 – 3 Mei 2027</p>
                </div>
            </div>
        </aside>
    </div>
</section>
@endsection

@section('full_bleed_content')
<div class="liquid-glass-sheet relative z-[2] w-full overflow-x-clip rounded-t-[30px] text-white sm:rounded-t-[40px]">

    {{-- Screen 2: The Arena — 8 Competitions --}}
    <section id="competitions" aria-labelledby="competitions-heading"
             class="w-full scroll-mt-16 px-5 py-14 sm:px-8 sm:py-20 lg:px-12 xl:px-14">
        <div data-pop-up class="flex flex-col gap-6 border-b border-white/25 pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div class="liquid-glass-text max-w-3xl">
                <p class="mb-2 text-[13px] font-medium text-white/85 sm:text-[14px]">
                    Cabang Lomba · OGIP 2027
                </p>
                <h2 id="competitions-heading" data-split-heading
                    class="text-[clamp(24px,3.2vw,40px)] leading-[1.15] font-medium tracking-tight text-white">
                    Delapan cabang kompetisi dengan total hadiah Rp 80.500.000+
                </h2>
            </div>

            <div role="group" aria-label="Filter kategori lomba"
                 class="liquid-glass-pill inline-flex max-w-full items-center gap-1 self-start overflow-x-auto rounded-2xl p-1 lg:self-auto">
                @foreach(['Semua', 'Engineering', 'Business & Research'] as $tab)
                    <button type="button" data-cat-filter="{{ $tab }}"
                            class="shrink-0 cursor-pointer rounded-xl px-3.5 py-1.5 text-[13px] whitespace-nowrap transition-all sm:px-4 {{ $tab === 'Semua' ? 'bg-white font-medium text-slate-950 shadow-sm' : 'text-white/90 hover:bg-white/15 hover:text-white' }}">
                        {{ $tab }}
                    </button>
                @endforeach
            </div>
        </div>

        <div class="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            @foreach($branches as $idx => $branch)
                @php
                    $feeInfo = $feeLookup->get($branch['slug']);
                    $feeIdr = $feeInfo['fee_idr'] ?? 250000;
                    $feeUsd = $feeInfo['fee_usd'] ?? 25;
                @endphp
                <article data-branch-card data-branch-category="{{ $branch['category'] }}"
                         data-pop-up data-delay-ms="{{ ($idx % 4) * 55 }}"
                         class="liquid-glass-card liquid-glass-card-hover flex h-full flex-col justify-between rounded-[26px] p-5 transition-all duration-300 sm:p-6">
                    <div class="liquid-glass-text">
                        <div class="mb-3 flex items-center justify-between gap-2 text-[12px] text-white/80">
                            <span class="font-medium text-white tabular-nums">{{ $branch['index'] }}</span>
                            <span class="truncate">{{ $branch['category'] }} · {{ $branch['team_size'] }}</span>
                        </div>
                        <h3 class="mb-2 text-[17px] leading-snug font-medium text-white sm:text-[18px]">
                            <a href="{{ route('competitions.show', $branch['slug'], false) }}" class="hover:underline">
                                {{ $branch['name'] }}
                            </a>
                        </h3>
                        <p class="text-[13.5px] leading-[1.58] text-white/88 sm:text-[14px]">
                            {{ $branch['detail'] }}
                        </p>
                    </div>

                    <div class="mt-5 space-y-3 border-t border-white/20 pt-4">
                        <div class="flex items-center justify-between text-[12px] text-white/80">
                            <span>Biaya tim</span>
                            <span class="font-mono text-white">Rp {{ number_format($feeIdr, 0, ',', '.') }} / USD {{ $feeUsd }}</span>
                        </div>
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            @auth
                                <a href="{{ route('dashboard', [], false) }}"
                                   class="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[13px] font-medium whitespace-nowrap text-white transition-all">
                                    Daftar cabang ini &rarr;
                                </a>
                            @else
                                <a href="{{ route('sign-up', [], false) }}"
                                   data-open-dashboard-modal data-branch-name="{{ $branch['name'] }}"
                                   class="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[13px] font-medium whitespace-nowrap text-white transition-all">
                                    Daftar cabang ini &rarr;
                                </a>
                            @endauth
                            <a href="{{ route('competitions.show', $branch['slug'], false) }}"
                               class="text-[12.5px] font-medium text-white/80 underline underline-offset-4 hover:text-white">
                                Detail
                            </a>
                        </div>
                    </div>
                </article>
            @endforeach
        </div>
    </section>

    {{-- Screen 3: Events OGIP 2027 --}}
    <section id="events" aria-labelledby="events-heading" class="w-full scroll-mt-16 border-t border-white/25">
        <div class="w-full px-5 py-14 sm:px-8 sm:py-20 lg:px-12 xl:px-14">
            <div data-pop-up class="liquid-glass-text flex flex-col gap-4 border-b border-white/25 pb-8 md:flex-row md:items-end md:justify-between">
                <div>
                    <p class="mb-2 text-[13px] font-medium text-white/85 sm:text-[14px]">Rangkaian Acara</p>
                    <h2 id="events-heading" data-split-heading
                        class="text-[clamp(24px,3.2vw,40px)] leading-[1.15] font-medium tracking-tight text-white">
                        Events OGIP 2027
                    </h2>
                </div>
                <p class="max-w-lg text-[14px] text-white/90 sm:text-[15px]">
                    Diselenggarakan oleh HMTM Teknik Perminyakan UPN &ldquo;Veteran&rdquo; Yogyakarta.
                </p>
            </div>

            <div class="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
                @foreach($eventsList as $idx => $event)
                    <article data-pop-up data-delay-ms="{{ ($idx % 3) * 65 }}"
                             class="liquid-glass-card liquid-glass-card-hover liquid-glass-text flex h-full flex-col justify-between rounded-[26px] p-6 transition-all duration-300">
                        <div>
                            <p class="mb-3 text-[12.5px] text-white/80">
                                <span class="font-medium text-white">{{ $event['index'] }}</span> · {{ $event['meta'] }}
                            </p>
                            <h3 class="mb-2.5 text-[19px] leading-snug font-medium text-white sm:text-[21px]">
                                {{ $event['title'] }}
                            </h3>
                            <p class="text-[14px] leading-[1.6] text-white/88">
                                {{ $event['detail'] }}
                            </p>
                        </div>
                    </article>
                @endforeach
            </div>
        </div>
    </section>

    {{-- Screen 4: The Journey — Alternating Center-Spine Event Timeline --}}
    <section id="timeline" aria-labelledby="timeline-heading" class="w-full scroll-mt-16 border-t border-white/25">
        <div class="w-full px-5 py-14 sm:px-8 sm:py-20 lg:px-12 xl:px-14">
            <div data-pop-up class="liquid-glass-text mx-auto max-w-2xl pb-10 text-center sm:pb-14">
                <div class="mb-3 inline-flex items-center justify-center gap-3 text-[12px] font-medium tracking-[0.22em] text-white/85 uppercase sm:text-[13px]">
                    <span aria-hidden="true" class="h-px w-8 bg-white/40 sm:w-12"></span>
                    <span>JADWAL KEGIATAN</span>
                    <span aria-hidden="true" class="h-px w-8 bg-white/40 sm:w-12"></span>
                </div>
                <h2 id="timeline-heading" data-split-heading
                    class="text-[clamp(28px,4vw,46px)] leading-[1.1] font-medium tracking-tight text-white">
                    Event Timeline
                </h2>
            </div>

            <div id="ogip-timeline-track" class="relative mx-auto max-w-5xl">
                <div aria-hidden="true" class="absolute top-2 bottom-2 left-3 w-[2px] rounded-full bg-white/20 md:left-1/2 md:-translate-x-1/2"></div>
                <div id="ogip-timeline-spine" aria-hidden="true"
                     class="absolute top-2 bottom-2 left-3 w-[2px] origin-top scale-y-0 rounded-full bg-white shadow-[0_0_14px_rgba(255,255,255,0.85)] will-change-transform md:left-1/2 md:-translate-x-1/2"></div>

                <div class="space-y-8 sm:space-y-12">
                    @foreach($timelineItems as $idx => $item)
                        @php $isCardRight = $idx % 2 === 0; @endphp
                        <div data-pop-up data-delay-ms="{{ ($idx % 3) * 55 }}"
                             class="relative grid grid-cols-1 items-center gap-3 pl-10 md:grid-cols-2 md:gap-14 md:pl-0">
                            <span data-timeline-node="{{ $idx }}" aria-hidden="true"
                                  class="absolute top-6 left-[5px] z-[1] h-4 w-4 rounded-full border-2 transition-all duration-300 md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 {{ $idx === 0 ? 'scale-110 border-white bg-white shadow-[0_0_0_5px_rgba(255,255,255,0.28)]' : 'scale-95 border-white/65 bg-slate-900/70' }}"></span>

                            <div class="{{ $isCardRight ? 'liquid-glass-text md:pr-2 md:text-right' : 'order-2 md:order-1' }}">
                                @if($isCardRight)
                                    <p class="text-[14px] font-medium tracking-wide text-white/90 tabular-nums sm:text-[16px]">
                                        {{ $item['date'] }}
                                    </p>
                                @else
                                    <div class="liquid-glass-card liquid-glass-text rounded-[24px] p-5 transition-all duration-300 sm:p-6 md:text-right">
                                        <div class="liquid-glass-pill mb-3 inline-flex items-center rounded-full px-3 py-0.5 text-[11px] font-medium tracking-[0.14em] text-white/95 uppercase">
                                            {{ $item['status'] }}
                                        </div>
                                        <h3 class="mb-1.5 text-[19px] leading-snug font-semibold text-white sm:text-[22px]">
                                            {{ $item['phase'] }}
                                        </h3>
                                        <p class="text-[13.5px] leading-[1.6] text-white/88 sm:text-[14.5px]">
                                            {{ $item['detail'] }}
                                        </p>
                                    </div>
                                @endif
                            </div>

                            <div class="{{ $isCardRight ? '' : 'liquid-glass-text order-1 md:order-2 md:pl-2 md:text-left' }}">
                                @if($isCardRight)
                                    <div class="liquid-glass-card liquid-glass-text rounded-[24px] p-5 transition-all duration-300 sm:p-6">
                                        <div class="liquid-glass-pill mb-3 inline-flex items-center rounded-full px-3 py-0.5 text-[11px] font-medium tracking-[0.14em] text-white/95 uppercase">
                                            {{ $item['status'] }}
                                        </div>
                                        <h3 class="mb-1.5 text-[19px] leading-snug font-semibold text-white sm:text-[22px]">
                                            {{ $item['phase'] }}
                                        </h3>
                                        <p class="text-[13.5px] leading-[1.6] text-white/88 sm:text-[14.5px]">
                                            {{ $item['detail'] }}
                                        </p>
                                    </div>
                                @else
                                    <p class="text-[14px] font-medium tracking-wide text-white/90 tabular-nums sm:text-[16px]">
                                        {{ $item['date'] }}
                                    </p>
                                @endif
                            </div>
                        </div>
                    @endforeach
                </div>
            </div>
        </div>
    </section>

    {{-- Screen 5: FAQ --}}
    <section id="faq" aria-labelledby="faq-heading" class="w-full scroll-mt-16 border-t border-white/25">
        <div class="w-full px-5 py-14 sm:px-8 sm:py-20 lg:px-12 xl:px-14">
            <div class="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
                <div data-pop-up class="liquid-glass-text lg:col-span-4">
                    <p class="mb-2 text-[13px] font-medium text-white/85 sm:text-[14px]">Informasi Peserta</p>
                    <h2 id="faq-heading" data-split-heading
                        class="mb-4 text-[clamp(24px,3.2vw,38px)] leading-[1.16] font-medium tracking-tight text-white">
                        Pertanyaan yang sering diajukan
                    </h2>
                    <p class="mb-6 text-[14px] leading-[1.6] text-white/88 sm:text-[15px]">
                        Informasi seputar persyaratan tim, pendaftaran, dan pelaksanaan lomba.
                    </p>
                    @auth
                        <a href="{{ route('dashboard', [], false) }}"
                           class="liquid-glass-pill inline-flex items-center justify-center rounded-full px-5 py-2.5 text-[14px] font-medium whitespace-nowrap text-white transition-all duration-200">
                            Buka dashboard tim &rarr;
                        </a>
                    @else
                        <a href="{{ route('sign-up', [], false) }}"
                           data-open-dashboard-modal
                           class="liquid-glass-pill inline-flex items-center justify-center rounded-full px-5 py-2.5 text-[14px] font-medium whitespace-nowrap text-white transition-all duration-200">
                            Buka dashboard tim &rarr;
                        </a>
                    @endauth
                </div>

                <div class="space-y-3 lg:col-span-8">
                    @foreach($faqItems as $idx => $faq)
                        <div data-pop-up data-delay-ms="{{ $idx * 55 }}"
                             data-faq-item
                             class="liquid-glass-card liquid-glass-text rounded-[24px] px-5 py-4 sm:px-6">
                            <button type="button" data-faq-btn aria-expanded="{{ $idx === 0 ? 'true' : 'false' }}"
                                    class="group flex w-full cursor-pointer items-center justify-between gap-4 py-1 text-left">
                                <span class="text-[15px] font-medium text-white transition-colors group-hover:text-white/85 sm:text-[16px]">
                                    {{ $faq['q'] }}
                                </span>
                                <span data-faq-icon aria-hidden="true" class="shrink-0 text-[20px] leading-none text-white/85">
                                    {{ $idx === 0 ? '−' : '+' }}
                                </span>
                            </button>
                            <p data-faq-body class="mt-2.5 pr-6 text-[14px] leading-[1.62] text-white/88 {{ $idx === 0 ? '' : 'hidden' }}">
                                {{ $faq['a'] }}
                            </p>
                        </div>
                    @endforeach
                </div>
            </div>
        </div>

        {{-- Screen 6: PartnerScrollShowcase (4-stage sticky scroll showcase from mainframe.zip) --}}
        <div id="ogip-partner-runway" aria-label="Organizers and Partners"
             class="relative h-[320vh] w-full border-t border-white/25 motion-reduce:h-auto">
            <div class="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden px-5 sm:px-8 lg:px-12 motion-reduce:static motion-reduce:h-auto motion-reduce:py-16">
                <div class="relative flex h-full w-full max-w-4xl items-center justify-center motion-reduce:flex-col motion-reduce:gap-16">
                    {{-- Stage 1: ORGANIZED BY --}}
                    <div id="partner-stage-1" class="absolute inset-0 flex flex-col items-center justify-center px-4 text-center will-change-transform motion-reduce:static">
                        <p class="liquid-glass-text mb-8 text-[clamp(18px,2.8vw,30px)] font-medium tracking-[0.24em] text-white/95 uppercase sm:mb-10">
                            ORGANIZED BY
                        </p>
                        <div class="liquid-glass-card flex h-44 w-60 items-center justify-center rounded-[30px] p-6 sm:h-[192px] sm:w-[272px]">
                            <span class="font-heading text-2xl tracking-wider text-white/90">HMTM UPNVY</span>
                        </div>
                        <p class="liquid-glass-text mt-7 max-w-md text-[12px] leading-relaxed tracking-[0.14em] text-white/85 uppercase sm:text-[13.5px]">
                            Himpunan Mahasiswa Teknik Perminyakan<br>UPN &ldquo;Veteran&rdquo; Yogyakarta
                        </p>
                    </div>

                    {{-- Stage 2: SUPPORTED BY (UPN yellow emblem) --}}
                    <div id="partner-stage-2" class="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center opacity-0 will-change-transform motion-reduce:static motion-reduce:pointer-events-auto motion-reduce:opacity-100">
                        <p class="liquid-glass-text mb-8 text-[clamp(18px,2.8vw,30px)] font-medium tracking-[0.24em] text-white/95 uppercase sm:mb-10">
                            SUPPORTED BY
                        </p>
                        <div class="liquid-glass-card flex h-44 w-60 items-center justify-center rounded-[30px] p-6 sm:h-[192px] sm:w-[272px]">
                            <img src="/assets/logos/upn.png"
                                 alt='Universitas Pembangunan Nasional "Veteran" Yogyakarta'
                                 class="h-auto max-h-28 w-auto max-w-[190px] object-contain drop-shadow-[0_4px_14px_rgba(0,0,0,0.35)] sm:max-h-32 sm:max-w-[216px]">
                        </div>
                        <p class="liquid-glass-text mt-7 max-w-md text-[12px] leading-relaxed tracking-[0.12em] text-white/85 uppercase sm:text-[13.5px]">
                            Universitas Pembangunan Nasional &ldquo;Veteran&rdquo; Yogyakarta
                        </p>
                    </div>

                    {{-- Stage 3: IN COLLABORATION WITH (SKK Migas & Kementerian ESDM) --}}
                    <div id="partner-stage-3" class="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center opacity-0 will-change-transform motion-reduce:static motion-reduce:pointer-events-auto motion-reduce:opacity-100">
                        <p class="liquid-glass-text mb-8 text-[clamp(17px,2.6vw,28px)] font-medium tracking-[0.22em] text-white/95 uppercase sm:mb-10">
                            IN COLLABORATION WITH
                        </p>
                        <div class="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
                            <div class="liquid-glass-card flex h-40 w-56 items-center justify-center rounded-[30px] p-6 sm:h-[192px] sm:w-[272px]">
                                <img src="/assets/logos/skkmigas.png" alt="SKK Migas"
                                     class="h-auto max-h-24 w-auto max-w-[180px] object-contain drop-shadow-[0_4px_14px_rgba(0,0,0,0.35)] sm:max-h-32 sm:max-w-[216px]">
                            </div>
                            <div class="liquid-glass-card flex h-40 w-56 items-center justify-center rounded-[30px] p-6 sm:h-[192px] sm:w-[272px]">
                                <img src="/assets/logos/esdm.png" alt="Kementerian ESDM"
                                     class="h-auto max-h-24 w-auto max-w-[180px] object-contain drop-shadow-[0_4px_14px_rgba(0,0,0,0.35)] sm:max-h-32 sm:max-w-[216px]">
                            </div>
                        </div>
                    </div>

                    {{-- Stage 4: Thank You for Being Part of Us! --}}
                    <div id="partner-stage-4" class="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center opacity-0 will-change-transform motion-reduce:static motion-reduce:pointer-events-auto motion-reduce:opacity-100">
                        <p class="liquid-glass-text mb-4 text-[13px] font-medium tracking-[0.16em] text-white/85 uppercase sm:text-[14px]">
                            OGIP 2027 · &ldquo;Rise Beyond&rdquo;
                        </p>
                        <h2 class="liquid-glass-text max-w-3xl text-[clamp(32px,5.2vw,62px)] leading-[1.12] font-semibold tracking-tight text-white">
                            Sampai Jumpa di Yogyakarta
                        </h2>
                    </div>
                </div>
            </div>
        </div>

        @include('partials.mainframe-footer')
    </section>
</div>

{{-- Interactive Liquid Glass Dashboard Modal (connected to real Laravel Auth & MariaDB) --}}
@guest
<div id="ogip-dashboard-modal" role="dialog" aria-modal="true" aria-labelledby="dashboard-modal-title"
     class="animate-backdrop-fade fixed inset-0 z-30 hidden items-center justify-center bg-slate-950/55 p-4 backdrop-blur-md sm:p-6">
    <div id="ogip-dashboard-modal-panel"
         class="liquid-glass-card liquid-glass-text animate-modal-pop max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-[30px] p-6 text-white sm:p-8">
        <div class="flex items-start justify-between gap-4 border-b border-white/25 pb-5">
            <div>
                <p id="modal-branch-kicker" class="mb-1 text-[12px] font-medium text-white/85">
                    OGIP 2027 · Early Bird Dibuka
                </p>
                <h2 id="dashboard-modal-title" class="text-[22px] font-medium tracking-tight text-white sm:text-[26px]">
                    Dashboard tim
                </h2>
            </div>
            <button type="button" id="ogip-modal-close" aria-label="Tutup dashboard tim"
                    class="liquid-glass-pill inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-white transition-all">
                <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M2 2L12 12M12 2L2 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                </svg>
            </button>
        </div>

        <div class="liquid-glass-pill mt-5 inline-flex items-center gap-1 rounded-2xl p-1">
            <button type="button" data-modal-tab="register"
                    class="cursor-pointer rounded-xl bg-white px-3.5 py-1.5 text-[13px] font-medium whitespace-nowrap text-slate-950 shadow-sm transition-colors">
                Daftar tim baru
            </button>
            <button type="button" data-modal-tab="login"
                    class="cursor-pointer rounded-xl px-3.5 py-1.5 text-[13px] whitespace-nowrap text-white/90 transition-colors hover:text-white">
                Masuk tim terdaftar
            </button>
        </div>

        {{-- Real Sign-Up Form to MariaDB --}}
        <form id="modal-form-register" method="POST" action="{{ route('sign-up.post', [], false) }}" class="mt-6 space-y-3.5">
            @csrf
            <div>
                <label for="modal-name" class="mb-1.5 block text-[13px] font-medium text-white/90">Nama lengkap ketua tim</label>
                <input id="modal-name" name="name" type="text" required autocomplete="name"
                       placeholder="Nama sesuai KTM / Student ID" class="liquid-glass-input">
            </div>
            <div class="grid gap-3.5 sm:grid-cols-2">
                <div>
                    <label for="modal-email-reg" class="mb-1.5 block text-[13px] font-medium text-white/90">Email ketua tim</label>
                    <input id="modal-email-reg" name="email" type="email" inputmode="email" autocapitalize="none" autocorrect="off" required
                           placeholder="ketua@kampus.ac.id" class="liquid-glass-input">
                </div>
                <div>
                    <label for="modal-phone" class="mb-1.5 block text-[13px] font-medium text-white/90">Nomor WhatsApp</label>
                    <input id="modal-phone" name="phone" type="tel" inputmode="tel" required
                           placeholder="081234567890" class="liquid-glass-input font-mono">
                </div>
            </div>
            <div class="grid gap-3.5 sm:grid-cols-2">
                <div>
                    <label for="modal-pass" class="mb-1.5 block text-[13px] font-medium text-white/90">Kata sandi</label>
                    <input id="modal-pass" name="password" type="password" required minlength="8" autocomplete="new-password"
                           placeholder="Min. 8 karakter" class="liquid-glass-input">
                </div>
                <div>
                    <label for="modal-pass-conf" class="mb-1.5 block text-[13px] font-medium text-white/90">Ulangi sandi</label>
                    <input id="modal-pass-conf" name="password_confirmation" type="password" required minlength="8" autocomplete="new-password"
                           placeholder="Ketik ulang" class="liquid-glass-input">
                </div>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-3 pt-2">
                <a href="{{ route('auth.google', [], false) }}" class="mainframe-pill-glass text-[13px]">
                    Daftar dengan Google
                </a>
                <button type="submit" class="mainframe-pill-primary cursor-pointer text-[14px]">
                    Daftar &amp; pilih cabang &rarr;
                </button>
            </div>
        </form>

        {{-- Real Sign-In Form to MariaDB --}}
        <form id="modal-form-login" method="POST" action="{{ route('sign-in.post', [], false) }}" class="mt-6 hidden space-y-4">
            @csrf
            <div>
                <label for="modal-email-login" class="mb-1.5 block text-[13px] font-medium text-white/90">Email ketua tim</label>
                <input id="modal-email-login" name="email" type="email" inputmode="email" autocapitalize="none" autocorrect="off" required
                       placeholder="ketua@kampus.ac.id" class="liquid-glass-input">
            </div>
            <div>
                <label for="modal-pass-login" class="mb-1.5 block text-[13px] font-medium text-white/90">Kata sandi</label>
                <input id="modal-pass-login" name="password" type="password" required autocomplete="current-password"
                       placeholder="Masukkan kata sandi" class="liquid-glass-input">
            </div>
            <div class="flex flex-wrap items-center justify-between gap-3 pt-2">
                <a href="{{ route('auth.google', [], false) }}" class="mainframe-pill-glass text-[13px]">
                    Masuk dengan Google
                </a>
                <button type="submit" class="mainframe-pill-primary cursor-pointer text-[14px]">
                    Masuk ke Dashboard &rarr;
                </button>
            </div>
        </form>
    </div>
</div>
@endguest
@endsection

@push('scripts')
<script>
    (function () {
        const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        // 1. Typewriter Hero Effect (matching Hero.tsx)
        const twTextEl = document.getElementById('ogip-typewriter-text');
        const twCursorEl = document.getElementById('ogip-typewriter-cursor');
        const fullMsg = 'Kompetisi teknik perminyakan dan energi tingkat nasional serta internasional oleh HMTM UPN "Veteran" Yogyakarta.';
        if (twTextEl) {
            if (reduced) {
                twTextEl.textContent = fullMsg;
                twCursorEl?.classList.add('hidden');
            } else {
                let idx = 0;
                setTimeout(() => {
                    const timer = setInterval(() => {
                        idx++;
                        twTextEl.textContent = fullMsg.slice(0, idx);
                        if (idx >= fullMsg.length) {
                            clearInterval(timer);
                            twCursorEl?.classList.add('hidden');
                        }
                    }, 28);
                }, 380);
            }
        }

        // 2. Sticky Hero Scroll Lift & Fade
        const heroInner = document.getElementById('ogip-hero-inner');
        if (heroInner && !reduced) {
            const updateHeroScroll = () => {
                const viewH = Math.max(window.innerHeight, 1);
                const progress = Math.max(0, Math.min(1, window.scrollY / (viewH * 0.72)));
                const opacity = Math.max(0, 1 - progress * 1.15);
                const liftY = -progress * 44;
                const scale = 1 - progress * 0.03;
                heroInner.style.opacity = String(opacity);
                heroInner.style.transform = `translate3d(0, ${liftY}px, 0) scale(${scale})`;
            };
            updateHeroScroll();
            window.addEventListener('scroll', updateHeroScroll, { passive: true });
        }

        // 3. Live Early Bird Countdown
        const cdEl = document.getElementById('ogip-countdown');
        const targetMs = Date.parse('2027-01-24T00:00:00+07:00');
        if (cdEl && !Number.isNaN(targetMs)) {
            const tickCd = () => {
                const diff = Math.max(0, Math.floor((targetMs - Date.now()) / 1000));
                const d = Math.floor(diff / 86400);
                const h = Math.floor((diff % 86400) / 3600);
                const m = Math.floor((diff % 3600) / 60);
                cdEl.textContent = diff > 0 ? `Early Bird · ${d}h ${h}j ${m}m` : 'Early Bird · Dibuka';
            };
            tickCd();
            setInterval(tickCd, 15000);
        }

        // 4. Category Filter Pills (Semua / Engineering / Business & Research)
        const catBtns = document.querySelectorAll('[data-cat-filter]');
        const branchCards = document.querySelectorAll('[data-branch-card]');
        catBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                const cat = btn.getAttribute('data-cat-filter');
                catBtns.forEach((b) => {
                    const active = b === btn;
                    b.classList.toggle('bg-white', active);
                    b.classList.toggle('text-slate-950', active);
                    b.classList.toggle('font-medium', active);
                    b.classList.toggle('shadow-sm', active);
                    b.classList.toggle('text-white/90', !active);
                });
                branchCards.forEach((card) => {
                    const show = cat === 'Semua' || card.getAttribute('data-branch-category') === cat;
                    card.classList.toggle('hidden', !show);
                });
            });
        });

        // 5. Scroll-Scrubbed Center Timeline Spine & Milestone Nodes
        const timelineTrack = document.getElementById('ogip-timeline-track');
        const timelineSpine = document.getElementById('ogip-timeline-spine');
        const timelineNodes = document.querySelectorAll('[data-timeline-node]');
        if (timelineTrack && timelineSpine) {
            const updateTimeline = () => {
                const rect = timelineTrack.getBoundingClientRect();
                const viewH = window.innerHeight || 1;
                const start = viewH * 0.78;
                const end = viewH * 0.25;
                const total = Math.max(rect.height + (start - end) * 0.35, 1);
                const clamped = Math.max(0, Math.min(1, (start - rect.top) / total));
                timelineSpine.style.transform = `scaleY(${clamped})`;
                const activeIdx = Math.min(timelineNodes.length - 1, Math.floor(clamped * timelineNodes.length));
                timelineNodes.forEach((node, idx) => {
                    const reached = idx <= activeIdx;
                    node.classList.toggle('bg-white', reached);
                    node.classList.toggle('border-white', reached);
                    node.classList.toggle('scale-110', reached);
                    node.classList.toggle('shadow-[0_0_0_5px_rgba(255,255,255,0.28)]', reached);
                    node.classList.toggle('bg-slate-900/70', !reached);
                    node.classList.toggle('border-white/65', !reached);
                    node.classList.toggle('scale-95', !reached);
                });
            };
            updateTimeline();
            window.addEventListener('scroll', updateTimeline, { passive: true });
            window.addEventListener('resize', updateTimeline, { passive: true });
        }

        // 6. FAQ Accordion
        document.querySelectorAll('[data-faq-btn]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const item = btn.closest('[data-faq-item]');
                const body = item?.querySelector('[data-faq-body]');
                const icon = item?.querySelector('[data-faq-icon]');
                if (!body) return;
                const isOpen = !body.classList.contains('hidden');
                body.classList.toggle('hidden', isOpen);
                btn.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
                if (icon) icon.textContent = isOpen ? '+' : '−';
            });
        });

        // 7. PartnerScrollShowcase 4-Stage Scroll Curve (matching PartnerScrollShowcase.tsx)
        const runway = document.getElementById('ogip-partner-runway');
        const s1 = document.getElementById('partner-stage-1');
        const s2 = document.getElementById('partner-stage-2');
        const s3 = document.getElementById('partner-stage-3');
        const s4 = document.getElementById('partner-stage-4');
        if (runway && s1 && s2 && s3 && s4 && !reduced) {
            const clamp01 = (v) => Math.max(0, Math.min(1, v));
            const smoothstep = (e0, e1, x) => {
                const t = clamp01((x - e0) / (e1 - e0));
                return t * t * (3 - 2 * t);
            };
            const computeStage = (p, fiS, fiE, foS, foE) => {
                const enter = fiS !== null && fiE !== null ? smoothstep(fiS, fiE, p) : 1;
                const exit = foS !== null && foE !== null ? 1 - smoothstep(foS, foE, p) : 1;
                return {
                    opacity: enter * exit,
                    ty: (1 - enter) * 20 - (1 - exit) * 18,
                    sc: 0.95 + enter * 0.05 - (1 - exit) * 0.03
                };
            };
            const applyStage = (el, c) => {
                el.style.opacity = c.opacity.toFixed(3);
                el.style.transform = `translate3d(0, ${c.ty.toFixed(1)}px, 0) scale(${c.sc.toFixed(3)})`;
                el.style.pointerEvents = c.opacity > 0.25 ? 'auto' : 'none';
            };
            const updateShowcase = () => {
                const rect = runway.getBoundingClientRect();
                const scrollable = Math.max(rect.height - (window.innerHeight || 1), 1);
                const p = clamp01(-rect.top / scrollable);
                applyStage(s1, computeStage(p, null, null, 0.14, 0.26));
                applyStage(s2, computeStage(p, 0.24, 0.34, 0.44, 0.54));
                applyStage(s3, computeStage(p, 0.52, 0.62, 0.72, 0.82));
                applyStage(s4, computeStage(p, 0.80, 0.91, null, null));
            };
            updateShowcase();
            window.addEventListener('scroll', updateShowcase, { passive: true });
            window.addEventListener('resize', updateShowcase, { passive: true });
        }

        // 8. Dashboard Quick Modal (for Guest users on Landing Page)
        const modal = document.getElementById('ogip-dashboard-modal');
        const modalPanel = document.getElementById('ogip-dashboard-modal-panel');
        const closeBtn = document.getElementById('ogip-modal-close');
        const kickerEl = document.getElementById('modal-branch-kicker');
        const regForm = document.getElementById('modal-form-register');
        const logForm = document.getElementById('modal-form-login');
        const modalTabs = document.querySelectorAll('[data-modal-tab]');

        if (modal) {
            const closeModal = () => {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
            };
            const openModal = (branchName) => {
                if (kickerEl) {
                    kickerEl.textContent = branchName
                        ? 'OGIP 2027 · ' + branchName
                        : 'OGIP 2027 · Early Bird Dibuka';
                }
                modal.classList.remove('hidden');
                modal.classList.add('flex');
            };

            document.querySelectorAll('[data-open-dashboard-modal]').forEach((trigger) => {
                trigger.addEventListener('click', (e) => {
                    e.preventDefault();
                    openModal(trigger.getAttribute('data-branch-name') || '');
                });
            });

            closeBtn?.addEventListener('click', closeModal);
            modal.addEventListener('click', (e) => {
                if (e.target === modal) closeModal();
            });
            modalPanel?.addEventListener('click', (e) => e.stopPropagation());
            window.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
            });

            modalTabs.forEach((tab) => {
                tab.addEventListener('click', () => {
                    const mode = tab.getAttribute('data-modal-tab');
                    modalTabs.forEach((t) => {
                        const active = t === tab;
                        t.classList.toggle('bg-white', active);
                        t.classList.toggle('text-slate-950', active);
                        t.classList.toggle('font-medium', active);
                        t.classList.toggle('shadow-sm', active);
                        t.classList.toggle('text-white/90', !active);
                    });
                    regForm?.classList.toggle('hidden', mode !== 'register');
                    logForm?.classList.toggle('hidden', mode !== 'login');
                });
            });
        }
    })();
</script>
@endpush
