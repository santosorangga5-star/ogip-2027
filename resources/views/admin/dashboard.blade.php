@extends('layouts.derrick')
@section('title', 'Dashboard Panitia | OGIP 2027')
@section('banner_kicker', 'Panel Panitia OGIP 2027')
@section('banner_title', 'Committee dashboard')
@section('banner_subtitle', 'Verifikasi berkas anggota, pencocokan pembayaran IDR & USD, pengaturan harga & grup komunitas, serta ekspor CSV/Excel.')

@section('content')
<div class="space-y-8">
    {{-- Section Tabs --}}
    <div class="flex flex-wrap items-center justify-between gap-4 border-b border-white/20 pb-5">
        <div class="liquid-glass-pill inline-flex max-w-full flex-wrap gap-1 rounded-2xl p-1">
            @foreach([['teams', 'Verifikasi Tim (' . $teams->count() . ')'], ['settings', 'Pengaturan Lomba, Harga & Grup'], ['notifications', 'Log Notifikasi Otomatis']] as [$key, $label])
                <a href="{{ route('admin', ['tab' => $key], false) }}"
                   class="inline-flex min-h-10 items-center rounded-xl px-4 text-xs transition-all sm:px-5 sm:text-sm {{ $tab === $key ? 'bg-white font-medium text-slate-950 shadow-sm' : 'text-white/90 hover:bg-white/15 hover:text-white' }}">
                    {{ $label }}
                </a>
            @endforeach
        </div>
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

    {{-- =================================================================== --}}
    {{-- TAB 1: VERIFIKASI TIM, FILTER, & EKSPOR CSV/EXCEL                   --}}
    {{-- =================================================================== --}}
    @if($tab === 'teams')
        <form method="GET" action="{{ route('admin', [], false) }}" class="liquid-glass-card flex flex-wrap items-end justify-between gap-4 rounded-[26px] p-5">
            <input type="hidden" name="tab" value="teams">
            <div class="grid flex-1 gap-3 sm:grid-cols-4">
                <div>
                    <label class="block text-xs font-bold text-navy">Cari tim / kampus</label>
                    <input name="q" value="{{ $filters['q'] }}" placeholder="Nama tim / universitas" class="derrick-input mt-1 min-h-11 text-xs">
                </div>
                <div>
                    <label class="block text-xs font-bold text-navy">Cabang lomba</label>
                    <select name="competition_id" class="derrick-input mt-1 min-h-11 text-xs">
                        <option value="">Semua cabang</option>
                        @foreach($competitions as $c)
                            <option value="{{ $c->id }}" {{ (string) $filters['competition_id'] === (string) $c->id ? 'selected' : '' }}>{{ $c->code }} — {{ $c->name }}</option>
                        @endforeach
                    </select>
                </div>
                <div>
                    <label class="block text-xs font-bold text-navy">Status berkas</label>
                    <select name="documents_status" class="derrick-input mt-1 min-h-11 text-xs">
                        <option value="">Semua</option>
                        @foreach(['draft', 'menunggu_verifikasi', 'perlu_revisi', 'terverifikasi'] as $st)
                            <option value="{{ $st }}" {{ $filters['documents_status'] === $st ? 'selected' : '' }}>{{ $st }}</option>
                        @endforeach
                    </select>
                </div>
                <div>
                    <label class="block text-xs font-bold text-navy">Status pembayaran</label>
                    <select name="payment_status" class="derrick-input mt-1 min-h-11 text-xs">
                        <option value="">Semua</option>
                        @foreach(['draft', 'menunggu_verifikasi', 'perlu_revisi', 'lunas'] as $st)
                            <option value="{{ $st }}" {{ $filters['payment_status'] === $st ? 'selected' : '' }}>{{ $st }}</option>
                        @endforeach
                    </select>
                </div>
            </div>
            <div class="flex flex-wrap gap-2">
                <button type="submit" class="derrick-pill-outline text-xs">Terapkan filter</button>
                <a href="{{ route('admin.export', $filters, false) }}" class="derrick-pill-primary text-xs">Ekspor CSV / Excel</a>
            </div>
        </form>

        <div class="liquid-glass-card overflow-x-auto rounded-[26px]">
            @if($teams->isEmpty())
                <p class="p-8 text-center text-sm text-navy-muted">Belum ada tim peserta sesuai filter aktif.</p>
            @else
                <table class="w-full text-left text-sm">
                    <thead class="border-b border-navy-border/20 bg-sand-panel text-xs font-bold text-navy">
                        <tr>
                            <th class="px-4 py-3.5">Nama tim &amp; ketua</th>
                            <th class="px-4 py-3.5">Cabang</th>
                            <th class="px-4 py-3.5">Institusi</th>
                            <th class="px-4 py-3.5">Status berkas</th>
                            <th class="px-4 py-3.5">Status bayar</th>
                            <th class="px-4 py-3.5 text-right">Aksi</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-navy-border/15">
                        @foreach($teams as $t)
                            <tr class="hover:bg-sand-panel/60">
                                <td class="px-4 py-3.5">
                                    <p class="font-bold text-navy">{{ $t->team_name ?: '(Belum mengisi nama tim)' }}</p>
                                    <p class="text-xs text-navy-muted">{{ $t->leader?->name }} · {{ $t->leader?->email }}</p>
                                </td>
                                <td class="px-4 py-3.5 text-xs font-semibold">{{ $t->competition?->code }} — {{ $t->competition?->name }}</td>
                                <td class="px-4 py-3.5 text-xs">{{ $t->university ?: '-' }} ({{ $t->members_count }} org)</td>
                                <td class="px-4 py-3.5 font-mono text-xs font-bold">{{ $t->documents_status }}</td>
                                <td class="px-4 py-3.5 font-mono text-xs font-bold">{{ $t->payment_status }}</td>
                                <td class="px-4 py-3.5 text-right">
                                    <a href="{{ route('admin', array_merge($filters, ['tab' => 'teams', 'team_id' => $t->id]), false) }}" class="derrick-pill-outline text-xs">
                                        Periksa detail
                                    </a>
                                </td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>
            @endif
        </div>

        @if($selectedTeam)
            <section class="liquid-glass-card space-y-6 rounded-[28px] border-white/55 p-6 sm:p-8">
                <div class="flex flex-wrap items-start justify-between gap-4 border-b border-navy-border/20 pb-4">
                    <div>
                        <p class="font-mono text-xs font-bold text-cobalt">Detail pemeriksaan tim</p>
                        <h2 class="font-display mt-1 text-2xl font-extrabold text-navy">
                            {{ $selectedTeam->team_name ?: '(Nama tim belum diisi)' }} — {{ $selectedTeam->university ?: '-' }}
                        </h2>
                        <p class="text-xs text-navy-muted">
                            Ketua: {{ $selectedTeam->leader?->name }} ({{ $selectedTeam->leader?->email }} · WA: {{ $selectedTeam->leader?->phone ?: $selectedTeam->leader_phone }})
                            · Kategori: {{ strtoupper($selectedTeam->category) }} · {{ $selectedTeam->members_count }} anggota
                        </p>
                    </div>
                    <a href="{{ route('admin', ['tab' => 'teams'], false) }}" class="derrick-pill-outline text-xs">Tutup detail</a>
                </div>

                {{-- Admin unlock/change competition --}}
                <form method="POST" action="{{ route('admin.team.competition', $selectedTeam, false) }}" class="flex flex-wrap items-end gap-3 rounded-xl bg-sand-panel p-4">
                    @csrf
                    <div class="min-w-60 flex-1">
                        <label class="block text-xs font-bold text-navy">Cabang lomba terdaftar (khusus panitia)</label>
                        <select name="competition_id" class="derrick-input mt-1 min-h-11 text-xs">
                            @foreach($competitions as $c)
                                <option value="{{ $c->id }}" {{ $selectedTeam->competition_id === $c->id ? 'selected' : '' }}>{{ $c->name }}</option>
                            @endforeach
                        </select>
                    </div>
                    <button type="submit" class="derrick-pill-outline text-xs">Ubah cabang lomba</button>
                </form>

                {{-- Member documents review --}}
                <div class="space-y-4">
                    <h3 class="font-display text-xl font-extrabold text-navy">Pemeriksaan 5 berkas tiap anggota</h3>
                    @foreach($selectedTeam->members->where('position', '<=', $selectedTeam->members_count) as $member)
                        <div class="rounded-xl border border-navy-border/30 bg-sand p-4">
                            <p class="text-sm font-bold text-navy">{{ $member->position }}. {{ $member->full_name ?: '(Belum diisi)' }} {{ $member->is_leader ? '(Ketua)' : '' }} — {{ $member->email }}</p>
                            <div class="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                                @foreach($docTypes as $docKey => $dt)
                                    @php $doc = $member->documents->firstWhere('doc_type', $docKey); @endphp
                                    <div class="flex flex-col justify-between rounded-lg border border-navy-border/25 bg-sand-card p-3 text-xs">
                                        <div>
                                            <p class="font-bold text-navy">{{ $dt['index'] }} · {{ $dt['label'] }}</p>
                                            @if($doc)
                                                <a href="{{ route('files.doc', $doc, false) }}" target="_blank" rel="noreferrer" class="mt-2 block overflow-hidden rounded border">
                                                    <img src="{{ route('files.doc', $doc, false) }}" alt="{{ $dt['label'] }}" class="h-24 w-full object-cover">
                                                </a>
                                                <p class="mt-1 font-mono text-[11px] text-cobalt">Status: {{ $doc->status }}</p>
                                            @else
                                                <p class="mt-3 text-navy-muted">Belum diunggah</p>
                                            @endif
                                        </div>

                                        @if($doc)
                                            <form method="POST" action="{{ route('admin.doc.verify', [$selectedTeam, $doc], false) }}" class="mt-2 space-y-1.5 border-t border-navy-border/15 pt-2">
                                                @csrf
                                                <input name="note" value="{{ $doc->admin_note }}" placeholder="Catatan bila revisi" class="w-full rounded border border-navy-border/40 bg-sand px-2 py-1 text-[11px]">
                                                <div class="grid grid-cols-2 gap-1">
                                                    <button type="submit" name="action" value="setujui" class="rounded-lg bg-white px-2 py-1 font-bold text-slate-950">Setujui</button>
                                                    <button type="submit" name="action" value="minta_revisi" class="rounded-lg border border-rose-300/60 bg-rose-500/20 px-2 py-1 font-bold text-rose-100">Revisi</button>
                                                </div>
                                            </form>
                                        @endif
                                    </div>
                                @endforeach
                            </div>
                        </div>
                    @endforeach

                    <form method="POST" action="{{ route('admin.team-docs.verify', $selectedTeam, false) }}" class="flex flex-wrap items-end gap-3 rounded-xl bg-sand-panel p-4">
                        @csrf
                        <div class="min-w-64 flex-1">
                            <label class="block text-xs font-bold text-navy">Catatan verifikasi berkas tim (wajib bila meminta revisi)</label>
                            <input name="note" placeholder="Contoh: Foto KTM Anggota 2 kurang jelas" class="derrick-input mt-1 min-h-11 text-xs">
                        </div>
                        <button type="submit" name="action" value="setujui" class="derrick-pill-primary text-xs">Setujui seluruh berkas</button>
                        <button type="submit" name="action" value="minta_revisi" class="derrick-pill-outline border-rose-300/60 text-xs text-rose-100">Minta revisi berkas</button>
                    </form>
                </div>

                {{-- Payment verification --}}
                <div class="space-y-3 border-t border-navy-border/20 pt-5">
                    <h3 class="font-display text-xl font-extrabold text-navy">Pemeriksaan bukti pembayaran</h3>
                    @if($selectedTeam->payment)
                        <div class="rounded-xl bg-sand p-5 text-sm">
                            <div class="grid gap-4 sm:grid-cols-4">
                                <div>
                                    <span class="block text-xs text-navy-muted">Nominal seharusnya</span>
                                    <strong class="font-mono">{{ $selectedTeam->payment->currency }} {{ number_format($selectedTeam->payment->expected_amount, 0, ',', '.') }}</strong>
                                </div>
                                <div>
                                    <span class="block text-xs text-navy-muted">Nominal dibayar</span>
                                    <strong class="font-mono text-cobalt">{{ $selectedTeam->payment->currency }} {{ number_format($selectedTeam->payment->paid_amount, 0, ',', '.') }}</strong>
                                </div>
                                <div>
                                    <span class="block text-xs text-navy-muted">Pengirim &amp; bank</span>
                                    <strong>{{ $selectedTeam->payment->sender_name }} ({{ $selectedTeam->payment->sender_bank }})</strong>
                                </div>
                                <div>
                                    <span class="block text-xs text-navy-muted">Bukti transfer</span>
                                    <a href="{{ route('files.payment', $selectedTeam->payment, false) }}" target="_blank" rel="noreferrer" class="font-bold text-cobalt underline">
                                        {{ $selectedTeam->payment->paid_date?->format('Y-m-d') }} · Buka bukti &nearr;
                                    </a>
                                </div>
                            </div>

                            <form method="POST" action="{{ route('admin.payment.verify', $selectedTeam, false) }}" class="mt-4 flex flex-wrap items-end gap-3 border-t border-navy-border/15 pt-4">
                                @csrf
                                <div class="min-w-64 flex-1">
                                    <label class="block text-xs font-bold text-navy">Catatan pembayaran (wajib bila meminta revisi)</label>
                                    <input name="note" value="{{ $selectedTeam->payment->admin_note }}" placeholder="Catatan revisi pembayaran" class="derrick-input mt-1 min-h-11 text-xs">
                                </div>
                                <button type="submit" name="action" value="setujui" class="derrick-pill-primary text-xs">Tandai lunas</button>
                                <button type="submit" name="action" value="minta_revisi" class="derrick-pill-outline border-rose-300/60 text-xs text-rose-100">Minta revisi pembayaran</button>
                            </form>
                        </div>
                    @else
                        <p class="text-sm text-navy-muted">Tim belum mengunggah bukti pembayaran.</p>
                    @endif
                </div>

                {{-- Verification audit history --}}
                <div class="space-y-2 border-t border-navy-border/20 pt-5">
                    <h3 class="font-display text-lg font-extrabold text-navy">Riwayat verifikasi</h3>
                    @forelse($selectedTeam->verificationLogs as $log)
                        <div class="rounded-lg bg-sand px-4 py-2.5 text-xs">
                            <span class="font-bold">[{{ strtoupper($log->target_type) }}] {{ $log->action === 'setujui' ? 'Disetujui' : 'Diminta revisi' }}</span>
                            oleh {{ $log->admin?->name }} pada {{ $log->created_at?->format('d M Y H:i') }}
                            @if($log->note) · Catatan: {{ $log->note }} @endif
                        </div>
                    @empty
                        <p class="text-xs text-navy-muted">Belum ada catatan riwayat verifikasi.</p>
                    @endforelse
                </div>
            </section>
        @endif
    @endif

    {{-- =================================================================== --}}
    {{-- TAB 2: PENGATURAN HARGA IDR/USD, KELOMPOK HARGA SAMA, GRUP, & INFO  --}}
    {{-- =================================================================== --}}
    @if($tab === 'settings')
        <section class="liquid-glass-card rounded-[28px] p-6 text-white">
            <h2 class="font-display text-2xl font-medium">Kelompok harga sama (salin nominal serentak)</h2>
            <p class="mt-1 text-sm text-white/85">Terapkan satu nominal IDR dan USD sekaligus pada seluruh cabang yang dicentang Kelompok Harga Sama.</p>
            <form method="POST" action="{{ route('admin.competitions.shared-price', [], false) }}" class="mt-4 flex flex-wrap items-end gap-3">
                @csrf
                <div>
                    <label class="block text-xs font-medium">National (IDR)</label>
                    <input type="number" name="fee_idr" value="250000" required class="derrick-input mt-1 w-44 font-mono text-xs">
                </div>
                <div>
                    <label class="block text-xs font-medium">International (USD)</label>
                    <input type="number" name="fee_usd" value="25" required class="derrick-input mt-1 w-36 font-mono text-xs">
                </div>
                <button type="submit" class="mainframe-pill-primary text-xs">
                    Terapkan ke kelompok harga sama
                </button>
            </form>
        </section>

        <section class="space-y-4">
            <h2 class="font-display text-2xl font-extrabold text-cobalt">Biaya IDR &amp; USD serta tautan grup tiap cabang lomba</h2>
            @foreach($competitions as $comp)
                <form method="POST" action="{{ route('admin.competitions.update', $comp, false) }}" class="rounded-2xl border-[1.5px] border-navy-border bg-sand-card p-5">
                    @csrf
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <h3 class="font-display text-lg font-extrabold text-navy">{{ $comp->code }} — {{ $comp->name }}</h3>
                        <div class="flex items-center gap-4 text-xs font-bold">
                            <label class="inline-flex items-center gap-1.5">
                                <input type="checkbox" name="shared_price_group" value="1" {{ $comp->shared_price_group ? 'checked' : '' }} class="h-4 w-4 accent-cobalt">
                                <span>Kelompok harga sama</span>
                            </label>
                            <label class="inline-flex items-center gap-1.5">
                                <input type="checkbox" name="is_active" value="1" {{ $comp->is_active ? 'checked' : '' }} class="h-4 w-4 accent-cobalt">
                                <span>Aktif</span>
                            </label>
                        </div>
                    </div>

                    <div class="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        <div>
                            <label class="block text-xs font-bold text-navy">National (IDR)</label>
                            <input type="number" name="fee_idr" value="{{ $comp->fee_idr }}" required class="derrick-input mt-1 min-h-11 font-mono text-xs">
                        </div>
                        <div>
                            <label class="block text-xs font-bold text-navy">International (USD)</label>
                            <input type="number" name="fee_usd" value="{{ $comp->fee_usd }}" required class="derrick-input mt-1 min-h-11 font-mono text-xs">
                        </div>
                        <div>
                            <label class="block text-xs font-bold text-navy">Tautan grup komunitas</label>
                            <input name="community_group_url" value="{{ $comp->community_group_url }}" placeholder="https://chat.whatsapp.com/..." class="derrick-input mt-1 min-h-11 text-xs">
                        </div>
                        <div>
                            <label class="block text-xs font-bold text-navy">Tautan panduan Twibbon</label>
                            <input name="twibbon_guide_url" value="{{ $comp->twibbon_guide_url }}" placeholder="https://..." class="derrick-input mt-1 min-h-11 text-xs">
                        </div>
                    </div>

                    <div class="mt-3 flex justify-end">
                        <button type="submit" class="derrick-pill-primary min-h-11 px-6 text-xs">Simpan cabang</button>
                    </div>
                </form>
            @endforeach
        </section>

        <div class="grid gap-6 lg:grid-cols-2">
            <section class="space-y-4 rounded-2xl bg-sand-panel p-6">
                <h2 class="font-display text-2xl font-extrabold text-navy">Terbitkan pengumuman</h2>
                <form method="POST" action="{{ route('admin.announcements.store', [], false) }}" class="space-y-3">
                    @csrf
                    <input name="title" required placeholder="Judul pengumuman" class="derrick-input text-sm">
                    <select name="competition_id" class="derrick-input text-sm">
                        <option value="">Semua cabang lomba (Global)</option>
                        @foreach($competitions as $c)
                            <option value="{{ $c->id }}">{{ $c->name }}</option>
                        @endforeach
                    </select>
                    <textarea name="body" rows="3" required placeholder="Isi pengumuman..." class="derrick-input text-sm"></textarea>
                    <label class="inline-flex items-center gap-2 text-xs font-bold">
                        <input type="checkbox" name="is_pinned" value="1" class="h-4 w-4 accent-cobalt">
                        <span>Sematkan sebagai pengumuman penting paling atas</span>
                    </label>
                    <div><button type="submit" class="derrick-pill-primary text-xs">Terbitkan pengumuman</button></div>
                </form>

                <div class="divide-y divide-navy-border/15 pt-3">
                    @foreach($announcements as $a)
                        <div class="flex items-start justify-between gap-2 py-2.5 text-xs">
                            <div>
                                <p class="font-bold text-navy">{{ $a->is_pinned ? '[Penting] ' : '' }}{{ $a->title }}</p>
                                <p class="text-navy-muted">{{ $a->body }}</p>
                            </div>
                            <form method="POST" action="{{ route('admin.announcements.destroy', $a, false) }}">
                                @csrf @method('DELETE')
                                <button type="submit" class="font-medium text-rose-200 underline">Hapus</button>
                            </form>
                        </div>
                    @endforeach
                </div>
            </section>

            <section class="space-y-4 rounded-2xl bg-sand-panel p-6">
                <h2 class="font-display text-2xl font-extrabold text-navy">Tambah jadwal tahapan</h2>
                <form method="POST" action="{{ route('admin.schedules.store', [], false) }}" class="space-y-3">
                    @csrf
                    <input name="title" required placeholder="Nama tahapan lomba" class="derrick-input text-sm">
                    <select name="competition_id" class="derrick-input text-sm">
                        <option value="">Semua cabang lomba (Umum)</option>
                        @foreach($competitions as $c)
                            <option value="{{ $c->id }}">{{ $c->name }}</option>
                        @endforeach
                    </select>
                    <div class="grid grid-cols-2 gap-3">
                        <input type="date" name="start_at" required class="derrick-input font-mono text-xs">
                        <input type="date" name="end_at" class="derrick-input font-mono text-xs">
                    </div>
                    <input name="description" placeholder="Keterangan opsional" class="derrick-input text-sm">
                    <button type="submit" class="derrick-pill-primary text-xs">Simpan jadwal</button>
                </form>

                <div class="divide-y divide-navy-border/15 pt-3">
                    @foreach($schedules as $s)
                        <div class="flex items-start justify-between gap-2 py-2.5 text-xs">
                            <div>
                                <p class="font-mono text-cobalt">{{ $s->start_at?->format('d M Y') }}</p>
                                <p class="font-bold text-navy">{{ $s->title }}</p>
                            </div>
                            <form method="POST" action="{{ route('admin.schedules.destroy', $s, false) }}">
                                @csrf @method('DELETE')
                                <button type="submit" class="font-medium text-rose-200 underline">Hapus</button>
                            </form>
                        </div>
                    @endforeach
                </div>
            </section>
        </div>
    @endif

    {{-- =================================================================== --}}
    {{-- TAB 3: MONITOR LOG NOTIFIKASI EMAIL & WHATSAPP                      --}}
    {{-- =================================================================== --}}
    @if($tab === 'notifications')
        <section class="space-y-4 rounded-2xl bg-sand-panel p-6">
            <div class="flex flex-wrap items-center justify-between gap-3">
                <h2 class="font-display text-2xl font-extrabold text-navy">Log pengiriman notifikasi otomatis</h2>
                <form method="GET" action="{{ route('admin', [], false) }}" class="flex items-center gap-2">
                    <input type="hidden" name="tab" value="notifications">
                    <select name="notif_status" onchange="this.form.submit()" class="derrick-input min-h-11 w-44 text-xs">
                        <option value="">Semua status</option>
                        <option value="terkirim" {{ $filters['notif_status'] === 'terkirim' ? 'selected' : '' }}>Terkirim</option>
                        <option value="gagal" {{ $filters['notif_status'] === 'gagal' ? 'selected' : '' }}>Gagal</option>
                    </select>
                </form>
            </div>

            <div class="divide-y divide-navy-border/15">
                @forelse($notifications as $n)
                    <div class="py-3.5 text-xs">
                        <div class="flex flex-wrap justify-between gap-2">
                            <span class="font-bold text-navy">[{{ strtoupper($n->channel) }}] &rarr; {{ $n->recipient }} ({{ $n->user?->name }})</span>
                            <span class="font-mono">{{ $n->status }} · {{ $n->created_at?->format('d M Y H:i') }}</span>
                        </div>
                        <p class="mt-1 text-sm font-bold text-navy">{{ $n->subject }}</p>
                        <p class="text-navy/80">{{ $n->message }}</p>
                        @if($n->team_id)
                            <a href="{{ route('admin', ['tab' => 'teams', 'team_id' => $n->team_id], false) }}" class="mt-1 inline-block font-bold text-cobalt underline">Buka ringkasan tim</a>
                        @endif
                    </div>
                @empty
                    <p class="py-4 text-sm text-navy-muted">Belum ada log notifikasi.</p>
                @endforelse
            </div>
        </section>
    @endif
</div>
@endsection
