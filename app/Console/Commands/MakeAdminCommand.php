<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;

class MakeAdminCommand extends Command
{
    protected $signature = 'ogip:make-admin {email : Email akun yang akan dijadikan panitia/admin} {--role=admin : Role (admin atau user)}';

    protected $description = 'Ubah role akun menjadi panitia (admin) atau peserta (user)';

    public function handle(): int
    {
        $email = trim((string) $this->argument('email'));
        $role = trim((string) $this->option('role'));

        if (! in_array($role, ['admin', 'user'], true)) {
            $this->error('Role harus bernilai admin atau user.');
            return self::FAILURE;
        }

        $user = User::where('email', $email)->first();
        if (! $user) {
            $this->error("Akun dengan email {$email} belum terdaftar.");
            return self::FAILURE;
        }

        $user->update(['role' => $role]);
        $this->info("Berhasil mengubah role {$user->email} menjadi {$role}.");

        return self::SUCCESS;
    }
}
