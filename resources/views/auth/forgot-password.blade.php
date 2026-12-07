@extends('layouts.derrick')
@section('title', 'Pemulihan Kata Sandi | OGIP 2027')
@section('banner_kicker', 'OGIP 2027 · Pemulihan Akun')
@section('banner_title', 'Reset password')
@section('banner_subtitle', 'Masukkan alamat email ketua tim terdaftar untuk menerima tautan pemulihan kata sandi.')

@section('content')
<div data-motion-card class="liquid-glass-card liquid-glass-text max-w-xl rounded-[28px] p-6 sm:p-8">
    @if(session('reset_sent'))
        <div role="status" class="rounded-2xl border border-emerald-300/50 bg-emerald-500/20 p-5 text-sm leading-6 text-emerald-50">
            {{ session('reset_sent') }}
        </div>
    @else
        <form method="POST" action="{{ route('password.email', [], false) }}" class="space-y-6">
            @csrf
            <div class="space-y-2">
                <label for="email" class="block text-[13.5px] font-medium text-white/90">Email ketua tim</label>
                <input id="email" name="email" type="email" inputmode="email" autocapitalize="none" autocorrect="off" spellcheck="false"
                       value="{{ old('email') }}" required
                       placeholder="ketua@kampus.ac.id" class="liquid-glass-input">
                @error('email')
                    <p class="text-xs font-medium text-rose-200">{{ $message }}</p>
                @enderror
            </div>

            <button type="submit" class="mainframe-pill-primary w-full cursor-pointer sm:w-auto">
                Kirim tautan pemulihan &rarr;
            </button>
        </form>
    @endif

    <p class="mt-7 border-t border-white/20 pt-5 text-[13.5px] text-white/80">
        Sudah ingat kata sandi?
        <a href="{{ route('sign-in', [], false) }}" class="font-medium text-white underline underline-offset-4 hover:text-white/85">Kembali ke Log in.</a>
    </p>
</div>
@endsection
