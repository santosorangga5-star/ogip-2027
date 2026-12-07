<?php

namespace App\Http\Controllers;

use App\Models\Announcement;
use App\Models\Competition;
use App\Models\MemberDocument;
use App\Models\Payment;
use App\Models\Schedule;
use App\Models\Team;
use App\Models\TeamMember;
use App\Services\PortalNotificationService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\View\View;
use Symfony\Component\HttpFoundation\StreamedResponse;

class PortalController extends Controller
{
    public const DOCUMENT_TYPES = [
        'student_id' => ['index' => '01', 'label' => 'Student ID Card Photo', 'hint' => 'Foto KTM atau Kartu Pelajar aktif yang terbaca jelas'],
        'twibbon' => ['index' => '02', 'label' => 'Twibbon Proof', 'hint' => 'Screenshot unggahan Twibbon resmi di akun Instagram utama'],
        'social_follow' => ['index' => '03', 'label' => 'Social Media Follow', 'hint' => 'Bukti sudah mengikuti @ogip2027 dan @hmtm.upnyk'],
        'ig_story' => ['index' => '04', 'label' => 'Instagram Story Share', 'hint' => 'Screenshot membagikan poster resmi di Instagram Story'],
        'like_repost' => ['index' => '05', 'label' => 'Like and Repost', 'hint' => 'Bukti like dan repost publikasi utama OGIP 2027'],
    ];

    public function dashboard(Request $request): View
    {
        $user = $request->user();
        $competitions = Competition::where('is_active', true)
            ->orderBy('sort_order')
            ->orderBy('name')
            ->get();

        $team = Team::with(['competition', 'members.documents', 'payment'])
            ->where('user_id', $user->id)
            ->first();

        $announcements = Announcement::query()
            ->when(
                $team,
                fn ($q) => $q->where(fn ($sub) => $sub->whereNull('competition_id')->orWhere('competition_id', $team->competition_id)),
                fn ($q) => $q->whereNull('competition_id')
            )
            ->orderByDesc('is_pinned')
            ->orderByDesc('published_at')
            ->limit(20)
            ->get();

        $schedules = Schedule::query()
            ->when(
                $team,
                fn ($q) => $q->where(fn ($sub) => $sub->whereNull('competition_id')->orWhere('competition_id', $team->competition_id)),
                fn ($q) => $q->whereNull('competition_id')
            )
            ->orderBy('start_at')
            ->limit(30)
            ->get();

        $notifications = $user->portalNotifications()->latest()->limit(20)->get();

        $maxStep = $team ? max(2, (int) $team->current_step) : 1;
        $requestedStep = (int) $request->query('step', $team ? min(5, $maxStep) : 1);
        $activeStep = max(1, min($maxStep, $requestedStep));
        $activeTab = $request->query('tab', $team && $team->submitted_at ? 'status' : 'wizard');

        return view('dashboard', [
            'user' => $user,
            'competitions' => $competitions,
            'team' => $team,
            'docTypes' => self::DOCUMENT_TYPES,
            'announcements' => $announcements,
            'schedules' => $schedules,
            'notifications' => $notifications,
            'maxStep' => $maxStep,
            'activeStep' => $activeStep,
            'activeTab' => $activeTab,
        ]);
    }

