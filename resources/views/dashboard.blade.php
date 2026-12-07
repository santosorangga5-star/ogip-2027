@extends('layouts.derrick')
@section('title', 'Competition Registration | OGIP 2027')
@section('banner_kicker', 'Ketua tim: ' . $user->name . ' (' . $user->email . ')')
@section('banner_title', 'Competition registration')

@php
    $statusLabels = [
        'draft' => ['label' => 'Draft', 'pill' => 'border-white/35 bg-white/12 text-white', 'dot' => 'bg-white/75', 'desc' => 'Progres tersimpan sebagai draft dan belum dikirim ke panitia.'],
        'menunggu_verifikasi' => ['label' => 'Menunggu Verifikasi', 'pill' => 'border-amber-300/55 bg-amber-400/20 text-amber-100', 'dot' => 'bg-amber-300', 'desc' => 'Sudah terkirim dan sedang diperiksa oleh panitia OGIP 2027.'],
        'perlu_revisi' => ['label' => 'Perlu Revisi', 'pill' => 'border-rose-300/60 bg-rose-500/25 text-rose-100', 'dot' => 'bg-rose-300', 'desc' => 'Panitia memberikan catatan perbaikan. Perbarui bagian terkait lalu kirim ulang.'],
        'terverifikasi' => ['label' => 'Terverifikasi', 'pill' => 'border-emerald-300/60 bg-emerald-500/25 text-emerald-100', 'dot' => 'bg-emerald-300', 'desc' => 'Seluruh berkas anggota tim telah diperiksa dan disetujui panitia.'],
        'lunas' => ['label' => 'Lunas', 'pill' => 'border-emerald-300/60 bg-emerald-500/25 text-emerald-100', 'dot' => 'bg-emerald-300', 'desc' => 'Pembayaran pendaftaran tim telah cocok dan dinyatakan lunas.'],
    ];

    $activeMembers = $team ? $team->members->where('position', '<=', $team->members_count) : collect();
    $uploadedDocsCount = $activeMembers->flatMap(fn ($m) => $m->documents)->count();
    $requiredDocsCount = ($team ? $team->members_count : 3) * count($docTypes);
    $hasRevisionDocs = $activeMembers->flatMap(fn ($m) => $m->documents)->contains(fn ($d) => $d->status === 'perlu_revisi');

    $isInternational = $team && $team->category === 'international';
    $currency = $isInternational ? 'USD' : 'IDR';
    $expectedFee = $team && $team->competition
        ? ($isInternational ? $team->competition->fee_usd : $team->competition->fee_idr)
        : 0;
    $formattedExpectedFee = $currency === 'USD'
        ? 'USD ' . number_format($expectedFee, 0, '.', ',')
        : 'Rp ' . number_format($expectedFee, 0, ',', '.');

    $bankName = $isInternational ? 'Bank Mandiri (SWIFT: BMRIIDJA)' : 'Bank Mandiri';
    $bankAccount = $isInternational ? '1370020270027' : '1370020270019';
    $bcaAccount = '8610427910';
    $qrisNmid = 'ID1026586827317';
    $bankHolder = 'HMTM UPN Veteran Yogyakarta - OGIP 2027';
@endphp

