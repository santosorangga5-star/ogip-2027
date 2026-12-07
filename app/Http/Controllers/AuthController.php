<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;
use Illuminate\View\View;
use Laravel\Socialite\Facades\Socialite;

class AuthController extends Controller
{
    public function showSignIn(): View
    {
        return view('auth.sign-in');
    }

    public function showAdminSignIn(Request $request): View|RedirectResponse
    {
        if ($request->user() && $request->user()->isAdmin()) {
            return redirect()->route('admin');
        }

        return view('admin.login');
    }

    public function adminSignIn(Request $request): RedirectResponse
    {
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required', 'string'],
        ]);

        if (Auth::check() && ! Auth::user()->isAdmin()) {
            Auth::logout();
            $request->session()->invalidate();
            $request->session()->regenerateToken();
        }

        if (Auth::attempt($credentials, $request->boolean('remember'))) {
            $request->session()->regenerate();

            if (! Auth::user()->isAdmin()) {
                Auth::logout();
                $request->session()->invalidate();
                $request->session()->regenerateToken();

                return back()
                    ->withErrors(['email' => 'Akun ini bukan akun Panitia (Admin). Gunakan halaman Log in peserta atau hubungi koordinator IT.'])
                    ->onlyInput('email');
            }

            return redirect()->route('admin')->with('status', 'Selamat datang di Panel Panitia OGIP 2027.');
        }

        return back()
            ->withErrors(['email' => 'Email atau kata sandi panitia tidak sesuai.'])
            ->onlyInput('email');
    }

    public function signIn(Request $request): RedirectResponse
    {
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required', 'string'],
        ]);

        if (Auth::attempt($credentials, $request->boolean('remember'))) {
            $request->session()->regenerate();

            if (Auth::user()->must_set_password) {
                return redirect()->route('password.setup');
            }

            if (Auth::user()->isAdmin()) {
                return redirect()->intended(route('admin'));
            }

            return redirect()->intended(route('dashboard'));
        }

        return back()
            ->withErrors(['email' => 'Email atau kata sandi tidak sesuai. Periksa kembali lalu coba lagi.'])
            ->onlyInput('email');
    }

    public function showSignUp(): View
    {
        return view('auth.sign-up');
    }

    public function signUp(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'min:2', 'max:100'],
            'email' => ['required', 'email', 'max:254', 'unique:users,email'],
            'phone' => ['required', 'string', 'min:8', 'max:24', 'regex:/^[+\d][\d\s()-]{6,23}$/'],
            'password' => ['required', 'string', 'min:8', 'max:128', 'confirmed'],
        ], [
            'email.unique' => 'Email ini sudah terdaftar. Silakan masuk melalui halaman Log in.',
            'phone.regex' => 'Format nomor WhatsApp tidak valid (contoh: 081234567890).',
            'password.confirmed' => 'Konfirmasi kata sandi belum cocok.',
        ]);

        $user = User::create([
            'name' => trim($data['name']),
            'email' => strtolower(trim($data['email'])),
            'phone' => trim($data['phone']),
            'password' => $data['password'],
            'must_set_password' => false,
            'role' => 'user',
        ]);

        Auth::login($user);
        $request->session()->regenerate();

        return redirect()->route('dashboard')->with('status', 'Akun ketua tim berhasil dibuat. Silakan pilih cabang lomba pada Langkah 1.');
    }

    public function showForgotPassword(): View
    {
        return view('auth.forgot-password');
    }

    public function sendForgotPassword(Request $request): RedirectResponse
    {
        $request->validate([
            'email' => ['required', 'email'],
        ]);

        return back()->with('reset_sent', 'Jika email tersebut terdaftar di portal OGIP 2027, tautan pemulihan kata sandi telah dikirimkan.');
    }

    public function redirectToGoogle(): RedirectResponse
    {
        if (! config('services.google.client_id') || ! config('services.google.client_secret')) {
            return redirect()
                ->route('sign-in')
                ->withErrors([
                    'google' => 'Google OAuth belum dikonfigurasi pada file .env. Silakan daftar atau masuk menggunakan Email & Password.',
                ]);
        }

        return Socialite::driver('google')->redirect();
    }

    public function handleGoogleCallback(Request $request): RedirectResponse
    {
        try {
            $googleUser = Socialite::driver('google')->user();
        } catch (\Throwable) {
            return redirect()
                ->route('sign-in')
                ->withErrors(['google' => 'Login Google dibatalkan atau gagal. Silakan coba lagi.']);
        }

        $user = User::where('google_id', $googleUser->getId())
            ->orWhere('email', $googleUser->getEmail())
            ->first();

        if (! $user) {
            $user = User::create([
                'name' => $googleUser->getName() ?: 'Ketua Tim OGIP',
                'email' => $googleUser->getEmail(),
                'google_id' => $googleUser->getId(),
                'phone' => '',
                'password' => Str::random(32),
                'must_set_password' => true,
                'role' => 'user',
            ]);
        } elseif (! $user->google_id) {
            $user->google_id = $googleUser->getId();
            $user->save();
        }

        Auth::login($user, true);
        $request->session()->regenerate();

        if ($user->must_set_password) {
            return redirect()->route('password.setup');
        }

        return redirect()->route('dashboard');
    }

    public function showSetPassword(Request $request): View|RedirectResponse
    {
        if (! $request->user()->must_set_password) {
            return redirect()->route('dashboard');
        }

        return view('auth.set-password', ['user' => $request->user()]);
    }

    public function storeSetPassword(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'phone' => ['nullable', 'string', 'max:24'],
            'password' => ['required', 'string', 'min:8', 'max:128', 'confirmed'],
        ]);

        $user = $request->user();
        $user->password = $data['password'];
        if (! empty($data['phone'])) {
            $user->phone = trim($data['phone']);
        }
        $user->must_set_password = false;
        $user->save();

        return redirect()->route('dashboard')->with('status', 'Kata sandi akun ketua tim berhasil disimpan.');
    }

    public function logout(Request $request): RedirectResponse
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('home');
    }
}