    public function selectCompetition(Request $request): RedirectResponse
    {
        $user = $request->user();
        if (Team::where('user_id', $user->id)->exists()) {
            return redirect()->route('dashboard', ['step' => 2])
                ->withErrors(['competition_id' => 'Cabang lomba untuk akun ini sudah dikunci permanen. Hubungi panitia bila perlu perubahan.']);
        }

        $data = $request->validate([
            'competition_id' => ['required', 'integer', 'exists:competitions,id'],
        ]);

        $comp = Competition::where('id', $data['competition_id'])
            ->where('is_active', true)
            ->firstOrFail();

        $team = Team::create([
            'user_id' => $user->id,
            'competition_id' => $comp->id,
            'track_slug' => $comp->slug,
            'track_code' => $comp->code,
            'category' => 'national',
            'members_count' => 3,
            'leader_phone' => $user->phone ?: '',
            'current_step' => 2,
            'documents_status' => 'draft',
            'payment_status' => 'draft',
            'status' => 'Draft',
        ]);

        for ($pos = 1; $pos <= 3; $pos++) {
            TeamMember::create([
                'team_id' => $team->id,
                'user_id' => $pos === 1 ? $user->id : null,
                'position' => $pos,
                'is_leader' => $pos === 1,
                'full_name' => $pos === 1 ? $user->name : '',
                'email' => $pos === 1 ? $user->email : '',
                'phone' => $pos === 1 ? ($user->phone ?: '') : '',
            ]);
        }

        return redirect()->route('dashboard', ['tab' => 'wizard', 'step' => 2])
            ->with('status', "Cabang lomba {$comp->name} berhasil dikunci. Silakan isi informasi tim pada Langkah 2.");
    }

    public function updateTeamInfo(Request $request): RedirectResponse
    {
        $user = $request->user();
        $team = Team::where('user_id', $user->id)->firstOrFail();

        $isDraft = $request->boolean('save_as_draft');
        $data = $request->validate([
            'team_name' => [$isDraft ? 'nullable' : 'required', 'string', $isDraft ? 'max:120' : 'min:2', 'max:120'],
            'university' => [$isDraft ? 'nullable' : 'required', 'string', $isDraft ? 'max:160' : 'min:2', 'max:160'],
            'category' => ['required', 'in:national,international'],
            'members_count' => ['required', 'integer', 'min:3', 'max:5'],
        ], [
            'team_name.required' => 'Nama tim wajib diisi.',
            'team_name.min' => 'Nama tim minimal 2 karakter.',
            'university.required' => 'Universitas atau institusi asal wajib diisi.',
        ]);

        $nextStep = $isDraft ? max($team->current_step, 2) : max($team->current_step, 3);

        $team->update([
            'team_name' => trim((string) ($data['team_name'] ?? '')),
            'university' => trim((string) ($data['university'] ?? '')),
            'country' => $data['category'] === 'international' ? 'International' : 'Indonesia',
            'category' => $data['category'],
            'members_count' => (int) $data['members_count'],
            'current_step' => $nextStep,
        ]);

        for ($pos = 1; $pos <= (int) $data['members_count']; $pos++) {
            TeamMember::firstOrCreate(
                ['team_id' => $team->id, 'position' => $pos],
                [
                    'user_id' => $pos === 1 ? $user->id : null,
                    'is_leader' => $pos === 1,
                    'full_name' => $pos === 1 ? $user->name : '',
                    'email' => $pos === 1 ? $user->email : '',
                    'phone' => $pos === 1 ? ($user->phone ?: '') : '',
                ]
            );
        }

        if ($isDraft) {
            return redirect()->route('dashboard', ['tab' => 'wizard', 'step' => 2])
                ->with('status', 'Draft informasi tim berhasil disimpan.');
        }

        return redirect()->route('dashboard', ['tab' => 'wizard', 'step' => 3])
            ->with('status', 'Informasi tim tersimpan. Lengkapi data anggota tim pada Langkah 3.');
    }

