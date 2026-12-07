@extends('layouts.derrick')
@section('title', $comp['title'] . ' | OGIP 2027')
@section('banner_kicker', $comp['code'] . ' · ' . $comp['level'] . ' Competition · OGIP 2027')
@section('banner_title', $comp['title'])
@section('banner_subtitle', $comp['overview'])

@section('content')
<div class="grid items-start gap-8 lg:grid-cols-[1fr_350px] lg:gap-10">
    <div class="space-y-6">
        {{-- Key Track Metrics --}}
        <div class="grid gap-4 sm:grid-cols-3">
            <div data-motion-card class="liquid-glass-card liquid-glass-text rounded-[24px] p-5">
                <p class="text-[12px] text-white/75">Kuota anggota tim</p>
                <p class="mt-1 text-[22px] font-medium text-white">{{ $comp['team_size'] }}</p>
            </div>
            <div data-motion-card class="liquid-glass-card liquid-glass-text rounded-[24px] p-5">
                <p class="text-[12px] text-white/75">Total hadiah cabang</p>
                <p class="mt-1 text-[22px] font-medium text-white tabular-nums">{{ $comp['total_prize'] }}</p>
            </div>
            <div data-motion-card class="liquid-glass-card liquid-glass-text rounded-[24px] p-5">
                <p class="text-[12px] text-white/75">Grand Final luring</p>
                <p class="mt-1 text-[22px] font-medium text-white">2 – 3 Mei 2027</p>
            </div>
        </div>

        {{-- Prize Breakdown --}}
        <section data-motion-card class="liquid-glass-card liquid-glass-text rounded-[28px] p-6 sm:p-8">
            <h2 class="text-[22px] font-medium tracking-tight text-white">Rincian penghargaan &amp; hadiah</h2>
            <div class="mt-5 grid gap-3.5 sm:grid-cols-2">
                @foreach($comp['prizes'] as $idx => $p)
                    <div class="rounded-2xl border {{ $idx === 0 ? 'border-white/65 bg-white/18' : 'border-white/25 bg-white/8' }} p-4">
                        <p class="text-[12px] font-medium tracking-wider text-white/80 uppercase">{{ $p['rank'] }}</p>
                        <p class="mt-1 text-[20px] font-medium text-white tabular-nums">{{ $p['amount'] }}</p>
                    </div>
                @endforeach
            </div>
        </section>

        {{-- Required 5 Documents Info --}}
        <section data-motion-card class="liquid-glass-card liquid-glass-text rounded-[28px] p-6 sm:p-8">
            <h2 class="text-[22px] font-medium tracking-tight text-white">Berkas pendaftaran wajib (tiap anggota)</h2>
            <p class="mt-2 text-[14px] leading-[1.6] text-white/85">
                Setiap anggota tim (3–5 mahasiswa aktif dari universitas yang sama) mengunggah 5 berkas berikut pada portal pendaftaran:
            </p>
            <ol class="mt-4 grid gap-2.5 text-[14px] text-white/90 sm:grid-cols-2">
                <li class="flex gap-2.5"><span class="font-mono text-white/70">01.</span><span>Foto KTM / Student ID Card aktif</span></li>
                <li class="flex gap-2.5"><span class="font-mono text-white/70">02.</span><span>Bukti unggah Twibbon resmi OGIP 2027</span></li>
                <li class="flex gap-2.5"><span class="font-mono text-white/70">03.</span><span>Bukti follow @ogip2027 &amp; @hmtm.upnyk</span></li>
                <li class="flex gap-2.5"><span class="font-mono text-white/70">04.</span><span>Screenshot bagikan poster di IG Story</span></li>
                <li class="flex gap-2.5"><span class="font-mono text-white/70">05.</span><span>Bukti like &amp; repost publikasi utama</span></li>
            </ol>
        </section>

        {{-- Other Competitions --}}
        <section class="space-y-4">
            <div class="liquid-glass-text flex items-center justify-between">
                <h2 class="text-[19px] font-medium text-white">Cabang lomba OGIP 2027 lainnya</h2>
                <a href="{{ route('home', [], false) }}#competitions" class="text-[13px] text-white/85 underline underline-offset-4 hover:text-white">Semua cabang</a>
            </div>
            <div class="grid gap-3 sm:grid-cols-2">
                @foreach(array_slice($others, 0, 4) as $other)
                    <a href="{{ route('competitions.show', $other['slug'], false) }}"
                       class="liquid-glass-card liquid-glass-card-hover liquid-glass-text flex items-center justify-between gap-3 rounded-2xl p-4 transition-all">
                        <div class="min-w-0">
                            <span class="font-mono text-[12px] text-white/75">{{ $other['code'] }}</span>
                            <p class="truncate text-[15px] font-medium text-white">{{ $other['short'] }}</p>
                        </div>
                        <span class="shrink-0 text-[14px] text-white">&rarr;</span>
                    </a>
                @endforeach
            </div>
        </section>
    </div>

    {{-- Right Sticky Registration Fee & CTA Card --}}
    <aside data-motion-card class="liquid-glass-card liquid-glass-text space-y-4 rounded-[28px] p-6 lg:sticky lg:top-28">
        <p class="text-[13px] font-medium text-white/85">Biaya pendaftaran tim</p>
        <div class="rounded-2xl border border-white/30 bg-white/12 p-5">
            <p class="text-[12px] text-white/80">National Team (IDR)</p>
            <p class="mt-0.5 text-[24px] font-medium text-white tabular-nums">Rp {{ number_format($comp['fee_idr'], 0, ',', '.') }}</p>
            <div class="my-3.5 border-t border-white/20"></div>
            <p class="text-[12px] text-white/80">International Team (USD)</p>
            <p class="mt-0.5 text-[24px] font-medium text-white tabular-nums">USD {{ $comp['fee_usd'] }}</p>
        </div>

        <p class="text-[13px] leading-[1.58] text-white/80">
            Satu akun ketua tim digunakan untuk memilih cabang <strong class="text-white">{{ $comp['short'] }}</strong> serta mengelola berkas dan pembayaran tim.
        </p>

        <div class="space-y-2.5 pt-1">
            @auth
                <a href="{{ route('dashboard', [], false) }}" class="mainframe-pill-primary w-full">
                    Pilih di Dashboard Tim &rarr;
                </a>
            @else
                <a href="{{ route('sign-up', [], false) }}" class="mainframe-pill-primary w-full">
                    Daftar cabang ini &rarr;
                </a>
                <a href="{{ route('sign-in', [], false) }}" class="mainframe-pill-glass w-full">
                    Sudah punya akun? Log in
                </a>
            @endauth
        </div>
    </aside>
</div>
@endsection
