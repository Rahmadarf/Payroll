<?php

namespace App\Http\Controllers\Payroll;

use App\Http\Controllers\Controller;
use App\Models\Employee;
use App\Models\PayrollRun;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class ReportController extends Controller
{
    public function summary(Request $request): Response
    {
        $runId = $request->query('payroll_run_id');

        $data = [
            'runs' => PayrollRun::where('status', 'published')
                ->orderBy('created_at', 'desc')
                ->limit(12)
                ->get(),
        ];

        if ($runId) {
            $run = PayrollRun::with(['details.employee.department'])->find($runId);
            if ($run) {
                $data['selectedRun'] = $run;
                $data['summary'] = [
                    'total_employees' => $run->details->count(),
                    'total_gross' => $run->details->sum('gross_salary'),
                    'total_earnings' => $run->details->sum('total_earnings'),
                    'total_deductions' => $run->details->sum('total_deductions'),
                    'total_net' => $run->details->sum('net_salary'),
                ];
            }
        }

        return Inertia::render('payroll/reports/summary', array_merge($data, [
            'filters' => ['payroll_run_id' => $runId],
        ]));
    }

    public function employees(Request $request): Response
    {
        $departmentId = $request->query('department_id');

        $employees = Employee::with(['department', 'position', 'salaryComponents'])
            ->when($departmentId, fn ($q) => $q->where('department_id', $departmentId))
            ->where('employment_status', 'active')
            ->orderBy('department_id')
            ->get();

        $departments = \App\Models\Department::orderBy('name')->get();

        return Inertia::render('payroll/reports/employees', [
            'employees' => $employees,
            'departments' => $departments,
            'filters' => ['department_id' => $departmentId],
        ]);
    }
}
