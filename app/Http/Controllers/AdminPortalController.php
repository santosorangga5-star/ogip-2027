<?php

namespace App\Http\Controllers;

use App\Models\Announcement;
use App\Models\Competition;
use App\Models\MemberDocument;
use App\Models\PortalNotification;
use App\Models\Schedule;
use App\Models\Team;
use App\Models\VerificationLog;
use App\Services\PortalNotificationService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\View\View;
use Symfony\Component\HttpFoundation\StreamedResponse;

class AdminPortalController extends Controller
{
    public function index(Request $request): View
    {
        $tab = $request->query('tab', 'teams');
        $filterComp = $request->query('competition_id', '');
        $filterDocs = $request->query('documents_status', '');
        $filterPay = $request->query('payment_status', '');
        $search = trim((string) $request->query('q', ''));
        $notifStatus = $request->query('notif_status', '');

        $competitions = Competition::orderBy('sort_order')->orderBy('name')->get();
        $allTeams = Team::with(['leader', 'competition', 'payment'])->latest('updated_at')->get();

        $teamsQuery = Team::with(['leader', 'competition', 'payment'])
            ->when($filterComp !== '', fn ($q) => $q->where('competition_id', $filterComp))
            ->when($filterDocs !== '', fn ($q) => $q->where('documents_status', $filterDocs))
            ->when($filterPay !== '', fn ($q) => $q->where('payment_status', $filterPay))
            ->when($search !== '', function ($q) use ($search) {
                $q->where(function ($sub) use ($search) {
                    $sub->where('team_name', 'like', "%{$search}%")
                        ->orWhere('university', 'like', "%{$search}%")
                        ->orWhereHas('leader', fn ($u) => $u->where('name', 'like', "%{$search}%")->orWhere('email', 'like', "%{$search}%"));
                });
            })
            ->latest('updated_at');

        $teams = $teamsQuery->get();

        $selectedTeam = null;
        if ($request->filled('team_id')) {
            $selectedTeam = Team::with([
                'leader',
                'competition',
                'members.documents',
                'payment',
                'verificationLogs.admin',
            ])->find($request->query('team_id'));
        }

        $announcements = Announcement::with('competition')
            ->orderByDesc('is_pinned')
            ->orderByDesc('published_at')
            ->get();

        $schedules = Schedule::with('competition')
            ->orderBy('start_at')
            ->get();

        $notifications = PortalNotification::with(['user', 'team'])
            ->when($notifStatus !== '', fn ($q) => $q->where('status', $notifStatus))
            ->latest()
            ->limit(100)
            ->get();

        $recentLogs = VerificationLog::with(['team', 'admin'])
            ->latest()
            ->limit(6)
            ->get();

        $overviewStats = [
            'total_teams' => $allTeams->count(),
            'pending_queue' => $allTeams->filter(fn ($t) => $t->documents_status === 'menunggu_verifikasi' || $t->payment_status === 'menunggu_verifikasi')->count(),
            'verified_docs' => $allTeams->where('documents_status', 'terverifikasi')->count(),
            'paid_teams' => $allTeams->where('payment_status', 'lunas')->count(),
            'needs_revision' => $allTeams->filter(fn ($t) => $t->documents_status === 'perlu_revisi' || $t->payment_status === 'perlu_revisi')->count(),
            'national_count' => $allTeams->where('category', 'national')->count(),
            'international_count' => $allTeams->where('category', 'international')->count(),
            'revenue_idr' => $allTeams->filter(fn ($t) => $t->payment_status === 'lunas' && ($t->payment?->currency ?? 'IDR') === 'IDR')->sum(fn ($t) => (int) ($t->payment?->paid_amount ?? 0)),
            'revenue_usd' => $allTeams->filter(fn ($t) => $t->payment_status === 'lunas' && $t->payment?->currency === 'USD')->sum(fn ($t) => (int) ($t->payment?->paid_amount ?? 0)),
        ];

        $compBreakdown = $competitions->map(function ($comp) use ($allTeams) {
            $group = $allTeams->where('competition_id', $comp->id);
            return [
                'code' => $comp->code,
                'name' => $comp->name,
                'total' => $group->count(),
                'verified' => $group->where('documents_status', 'terverifikasi')->count(),
                'paid' => $group->where('payment_status', 'lunas')->count(),
            ];
        })->values()->all();

        $dailyTrend = collect(range(6, 0))->map(function ($daysAgo) use ($allTeams) {
            $date = now()->subDays($daysAgo)->toDateString();
            return [
                'label' => now()->subDays($daysAgo)->format('d M'),
                'count' => $allTeams->filter(fn ($t) => $t->created_at && $t->created_at->toDateString() === $date)->count(),
            ];
        })->values()->all();

        return view('admin.dashboard', [
            'tab' => $tab,
            'competitions' => $competitions,
            'teams' => $teams,
            'allTeamsCount' => $allTeams->count(),
            'recentTeams' => $allTeams->take(5),
            'recentLogs' => $recentLogs,
            'overviewStats' => $overviewStats,
            'compBreakdown' => $compBreakdown,
            'dailyTrend' => $dailyTrend,
            'selectedTeam' => $selectedTeam,
            'docTypes' => PortalController::DOCUMENT_TYPES,
            'announcements' => $announcements,
            'schedules' => $schedules,
            'notifications' => $notifications,
            'filters' => [
                'competition_id' => $filterComp,
                'documents_status' => $filterDocs,
                'payment_status' => $filterPay,
                'q' => $search,
                'notif_status' => $notifStatus,
            ],
        ]);
    }

