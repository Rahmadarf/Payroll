<?php

namespace App\Http\Controllers\Payroll\Employee;

use App\Http\Controllers\Controller;
use App\Models\PaySlip;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PaySlipController extends Controller
{
    public function index(Request $request): Response
    {
        $employee = $request->user()->employee;

        if (!$employee) {
            abort(403, 'No employee record found.');
        }

        $slips = PaySlip::where('employee_id', $employee->id)
            ->with('payrollDetail.payrollRun')
            ->orderBy('created_at', 'desc')
            ->paginate(10);

        return Inertia::render('employee/pay-slips/index', [
            'slips' => fn () => $slips,
        ]);
    }

    public function show(Request $request, PaySlip $paySlip): Response
    {
        if ($request->user()->employee?->id !== $paySlip->employee_id) {
            abort(403);
        }

        $paySlip->load(['employee', 'payrollDetail']);

        return Inertia::render('employee/pay-slips/show', [
            'slip' => array_merge($paySlip->toArray(), [
                'breakdown' => $paySlip->breakdown,
            ]),
        ]);
    }

    public function download(Request $request, PaySlip $paySlip)
    {
        if ($request->user()->employee?->id !== $paySlip->employee_id) {
            abort(403);
        }

        $paySlip->load(['employee', 'payrollDetail']);

        return response()->view('payroll.pay-slip-pdf', [
            'slip' => $paySlip,
        ]);
    }
}