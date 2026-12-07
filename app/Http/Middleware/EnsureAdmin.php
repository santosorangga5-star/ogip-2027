<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureAdmin
{
    public function handle(Request $request, Closure $next): Response
    {
        if (! $request->user()) {
            return redirect()->route('admin.login');
        }

        if (! $request->user()->isAdmin()) {
            return redirect()->route('admin.login')
                ->withErrors(['email' => 'Akun Anda terdaftar sebagai Peserta (Ketua Tim). Silakan masuk menggunakan akun resmi Panitia (Admin).']);
        }

        return $next($request);
    }
}