@section('content')
<div class="grid items-start gap-10 lg:grid-cols-[300px_1fr] lg:gap-14">
    {{-- =================================================================== --}}
    {{-- LEFT STICKY DERRICK SUMMARY & GOLDEN FEE SIDEBAR                    --}}
    {{-- =================================================================== --}}
    <aside class="liquid-glass-card liquid-glass-text order-2 rounded-[28px] p-6 lg:sticky lg:top-28 lg:order-1">
        <div>
            <p class="text-xs font-medium text-navy-muted">Current batch</p>
            <p class="font-display mt-1 text-2xl font-extrabold text-cobalt">Regular Registration</p>
        </div>

        <div class="my-4 border-t border-navy-border/15 pt-4">
            <p class="text-xs font-medium text-navy-muted">Kuota tim</p>
            <p class="font-display mt-1 text-2xl font-extrabold text-cobalt">
                {{ $team ? $team->members_count . ' members' : '3 to 5 members' }}
            </p>
        </div>

        <div class="my-4 border-t border-navy-border/15 pt-4">
            <p class="text-xs font-medium text-navy-muted">Closes on</p>
            <p class="font-display mt-1 text-2xl font-extrabold text-cobalt">20 Feb 2027</p>
        </div>

        <div class="mt-5 border-t border-navy-border/15 pt-5">
            <h2 class="font-display text-3xl font-extrabold text-cobalt">Payment</h2>

            <div class="mt-3 rounded-2xl border border-white/30 bg-white/14 p-5 text-white">
                <p class="text-xs font-semibold text-navy/80">Registration fee</p>
                @if($team && $team->competition)
                    <p class="font-display mt-1.5 text-2xl leading-tight font-extrabold">
                        {{ $formattedExpectedFee }}
                    </p>
                    <p class="mt-1 text-xs font-semibold text-navy/85">
                        {{ $team->competition->name }}
                    </p>
                @else
                    <p id="live-fee-text" class="font-display mt-1.5 text-xl leading-snug font-extrabold">
                        Choose a competition to see the fee
                    </p>
                    <p id="live-fee-sub" class="mt-1 hidden text-xs font-semibold text-navy/85"></p>
                @endif
            </div>

            <p class="mt-3 text-xs leading-5 text-navy-muted">
                You choose how to pay and upload proof in the final step.
            </p>
        </div>

        @if($team)
            @php
                $docMeta = $statusLabels[$team->documents_status] ?? $statusLabels['draft'];
                $payMeta = $statusLabels[$team->payment_status] ?? $statusLabels['draft'];
            @endphp
            <div class="mt-5 space-y-3 border-t border-navy-border/15 pt-5 text-xs">
                <div class="flex items-center justify-between gap-2">
                    <span class="font-bold text-navy">Status berkas</span>
                    <span class="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-bold {{ $docMeta['pill'] }}">
                        <span class="h-1.5 w-1.5 rounded-full {{ $docMeta['dot'] }}"></span>
                        {{ $docMeta['label'] }}
                    </span>
                </div>
                <div class="flex items-center justify-between gap-2">
                    <span class="font-bold text-navy">Status bayar</span>
                    <span class="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-bold {{ $payMeta['pill'] }}">
                        <span class="h-1.5 w-1.5 rounded-full {{ $payMeta['dot'] }}"></span>
                        {{ $payMeta['label'] }}
                    </span>
                </div>
            </div>
        @endif
    </aside>

    {{-- =================================================================== --}}
    {{-- RIGHT MAIN WORKSPACE COLUMN                                         --}}
    {{-- =================================================================== --}}
    <div class="order-1 min-w-0 space-y-8 lg:order-2">
        {{-- Section Tab Pills --}}
        <div class="liquid-glass-pill inline-flex max-w-full flex-wrap gap-1 rounded-2xl p-1">
            @foreach([['wizard', 'Alur Pendaftaran (1–5)'], ['status', 'Status & Grup Komunitas'], ['info', 'Pengumuman & Jadwal']] as [$key, $label])
                <a href="{{ route('dashboard', ['tab' => $key, 'step' => $activeStep], false) }}"
                   class="inline-flex min-h-10 items-center rounded-xl px-4 text-xs transition-all sm:px-5 sm:text-sm {{ $activeTab === $key ? 'bg-white font-medium text-slate-950 shadow-sm' : 'text-white/90 hover:bg-white/15 hover:text-white' }}">
                    {{ $label }}
                </a>
            @endforeach
        </div>

        @if(session('status'))
            <div role="status" class="liquid-glass-card rounded-2xl border-emerald-300/45 px-5 py-4 text-sm font-medium text-white">
                {{ session('status') }}
            </div>
        @endif

        @if($errors->any())
            <div role="alert" class="rounded-2xl border border-rose-300/55 bg-rose-500/20 px-5 py-4 text-sm font-medium text-rose-100">
                {{ $errors->first() }}
            </div>
        @endif

        {{-- =============================================================== --}}
        {{-- TAB 1: DERRICK 5-STEP SEQUENTIAL WIZARD                         --}}
        {{-- =============================================================== --}}
        @if($activeTab === 'wizard')
            <div class="space-y-8">
                {{-- Horizontal Numbered Circle Stepper --}}
                <nav aria-label="Registration steps" class="flex flex-wrap items-center gap-x-6 gap-y-3">
                    @foreach([[1, 'Competition'], [2, 'Team'], [3, 'Members'], [4, 'Documents'], [5, 'Payment']] as [$num, $title])
                        @php
                            $unlocked = $num <= $maxStep;
                            $isCurrent = $activeStep === $num;
                            $isDone = $team && ($num === 1 || $num < $maxStep);
                        @endphp
                        @if($unlocked)
                            <a href="{{ route('dashboard', ['tab' => 'wizard', 'step' => $num], false) }}" class="inline-flex min-h-11 items-center gap-2">
                                <span class="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold {{ ($isCurrent || $isDone) ? 'bg-white text-slate-950 shadow-sm' : 'border border-white/45 text-white' }}">
                                    {{ $num }}
                                </span>
                                <span class="text-sm {{ $isCurrent ? 'font-semibold text-white' : 'font-normal text-white/80' }}">{{ $title }}</span>
                            </a>
                        @else
                            <span class="inline-flex min-h-11 cursor-not-allowed items-center gap-2.5 opacity-45">
                                <span class="flex h-8 w-8 items-center justify-center rounded-full border border-white/40 text-xs font-bold text-white">
                                    {{ $num }}
                                </span>
                                <span class="text-sm font-normal text-white">{{ $title }}</span>
                            </span>
                        @endif
                    @endforeach
                </nav>

                {{-- STEP 1: CHOOSE COMPETITION (LOCKED PERMANENTLY ONCE CONFIRMED) --}}
                @if($activeStep === 1)
                    <div class="space-y-7">
                        <div>
                            <h2 data-split-heading class="font-display text-2xl font-extrabold text-cobalt sm:text-3xl">
                                Step 1 of 5: Competition
                            </h2>
                            <p class="mt-2 text-sm font-bold text-navy">Choose your competition</p>
                        </div>

                        @if($team && $team->competition)
                            <div data-motion-card class="liquid-glass-card space-y-4 rounded-[28px] p-6 sm:p-8">
                                <div class="flex items-center justify-between gap-2">
                                    <span class="text-xs font-bold text-cobalt">Cabang lomba telah dikunci permanen</span>
                                    <span class="font-mono text-xs text-navy-muted">1 akun = 1 tim</span>
                                </div>
                                <h3 class="font-display text-2xl font-extrabold text-navy">{{ $team->competition->name }}</h3>
                                <p class="text-sm leading-6 text-navy/85">{{ $team->competition->description }}</p>
                                <p class="font-mono text-xs font-bold text-navy">
                                    National: Rp {{ number_format($team->competition->fee_idr, 0, ',', '.') }} · International: USD {{ $team->competition->fee_usd }}
                                </p>
                                <div class="pt-2">
                                    <a href="{{ route('dashboard', ['tab' => 'wizard', 'step' => 2], false) }}" class="derrick-pill-primary w-full sm:w-auto">
                                        Next: Team information &rarr;
                                    </a>
                                </div>
                            </div>
                        @else
                            <form id="select-comp-form" method="POST" action="{{ route('portal.select-competition', [], false) }}" class="space-y-7">
                                @csrf
                                <div class="grid gap-3.5 sm:grid-cols-2">
                                    @foreach($competitions as $comp)
                                        <label data-comp-card class="liquid-glass-card derrick-tile flex cursor-pointer items-center gap-3.5 rounded-2xl p-4 hover:bg-white/16">
                                            <input type="radio" name="competition_id" value="{{ $comp->id }}" required
                                                   data-fee-idr="Rp {{ number_format($comp->fee_idr, 0, ',', '.') }}"
                                                   data-fee-usd="USD {{ $comp->fee_usd }}"
                                                   data-comp-name="{{ $comp->name }}"
                                                   class="h-4 w-4 shrink-0 accent-white">
                                            <span aria-hidden="true" class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-white/12 text-white">
                                                <svg viewBox="0 0 24 24" class="h-6 w-6" fill="none">
                                                    <path d="M12 2.5C12 2.5 5.5 10.2 5.5 15C5.5 18.5899 8.41015 21.5 12 21.5C15.5899 21.5 18.5 18.5899 18.5 15C18.5 10.2 12 2.5 12 2.5Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
                                                    <path d="M12 8.5L9.5 17.5M12 8.5L14.5 17.5M10.2 14.5H13.8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
                                                </svg>
                                            </span>
                                            <span class="min-w-0">
                                                <span class="font-display block text-base leading-snug font-bold text-navy">{{ $comp->name }}</span>
                                                <span class="mt-0.5 block text-xs text-navy-muted">
                                                    3 to 5 members · Rp {{ number_format($comp->fee_idr, 0, ',', '.') }} / USD {{ $comp->fee_usd }}
                                                </span>
                                            </span>
                                        </label>
                                    @endforeach
                                </div>

                                <div class="liquid-glass-card rounded-[28px] p-6 sm:p-8">
                                    <h3 class="font-display text-2xl font-extrabold text-navy">
                                        Prepare your required document proof
                                    </h3>
                                    <p class="mt-2.5 text-sm leading-6 text-navy/85">
                                        Setiap anggota tim (termasuk ketua tim) wajib menyiapkan 5 berkas berikut dalam format JPG, PNG, atau WebP (maks. 5 MB per berkas):
                                    </p>
                                    <ul class="mt-4 list-disc space-y-1.5 pl-5 text-sm font-medium text-navy">
                                        @foreach($docTypes as $dt)
                                            <li>{{ $dt['label'] }}</li>
                                        @endforeach
                                    </ul>
                                    <div class="mt-5 space-y-1 text-sm text-navy">
                                        <p>
                                            Follow our Instagram account:
                                            <a href="https://www.instagram.com/ogip2027/" target="_blank" rel="noreferrer" class="font-bold underline underline-offset-4 hover:text-cobalt">@ogip2027</a>
                                            &amp;
                                            <a href="https://www.instagram.com/hmtm.upnyk/" target="_blank" rel="noreferrer" class="font-bold underline underline-offset-4 hover:text-cobalt">@hmtm.upnyk</a>
                                        </p>
                                        <p>
                                            Need the twibbon?
                                            <a href="https://www.instagram.com/ogip2027/" target="_blank" rel="noreferrer" class="font-bold underline underline-offset-4 hover:text-cobalt">Open the twibbon guide</a>
                                        </p>
                                    </div>
                                </div>

                                <div id="lock-trigger-wrap">
                                    <button type="button" id="btn-open-lock-confirm" class="derrick-pill-primary">
                                        Next
                                    </button>
                                </div>

                                <div id="lock-confirm-box" class="liquid-glass-card hidden rounded-[28px] border-white/60 p-6">
                                    <p class="font-display text-xl font-extrabold text-navy">Konfirmasi penguncian cabang lomba</p>
                                    <p class="mt-1.5 text-sm leading-6 text-navy/85">
                                        Pilihan cabang lomba <strong id="lock-comp-title" class="text-cobalt"></strong> akan dikunci permanen untuk akun ini dan hanya dapat diubah oleh panitia.
                                    </p>
                                    <div class="mt-5 flex flex-wrap gap-3">
                                        <button type="submit" class="derrick-pill-primary">Ya, kunci cabang lomba</button>
                                        <button type="button" id="btn-cancel-lock" class="derrick-pill-outline">Batal</button>
                                    </div>
                                </div>
                            </form>
                        @endif
                    </div>
                @endif

                {{-- STEP 2: TEAM INFORMATION & 3-5 MEMBER COUNT --}}
                @if($activeStep === 2 && $team)
                    <form method="POST" action="{{ route('portal.team-info', [], false) }}" class="liquid-glass-card space-y-6 rounded-[28px] p-6 sm:p-8">
                        @csrf
                        <h2 data-split-heading class="font-display text-2xl font-extrabold text-cobalt sm:text-3xl">
                            Step 2 of 5: Team and university
                        </h2>

                        <div class="space-y-2">
                            <label for="team_name" class="block text-sm font-bold text-navy">Team name</label>
                            <input id="team_name" name="team_name" value="{{ old('team_name', $team->team_name) }}"
                                   placeholder="Contoh: Patra Nusantara" class="derrick-input">
                        </div>

                        <div class="space-y-2">
                            <label for="university" class="block text-sm font-bold text-navy">University / Institution</label>
                            <input id="university" name="university" value="{{ old('university', $team->university) }}"
                                   placeholder='Contoh: UPN "Veteran" Yogyakarta' class="derrick-input">
                        </div>

                        <div class="space-y-2">
                            <span class="block text-sm font-bold text-navy">Team category</span>
                            <div class="grid gap-3 sm:grid-cols-2">
                                @foreach([['national', 'National Team (IDR)', 'Rp ' . number_format($team->competition->fee_idr, 0, ',', '.')], ['international', 'International Team (USD)', 'USD ' . $team->competition->fee_usd]] as [$val, $lbl, $feeStr])
                                    <label class="flex min-h-12 cursor-pointer items-center justify-between rounded-xl border-[1.5px] border-navy-border bg-sand-card px-4 py-3 text-sm font-bold">
                                        <span class="flex items-center gap-2.5">
                                            <input type="radio" name="category" value="{{ $val }}" {{ old('category', $team->category) === $val ? 'checked' : '' }} class="h-4 w-4 accent-cobalt">
                                            <span>{{ $lbl }}</span>
                                        </span>
                                        <span class="font-mono text-xs text-cobalt">{{ $feeStr }}</span>
                                    </label>
                                @endforeach
                            </div>
                        </div>

                        <div class="space-y-2">
                            <span class="block text-sm font-bold text-navy">Jumlah anggota tim (termasuk ketua tim)</span>
                            <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
                                @foreach([3, 4, 5] as $cnt)
                                    <label class="flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border-[1.5px] border-navy-border bg-sand-card px-4 py-3 text-sm font-bold">
                                        <input type="radio" name="members_count" value="{{ $cnt }}" {{ (int) old('members_count', $team->members_count) === $cnt ? 'checked' : '' }} class="h-4 w-4 accent-cobalt">
                                        <span>{{ $cnt }} anggota</span>
                                    </label>
                                @endforeach
                            </div>
                        </div>

                        <div class="flex flex-wrap items-center gap-3 pt-3">
                            <button type="submit" name="save_as_draft" value="0" class="derrick-pill-primary">
                                Next: Team members &rarr;
                            </button>
                            <button type="submit" name="save_as_draft" value="1" class="derrick-pill-outline">
                                Simpan draft
                            </button>
                        </div>
                    </form>
                @endif

                {{-- STEP 3: TEAM MEMBERS (AUTO-FILL LEADER) --}}
                @if($activeStep === 3 && $team)
                    <form method="POST" action="{{ route('portal.members', [], false) }}" class="space-y-6">
                        @csrf
                        <div>
                            <h2 data-split-heading class="font-display text-2xl font-extrabold text-cobalt sm:text-3xl">
                                Step 3 of 5: Team members ({{ $team->members_count }} members)
                            </h2>
                            <p class="mt-1.5 text-sm text-navy-muted">
                                Data ketua tim pada urutan pertama terisi otomatis dari akun Anda.
                            </p>
                        </div>

                        <div class="space-y-5">
                            @for($pos = 1; $pos <= $team->members_count; $pos++)
                                @php
                                    $m = $team->members->firstWhere('position', $pos);
                                    $isLead = $pos === 1;
                                @endphp
                                <div class="rounded-2xl border-[1.5px] border-navy-border bg-sand-card p-5 sm:p-6">
                                    <div class="mb-4 flex items-center justify-between border-b border-navy-border/15 pb-3">
                                        <span class="font-display text-lg font-extrabold text-navy">
                                            {{ $isLead ? 'Member 1 — Team Lead (otomatis dari akun)' : 'Member ' . $pos }}
                                        </span>
                                        <span class="font-mono text-xs font-bold text-cobalt">0{{ $pos }} / 0{{ $team->members_count }}</span>
                                    </div>

                                    <div class="grid gap-4 sm:grid-cols-3">
                                        <div class="space-y-1.5">
                                            <label class="block text-xs font-bold text-navy">Nama lengkap</label>
                                            <input name="members[{{ $pos }}][full_name]"
                                                   value="{{ $isLead ? $user->name : old("members.{$pos}.full_name", $m?->full_name) }}"
                                                   {{ $isLead ? 'disabled' : '' }}
                                                   placeholder="Nama sesuai KTM" class="derrick-input">
                                        </div>
                                        <div class="space-y-1.5">
                                            <label class="block text-xs font-bold text-navy">Email</label>
                                            <input type="email" inputmode="email" autocapitalize="none" autocorrect="off" spellcheck="false"
                                                   name="members[{{ $pos }}][email]"
                                                   value="{{ $isLead ? $user->email : old("members.{$pos}.email", $m?->email) }}"
                                                   {{ $isLead ? 'disabled' : '' }}
                                                   placeholder="email@kampus.ac.id" class="derrick-input">
                                        </div>
                                        <div class="space-y-1.5">
                                            <label class="block text-xs font-bold text-navy">Nomor WhatsApp</label>
                                            <input type="tel" inputmode="tel" autocapitalize="none" autocorrect="off"
                                                   name="members[{{ $pos }}][phone]"
                                                   value="{{ old("members.{$pos}.phone", $m?->phone ?: ($isLead ? $user->phone : '')) }}"
                                                   placeholder="081234567890" class="derrick-input font-mono tabular-nums">
                                        </div>
                                    </div>
                                </div>
                            @endfor
                        </div>

                        <div class="flex flex-wrap items-center gap-3 pt-2">
                            <button type="submit" name="save_as_draft" value="0" class="derrick-pill-primary">
                                Next: Upload 5 documents &rarr;
                            </button>
                            <button type="submit" name="save_as_draft" value="1" class="derrick-pill-outline">
                                Simpan draft
                            </button>
                        </div>
                    </form>
                @endif

                {{-- STEP 4: UPLOAD 5 IMAGES PER MEMBER (AUTO-RESIZE IN BROWSER) --}}
                @if($activeStep === 4 && $team)
                    <div class="space-y-6">
                        <div class="flex flex-wrap items-end justify-between gap-4">
                            <div>
                                <h2 data-split-heading class="font-display text-2xl font-extrabold text-cobalt sm:text-3xl">
                                    Step 4 of 5: Upload required documents
                                </h2>
                                <p class="mt-1.5 text-sm text-navy-muted">
                                    Format JPG, PNG, atau WebP, maksimal 5 MB per berkas.
                                </p>
                            </div>
                            <span id="team-doc-progress" class="rounded-full bg-strata px-4 py-1.5 font-mono text-xs font-extrabold text-navy tabular-nums">
                                Progres: {{ $uploadedDocsCount }}/{{ $requiredDocsCount }} berkas
                            </span>
                        </div>

                        <div class="rounded-2xl bg-sand-panel p-5 text-sm text-navy">
                            Follow Instagram resmi
                            <a href="https://www.instagram.com/ogip2027/" target="_blank" rel="noreferrer" class="font-bold underline underline-offset-4 hover:text-cobalt">@ogip2027</a>
                            &amp;
                            <a href="https://www.instagram.com/hmtm.upnyk/" target="_blank" rel="noreferrer" class="font-bold underline underline-offset-4 hover:text-cobalt">@hmtm.upnyk</a>
                            @if($team->competition?->twibbon_guide_url)
                                · <a href="{{ $team->competition->twibbon_guide_url }}" target="_blank" rel="noreferrer" class="font-bold underline underline-offset-4 hover:text-cobalt">Buka panduan Twibbon</a>
                            @endif
                        </div>

                        @foreach($activeMembers as $member)
                            <div class="liquid-glass-card rounded-[28px] p-6">
                                <div class="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-navy-border/15 pb-3">
                                    <div>
                                        <h3 class="font-display text-lg font-extrabold text-navy">
                                            {{ $member->position }}. {{ $member->full_name ?: 'Anggota ' . $member->position }}
                                            {{ $member->is_leader ? '(Team Lead)' : '' }}
                                        </h3>
                                        <p class="text-xs text-navy-muted">{{ $member->email }}</p>
                                    </div>
                                    <span class="rounded-full border border-navy-border/30 bg-sand-panel px-3 py-1 font-mono text-xs font-bold tabular-nums">
                                        {{ $member->documents->count() }}/{{ count($docTypes) }} berkas
                                    </span>
                                </div>

                                <div class="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                                    @foreach($docTypes as $docKey => $docMeta)
                                        @php
                                            $existingDoc = $member->documents->firstWhere('doc_type', $docKey);
                                            $slotId = "slot-{$member->id}-{$docKey}";
                                        @endphp
                                        <div id="{{ $slotId }}" class="flex flex-col justify-between rounded-2xl border {{ $existingDoc && $existingDoc->status === 'perlu_revisi' ? 'border-rose-300/70 bg-rose-500/15' : 'border-white/25 bg-white/8' }} p-4">
                                            <div>
                                                <div class="flex items-center justify-between gap-2">
                                                    <span class="font-mono text-xs font-bold text-cobalt">{{ $docMeta['index'] }}</span>
                                                    <span data-slot-status class="text-xs font-bold text-navy-muted">
                                                        {{ $existingDoc ? ($statusLabels[$existingDoc->status]['label'] ?? 'Tersimpan') : 'Kosong' }}
                                                    </span>
                                                </div>
                                                <p class="mt-2 text-sm font-bold text-navy">{{ $docMeta['label'] }}</p>
                                                <p class="mt-1 text-xs leading-5 text-navy-muted">{{ $docMeta['hint'] }}</p>

                                                <div data-slot-preview class="mt-3 {{ $existingDoc ? '' : 'hidden' }} overflow-hidden rounded-lg border border-navy-border/25 bg-sand-panel">
                                                    <img data-slot-img src="{{ $existingDoc ? route('files.doc', $existingDoc, false) : '' }}"
                                                         alt="{{ $docMeta['label'] }}" class="h-28 w-full object-cover">
                                                    <div class="flex items-center justify-between px-2.5 py-1 text-xs text-navy-muted">
                                                        <span data-slot-name class="truncate">{{ $existingDoc?->file_name }}</span>
                                                        <span data-slot-size class="shrink-0 font-mono">{{ $existingDoc ? max(1, (int) round($existingDoc->file_size / 1024)) . ' KB' : '' }}</span>
                                                    </div>
                                                </div>

                                                <p data-slot-note class="mt-2 hidden text-xs font-semibold text-cobalt"></p>

                                                @if($existingDoc?->admin_note)
                                                    <div class="mt-2.5 rounded-lg border border-rose-300/50 bg-rose-500/20 p-2.5 text-xs text-rose-100">
                                                        <strong>Catatan panitia:</strong> {{ $existingDoc->admin_note }}
                                                    </div>
                                                @endif
                                            </div>

                                            @if($team->documents_status !== 'terverifikasi')
                                                <div class="mt-4">
                                                    <input type="file" id="input-{{ $slotId }}" accept="image/*"
                                                           data-doc-upload
                                                           data-member-id="{{ $member->id }}"
                                                           data-doc-type="{{ $docKey }}"
                                                           data-slot-target="{{ $slotId }}"
                                                           data-had-file="{{ $existingDoc ? '1' : '0' }}"
                                                           class="sr-only">
                                                    <label for="input-{{ $slotId }}" class="derrick-pill-outline w-full cursor-pointer text-xs">
                                                        <span data-slot-btn-text>{{ $existingDoc ? 'Ganti berkas' : 'Choose file' }}</span>
                                                    </label>
                                                </div>
                                            @endif
                                        </div>
                                    @endforeach
                                </div>
                            </div>
                        @endforeach

                        <form method="POST" action="{{ route('portal.documents.finalize', [], false) }}" class="flex flex-wrap items-center gap-3 pt-2">
                            @csrf
                            <button type="submit" name="action" value="submit_documents" class="derrick-pill-primary"
                                    {{ ($team->documents_status === 'menunggu_verifikasi' || $team->documents_status === 'terverifikasi') ? 'disabled' : '' }}>
                                {{ $team->documents_status === 'perlu_revisi' ? 'Kirim ulang perbaikan berkas' : 'Next: Payment' }} &rarr;
                            </button>
                            <button type="submit" name="action" value="save_draft" class="derrick-pill-outline">
                                Simpan draft
                            </button>
                        </form>
                    </div>
                @endif

                {{-- STEP 5: PAYMENT & PROOF UPLOAD --}}
                @if($activeStep === 5 && $team)
                    <div class="space-y-6">
                        <h2 data-split-heading class="font-display text-2xl font-extrabold text-cobalt sm:text-3xl">
                            Step 5 of 5: Payment
                        </h2>

                        <div class="liquid-glass-card space-y-5 rounded-[28px] p-6 sm:p-8">
                            <div>
                                <p class="text-xs font-semibold tracking-wider text-white/85 uppercase">Pilih Metode Pembayaran</p>
                                <div class="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                                    <button type="button" data-pay-method="bca"
                                            class="flex min-h-11 w-full flex-col items-center justify-between gap-2 rounded-2xl border border-white bg-white/18 p-3 text-center transition-all cursor-pointer">
                                        <div class="h-14 w-full overflow-hidden rounded-xl bg-[#005faf]">
                                            <img src="/assets/payments/bca.jpg" alt="Bank BCA" class="h-full w-full object-cover">
                                        </div>
                                        <span class="text-xs font-semibold text-white">Bank BCA</span>
                                    </button>
                                    <button type="button" data-pay-method="mandiri"
                                            class="flex min-h-11 w-full flex-col items-center justify-between gap-2 rounded-2xl border border-white/25 bg-white/8 p-3 text-center transition-all hover:bg-white/14 cursor-pointer">
                                        <div class="h-14 w-full overflow-hidden rounded-xl bg-[#002e5b]">
                                            <img src="/assets/payments/mandiri.jpg" alt="Bank Mandiri" class="h-full w-full object-cover">
                                        </div>
                                        <span class="text-xs font-semibold text-white">Bank Mandiri</span>
                                    </button>
                                    <button type="button" data-pay-method="qris"
                                            class="flex min-h-11 w-full flex-col items-center justify-between gap-2 rounded-2xl border border-white/25 bg-white/8 p-3 text-center transition-all hover:bg-white/14 cursor-pointer">
                                        <div class="h-14 w-full overflow-hidden rounded-xl bg-white p-1">
                                            <img src="/assets/payments/qris-thumb.jpg" alt="QRIS Rangga Panji" class="h-full w-full object-contain">
                                        </div>
                                        <span class="text-xs font-semibold text-white">QRIS</span>
                                    </button>
                                </div>
                            </div>

                            {{-- Panel BCA --}}
                            <div id="pay-panel-bca" class="rounded-2xl border border-white/25 bg-white/8 p-5">
                                <div class="flex flex-wrap items-center justify-between gap-4">
                                    <div class="flex items-center gap-3.5">
                                        <img src="/assets/payments/bca.jpg" alt="Logo BCA" class="h-14 w-24 shrink-0 rounded-xl border border-white/25 object-cover">
                                        <div>
                                            <p class="text-xs font-medium text-white/75">Transfer Bank BCA</p>
                                            <p class="font-mono mt-0.5 text-2xl font-extrabold tracking-wide text-white tabular-nums">{{ $bcaAccount }}</p>
                                            <p class="mt-0.5 text-xs text-white/80">a.n. {{ $bankHolder }}</p>
                                        </div>
                                    </div>
                                    <button type="button" onclick="window.ogipCopyText('{{ $bcaAccount }}', this, 'Rekening BCA disalin ✓')"
                                            class="derrick-pill-outline text-xs">
                                        Salin No. Rek BCA
                                    </button>
                                </div>
                            </div>

                            {{-- Panel Mandiri --}}
                            <div id="pay-panel-mandiri" class="hidden rounded-2xl border border-white/25 bg-white/8 p-5">
                                <div class="flex flex-wrap items-center justify-between gap-4">
                                    <div class="flex items-center gap-3.5">
                                        <img src="/assets/payments/mandiri.jpg" alt="Logo Mandiri" class="h-14 w-24 shrink-0 rounded-xl border border-white/25 object-cover">
                                        <div>
                                            <p class="text-xs font-medium text-white/75">Transfer {{ $bankName }}</p>
                                            <p class="font-mono mt-0.5 text-2xl font-extrabold tracking-wide text-white tabular-nums">{{ $bankAccount }}</p>
                                            <p class="mt-0.5 text-xs text-white/80">a.n. {{ $bankHolder }}</p>
                                        </div>
                                    </div>
                                    <button type="button" onclick="window.ogipCopyText('{{ $bankAccount }}', this, 'Rekening Mandiri disalin ✓')"
                                            class="derrick-pill-outline text-xs">
                                        Salin No. Rek Mandiri
                                    </button>
                                </div>
                            </div>

                            {{-- Panel QRIS (Hanya QRIS + Nama Rangga Panji) --}}
                            <div id="pay-panel-qris" class="hidden rounded-2xl border border-white/25 bg-white/8 p-5">
                                <div class="flex flex-col items-center gap-5 sm:flex-row sm:items-center">
                                    <a href="/assets/payments/qris.jpg" target="_blank" rel="noreferrer" class="shrink-0 overflow-hidden rounded-2xl border border-white/35 bg-white p-2 shadow-sm">
                                        <img src="/assets/payments/qris.jpg" alt="QRIS Rangga Panji" class="h-auto w-52 rounded-xl object-contain sm:w-44">
                                    </a>
                                    <div class="space-y-3 text-center sm:text-left">
                                        <div>
                                            <p class="text-xs font-medium tracking-wider text-white/75 uppercase">QRIS</p>
                                            <p class="mt-1 text-xl font-bold text-white">Rangga Panji</p>
                                        </div>
                                        <div class="flex flex-wrap justify-center gap-2 sm:justify-start">
                                            <a href="/assets/payments/qris.jpg" download="QRIS-Rangga-Panji.jpg" class="derrick-pill-outline text-xs">
                                                Simpan Gambar QRIS
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <p class="border-t border-white/20 pt-3.5 text-xs text-white/85">
                                Nominal wajib dibayar: <strong class="font-mono text-white">{{ $formattedExpectedFee }}</strong> · Berita transfer: <strong class="font-mono text-white">OGIP2027 - {{ $team->competition?->code }} - {{ $team->team_name ?: 'Tim' }}</strong>
                            </p>
                        </div>

                        @if($team->payment?->admin_note)
                            <div class="rounded-2xl border border-rose-300/55 bg-rose-500/20 p-4 text-sm font-medium text-rose-100">
                                Catatan revisi pembayaran dari panitia: {{ $team->payment->admin_note }}
                            </div>
                        @endif

                        @if(!in_array($team->payment_status, ['menunggu_verifikasi', 'lunas'], true))
                            <form id="payment-form" method="POST" action="{{ route('portal.payment', [], false) }}" enctype="multipart/form-data" class="liquid-glass-card space-y-5 rounded-[28px] p-6 sm:p-8">
                                @csrf
                                <div class="grid gap-4 sm:grid-cols-2">
                                    <div class="space-y-1.5">
                                        <label for="sender_name" class="block text-sm font-bold text-navy">Nama pemilik rekening pengirim</label>
                                        <input id="sender_name" name="sender_name" required
                                               value="{{ old('sender_name', $team->payment?->sender_name ?? $user->name) }}"
                                               placeholder="Nama sesuai rekening" class="derrick-input">
                                    </div>
                                    <div class="space-y-1.5">
                                        <label for="sender_bank" class="block text-sm font-bold text-navy">Bank asal / Metode pembayaran</label>
                                        <input id="sender_bank" name="sender_bank" required
                                               value="{{ old('sender_bank', $team->payment?->sender_bank ?? 'BCA') }}"
                                               placeholder="BCA / Mandiri / QRIS" class="derrick-input">
                                    </div>
                                    <div class="space-y-1.5">
                                        <label for="paid_date" class="block text-sm font-bold text-navy">Tanggal transfer</label>
                                        <input id="paid_date" name="paid_date" type="date" required
                                               value="{{ old('paid_date', $team->payment?->paid_date?->format('Y-m-d') ?? now()->format('Y-m-d')) }}"
                                               class="derrick-input font-mono tabular-nums">
                                    </div>
                                    <div class="space-y-1.5">
                                        <label for="paid_amount" class="block text-sm font-bold text-navy">Nominal dibayar ({{ $currency }})</label>
                                        <input id="paid_amount" name="paid_amount" type="number" inputmode="numeric" required
                                               value="{{ old('paid_amount', $team->payment?->paid_amount ?? $expectedFee) }}"
                                               class="derrick-input font-mono tabular-nums">
                                    </div>
                                </div>

                                <div class="space-y-2">
                                    <label for="proof" class="block text-sm font-bold text-navy">Bukti pembayaran (Foto atau PDF maks. 10 MB)</label>
                                    <input id="proof" name="proof" type="file" required accept="image/*,application/pdf"
                                           class="derrick-input py-2.5 text-sm">
                                    <p id="proof-resize-note" class="hidden text-xs font-semibold text-cobalt"></p>
                                </div>

                                <button type="submit" class="derrick-pill-primary">
                                    {{ $team->payment_status === 'perlu_revisi' ? 'Kirim ulang bukti pembayaran' : 'Kirim pendaftaran & pembayaran' }} &rarr;
                                </button>
                            </form>
                        @else
                            <div class="rounded-2xl border-[1.5px] border-navy-border bg-sand-card p-6 text-sm font-bold text-navy">
                                {{ $statusLabels[$team->payment_status]['desc'] ?? '' }}
                            </div>
                        @endif
                    </div>
                @endif
            </div>
        @endif

        {{-- =============================================================== --}}
        {{-- TAB 2: DUAL STATUS SUMMARY, REVISION NOTES, & COMMUNITY GROUP   --}}
        {{-- =============================================================== --}}
        @if($activeTab === 'status')
            @if(!$team)
                <div class="rounded-2xl bg-sand-panel p-8">
                    <h2 class="font-display text-2xl font-extrabold text-navy">Tim belum terdaftar pada cabang lomba</h2>
                    <p class="mt-2 text-sm text-navy-muted">Pilih cabang perlombaan terlebih dahulu pada Langkah 1.</p>
                    <a href="{{ route('dashboard', ['tab' => 'wizard', 'step' => 1], false) }}" class="derrick-pill-primary mt-5">Mulai Langkah 1</a>
                </div>
            @else
                @php
                    $dMeta = $statusLabels[$team->documents_status] ?? $statusLabels['draft'];
                    $pMeta = $statusLabels[$team->payment_status] ?? $statusLabels['draft'];
                @endphp
                <div class="grid gap-4 sm:grid-cols-2">
                    <div class="rounded-2xl border-[1.5px] border-navy-border bg-sand-card p-6">
                        <div class="flex items-center justify-between gap-2">
                            <span class="text-xs font-bold text-navy-muted">Jalur 1 · Status Berkas</span>
                            <span class="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold {{ $dMeta['pill'] }}">
                                <span class="h-1.5 w-1.5 rounded-full {{ $dMeta['dot'] }}"></span>{{ $dMeta['label'] }}
                            </span>
                        </div>
                        <p class="mt-3 text-sm leading-6 text-navy">{{ $dMeta['desc'] }}</p>
                        @if($team->documents_note)
                            <p class="mt-3 rounded-lg border border-rose-300/50 bg-rose-500/20 p-3 text-xs text-rose-100">
                                <strong>Catatan panitia:</strong> {{ $team->documents_note }}
                            </p>
                        @endif
                        @if($team->documents_status === 'perlu_revisi')
                            <a href="{{ route('dashboard', ['tab' => 'wizard', 'step' => 4], false) }}" class="derrick-pill-primary mt-4">Perbaiki berkas</a>
                        @endif
                    </div>

                    <div class="rounded-2xl border-[1.5px] border-navy-border bg-sand-card p-6">
                        <div class="flex items-center justify-between gap-2">
                            <span class="text-xs font-bold text-navy-muted">Jalur 2 · Status Pembayaran</span>
                            <span class="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold {{ $pMeta['pill'] }}">
                                <span class="h-1.5 w-1.5 rounded-full {{ $pMeta['dot'] }}"></span>{{ $pMeta['label'] }}
                            </span>
                        </div>
                        <p class="mt-3 text-sm leading-6 text-navy">{{ $pMeta['desc'] }}</p>
                        @if($team->payment?->admin_note)
                            <p class="mt-3 rounded-lg border border-rose-300/50 bg-rose-500/20 p-3 text-xs text-rose-100">
                                <strong>Catatan panitia:</strong> {{ $team->payment->admin_note }}
                            </p>
                        @endif
                        <div class="mt-4 flex flex-wrap gap-2">
                            @if($team->payment)
                                <a href="{{ route('files.payment', $team->payment, false) }}" target="_blank" rel="noreferrer" class="derrick-pill-outline text-xs">Lihat bukti bayar</a>
                            @endif
                            @if($team->payment_status === 'perlu_revisi')
                                <a href="{{ route('dashboard', ['tab' => 'wizard', 'step' => 5], false) }}" class="derrick-pill-primary text-xs">Unggah ulang bukti</a>
                            @endif
                        </div>
                    </div>
                </div>

                @if($team->competition?->community_group_url)
                    <div class="rounded-2xl bg-strata p-6 text-navy sm:p-7">
                        <div class="flex flex-wrap items-center justify-between gap-4">
                            <div>
                                <p class="font-mono text-xs font-bold">Grup komunitas resmi cabang lomba</p>
                                <h3 class="font-display mt-1 text-2xl font-extrabold">{{ $team->competition->name }}</h3>
                                <p class="mt-1 text-sm font-medium text-navy/85">Bergabung ke grup komunitas cabang lomba untuk informasi Technical Meeting.</p>
                            </div>
                            <div class="flex flex-wrap gap-2.5">
                                <button type="button" onclick="window.ogipCopyText('{{ $team->competition->community_group_url }}', this, 'Tautan disalin ✓')"
                                        class="mainframe-pill-glass text-xs">
                                    Salin tautan
                                </button>
                                <a href="{{ $team->competition->community_group_url }}" target="_blank" rel="noreferrer"
                                   class="mainframe-pill-primary text-xs">
                                    Buka grup &nearr;
                                </a>
                            </div>
                        </div>
                    </div>
                @endif
            @endif
        @endif

        {{-- =============================================================== --}}
        {{-- TAB 3: PENGUMUMAN, JADWAL LOMBA, & RIWAYAT NOTIFIKASI            --}}
        {{-- =============================================================== --}}
        @if($activeTab === 'info')
            <div class="space-y-6">
                <section class="rounded-2xl bg-sand-panel p-6 sm:p-7">
                    <h2 class="font-display text-2xl font-extrabold text-navy">Pengumuman panitia</h2>
                    @forelse($announcements as $ann)
                        <article class="mt-4 rounded-xl border-[1.5px] {{ $ann->is_pinned ? 'border-cobalt bg-sand' : 'border-navy-border/30 bg-sand-card' }} p-4">
                            <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
                                <span class="font-bold text-cobalt">{{ $ann->is_pinned ? 'Penting · Disematkan' : 'Kabar Resmi' }}{{ $ann->competition_id ? ' · Khusus Cabang' : ' · Umum' }}</span>
                                <span class="font-mono text-navy-muted">{{ $ann->published_at?->format('d M Y') }}</span>
                            </div>
                            <h3 class="font-display mt-1 text-lg font-bold text-navy">{{ $ann->title }}</h3>
                            <p class="mt-1 text-sm leading-6 text-navy/85">{{ $ann->body }}</p>
                        </article>
                    @empty
                        <p class="mt-4 text-sm text-navy-muted">Belum ada pengumuman saat ini.</p>
                    @endforelse
                </section>

                <section class="rounded-2xl border-[1.5px] border-navy-border bg-sand-card p-6 sm:p-7">
                    <h2 class="font-display text-2xl font-extrabold text-navy">Timeline jadwal lomba</h2>
                    <ol class="mt-4 space-y-3">
                        @forelse($schedules as $idx => $sch)
                            <li class="flex items-start gap-3.5 rounded-xl bg-sand p-4">
                                <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cobalt font-mono text-xs font-bold text-sand">{{ $idx + 1 }}</span>
                                <div>
                                    <p class="font-mono text-xs font-bold text-cobalt">
                                        {{ $sch->start_at?->format('d M Y') }}{{ $sch->end_at ? ' — ' . $sch->end_at->format('d M Y') : '' }}
                                    </p>
                                    <h3 class="font-display mt-0.5 text-base font-bold text-navy">{{ $sch->title }}</h3>
                                    @if($sch->description)
                                        <p class="mt-1 text-xs text-navy-muted">{{ $sch->description }}</p>
                                    @endif
                                </div>
                            </li>
                        @empty
                            <li class="text-sm text-navy-muted">Jadwal tahapan belum diterbitkan.</li>
                        @endforelse
                    </ol>
                </section>

                <section class="rounded-2xl bg-sand-panel p-6">
                    <h2 class="font-display text-xl font-extrabold text-navy">Riwayat notifikasi otomatis (Email &amp; WhatsApp)</h2>
                    <div class="mt-4 divide-y divide-navy-border/15">
                        @forelse($notifications as $n)
                            <div class="py-3 first:pt-0 last:pb-0">
                                <p class="font-mono text-xs text-navy-muted">{{ strtoupper($n->channel) }} · {{ $n->created_at?->format('d M Y H:i') }} · {{ $n->status }}</p>
                                <p class="mt-1 text-sm font-bold text-navy">{{ $n->subject }}</p>
                                <p class="mt-0.5 text-xs leading-5 text-navy/80">{{ $n->message }}</p>
                            </div>
                        @empty
                            <p class="text-sm text-navy-muted">Belum ada riwayat notifikasi status untuk tim Anda.</p>
                        @endforelse
                    </div>
                </section>
            </div>
        @endif
    </div>