    public function verifyMemberDocument(Request $request, Team $team, MemberDocument $document): RedirectResponse
    {
        abort_unless($document->member->team_id === $team->id, 404);

        $data = $request->validate([
            'action' => ['required', 'in:setujui,minta_revisi'],
            'note' => ['nullable', 'string', 'max:1000'],
        ]);

        if ($data['action'] === 'minta_revisi' && strlen(trim((string) ($data['note'] ?? ''))) < 3) {
            return back()->withErrors(['note' => 'Catatan revisi wajib diisi saat meminta perbaikan berkas.']);
        }

        $note = $data['action'] === 'minta_revisi' ? trim((string) $data['note']) : null;
        $nextStatus = $data['action'] === 'setujui' ? 'terverifikasi' : 'perlu_revisi';

        $document->update([
            'status' => $nextStatus,
            'admin_note' => $note,
        ]);

        VerificationLog::create([
            'team_id' => $team->id,
            'target_type' => 'berkas',
            'target_id' => (string) $document->id,
            'action' => $data['action'],
            'note' => $note,
            'admin_id' => $request->user()->id,
        ]);

        $team->load(['leader', 'competition', 'members.documents']);

        if ($data['action'] === 'minta_revisi') {
            $team->update([
                'documents_status' => 'perlu_revisi',
                'documents_note' => $note,
            ]);

            if ($team->leader) {
                PortalNotificationService::dispatchStatusChange(
                    $team->leader,
                    $team,
                    $team->competition?->name ?? 'OGIP 2027',
                    'berkas_berubah',
                    'perlu_revisi',
                    $note
                );
            }
        } else {
            $activeMembers = $team->members->where('position', '<=', $team->members_count);
            $allDocs = $activeMembers->flatMap(fn ($m) => $m->documents);
            $requiredTotal = $team->members_count * count(PortalController::DOCUMENT_TYPES);

            if ($allDocs->count() >= $requiredTotal && $allDocs->every(fn ($d) => $d->status === 'terverifikasi')) {
                $team->update([
                    'documents_status' => 'terverifikasi',
                    'documents_note' => null,
                    'status' => $team->payment_status === 'lunas' ? 'Verified' : $team->status,
                ]);

                if ($team->leader) {
                    PortalNotificationService::dispatchStatusChange(
                        $team->leader,
                        $team,
                        $team->competition?->name ?? 'OGIP 2027',
                        'berkas_berubah',
                        'terverifikasi'
                    );
                }
            }
        }

        return redirect()->route('admin', ['tab' => 'teams', 'team_id' => $team->id])
            ->with('status', 'Status pemeriksaan berkas anggota berhasil disimpan.');
    }