    public function updateMembers(Request $request): RedirectResponse
    {
        $user = $request->user();
        $team = Team::where('user_id', $user->id)->firstOrFail();
        $isDraft = $request->boolean('save_as_draft');

        if (! $isDraft && (trim($team->team_name) === '' || trim($team->university) === '')) {
            return redirect()->route('dashboard', ['tab' => 'wizard', 'step' => 2])
                ->withErrors(['team_name' => 'Selesaikan Langkah 2 (Informasi Tim) terlebih dahulu.']);
        }

        $rules = ['members' => ['required', 'array']];
        for ($pos = 1; $pos <= $team->members_count; $pos++) {
            if ($pos === 1) {
                $rules["members.{$pos}.phone"] = $isDraft
                    ? ['nullable', 'string', 'max:24']
                    : ['required', 'string', 'min:8', 'max:24'];
            } else {
                $rules["members.{$pos}.full_name"] = $isDraft
                    ? ['nullable', 'string', 'max:120']
                    : ['required', 'string', 'min:2', 'max:120'];
                $rules["members.{$pos}.email"] = $isDraft
                    ? ['nullable', 'string', 'max:254']
                    : ['required', 'email', 'max:254'];
                $rules["members.{$pos}.phone"] = $isDraft
                    ? ['nullable', 'string', 'max:24']
                    : ['required', 'string', 'min:8', 'max:24'];
            }
        }

        $validated = $request->validate($rules, [
            'required' => 'Kolom ini wajib diisi sebelum lanjut ke unggah berkas.',
            'email' => 'Masukkan format alamat email anggota yang valid.',
        ]);

        foreach ($validated['members'] as $pos => $row) {
            $posInt = (int) $pos;
            if ($posInt < 1 || $posInt > $team->members_count) {
                continue;
            }
            $isLeader = $posInt === 1;
            $phone = trim((string) ($row['phone'] ?? ''));

            if ($isLeader && $phone !== '') {
                $user->update(['phone' => $phone]);
                $team->update(['leader_phone' => $phone]);
            }

            TeamMember::updateOrCreate(
                ['team_id' => $team->id, 'position' => $posInt],
                [
                    'user_id' => $isLeader ? $user->id : null,
                    'is_leader' => $isLeader,
                    'full_name' => $isLeader ? $user->name : trim((string) ($row['full_name'] ?? '')),
                    'email' => $isLeader ? $user->email : trim((string) ($row['email'] ?? '')),
                    'phone' => $phone,
                ]
            );
        }

        if ($isDraft) {
            return redirect()->route('dashboard', ['tab' => 'wizard', 'step' => 3])
                ->with('status', 'Draft data anggota tim berhasil disimpan.');
        }

        $team->update(['current_step' => max($team->current_step, 4)]);

        return redirect()->route('dashboard', ['tab' => 'wizard', 'step' => 4])
            ->with('status', 'Data seluruh anggota tersimpan. Silakan unggah 5 berkas wajib per anggota.');
    }

    public function uploadDocument(Request $request): JsonResponse|RedirectResponse
    {
        $user = $request->user();
        $team = Team::where('user_id', $user->id)->firstOrFail();

        if ($team->documents_status === 'terverifikasi') {
            return $this->respondDocError($request, 'Berkas tim sudah terverifikasi dan tidak dapat diubah.', 409);
        }

        $data = $request->validate([
            'team_member_id' => ['required', 'integer'],
            'doc_type' => ['required', 'in:' . implode(',', array_keys(self::DOCUMENT_TYPES))],
            'file' => ['required', 'file', 'mimes:jpg,jpeg,png,webp,heic,heif', 'max:10240'],
        ], [
            'file.mimes' => 'Format berkas wajib berupa foto/gambar (JPG, PNG, WebP, atau HEIC).',
            'file.max' => 'Ukuran berkas maksimal 10 MB.',
        ]);

        $member = TeamMember::where('id', $data['team_member_id'])
            ->where('team_id', $team->id)
            ->firstOrFail();

        $uploaded = $request->file('file');
        $path = $uploaded->store("ogip/{$team->id}/docs", 'local');

        $existing = MemberDocument::where('team_member_id', $member->id)
            ->where('doc_type', $data['doc_type'])
            ->first();

        if ($existing && $existing->storage_path && Storage::disk('local')->exists($existing->storage_path)) {
            Storage::disk('local')->delete($existing->storage_path);
        }

        $doc = MemberDocument::updateOrCreate(
            ['team_member_id' => $member->id, 'doc_type' => $data['doc_type']],
            [
                'storage_path' => $path,
                'file_name' => substr($uploaded->getClientOriginalName(), 0, 240),
                'file_size' => $uploaded->getSize(),
                'mime_type' => $uploaded->getMimeType() ?: 'image/jpeg',
                'status' => 'draft',
                'admin_note' => null,
                'uploaded_at' => now(),
            ]
        );

        if ($request->expectsJson()) {
            return response()->json([
                'ok' => true,
                'document' => [
                    'id' => $doc->id,
                    'url' => route('files.doc', $doc, false),
                    'file_name' => $doc->file_name,
                    'file_size_kb' => max(1, (int) round($doc->file_size / 1024)),
                    'status' => $doc->status,
                ],
            ]);
        }

        return redirect()->route('dashboard', ['tab' => 'wizard', 'step' => 4])
            ->with('status', 'Berkas berhasil diunggah.');
    }

