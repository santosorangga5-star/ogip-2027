<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Team extends Model
{
    protected $fillable = [
        'user_id',
        'competition_id',
        'team_name',
        'university',
        'country',
        'category',
        'track_slug',
        'track_code',
        'wave',
        'members_count',
        'leader_phone',
        'current_step',
        'documents_status',
        'documents_note',
        'payment_status',
        'payment_note',
        'status',
        'notes',
        'submitted_at',
    ];

    protected function casts(): array
    {
        return [
            'members_count' => 'integer',
            'current_step' => 'integer',
            'submitted_at' => 'datetime',
        ];
    }

    public function leader(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function competition(): BelongsTo
    {
        return $this->belongsTo(Competition::class);
    }

    public function members(): HasMany
    {
        return $this->hasMany(TeamMember::class)->orderBy('position');
    }

    public function payment(): HasOne
    {
        return $this->hasOne(Payment::class);
    }

    public function verificationLogs(): HasMany
    {
        return $this->hasMany(VerificationLog::class)->latest();
    }
}
