<?php

use App\Http\Controllers\AdminPortalController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\PetroxController;
use App\Http\Controllers\PortalController;
use Illuminate\Support\Facades\Route;

// Public Landing & Competition Detail Pages
Route::get('/', [PetroxController::class, 'home'])->name('home');
Route::get('/competitions/{slug}', [PetroxController::class, 'competition'])->name('competitions.show');

// Guest Auth: Sign In, Sign Up, Forgot Password, & Google OAuth
Route::middleware('guest')->group(function () {
    Route::get('/sign-in', [AuthController::class, 'showSignIn'])->name('sign-in');
    Route::post('/sign-in', [AuthController::class, 'signIn'])->name('sign-in.post');
    Route::get('/login', [AuthController::class, 'showSignIn'])->name('login');

    Route::get('/sign-up', [AuthController::class, 'showSignUp'])->name('sign-up');
    Route::post('/sign-up', [AuthController::class, 'signUp'])->name('sign-up.post');
    Route::get('/register', [AuthController::class, 'showSignUp'])->name('register');

    Route::get('/forgot-password', [AuthController::class, 'showForgotPassword'])->name('password.request');
    Route::post('/forgot-password', [AuthController::class, 'sendForgotPassword'])->name('password.email');

    Route::get('/auth/google', [AuthController::class, 'redirectToGoogle'])->name('auth.google');
    Route::get('/auth/google/callback', [AuthController::class, 'handleGoogleCallback'])->name('auth.google.callback');
});

Route::middleware('auth')->group(function () {
    Route::get('/set-password', [AuthController::class, 'showSetPassword'])->name('password.setup');
    Route::post('/set-password', [AuthController::class, 'storeSetPassword'])->name('password.setup.store');
    Route::post('/logout', [AuthController::class, 'logout'])->name('logout');

    // Authenticated Private Document & Payment Proof Streaming
    Route::get('/files/documents/{document}', [PortalController::class, 'streamDocument'])->name('files.doc');
    Route::get('/files/payments/{payment}', [PortalController::class, 'streamPaymentProof'])->name('files.payment');
});

// Protected Participant 5-Step Registration & Dual-Status Portal
Route::middleware(['auth', 'password.set'])->group(function () {
    Route::get('/dashboard', [PortalController::class, 'dashboard'])->name('dashboard');
    Route::post('/portal/select-competition', [PortalController::class, 'selectCompetition'])->name('portal.select-competition');
    Route::post('/portal/team-info', [PortalController::class, 'updateTeamInfo'])->name('portal.team-info');
    Route::post('/portal/members', [PortalController::class, 'updateMembers'])->name('portal.members');
    Route::post('/portal/documents/upload', [PortalController::class, 'uploadDocument'])->name('portal.documents.upload');
    Route::post('/portal/documents/finalize', [PortalController::class, 'finalizeDocuments'])->name('portal.documents.finalize');
    Route::post('/portal/payment', [PortalController::class, 'submitPayment'])->name('portal.payment');
});

// Panitia Admin Landing / Login & Console
Route::get('/admin/login', [AuthController::class, 'showAdminSignIn'])->name('admin.login');
Route::post('/admin/login', [AuthController::class, 'adminSignIn'])->name('admin.login.post');

Route::middleware(['admin'])->prefix('admin')->group(function () {
    Route::get('/', [AdminPortalController::class, 'index'])->name('admin');
    Route::get('/export', [AdminPortalController::class, 'exportCsv'])->name('admin.export');

    Route::post('/teams/{team}/documents/{document}/verify', [AdminPortalController::class, 'verifyMemberDocument'])->name('admin.doc.verify');
    Route::post('/teams/{team}/documents/verify', [AdminPortalController::class, 'verifyTeamDocuments'])->name('admin.team-docs.verify');
    Route::post('/teams/{team}/payment/verify', [AdminPortalController::class, 'verifyPayment'])->name('admin.payment.verify');
    Route::post('/teams/{team}/competition', [AdminPortalController::class, 'changeCompetition'])->name('admin.team.competition');

    Route::post('/competitions/{competition}', [AdminPortalController::class, 'updateCompetition'])->name('admin.competitions.update');
    Route::post('/competitions-shared-price', [AdminPortalController::class, 'applySharedPrices'])->name('admin.competitions.shared-price');

    Route::post('/announcements', [AdminPortalController::class, 'storeAnnouncement'])->name('admin.announcements.store');
    Route::delete('/announcements/{announcement}', [AdminPortalController::class, 'destroyAnnouncement'])->name('admin.announcements.destroy');

    Route::post('/schedules', [AdminPortalController::class, 'storeSchedule'])->name('admin.schedules.store');
    Route::delete('/schedules/{schedule}', [AdminPortalController::class, 'destroySchedule'])->name('admin.schedules.destroy');
});