    public function finalizeDocuments(Request $request): RedirectResponse
    {
        $user = $request->user();
        $team = Team::with(['competition', 'members.documents'])
            ->where('user_id', $user->id)
            ->firstOrFail();

        if ($request->input('action') === 'save_draft') {
            $team->touch();
            return redirect()->route('dashboard', ['tab' => 'wizard', 'step' => 4])
                ->with('status', 'Draft progres berkas berhasil disimpan. Anda dapat melanjutkan kapan saja.');
        }

        $activeMembers = $team->members->where('position', '<=', $team->members_count);
        $allDocs = $activeMembers->flatMap(fn ($m) => $m->documents);
        $requiredTotal = $team->members_count * count(self::DOCUMENT_TYPES);

        if ($allDocs->count() < $requiredTotal) {
            return redirect()->route('dashboard', ['tab' => 'wizard', 'step' => 4])
                ->withErrors(['documents' => "Masih ada berkas wajib yang belum lengkap ({$allDocs->count()}/{$requiredTotal} berkas)."]);
        }

        if ($allDocs->contains(fn ($d) => $d->status === 'perlu_revisi')) {
            return redirect()->route('dashboard', ['tab' => 'wizard', 'step' => 4])
                ->withErrors(['documents' => 'Ganti terlebih dahulu berkas yang ditandai Perlu Revisi sebelum mengirim ulang.']);
        }

        MemberDocument::whereIn('team_member_id', $activeMembers->pluck('id'))
            ->where('status', 'draft')
            ->update(['status' => 'menunggu_verifikasi']);

        $team->update([
            'documents_status' => 'menunggu_verifikasi',
            'documents_note' => null,
            'current_step' => max($team->current_step, 5),
            'submitted_at' => $team->submitted_at ?: now(),
            'status' => $team->payment_status === 'lunas' ? 'Under Review' : 'Pending Payment',
        ]);

        PortalNotificationService::dispatchStatusChange(
            $user,
            $team,
            $team->competition?->name ?? 'OGIP 2027',
            'berkas_berubah',
            'menunggu_verifikasi'
        );

        return redirect()->route('dashboard', ['tab' => 'wizard', 'step' => 5])
            ->with('status', 'Seluruh 5 berkas tiap anggota telah dikirim ke panitia. Lanjutkan ke Langkah 5 (Pembayaran).');
    }