    public function verifyTeamDocuments(Request $request, Team $team): RedirectResponse
    {
        $data = $request->validate([
            'action' => ['required', 'in:setujui,minta_revisi'],
            'note' => ['nullable', 'string', 'max:1000'],
        ]);

        if ($data['action'] === 'minta_revisi' && strlen(trim((string) ($data['note'] ?? ''))) < 3) {
            return back()->withErrors(['note' => 'Catatan revisi wajib diisi saat meminta perbaikan berkas tim.']);
        }

        $note = $data['action'] === 'minta_revisi' ? trim((string) $data['note']) : null;
        $nextStatus = $data['action'] === 'setujui' ? 'terverifikasi' : 'perlu_revisi';

        $team->load(['leader', 'competition', 'members']);

        if ($data['action'] === 'setujui') {
            MemberDocument::whereIn('team_member_id', $team->members->pluck('id'))
                ->update(['status' => 'terverifikasi', 'admin_note' => null]);
        }

        $team->update([
            'documents_status' => $nextStatus,
            'documents_note' => $note,
            'status' => ($nextStatus === 'terverifikasi' && $team->payment_status === 'lunas') ? 'Verified' : 'Under Review',
        ]);

        VerificationLog::create([
            'team_id' => $team->id,
            'target_type' => 'berkas',
            'target_id' => (string) $team->id,
            'action' => $data['action'],
            'note' => $note,
            'admin_id' => $request->user()->id,
        ]);

        if ($team->leader) {
            PortalNotificationService::dispatchStatusChange(
                $team->leader,
                $team,
                $team->competition?->name ?? 'OGIP 2027',
                'berkas_berubah',
                $nextStatus,
                $note
            );
        }

        return redirect()->route('admin', ['tab' => 'teams', 'team_id' => $team->id])
            ->with('status', 'Keputusan verifikasi berkas tim berhasil disimpan.');
    }

    public function verifyPayment(Request $request, Team $team): RedirectResponse
    {
        $team->load(['leader', 'competition', 'payment']);
        abort_unless($team->payment, 404, 'Tim belum mengunggah bukti pembayaran.');

        $data = $request->validate([
            'action' => ['required', 'in:setujui,minta_revisi'],
            'note' => ['nullable', 'string', 'max:1000'],
        ]);

        if ($data['action'] === 'minta_revisi' && strlen(trim((string) ($data['note'] ?? ''))) < 3) {
            return back()->withErrors(['note' => 'Catatan wajib diisi saat meminta revisi pembayaran.']);
        }

        $note = $data['action'] === 'minta_revisi' ? trim((string) $data['note']) : null;
        $nextStatus = $data['action'] === 'setujui' ? 'lunas' : 'perlu_revisi';

        $team->payment->update([
            'status' => $nextStatus,
            'admin_note' => $note,
            'verified_by' => $request->user()->id,
            'verified_at' => now(),
        ]);

        $team->update([
            'payment_status' => $nextStatus,
            'payment_note' => $note,
            'status' => ($nextStatus === 'lunas' && $team->documents_status === 'terverifikasi') ? 'Verified' : 'Under Review',
        ]);

        VerificationLog::create([
            'team_id' => $team->id,
            'target_type' => 'pembayaran',
            'target_id' => (string) $team->payment->id,
            'action' => $data['action'],
            'note' => $note,
            'admin_id' => $request->user()->id,
        ]);

        if ($team->leader) {
            PortalNotificationService::dispatchStatusChange(
                $team->leader,
                $team,
                $team->competition?->name ?? 'OGIP 2027',
                'pembayaran_berubah',
                $nextStatus,
                $note,
                $team->payment->paid_amount,
                $team->payment->currency
            );
        }

        return redirect()->route('admin', ['tab' => 'teams', 'team_id' => $team->id])
            ->with('status', 'Keputusan verifikasi pembayaran berhasil disimpan.');
    }

