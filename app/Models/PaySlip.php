<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PaySlip extends Model
{
    use HasFactory;

    protected $fillable = [
        'payroll_detail_id',
        'employee_id',
        'slip_number',
        'period_start',
        'period_end',
        'gross_salary',
        'total_earnings',
        'total_deductions',
        'net_salary',
        'is_issued',
        'issued_at',
    ];

    protected function casts(): array
    {
        return [
            'period_start' => 'date',
            'period_end' => 'date',
            'gross_salary' => 'decimal:2',
            'total_earnings' => 'decimal:2',
            'total_deductions' => 'decimal:2',
            'net_salary' => 'decimal:2',
            'is_issued' => 'boolean',
            'issued_at' => 'datetime',
        ];
    }

    public function payrollDetail(): BelongsTo
    {
        return $this->belongsTo(PayrollDetail::class);
    }

    public function employee(): BelongsTo
    {
        return $this->belongsTo(Employee::class);
    }

    public static function generateSlipNumber(): string
    {
        $prefix = 'PS-' . now()->format('Ym');
        $last = static::where('slip_number', 'like', "{$prefix}%")
            ->orderByDesc('id')
            ->first();

        $sequence = $last
            ? (int) substr($last->slip_number, -4) + 1
            : 1;

        return $prefix . '-' . str_pad($sequence, 4, '0', STR_PAD_LEFT);
    }

    /**
     * Get the earnings breakdown for this pay slip.
     *
     * @return array{earnings: array{name: string, amount: float}[], deductions: array{name: string, amount: float}[]}
     */
    public function getBreakdownAttribute(): array
    {
        $employee = $this->employee;
        $gross = (float) $this->gross_salary;

        if (!$employee) {
            return ['earnings' => [], 'deductions' => []];
        }

        $components = $employee->salaryComponents()
            ->where('is_active', true)
            ->withPivot(['amount'])
            ->get();

        $grossBase = (float) $employee->position?->base_salary ?? 0;
        $earningsTotal = $gross - $grossBase;

        $earnings = [];
        $deductions = [];

        foreach ($components as $component) {
            $amount = match ($component->calculation_type) {
                'fixed' => (float) ($component->pivot->amount ?? $component->value),
                'percentage' => round($grossBase * ((float) ($component->pivot->amount ?? $component->value) / 100), 2),
                default => 0,
            };

            if ($component->type === 'earning') {
                $earnings[] = ['name' => $component->name, 'amount' => $amount];
            } else {
                $deductions[] = ['name' => $component->name, 'amount' => $amount];
            }
        }

        return ['earnings' => $earnings, 'deductions' => $deductions];
    }
}