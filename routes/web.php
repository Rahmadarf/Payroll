<?php

use App\Http\Controllers\Payroll\DashboardController;
use App\Http\Controllers\Payroll\DepartmentController;
use App\Http\Controllers\Payroll\Employee\PaySlipController as EmployeePaySlipController;
use App\Http\Controllers\Payroll\EmployeeSalaryController;
use App\Http\Controllers\Payroll\EmployeeController;
use App\Http\Controllers\Payroll\PayrollRunController;
use App\Http\Controllers\Payroll\PaySlipController;
use App\Http\Controllers\Payroll\PositionController;
use App\Http\Controllers\Payroll\ReportController;
use App\Http\Controllers\Payroll\SalaryComponentController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;

Route::inertia('/', 'welcome', [
    'canRegister' => Features::enabled(Features::registration()),
])->name('home');

// Replace existing dashboard route with role-aware redirect
Route::get('dashboard', function (Request $request) {
    if ($request->user()?->isAdmin()) {
        return redirect()->route('payroll.dashboard');
    }
    return redirect()->route('employee.dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

// Admin-only payroll routes
Route::middleware(['auth', 'verified', 'role'])->prefix('payroll')->name('payroll.')->group(function () {
    Route::get('dashboard', [DashboardController::class, 'admin'])->name('dashboard');

    Route::resource('departments', DepartmentController::class)->parameters(['departments' => 'department']);
    Route::resource('positions', PositionController::class)->parameters(['positions' => 'position']);
    Route::resource('employees', EmployeeController::class)->parameters(['employees' => 'employee']);
    Route::resource('salary-components', SalaryComponentController::class)->except(['show']);

    Route::get('employees/{employee}/salary', [EmployeeSalaryController::class, 'index'])->name('employees.salary.index');
    Route::post('employees/{employee}/salary', [EmployeeSalaryController::class, 'assignComponent'])->name('employees.salary.assign');
    Route::patch('employees/{employee}/salary/{component}', [EmployeeSalaryController::class, 'updateComponent'])->name('employees.salary.update');
    Route::delete('employees/{employee}/salary/{component}', [EmployeeSalaryController::class, 'removeComponent'])->name('employees.salary.remove');

    Route::resource('payroll-runs', PayrollRunController::class)->parameters(['payroll-runs' => 'payrollRun']);
    Route::post('payroll-runs/{payrollRun}/process', [PayrollRunController::class, 'process'])->name('payroll-runs.process');
    Route::post('payroll-runs/{payrollRun}/complete', [PayrollRunController::class, 'complete'])->name('payroll-runs.complete');
    Route::post('payroll-runs/{payrollRun}/publish', [PayrollRunController::class, 'publish'])->name('payroll-runs.publish');
    Route::post('payroll-runs/{payrollRun}/cancel', [PayrollRunController::class, 'cancel'])->name('payroll-runs.cancel');

    Route::resource('pay-slips', PaySlipController::class)->parameters(['pay-slips' => 'paySlip'])->only(['index', 'show']);
    Route::get('pay-slips/{paySlip}/download', [PaySlipController::class, 'download'])->name('pay-slips.download');

    Route::get('reports/summary', [ReportController::class, 'summary'])->name('reports.summary');
    Route::get('reports/employees', [ReportController::class, 'employees'])->name('reports.employees');
});

// Employee-only routes
Route::middleware(['auth', 'verified'])->prefix('employee')->name('employee.')->group(function () {
    Route::get('dashboard', [DashboardController::class, 'employee'])->name('dashboard');

    Route::resource('pay-slips', EmployeePaySlipController::class)->parameters(['pay-slips' => 'paySlip'])->only(['index', 'show']);
    Route::get('pay-slips/{paySlip}/download', [EmployeePaySlipController::class, 'download'])->name('pay-slips.download');
});

require __DIR__.'/settings.php';
