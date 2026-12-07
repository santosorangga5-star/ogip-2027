<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Competition extends Model
{
    protected $fillable = [
        'slug',
        'code',
        'name',
        'description',
        'fee_idr',
        'fee_usd',
        'shared_price_group',
        'twibbon_guide_url',
        'community_group_url',
        'is_active',
        'sort_order',
        'updated_by',
    ];

    protected function casts(): array
    {
        return [
            'fee_idr' => 'integer',
            'fee_usd' => 'integer',
            'shared_price_group' => 'boolean',
            'is_active' => 'boolean',
            'sort_order' => 'integer',
        ];
    }

    public function teams(): HasMany
    {
        return $this->hasMany(Team::class);
    }
}
