<?php

namespace App\Http\Controllers\Payroll;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreEmployeeRequest;
use App\Http\Requests\UpdateEmployeeRequest;
use App\Models\Department;
use App\Models\Employee;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class EmployeeController extends Controller
{
    public function index(Request $request): Response
    {
        $this->authorize('viewAny', Employee::class);

        $employees = Employee::with(['department', 'position', 'user'])
            ->when($request->search, fn ($q) => $q
                ->where('first_name', 'like', "%{$request->search}%")
                ->orWhere('last_name', 'like', "%{$request->search}%")
                ->orWhere('employee_number', 'like', "%{$request->search}%")
            )
            ->when($request->department_id, fn ($q) => $q->where('department_id', $request->department_id))
            ->when($request->status, fn ($q) => $q->where('employment_status', $request->status))
            ->orderBy('id', 'desc')
            ->paginate(15);

        return Inertia::render('payroll/employees/index', [
            'employees' => fn () => $employees,
            'filters' => $request->only(['search', 'department_id', 'status']),
            'departments' => Department::select(['id', 'name'])->orderBy('name')->get(),
        ]);
    }

    public function create(): Response
    {
        $this->authorize('create', Employee::class);

        return Inertia::render('payroll/employees/create', [
            'departments' => Department::select(['id', 'name'])->orderBy('name')->get(),
        ]);
    }

    public function store(StoreEmployeeRequest $request)
    {
        $employee = Employee::create($request->validated());

        // Create a placeholder user account
        $user = \App\Models\User::create([
            'name' => $employee->full_name,
            'email' => "employee_{$employee->id}@payrolll.temp",
            'password' => bcrypt(Str::random(16)),
            'role' => 'employee',
            'employee_id' => $employee->id,
        ]);

        return redirect()->route('payroll.employees.index')->with('success', 'Employee created successfully.');
    }

    public function show(Employee $employee): Response
    {
        $this->authorize('view', $employee);

        $employee->load(['department', 'position', 'salaryComponents', 'user']);

        return Inertia::render('payroll/employees/show', [
            'employee' => $employee,
        ]);
    }

    public function edit(Employee $employee): Response
    {
        $this->authorize('update', $employee);

        $employee->load(['department', 'position']);

        return Inertia::render('payroll/employees/edit', [
            'employee' => $employee,
            'departments' => Department::select(['id', 'name'])->orderBy('name')->get(),
        ]);
    }

    public function update(UpdateEmployeeRequest $request, Employee $employee)
    {
        $employee->update($request->validated());

        return redirect()->route('payroll.employees.index')->with('success', 'Employee updated successfully.');
    }

    public function destroy(Employee $employee)
    {
        $this->authorize('delete', $employee);

        $employee->delete();

        return redirect()->back()->with('success', 'Employee deleted successfully.');
    }
}