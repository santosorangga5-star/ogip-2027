@extends('layouts.derrick')
@section('title', 'Admin Portal · Panitia OGIP 2027')
@section('banner_kicker', 'OGIP 2027 · Akses Khusus Panitia Resmi')
@section('banner_title', 'Committee & Admin Portal')
@section('banner_subtitle', 'Masuk dengan akun panitia untuk memeriksa 5 berkas anggota tim, memvalidasi bukti pembayaran IDR & USD, mengatur pengumuman, dan mengekspor data peserta.')

@section('content')
<div class="grid items-start gap-8 lg:grid-cols-[1fr_360px] lg:gap-10">
    <div data-motion-card class="liquid-glass-card liquid-glass-text rounded-[28px] p-6 sm:p-8">
        @auth
            @if(!auth()->user()->isAdmin())
                <div class="mb-5 rounded-2xl border border-amber-300/50 bg-amber-400/15 p-4 text-xs leading-5 text-amber-100">
                    Saat ini Anda sedang login sebagai akun peserta (<strong>{{ auth()->user()->email }}</strong>). Masukkan kredensial akun Panitia di bawah ini untuk beralih ke Dashboard Admin.
                </div>
            @endif
        @endauth

        @if($errors->any())
            <div role="alert" class="mb-6 rounded-2xl border border-rose-300/55 bg-rose-500/20 p-4 text-sm font-medium text-rose-100">
                {{ $errors->first() }}
            </div>
        @endif

        <form method="POST" action="{{ route('admin.login.post', [], false) }}" class="space-y-5">
            @csrf
            <div class="space-y-2">
                <label for="admin-email" class="block text-[13.5px] font-medium text-white/90">Email panitia (Admin)</label>
                <input id="admin-email" name="email" type="email" inputmode="email" autocapitalize="none" autocorrect="off" spellcheck="false"
                       value="{{ old('email', 'admin@ogip2027.id') }}" required autocomplete="email"
                       placeholder="admin@ogip2027.id" class="liquid-glass-input">
            </div>

            <div class="space-y-2">
                <label for="admin-password" class="block text-[13.5px] font-medium text-white/90">Kata sandi panitia</label>
                <input id="admin-password" name="password" type="password" required autocomplete="current-password"
                       placeholder="Masukkan kata sandi admin" class="liquid-glass-input">
            </div>

            <div class="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                <button type="submit" class="mainframe-pill-primary w-full cursor-pointer sm:w-auto">
                    Masuk ke Dashboard Panitia &rarr;
                </button>
                <a href="{{ route('home', [], false) }}" class="mainframe-pill-glass w-full sm:w-auto">
                    Kembali ke Beranda
                </a>
            </div>
        </form>

        <p class="mt-7 border-t border-white/20 pt-5 text-[13px] text-white/75">
            Bukan panitia? <a href="{{ route('sign-in', [], false) }}" class="font-medium text-white underline underline-offset-4 hover:text-white/85">Masuk sebagai Ketua Tim Peserta.</a>
        </p>
    </div>

    <aside data-motion-card class="liquid-glass-card liquid-glass-text space-y-4 rounded-[28px] p-6">
        <p class="text-[12px] font-medium tracking-wider text-white/75 uppercase">Fitur Panel Panitia</p>
        <h2 class="text-[20px] font-medium tracking-tight text-white">Kendali Verifikasi Terpadu</h2>
        <ul class="space-y-3 text-[13.5px] leading-relaxed text-white/85">
            <li class="flex gap-3"><span class="font-mono text-white">01.</span><span>Pemeriksaan 5 berkas wajib tiap anggota tim (Setujui / Minta Revisi + catatan).</span></li>
            <li class="flex gap-3"><span class="font-mono text-white">02.</span><span>Pencocokan bukti pembayaran National (IDR) &amp; International (USD).</span></li>
            <li class="flex gap-3"><span class="font-mono text-white">03.</span><span>Pengaturan biaya lomba, <em>Kelompok Harga Sama</em>, pengumuman, &amp; jadwal.</span></li>
            <li class="flex gap-3"><span class="font-mono text-white">04.</span><span>Log notifikasi otomatis Email/WhatsApp &amp; ekspor CSV/Excel.</span></li>
        </ul>
    </aside>
</div>
@endsection
