<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Payment extends Model
{
    protected $fillable = [
        'team_id',
        'expected_amount',
        'paid_amount',
        'currency',
        'sender_name',
        'sender_bank',
        'paid_date',
        'proof_storage_path',
        'proof_file_name',
        'proof_file_size',
        'proof_mime_type',
        'status',
        'admin_note',
        'verified_by',
        'verified_at',
    ];

    protected function casts(): array
    {
        return [
            'expected_amount' => 'integer',
            'paid_amount' => 'integer',
            'proof_file_size' => 'integer',
            'paid_date' => 'date',
            'verified_at' => 'datetime',
        ];
    }

    public function team(): BelongsTo
    {
        return $this->belongsTo(Team::class);
    }
}
