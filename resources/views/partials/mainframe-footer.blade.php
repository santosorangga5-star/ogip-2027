{{-- Shared Full-Width Liquid Glass Footer from mainframe.zip --}}
<footer class="safe-bottom liquid-glass-text border-t border-white/30 bg-slate-950/30 px-5 pt-12 pb-8 backdrop-blur-2xl backdrop-saturate-150 sm:px-8 lg:px-12 xl:px-14">
    <div class="grid w-full grid-cols-1 gap-8 border-b border-white/20 pb-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
        {{-- Column 1: Brand & Address --}}
        <div class="space-y-4 lg:col-span-3">
            <a href="{{ route('home', [], false) }}" class="inline-flex items-center gap-2.5 text-white">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true" class="shrink-0 text-white">
                    <path d="M12 2.5C12 2.5 5.5 10.2 5.5 15C5.5 18.5899 8.41015 21.5 12 21.5C15.5899 21.5 18.5 18.5899 18.5 15C18.5 10.2 12 2.5 12 2.5Z" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"/>
                    <path d="M12 8.5L9.5 17.5M12 8.5L14.5 17.5M10.2 14.5H13.8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <span class="font-heading text-[24px] tracking-tight text-white">OGIP 2027</span>
            </a>

            <div class="space-y-1.5 text-[13.5px] leading-[1.6] text-white/85">
                <p class="font-medium text-white">Universitas Pembangunan Nasional &ldquo;Veteran&rdquo; Yogyakarta</p>
                <p>Jl. Padjajaran, Condongcatur, Depok, Sleman, Yogyakarta 55283</p>
            </div>
        </div>

        {{-- Column 2: Events --}}
        <div class="lg:col-span-2">
            <h3 class="mb-3.5 text-[14px] font-semibold text-white">Events</h3>
            <ul class="space-y-2 text-[13.5px] text-white/85">
                @foreach(['Petroleum Act for Social', 'Company Visit', 'CEO Talk', 'Software Training', 'Grand Opening', 'Awarding Night'] as $ev)
                    <li>
                        <a href="{{ route('home', [], false) }}#events" data-scroll-target="events" class="transition-colors hover:text-white">{{ $ev }}</a>
                    </li>
                @endforeach
            </ul>
        </div>

        {{-- Column 3: Competitions --}}
        <div class="lg:col-span-4">
            <h3 class="mb-3.5 text-[14px] font-semibold text-white">Competitions</h3>
            <ul class="space-y-2 text-[13.5px] text-white/85">
                @foreach([
                    ['paper-poster-competition', 'International Paper Poster Competition'],
                    ['oil-rig-design', 'International Oil Rig Design Competition'],
                    ['mud-design', 'International Mud Design Competition'],
                    ['plan-of-development', 'International Plan of Development Competition'],
                    ['energy-debate', 'Energy Debate Competition'],
                    ['business-case', 'International Business Case Competition'],
                    ['geothermal-case-study', 'International Geothermal Case Study Competition'],
                    ['smart-competition', 'International Smart Competition'],
                ] as [$cSlug, $cName])
                    <li>
                        <a href="{{ route('competitions.show', $cSlug, false) }}" class="transition-colors hover:text-white">{{ $cName }}</a>
                    </li>
                @endforeach
            </ul>
        </div>

        {{-- Column 4: Contact Person --}}
        <div class="lg:col-span-3">
            <h3 class="mb-3.5 text-[14px] font-semibold text-white">Contact Person</h3>
            <div class="space-y-5 text-[13.5px] text-white/85">
                <div class="space-y-1.5">
                    <p class="font-semibold text-white">Director of Competition</p>
                    <p class="flex items-center gap-2"><span class="min-w-[46px] text-white/75">Name:</span><span class="inline-block h-4 flex-1 border-b border-white/30"></span></p>
                    <p class="flex items-center gap-2"><span class="min-w-[46px] text-white/75">Email:</span><span class="inline-block h-4 flex-1 border-b border-white/30"></span></p>
                    <p class="flex items-center gap-2"><span class="min-w-[46px] text-white/75">Phone:</span><span class="inline-block h-4 flex-1 border-b border-white/30"></span></p>
                </div>
                <div class="space-y-1.5">
                    <p class="font-semibold text-white">Director of Secretariat Division</p>
                    <p class="flex items-center gap-2"><span class="min-w-[46px] text-white/75">Name:</span><span class="inline-block h-4 flex-1 border-b border-white/30"></span></p>
                    <p class="flex items-center gap-2"><span class="min-w-[46px] text-white/75">Email:</span><span class="inline-block h-4 flex-1 border-b border-white/30"></span></p>
                    <p class="flex items-center gap-2"><span class="min-w-[46px] text-white/75">Phone:</span><span class="inline-block h-4 flex-1 border-b border-white/30"></span></p>
                </div>
            </div>
        </div>
    </div>

    <div class="flex w-full flex-col items-start justify-between gap-4 pt-6 text-[13px] text-white/80 sm:flex-row sm:items-center">
        <span>&copy; 2027 OGIP. All rights reserved.</span>
        <div class="flex items-center gap-4 text-white/85">
            <a href="https://www.tiktok.com/" target="_blank" rel="noreferrer" aria-label="TikTok OGIP 2027" class="transition-colors hover:text-white">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07Z"/>
                </svg>
            </a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn OGIP 2027" class="transition-colors hover:text-white">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z"/>
                </svg>
            </a>
            <a href="https://www.instagram.com/ogip2027/" target="_blank" rel="noreferrer" aria-label="Instagram OGIP 2027" class="transition-colors hover:text-white">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="2.5" y="2.5" width="19" height="19" rx="5"/>
                    <circle cx="12" cy="12" r="4.2"/>
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
                </svg>
            </a>
        </div>
    </div>
</footer>
