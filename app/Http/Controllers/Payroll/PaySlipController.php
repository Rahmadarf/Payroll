<?php

namespace App\Http\Controllers\Payroll;

use App\Http\Controllers\Controller;
use App\Models\PaySlip;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PaySlipController extends Controller
{
    public function index(Request $request): Response
    {
        $this->authorize('viewAny', PaySlip::class);

        $slips = PaySlip::with(['employee', 'payrollDetail.payrollRun'])
            ->when($request->employee_id, fn ($q) => $q->where('employee_id', $request->employee_id))
            ->when($request->period_start && $request->period_end, fn ($q) => $q
                ->where('period_start', '>=', $request->period_start)
                ->where('period_end', '<=', $request->period_end)
            )
            ->orderBy('created_at', 'desc')
            ->paginate(20);

        return Inertia::render('payroll/pay-slips/index', [
            'slips' => fn () => $slips,
            'filters' => $request->only(['employee_id', 'period_start', 'period_end']),
        ]);
    }

    public function show(PaySlip $paySlip): Response
    {
        $this->authorize('view', $paySlip);

        $paySlip->load(['employee', 'payrollDetail.payrollRun']);

        return Inertia::render('payroll/pay-slips/show', [
            'slip' => array_merge($paySlip->toArray(), [
                'breakdown' => $paySlip->breakdown,
            ]),
        ]);
    }

    public function download(PaySlip $paySlip)
    {
        $this->authorize('download', $paySlip);

        $paySlip->load(['employee', 'payrollDetail']);

        // Return PDF view - for now return HTML
        return response()->view('payroll.pay-slip-pdf', [
            'slip' => $paySlip,
        ]);
    }
}