</div>
@endsection

@push('scripts')
<script>
    (function () {
        // Step 1 live fee preview & confirmation box
        const radios = document.querySelectorAll('input[name="competition_id"]');
        const feeText = document.getElementById('live-fee-text');
        const feeSub = document.getElementById('live-fee-sub');
        const openLockBtn = document.getElementById('btn-open-lock-confirm');
        const cancelLockBtn = document.getElementById('btn-cancel-lock');
        const lockBox = document.getElementById('lock-confirm-box');
        const lockTrigger = document.getElementById('lock-trigger-wrap');
        const lockTitle = document.getElementById('lock-comp-title');

        radios.forEach((r) => {
            r.addEventListener('change', () => {
                if (feeText) feeText.textContent = r.dataset.feeIdr + ' / ' + r.dataset.feeUsd;
                if (feeSub) {
                    feeSub.textContent = r.dataset.compName;
                    feeSub.classList.remove('hidden');
                }
            });
        });

        if (openLockBtn) {
            openLockBtn.addEventListener('click', () => {
                const checked = document.querySelector('input[name="competition_id"]:checked');
                if (!checked) {
                    alert('Pilih salah satu cabang kompetisi terlebih dahulu.');
                    return;
                }
                if (lockTitle) lockTitle.textContent = checked.dataset.compName;
                lockTrigger?.classList.add('hidden');
                lockBox?.classList.remove('hidden');
            });
        }

        if (cancelLockBtn) {
            cancelLockBtn.addEventListener('click', () => {
                lockBox?.classList.add('hidden');
                lockTrigger?.classList.remove('hidden');
            });
        }

        // Step 4 AJAX auto-resized document upload with instant preview (Android & iPhone safe)
        const csrf = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '';
        let uploadedCount = {{ (int) $uploadedDocsCount }};
        const requiredCount = {{ (int) $requiredDocsCount }};
        const progressBadge = document.getElementById('team-doc-progress');

        document.querySelectorAll('input[data-doc-upload]').forEach((input) => {
            input.addEventListener('change', async (e) => {
                const rawFile = e.target.files?.[0];
                if (!rawFile) return;
                const slot = document.getElementById(input.dataset.slotTarget);
                const btnText = slot?.querySelector('[data-slot-btn-text]');
                const noteEl = slot?.querySelector('[data-slot-note]');
                const prevLabel = btnText ? btnText.textContent : 'Choose file';
                if (btnText) btnText.textContent = 'Mengunggah...';

                try {
                    const prepared = window.ogipPrepareUploadFile
                        ? await window.ogipPrepareUploadFile(rawFile)
                        : { file: rawFile, wasResized: false };
                    const file = prepared.file;
                    const wasResized = prepared.wasResized;

                    const fd = new FormData();
                    fd.append('_token', csrf);
                    fd.append('team_member_id', input.dataset.memberId);
                    fd.append('doc_type', input.dataset.docType);
                    fd.append('file', file);

                    const res = await fetch('{{ route("portal.documents.upload", [], false) }}', {
                        method: 'POST',
                        credentials: 'same-origin',
                        headers: { 'Accept': 'application/json', 'X-CSRF-TOKEN': csrf },
                        body: fd,
                    });
                    const rawText = await res.text();
                    let json = null;
                    try { json = JSON.parse(rawText); } catch (_) {}

                    if (!res.ok || !json || !json.ok) {
                        const errMsg = (json && (json.message || (json.errors && Object.values(json.errors)[0]?.[0])))
                            || (res.status === 419 ? 'Sesi halaman kedaluwarsa. Muat ulang halaman lalu coba kembali.' : 'Gagal mengunggah berkas (HTTP ' + res.status + ').');
                        alert(errMsg);
                        if (btnText) btnText.textContent = prevLabel;
                        return;
                    }

                    const previewWrap = slot?.querySelector('[data-slot-preview]');
                    const img = slot?.querySelector('[data-slot-img]');
                    const nameEl = slot?.querySelector('[data-slot-name]');
                    const sizeEl = slot?.querySelector('[data-slot-size]');
                    const statusEl = slot?.querySelector('[data-slot-status]');

                    if (img) img.src = json.document.url + '?t=' + Date.now();
                    if (nameEl) nameEl.textContent = json.document.file_name;
                    if (sizeEl) sizeEl.textContent = json.document.file_size_kb + ' KB';
                    if (statusEl) statusEl.textContent = 'Draft';
                    previewWrap?.classList.remove('hidden');
                    if (btnText) btnText.textContent = 'Ganti berkas';

                    if (input.dataset.hadFile === '0') {
                        input.dataset.hadFile = '1';
                        uploadedCount = Math.min(requiredCount, uploadedCount + 1);
                        if (progressBadge) {
                            progressBadge.textContent = 'Progres: ' + uploadedCount + '/' + requiredCount + ' berkas';
                        }
                    }

                    if (noteEl && wasResized) {
                        noteEl.textContent = 'Ukuran foto dikecilkan otomatis agar hemat kuota.';
                        noteEl.classList.remove('hidden');
                    }
                } catch (_) {
                    alert('Koneksi terputus saat mengunggah berkas. Periksa sinyal internet Anda lalu coba kembali.');
                    if (btnText) btnText.textContent = prevLabel;
                } finally {
                    input.value = '';
                }
            });
        });

        // Step 5 Interactive Payment Method Switcher (BCA / Mandiri / QRIS)
        const payBtns = document.querySelectorAll('[data-pay-method]');
        const senderBankInput = document.getElementById('sender_bank');
        const payLabels = { bca: 'Transfer BCA', mandiri: 'Transfer Mandiri', qris: 'QRIS' };
        payBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                const method = btn.getAttribute('data-pay-method');
                payBtns.forEach((b) => {
                    const active = b === btn;
                    b.classList.toggle('border-white', active);
                    b.classList.toggle('bg-white/18', active);
                    b.classList.toggle('border-white/25', !active);
                    b.classList.toggle('bg-white/8', !active);
                });
                ['bca', 'mandiri', 'qris'].forEach((m) => {
                    document.getElementById('pay-panel-' + m)?.classList.toggle('hidden', m !== method);
                });
                if (senderBankInput && method && payLabels[method]) {
                    senderBankInput.value = payLabels[method];
                }
            });
        });

        // Step 5 Payment Proof Auto-Resize on Android & iPhone
        const proofInput = document.getElementById('proof');
        const proofNote = document.getElementById('proof-resize-note');
        if (proofInput && window.ogipPrepareUploadFile && typeof DataTransfer !== 'undefined') {
            proofInput.addEventListener('change', async (e) => {
                const rawFile = e.target.files?.[0];
                if (!rawFile || rawFile.type === 'application/pdf') return;
                try {
                    const { file, wasResized } = await window.ogipPrepareUploadFile(rawFile);
                    if (wasResized) {
                        const dt = new DataTransfer();
                        dt.items.add(file);
                        proofInput.files = dt.files;
                        if (proofNote) {
                            proofNote.textContent = 'Foto bukti bayar dikecilkan otomatis (' + Math.max(1, Math.round(file.size / 1024)) + ' KB).';
                            proofNote.classList.remove('hidden');
                        }
                    }
                } catch (_) {}
            });
        }
    })();
</script>
@endpush
