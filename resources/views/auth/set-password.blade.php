@extends('layouts.derrick')
@section('title', 'Tetapkan Kata Sandi | OGIP 2027')
@section('banner_kicker', 'OGIP 2027 · Keamanan Akun')
@section('banner_title', 'Tetapkan kata sandi')
@section('banner_subtitle', 'Lengkapi kata sandi dan nomor WhatsApp aktif ketua tim sebelum melanjutkan ke pendaftaran lomba.')

@section('content')
<div data-motion-card class="liquid-glass-card liquid-glass-text max-w-xl rounded-[28px] p-6 sm:p-8">
    <form method="POST" action="{{ route('password.setup.store', [], false) }}" class="space-y-5">
        @csrf
        <div class="space-y-1.5">
            <label for="phone" class="block text-[13.5px] font-medium text-white/90">Nomor WhatsApp aktif ketua tim</label>
            <input id="phone" name="phone" type="tel" inputmode="tel" autocapitalize="none" autocorrect="off"
                   value="{{ old('phone', $user->phone) }}" required
                   placeholder="081234567890" class="liquid-glass-input font-mono tabular-nums">
        </div>

        <div class="space-y-1.5">
            <label for="password" class="block text-[13.5px] font-medium text-white/90">Kata sandi baru</label>
            <input id="password" name="password" type="password" required minlength="8" autocomplete="new-password"
                   placeholder="Minimal 8 karakter" class="liquid-glass-input">
            @error('password')
                <p class="text-xs font-medium text-rose-200">{{ $message }}</p>
            @enderror
        </div>

        <div class="space-y-1.5">
            <label for="password_confirmation" class="block text-[13.5px] font-medium text-white/90">Konfirmasi kata sandi</label>
            <input id="password_confirmation" name="password_confirmation" type="password" required minlength="8" autocomplete="new-password"
                   placeholder="Ketik ulang kata sandi" class="liquid-glass-input">
        </div>

        <button type="submit" class="mainframe-pill-primary w-full cursor-pointer sm:w-auto">
            Simpan &amp; buka portal pendaftaran &rarr;
        </button>
    </form>
</div>
@endsection
