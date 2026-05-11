<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Position extends Model
{
    use HasFactory;

    protected $fillable = [
        'department_id',
        'title',
        'level',
        'base_salary',
    ];

    protected function casts(): array
    {
        return [
            'base_salary' => 'decimal:2',
        ];
    }

    public const LEVEL_JUNIOR = 'junior';
    public const LEVEL_MID = 'mid';
    public const LEVEL_SENIOR = 'senior';
    public const LEVEL_LEAD = 'lead';
    public const LEVEL_MANAGER = 'manager';
    public const LEVEL_EXECUTIVE = 'executive';

    public const LEVELS = [
        self::LEVEL_JUNIOR,
        self::LEVEL_MID,
        self::LEVEL_SENIOR,
        self::LEVEL_LEAD,
        self::LEVEL_MANAGER,
        self::LEVEL_EXECUTIVE,
    ];

    public function department(): BelongsTo
    {
        return $this->belongsTo(Department::class);
    }

    public function employees(): HasMany
    {
        return $this->hasMany(Employee::class);
    }
}