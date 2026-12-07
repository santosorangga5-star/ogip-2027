<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('competitions', function (Blueprint $table) {
            $table->id();
            $table->string('slug', 80)->unique();
            $table->string('code', 16)->default('');
            $table->string('name', 160);
            $table->text('description');
            $table->unsignedInteger('fee_idr')->default(250000);
            $table->unsignedInteger('fee_usd')->default(25);
            $table->boolean('shared_price_group')->default(false);
            $table->string('twibbon_guide_url', 500)->default('');
            $table->string('community_group_url', 500)->default('');
            $table->boolean('is_active')->default(true);
            $table->unsignedSmallInteger('sort_order')->default(0);
            $table->foreignId('updated_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });

        Schema::create('teams', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->unique()->constrained('users')->cascadeOnDelete();
            $table->foreignId('competition_id')->constrained('competitions')->restrictOnDelete();
            $table->string('team_name', 120)->default('');
            $table->string('university', 160)->default('');
            $table->string('country', 80)->default('Indonesia');
            $table->string('category', 20)->default('national');
            $table->string('track_slug', 80)->default('');
            $table->string('track_code', 16)->default('');
            $table->string('wave', 32)->default('Regular');
            $table->unsignedTinyInteger('members_count')->default(3);
            $table->string('leader_phone', 40)->default('');
            $table->unsignedTinyInteger('current_step')->default(2);
            $table->string('documents_status', 32)->default('draft');
            $table->text('documents_note')->nullable();
            $table->string('payment_status', 32)->default('draft');
            $table->text('payment_note')->nullable();
            $table->string('status', 32)->default('Draft');
            $table->text('notes')->nullable();
            $table->timestamp('submitted_at')->nullable();
            $table->timestamps();

            $table->index(['competition_id']);
            $table->index(['documents_status', 'payment_status']);
        });

        Schema::create('team_members', function (Blueprint $table) {
            $table->id();
            $table->foreignId('team_id')->constrained('teams')->cascadeOnDelete();
            $table->foreignId('user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->unsignedTinyInteger('position');
            $table->boolean('is_leader')->default(false);
            $table->string('full_name', 120)->default('');
            $table->string('email', 254)->default('');
            $table->string('phone', 32)->default('');
            $table->timestamps();

            $table->unique(['team_id', 'position']);
        });

        Schema::create('member_documents', function (Blueprint $table) {
            $table->id();
            $table->foreignId('team_member_id')->constrained('team_members')->cascadeOnDelete();
            $table->string('doc_type', 32);
            $table->string('storage_path', 500);
            $table->string('file_name', 255);
            $table->unsignedInteger('file_size');
            $table->string('mime_type', 80);
            $table->string('status', 32)->default('draft');
            $table->text('admin_note')->nullable();
            $table->timestamp('uploaded_at')->useCurrent();
            $table->timestamps();

            $table->unique(['team_member_id', 'doc_type']);
        });

        Schema::create('payments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('team_id')->unique()->constrained('teams')->cascadeOnDelete();
            $table->unsignedInteger('expected_amount');
            $table->unsignedInteger('paid_amount');
            $table->string('currency', 8)->default('IDR');
            $table->string('sender_name', 120);
            $table->string('sender_bank', 80);
            $table->date('paid_date');
            $table->string('proof_storage_path', 500);
            $table->string('proof_file_name', 255);
            $table->unsignedInteger('proof_file_size');
            $table->string('proof_mime_type', 80);
            $table->string('status', 32)->default('menunggu_verifikasi');
            $table->text('admin_note')->nullable();
            $table->foreignId('verified_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('verified_at')->nullable();
            $table->timestamps();
        });

        Schema::create('verification_logs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('team_id')->constrained('teams')->cascadeOnDelete();
            $table->string('target_type', 32);
            $table->string('target_id', 64);
            $table->string('action', 32);
            $table->text('note')->nullable();
            $table->foreignId('admin_id')->constrained('users')->restrictOnDelete();
            $table->timestamps();

            $table->index(['team_id', 'created_at']);
        });

        Schema::create('announcements', function (Blueprint $table) {
            $table->id();
            $table->foreignId('competition_id')->nullable()->constrained('competitions')->cascadeOnDelete();
            $table->string('title', 200);
            $table->text('body');
            $table->boolean('is_pinned')->default(false);
            $table->timestamp('published_at')->useCurrent();
            $table->foreignId('created_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();

            $table->index(['is_pinned', 'published_at']);
        });

        Schema::create('schedules', function (Blueprint $table) {
            $table->id();
            $table->foreignId('competition_id')->nullable()->constrained('competitions')->cascadeOnDelete();
            $table->string('title', 200);
            $table->text('description')->nullable();
            $table->dateTime('start_at');
            $table->dateTime('end_at')->nullable();
            $table->timestamps();

            $table->index(['start_at']);
        });

        Schema::create('portal_notifications', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->foreignId('team_id')->nullable()->constrained('teams')->cascadeOnDelete();
            $table->string('channel', 20);
            $table->string('event', 40);
            $table->string('recipient', 254);
            $table->string('subject', 200);
            $table->text('message');
            $table->string('status', 20)->default('terkirim');
            $table->text('error_note')->nullable();
            $table->timestamp('sent_at')->nullable();
            $table->timestamps();

            $table->index(['user_id', 'created_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('portal_notifications');
        Schema::dropIfExists('schedules');
        Schema::dropIfExists('announcements');
        Schema::dropIfExists('verification_logs');
        Schema::dropIfExists('payments');
        Schema::dropIfExists('member_documents');
        Schema::dropIfExists('team_members');
        Schema::dropIfExists('teams');
        Schema::dropIfExists('competitions');
    }
};
