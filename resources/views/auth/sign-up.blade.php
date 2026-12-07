@extends('layouts.derrick')
@section('title', 'Daftar Akun Ketua Tim | OGIP 2027')
@section('banner_kicker', 'Langkah awal · 1 akun = 1 tim')
@section('banner_title', 'Daftar akun ketua tim')
@section('banner_subtitle', 'Ketua tim membuat akun terlebih dahulu sebelum memilih cabang perlombaan, mengisi anggota (3–5 orang), dan mengunggah berkas.')

@section('content')
<div class="grid items-start gap-8 lg:grid-cols-[1fr_340px] lg:gap-10">
    <div data-motion-card class="liquid-glass-card liquid-glass-text rounded-[28px] p-6 sm:p-8">
        @if($errors->has('session'))
            <div role="alert" class="mb-5 rounded-2xl border border-rose-300/55 bg-rose-500/20 p-4 text-sm font-medium text-rose-100">
                {{ $errors->first('session') }}
            </div>
        @endif

        <form method="POST" action="{{ route('sign-up.post', [], false) }}" class="space-y-5">
            @csrf
            <div class="space-y-1.5">
                <label for="name" class="block text-[13.5px] font-medium text-white/90">Nama lengkap ketua tim</label>
                <input id="name" name="name" type="text" value="{{ old('name') }}" required autocomplete="name"
                       placeholder="Nama sesuai KTM atau Kartu Pelajar" class="liquid-glass-input">
                @error('name')
                    <p class="text-xs font-medium text-rose-200">{{ $message }}</p>
                @enderror
            </div>

            <div class="space-y-1.5">
                <label for="email" class="block text-[13.5px] font-medium text-white/90">Email ketua tim</label>
                <input id="email" name="email" type="email" inputmode="email" autocapitalize="none" autocorrect="off" spellcheck="false"
                       value="{{ old('email') }}" required autocomplete="email"
                       placeholder="ketua@kampus.ac.id" class="liquid-glass-input">
                @error('email')
                    <p class="text-xs font-medium text-rose-200">{{ $message }}</p>
                @enderror
            </div>

            <div class="space-y-1.5">
                <label for="phone" class="block text-[13.5px] font-medium text-white/90">Nomor WhatsApp aktif</label>
                <input id="phone" name="phone" type="tel" inputmode="tel" autocapitalize="none" autocorrect="off"
                       value="{{ old('phone') }}" required autocomplete="tel"
                       placeholder="081234567890" class="liquid-glass-input font-mono tabular-nums">
                @error('phone')
                    <p class="text-xs font-medium text-rose-200">{{ $message }}</p>
                @else
                    <p class="text-xs text-white/70">Digunakan untuk pengiriman kabar status berkas dan pembayaran.</p>
                @enderror
            </div>

            <div class="grid gap-4 sm:grid-cols-2">
                <div class="space-y-1.5">
                    <label for="password" class="block text-[13.5px] font-medium text-white/90">Kata sandi</label>
                    <input id="password" name="password" type="password" required minlength="8" autocomplete="new-password"
                           placeholder="Minimal 8 karakter" class="liquid-glass-input">
                    @error('password')
                        <p class="text-xs font-medium text-rose-200">{{ $message }}</p>
                    @enderror
                </div>

                <div class="space-y-1.5">
                    <label for="password_confirmation" class="block text-[13.5px] font-medium text-white/90">Ulangi kata sandi</label>
                    <input id="password_confirmation" name="password_confirmation" type="password" required minlength="8" autocomplete="new-password"
                           placeholder="Ketik ulang kata sandi" class="liquid-glass-input">
                </div>
            </div>

            <div class="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
                <button type="submit" class="mainframe-pill-primary w-full cursor-pointer sm:w-auto">
                    Buat akun &amp; mulai pendaftaran &rarr;
                </button>
                <a href="{{ route('auth.google', [], false) }}" class="mainframe-pill-glass w-full sm:w-auto">
                    <span>Daftar dengan Google</span>
                </a>
            </div>
        </form>

        <p class="mt-7 border-t border-white/20 pt-5 text-[13.5px] text-white/80">
            Sudah memiliki akun ketua tim?
            <a href="{{ route('sign-in', [], false) }}" class="font-medium text-white underline underline-offset-4 hover:text-white/85">Log in ke dashboard tim.</a>
        </p>
    </div>

    <aside data-motion-card class="liquid-glass-card liquid-glass-text rounded-[28px] p-6">
        <h2 class="text-[20px] font-medium tracking-tight text-white">Alur Pendaftaran</h2>
        <ol class="mt-4 space-y-3 text-[13.5px] leading-relaxed text-white/88">
            <li class="flex gap-3"><span class="font-mono font-medium text-white">01.</span><span>Buat akun ketua tim atau Log in</span></li>
            <li class="flex gap-3"><span class="font-mono font-medium text-white">02.</span><span>Pilih 1 cabang lomba (terkunci permanen)</span></li>
            <li class="flex gap-3"><span class="font-mono font-medium text-white">03.</span><span>Isi informasi tim &amp; kuota 3–5 anggota</span></li>
            <li class="flex gap-3"><span class="font-mono font-medium text-white">04.</span><span>Unggah 5 berkas persyaratan tiap anggota</span></li>
            <li class="flex gap-3"><span class="font-mono font-medium text-white">05.</span><span>Transfer &amp; unggah bukti pembayaran</span></li>
        </ol>
    </aside>
</div>
@endsection
