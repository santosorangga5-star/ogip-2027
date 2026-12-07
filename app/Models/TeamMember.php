<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class TeamMember extends Model
{
    protected $fillable = [
        'team_id',
        'user_id',
        'position',
        'is_leader',
        'full_name',
        'email',
        'phone',
    ];

    protected function casts(): array
    {
        return [
            'position' => 'integer',
            'is_leader' => 'boolean',
        ];
    }

    public function team(): BelongsTo
    {
        return $this->belongsTo(Team::class);
    }

    public function documents(): HasMany
    {
        return $this->hasMany(MemberDocument::class);
    }
}
