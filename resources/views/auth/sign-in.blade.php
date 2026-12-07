@extends('layouts.derrick')
@section('title', 'Log in | OGIP 2027')
@section('banner_kicker', 'OGIP 2027 · Portal Ketua Tim')
@section('banner_title', 'Log in')
@section('banner_subtitle', 'Masuk dengan akun ketua tim untuk melanjutkan pendaftaran atau memantau status verifikasi berkas & pembayaran.')

@section('content')
<div data-motion-card class="liquid-glass-card liquid-glass-text max-w-xl rounded-[28px] p-6 sm:p-8">
    @if($errors->any())
        <div role="alert" class="mb-6 rounded-2xl border border-rose-300/55 bg-rose-500/20 p-4 text-sm font-medium text-rose-100">
            {{ $errors->first() }}
        </div>
    @endif

    <form method="POST" action="{{ route('sign-in.post', [], false) }}" class="space-y-5">
        @csrf
        <div class="space-y-2">
            <label for="email" class="block text-[13.5px] font-medium text-white/90">Email ketua tim</label>
            <input id="email" name="email" type="email" inputmode="email" autocapitalize="none" autocorrect="off" spellcheck="false"
                   value="{{ old('email') }}" required autocomplete="email"
                   placeholder="ketua@kampus.ac.id" class="liquid-glass-input">
        </div>

        <div class="space-y-2">
            <label for="password" class="block text-[13.5px] font-medium text-white/90">Kata sandi</label>
            <input id="password" name="password" type="password" required autocomplete="current-password"
                   placeholder="Masukkan kata sandi" class="liquid-glass-input">
        </div>

        <div class="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
            <button type="submit" class="mainframe-pill-primary w-full cursor-pointer sm:w-auto">
                Log in &rarr;
            </button>
            <a href="{{ route('auth.google', [], false) }}" class="mainframe-pill-glass w-full sm:w-auto">
                <svg viewBox="0 0 24 24" class="h-4 w-4 shrink-0" aria-hidden="true">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <span>Masuk dengan Google</span>
            </a>
        </div>
    </form>

    <div class="mt-7 space-y-2 border-t border-white/20 pt-5 text-[13.5px] text-white/80">
        <p>
            Lupa kata sandi?
            <a href="{{ route('password.request', [], false) }}" class="font-medium text-white underline underline-offset-4 hover:text-white/85">Atur ulang kata sandi.</a>
        </p>
        <p>
            Belum mendaftarkan akun tim?
            <a href="{{ route('sign-up', [], false) }}" class="font-medium text-white underline underline-offset-4 hover:text-white/85">Daftar akun ketua tim.</a>
        </p>
    </div>
</div>
@endsection
