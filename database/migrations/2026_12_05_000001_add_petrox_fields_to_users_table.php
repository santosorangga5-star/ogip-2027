<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('google_id')->nullable()->unique()->after('email');
            $table->string('phone', 32)->default('')->after('google_id');
            $table->boolean('must_set_password')->default(false)->after('password');
            $table->string('role', 32)->default('user')->after('must_set_password');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['google_id', 'phone', 'must_set_password', 'role']);
        });
    }
};
