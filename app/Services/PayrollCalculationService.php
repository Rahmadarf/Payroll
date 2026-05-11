<?php

namespace App\Services;

use App\Models\Employee;
use App\Models\PayrollRun;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Collection as SupportCollection;

class PayrollCalculationService
{
    public function __construct(
        private Employee $employee,
        private PayrollRun $payrollRun,
    ) {}

    /**
     * Get all earnings for the employee.
     *
     * @return SupportCollection<int, array{component: \App\Models\SalaryComponent, amount: float}>
     */
    public function getEarnings(): SupportCollection
    {
        return $this->employee->salaryComponents()
            ->where('type', 'earning')
            ->where('is_active', true)
            ->withPivot(['amount'])
            ->get()
            ->map(fn ($component) => [
                'component' => $component,
                'amount' => $this->calculateComponentAmount($component),
            ]);
    }

    /**
     * Get all deductions for the employee.
     *
     * @return SupportCollection<int, array{component: \App\Models\SalaryComponent, amount: float}>
     */
    public function getDeductions(): SupportCollection
    {
        return $this->employee->salaryComponents()
            ->where('type', 'deduction')
            ->where('is_active', true)
            ->withPivot(['amount'])
            ->get()
            ->map(fn ($component) => [
                'component' => $component,
                'amount' => $this->calculateComponentAmount($component),
            ]);
    }

    public function getGrossSalary(): float
    {
        return (float) $this->employee->position?->base_salary ?? 0;
    }

    public function getTotalEarnings(): float
    {
        return $this->getEarnings()->sum('amount');
    }

    public function getTotalDeductions(): float
    {
        return $this->getDeductions()->sum('amount');
    }

    public function getNetSalary(): float
    {
        return $this->getTotalEarnings() - $this->getTotalDeductions();
    }

    /**
     * Convert calculation to payroll detail array for database insert.
     *
     * @return array<string, mixed>
     */
    public function toPayrollDetailArray(): array
    {
        return [
            'employee_id' => $this->employee->id,
            'gross_salary' => $this->getGrossSalary(),
            'total_earnings' => $this->getTotalEarnings(),
            'total_deductions' => $this->getTotalDeductions(),
            'net_salary' => $this->getNetSalary(),
            'created_at' => now(),
            'updated_at' => now(),
        ];
    }

    /**
     * Calculate the amount for a salary component.
     */
    protected function calculateComponentAmount(\App\Models\SalaryComponent $component): float
    {
        $baseSalary = $this->getGrossSalary() + $this->getTotalEarnings();

        return match ($component->calculation_type) {
            'fixed' => (float) ($component->pivot->amount ?? $component->value),
            'percentage' => round($baseSalary * ((float) ($component->pivot->amount ?? $component->value) / 100), 2),
            default => 0,
        };
    }
}