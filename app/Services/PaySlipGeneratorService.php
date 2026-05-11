<?php

namespace App\Services;

use App\Models\PayrollDetail;
use App\Models\PaySlip;

class PaySlipGeneratorService
{
    /**
     * Generate a pay slip from a payroll detail.
     */
    public function generate(PayrollDetail $payrollDetail): PaySlip
    {
        return PaySlip::create([
            'payroll_detail_id' => $payrollDetail->id,
            'employee_id' => $payrollDetail->employee_id,
            'slip_number' => PaySlip::generateSlipNumber(),
            'period_start' => $payrollDetail->payrollRun->period_start,
            'period_end' => $payrollDetail->payrollRun->period_end,
            'gross_salary' => $payrollDetail->gross_salary,
            'total_earnings' => $payrollDetail->total_earnings,
            'total_deductions' => $payrollDetail->total_deductions,
            'net_salary' => $payrollDetail->net_salary,
            'is_issued' => true,
            'issued_at' => now(),
        ]);
    }

    /**
     * Generate pay slips for all payroll details in a run.
     *
     * @param iterable<int, PayrollDetail> $payrollDetails
     * @return Collection<int, PaySlip>
     */
    public function generateForRun(iterable $payrollDetails): \Illuminate\Database\Eloquent\Collection
    {
        return collect($payrollDetails)->map(fn ($detail) => $this->generate($detail));
    }
}