    public function changeCompetition(Request $request, Team $team): RedirectResponse
    {
        $data = $request->validate([
            'competition_id' => ['required', 'integer', 'exists:competitions,id'],
        ]);

        $comp = Competition::findOrFail($data['competition_id']);
        $team->update([
            'competition_id' => $comp->id,
            'track_slug' => $comp->slug,
            'track_code' => $comp->code,
        ]);

        VerificationLog::create([
            'team_id' => $team->id,
            'target_type' => 'berkas',
            'target_id' => (string) $team->id,
            'action' => 'setujui',
            'note' => "Cabang lomba diubah panitia menjadi {$comp->name}",
            'admin_id' => $request->user()->id,
        ]);

        return redirect()->route('admin', ['tab' => 'teams', 'team_id' => $team->id])
            ->with('status', "Cabang lomba tim berhasil diubah menjadi {$comp->name}.");
    }

    public function exportCsv(Request $request): StreamedResponse|RedirectResponse
    {
        $filterComp = $request->query('competition_id', '');
        $filterDocs = $request->query('documents_status', '');
        $filterPay = $request->query('payment_status', '');
        $search = trim((string) $request->query('q', ''));

        $teams = Team::with(['leader', 'competition', 'members', 'payment'])
            ->when($filterComp !== '', fn ($q) => $q->where('competition_id', $filterComp))
            ->when($filterDocs !== '', fn ($q) => $q->where('documents_status', $filterDocs))
            ->when($filterPay !== '', fn ($q) => $q->where('payment_status', $filterPay))
            ->when($search !== '', function ($q) use ($search) {
                $q->where(function ($sub) use ($search) {
                    $sub->where('team_name', 'like', "%{$search}%")
                        ->orWhere('university', 'like', "%{$search}%");
                });
            })
            ->latest('updated_at')
            ->get();

        if ($teams->isEmpty()) {
            return back()->withErrors(['export' => 'Tidak ada data peserta yang sesuai dengan filter aktif untuk diekspor.']);
        }

        $filename = 'peserta-ogip-2027-' . now()->format('Y-m-d') . '.csv';

        return response()->streamDownload(function () use ($teams) {
            $out = fopen('php://output', 'w');
            // UTF-8 BOM for Microsoft Excel
            fwrite($out, "\xEF\xBB\xBF");

            fputcsv($out, [
                'Nama Tim',
                'Cabang Lomba',
                'Universitas',
                'Kategori',
                'Jumlah Anggota',
                'Ketua Tim',
                'Email Ketua',
                'WhatsApp Ketua',
                'Anggota Tim',
                'Status Berkas',
                'Status Pembayaran',
                'Mata Uang',
                'Nominal Dibayar',
                'Waktu Submit',
            ]);

            foreach ($teams as $t) {
                $membersStr = $t->members
                    ->where('position', '<=', $t->members_count)
                    ->map(fn ($m) => "{$m->position}. {$m->full_name} ({$m->email})")
                    ->implode(' | ');

                fputcsv($out, [
                    $t->team_name ?: '(Belum diisi)',
                    $t->competition?->name ?? '-',
                    $t->university ?: '-',
                    $t->category === 'international' ? 'International' : 'National',
                    $t->members_count,
                    $t->leader?->name ?? '-',
                    $t->leader?->email ?? '-',
                    $t->leader?->phone ?: $t->leader_phone,
                    $membersStr,
                    $t->documents_status,
                    $t->payment_status,
                    $t->payment?->currency ?? ($t->category === 'international' ? 'USD' : 'IDR'),
                    $t->payment?->paid_amount ?? 0,
                    $t->submitted_at?->toDateTimeString() ?? '-',
                ]);
            }

            fclose($out);
        }, $filename, [
            'Content-Type' => 'text/csv; charset=UTF-8',
        ]);
    }