    public function submitPayment(Request $request): RedirectResponse
    {
        $user = $request->user();
        $team = Team::with(['competition', 'payment'])->where('user_id', $user->id)->firstOrFail();

        if ($team->current_step < 5 && $team->documents_status === 'draft') {
            return redirect()->route('dashboard', ['tab' => 'wizard', 'step' => 4])
                ->withErrors(['payment' => 'Kirim berkas wajib pada Langkah 4 terlebih dahulu.']);
        }

        if (in_array($team->payment_status, ['menunggu_verifikasi', 'lunas'], true)) {
            return redirect()->route('dashboard', ['tab' => 'status'])
                ->withErrors(['payment' => 'Pembayaran tim sedang menunggu verifikasi atau sudah dinyatakan lunas.']);
        }

        $data = $request->validate([
            'sender_name' => ['required', 'string', 'min:2', 'max:120'],
            'sender_bank' => ['required', 'string', 'min:2', 'max:80'],
            'paid_date' => ['required', 'date'],
            'paid_amount' => ['required', 'integer', 'min:1'],
            'proof' => ['required', 'file', 'mimes:jpg,jpeg,png,webp,heic,heif,pdf', 'max:10240'],
        ], [
            'proof.required' => 'Unggah berkas bukti pembayaran terlebih dahulu.',
            'proof.mimes' => 'Bukti pembayaran harus berupa JPG, PNG, WebP, HEIC, atau PDF.',
            'proof.max' => 'Ukuran bukti pembayaran maksimal 10 MB.',
        ]);

        $uploaded = $request->file('proof');
        $path = $uploaded->store("ogip/{$team->id}/payments", 'local');

        if ($team->payment && $team->payment->proof_storage_path && Storage::disk('local')->exists($team->payment->proof_storage_path)) {
            Storage::disk('local')->delete($team->payment->proof_storage_path);
        }

        $currency = $team->category === 'international' ? 'USD' : 'IDR';
        $expected = $team->category === 'international'
            ? (int) ($team->competition?->fee_usd ?? 25)
            : (int) ($team->competition?->fee_idr ?? 250000);

        Payment::updateOrCreate(
            ['team_id' => $team->id],
            [
                'expected_amount' => $expected,
                'paid_amount' => (int) $data['paid_amount'],
                'currency' => $currency,
                'sender_name' => trim($data['sender_name']),
                'sender_bank' => trim($data['sender_bank']),
                'paid_date' => $data['paid_date'],
                'proof_storage_path' => $path,
                'proof_file_name' => substr($uploaded->getClientOriginalName(), 0, 240),
                'proof_file_size' => $uploaded->getSize(),
                'proof_mime_type' => $uploaded->getMimeType() ?: 'image/jpeg',
                'status' => 'menunggu_verifikasi',
                'admin_note' => null,
            ]
        );

        $team->update([
            'payment_status' => 'menunggu_verifikasi',
            'payment_note' => null,
            'submitted_at' => $team->submitted_at ?: now(),
            'status' => 'Under Review',
        ]);

        PortalNotificationService::dispatchStatusChange(
            $user,
            $team,
            $team->competition?->name ?? 'OGIP 2027',
            'pembayaran_berubah',
            'menunggu_verifikasi',
            null,
            (int) $data['paid_amount'],
            $currency
        );

        return redirect()->route('dashboard', ['tab' => 'status'])
            ->with('status', 'Bukti pembayaran berhasil dikirim dan sedang menunggu pemeriksaan panitia.');
    }

    public function streamDocument(Request $request, MemberDocument $document): StreamedResponse
    {
        $user = $request->user();
        $team = $document->member->team;
        abort_unless($user->isAdmin() || $team->user_id === $user->id, 404);
        abort_unless(Storage::disk('local')->exists($document->storage_path), 404);

        return Storage::disk('local')->response($document->storage_path, $document->file_name, [
            'Content-Type' => $document->mime_type,
            'X-Content-Type-Options' => 'nosniff',
        ]);
    }

    public function streamPaymentProof(Request $request, Payment $payment): StreamedResponse
    {
        $user = $request->user();
        $team = $payment->team;
        abort_unless($user->isAdmin() || $team->user_id === $user->id, 404);
        abort_unless(Storage::disk('local')->exists($payment->proof_storage_path), 404);

        return Storage::disk('local')->response($payment->proof_storage_path, $payment->proof_file_name, [
            'Content-Type' => $payment->proof_mime_type,
            'X-Content-Type-Options' => 'nosniff',
        ]);
    }

    private function respondDocError(Request $request, string $message, int $code): JsonResponse|RedirectResponse
    {
        if ($request->expectsJson()) {
            return response()->json(['ok' => false, 'message' => $message], $code);
        }

        return back()->withErrors(['documents' => $message]);
    }
}
