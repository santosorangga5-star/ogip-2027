<?php

namespace App\Services;

use App\Models\PortalNotification;
use App\Models\Team;
use App\Models\User;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Mail;

class PortalNotificationService
{
    public static function formatFee(int $amount, string $currency): string
    {
        if (strtoupper($currency) === 'USD') {
            return 'USD ' . number_format($amount, 0, '.', ',');
        }

        return 'Rp ' . number_format($amount, 0, ',', '.');
    }

    public static function dispatchStatusChange(
        User $leader,
        Team $team,
        string $competitionName,
        string $event,
        string $newStatus,
        ?string $note = null,
        ?int $amount = null,
        ?string $currency = null,
    ): void {
        $dashboardUrl = url('/dashboard');
        $teamLabel = $team->team_name ?: 'Tim Anda';

        if ($event === 'berkas_berubah') {
            if ($newStatus === 'terverifikasi') {
                $subject = "OGIP 2027 - Berkas tim {$teamLabel} telah terverifikasi";
                $body = "Halo {$leader->name}, seluruh berkas pendaftaran tim \"{$teamLabel}\" pada cabang {$competitionName} telah diperiksa dan dinyatakan Terverifikasi. Buka ringkasan tim dan grup komunitas di: {$dashboardUrl}";
            } elseif ($newStatus === 'perlu_revisi') {
                $noteText = $note ?: 'Periksa kembali kelengkapan berkas anggota.';
                $subject = "OGIP 2027 - Berkas tim {$teamLabel} memerlukan revisi";
                $body = "Halo {$leader->name}, panitia meminta perbaikan pada berkas tim \"{$teamLabel}\" ({$competitionName}). Catatan panitia: \"{$noteText}\". Silakan unggah ulang berkas terkait di: {$dashboardUrl}";
            } else {
                $subject = "OGIP 2027 - Berkas tim {$teamLabel} menunggu verifikasi";
                $body = "Halo {$leader->name}, berkas tim \"{$teamLabel}\" ({$competitionName}) telah diterima dan sedang menunggu pemeriksaan panitia. Pantau status di: {$dashboardUrl}";
            }
        } else {
            $feeSuffix = ($amount && $currency) ? ' (' . self::formatFee($amount, $currency) . ')' : '';
            if ($newStatus === 'lunas') {
                $subject = "OGIP 2027 - Pembayaran tim {$teamLabel} dinyatakan lunas";
                $body = "Halo {$leader->name}, pembayaran pendaftaran tim \"{$teamLabel}\" pada cabang {$competitionName}{$feeSuffix} telah diverifikasi dan dinyatakan Lunas. Lihat ringkasan dan grup komunitas di: {$dashboardUrl}";
            } elseif ($newStatus === 'perlu_revisi') {
                $noteText = $note ?: 'Periksa nominal atau bukti transfer.';
                $subject = "OGIP 2027 - Pembayaran tim {$teamLabel} perlu perbaikan";
                $body = "Halo {$leader->name}, bukti pembayaran tim \"{$teamLabel}\" ({$competitionName}){$feeSuffix} memerlukan perbaikan. Catatan panitia: \"{$noteText}\". Unggah ulang bukti bayar di: {$dashboardUrl}";
            } else {
                $subject = "OGIP 2027 - Bukti pembayaran tim {$teamLabel} diterima";
                $body = "Halo {$leader->name}, bukti pembayaran tim \"{$teamLabel}\" ({$competitionName}){$feeSuffix} telah diterima dan sedang menunggu verifikasi panitia. Pantau status di: {$dashboardUrl}";
            }
        }

        // Channel 1: Email
        $emailStatus = 'terkirim';
        $emailError = null;
        try {
            if (config('mail.default') && config('mail.default') !== 'log') {
                Mail::raw($body, function ($msg) use ($leader, $subject) {
                    $msg->to($leader->email)->subject($subject);
                });
            }
        } catch (\Throwable $e) {
            $emailStatus = 'gagal';
            $emailError = 'Gagal mengirim melalui layanan email';
        }

        PortalNotification::create([
            'user_id' => $leader->id,
            'team_id' => $team->id,
            'channel' => 'email',
            'event' => $event,
            'recipient' => $leader->email,
            'subject' => $subject,
            'message' => $body,
            'status' => $emailStatus,
            'error_note' => $emailError,
            'sent_at' => $emailStatus === 'terkirim' ? now() : null,
        ]);

        // Channel 2: WhatsApp (independent fallback)
        $phone = trim((string) ($leader->phone ?: $team->leader_phone));
        $waStatus = $phone !== '' ? 'terkirim' : 'gagal';
        $waError = $phone !== '' ? null : 'Nomor WhatsApp ketua tim belum tercatat';

        if ($phone !== '' && env('WHATSAPP_WEBHOOK_URL')) {
            try {
                $response = Http::timeout(8)
                    ->withHeaders(env('WHATSAPP_API_TOKEN') ? ['Authorization' => env('WHATSAPP_API_TOKEN')] : [])
                    ->post(env('WHATSAPP_WEBHOOK_URL'), [
                        'target' => $phone,
                        'message' => $body,
                    ]);
                if (! $response->successful()) {
                    $waStatus = 'gagal';
                    $waError = 'HTTP ' . $response->status() . ' dari gateway WhatsApp';
                }
            } catch (\Throwable) {
                $waStatus = 'gagal';
                $waError = 'Koneksi ke gateway WhatsApp gagal';
            }
        }

        PortalNotification::create([
            'user_id' => $leader->id,
            'team_id' => $team->id,
            'channel' => 'whatsapp',
            'event' => $event,
            'recipient' => $phone !== '' ? $phone : '-',
            'subject' => $subject,
            'message' => $body,
            'status' => $waStatus,
            'error_note' => $waError,
            'sent_at' => $waStatus === 'terkirim' ? now() : null,
        ]);
    }
}
