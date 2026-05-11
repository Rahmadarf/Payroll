<?php

namespace App\Http\Controllers\Payroll;

use App\Http\Controllers\Controller;
use App\Models\Department;
use App\Models\Employee;
use App\Models\PayrollRun;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function admin(Request $request): Response
    {
        $stats = [
            'total_employees' => Employee::count(),
            'active_employees' => Employee::where('employment_status', 'active')->count(),
            'total_departments' => Department::count(),
            'latest_run' => PayrollRun::orderBy('created_at', 'desc')->first(),
            'this_month_total' => DB::table('payroll_details')
                ->whereBetween('created_at', [now()->startOfMonth(), now()->endOfMonth()])
                ->sum('net_salary'),
        ];

        $recentEmployees = Employee::with(['department', 'position'])
            ->orderBy('created_at', 'desc')
            ->limit(5)
            ->get();

        $recentRuns = PayrollRun::with('processedBy')
            ->orderBy('created_at', 'desc')
            ->limit(5)
            ->get();

        return Inertia::render('payroll/dashboard', [
            'stats' => $stats,
            'recentEmployees' => $recentEmployees,
            'recentRuns' => $recentRuns,
        ]);
    }

    public function employee(Request $request): Response
    {
        $employee = $request->user()->employee;

        if (!$employee) {
            return Inertia::render('employee/dashboard', [
                'error' => 'No employee record found.',
            ]);
        }

        $latestSlip = $employee->paySlips()
            ->orderBy('created_at', 'desc')
            ->first();

        $stats = [
            'latest_slip' => $latestSlip,
            'ytd_earnings' => DB::table('payroll_details')
                ->where('employee_id', $employee->id)
                ->whereBetween('created_at', [now()->startOfYear(), now()->endOfYear()])
                ->sum('total_earnings'),
        ];

        return Inertia::render('employee/dashboard', [
            'stats' => $stats,
            'employee' => $employee->load(['department', 'position']),
        ]);
    }
}