    public function updateCompetition(Request $request, Competition $competition): RedirectResponse
    {
        $data = $request->validate([
            'fee_idr' => ['required', 'integer', 'min:1000', 'max:100000000'],
            'fee_usd' => ['required', 'integer', 'min:1', 'max:10000'],
            'community_group_url' => ['nullable', 'url', 'max:500'],
            'twibbon_guide_url' => ['nullable', 'url', 'max:500'],
        ], [
            'community_group_url.url' => 'Tautan grup harus diawali http:// atau https://',
            'twibbon_guide_url.url' => 'Tautan panduan Twibbon harus diawali http:// atau https://',
        ]);

        $competition->update([
            'fee_idr' => (int) $data['fee_idr'],
            'fee_usd' => (int) $data['fee_usd'],
            'shared_price_group' => $request->boolean('shared_price_group'),
            'is_active' => $request->boolean('is_active'),
            'community_group_url' => trim((string) ($data['community_group_url'] ?? '')),
            'twibbon_guide_url' => trim((string) ($data['twibbon_guide_url'] ?? '')),
            'updated_by' => $request->user()->id,
        ]);

        return redirect()->route('admin', ['tab' => 'settings'])
            ->with('status', "Pengaturan cabang {$competition->name} berhasil diperbarui.");
    }

    public function applySharedPrices(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'fee_idr' => ['required', 'integer', 'min:1000', 'max:100000000'],
            'fee_usd' => ['required', 'integer', 'min:1', 'max:10000'],
        ]);

        $affected = Competition::where('shared_price_group', true)->update([
            'fee_idr' => (int) $data['fee_idr'],
            'fee_usd' => (int) $data['fee_usd'],
            'updated_by' => $request->user()->id,
        ]);

        if ($affected === 0) {
            return redirect()->route('admin', ['tab' => 'settings'])
                ->withErrors(['shared_price' => 'Belum ada cabang lomba yang ditandai Kelompok Harga Sama.']);
        }

        return redirect()->route('admin', ['tab' => 'settings'])
            ->with('status', "Nominal berhasil diterapkan serentak ke {$affected} cabang dalam Kelompok Harga Sama.");
    }

    public function storeAnnouncement(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'min:3', 'max:200'],
            'body' => ['required', 'string', 'min:5', 'max:5000'],
            'competition_id' => ['nullable', 'integer', 'exists:competitions,id'],
        ]);

        Announcement::create([
            'title' => trim($data['title']),
            'body' => trim($data['body']),
            'competition_id' => $data['competition_id'] ?: null,
            'is_pinned' => $request->boolean('is_pinned'),
            'published_at' => now(),
            'created_by' => $request->user()->id,
        ]);

        return redirect()->route('admin', ['tab' => 'settings'])
            ->with('status', 'Pengumuman baru berhasil diterbitkan.');
    }

    public function destroyAnnouncement(Announcement $announcement): RedirectResponse
    {
        $announcement->delete();

        return redirect()->route('admin', ['tab' => 'settings'])
            ->with('status', 'Pengumuman berhasil dihapus.');
    }

    public function storeSchedule(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'min:3', 'max:200'],
            'description' => ['nullable', 'string', 'max:1000'],
            'competition_id' => ['nullable', 'integer', 'exists:competitions,id'],
            'start_at' => ['required', 'date'],
            'end_at' => ['nullable', 'date'],
        ]);

        Schedule::create([
            'title' => trim($data['title']),
            'description' => ! empty($data['description']) ? trim($data['description']) : null,
            'competition_id' => $data['competition_id'] ?: null,
            'start_at' => $data['start_at'],
            'end_at' => $data['end_at'] ?: null,
        ]);

        return redirect()->route('admin', ['tab' => 'settings'])
            ->with('status', 'Jadwal tahapan lomba berhasil ditambahkan.');
    }

    public function destroySchedule(Schedule $schedule): RedirectResponse
    {
        $schedule->delete();

        return redirect()->route('admin', ['tab' => 'settings'])
            ->with('status', 'Jadwal tahapan berhasil dihapus.');
    }
}
