<?php

namespace App\Http\Controllers\Payroll;

use App\Http\Controllers\Controller;
use App\Models\Employee;
use App\Models\SalaryComponent;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class EmployeeSalaryController extends Controller
{
    public function index(Employee $employee): Response
    {
        $this->authorize('view', $employee);

        $employee->load(['salaryComponents' => fn ($q) => $q->withPivot('amount', 'is_active')]);

        return Inertia::render('payroll/employees/salary', [
            'employee' => $employee,
            'allComponents' => SalaryComponent::orderBy('sort_order')->orderBy('name')->get(),
        ]);
    }

    public function assignComponent(Request $request, Employee $employee): RedirectResponse
    {
        $this->authorize('update', $employee);

        $validated = $request->validate([
            'salary_component_id' => ['required', 'exists:salary_components,id'],
            'amount' => ['nullable', 'numeric'],
        ]);

        $employee->salaryComponents()->attach($validated['salary_component_id'], [
            'amount' => $validated['amount'],
            'is_active' => true,
        ]);

        return redirect()->back()->with('success', 'Salary component assigned.');
    }

    public function removeComponent(Request $request, Employee $employee, SalaryComponent $component): RedirectResponse
    {
        $this->authorize('update', $employee);

        $employee->salaryComponents()->detach($component->id);

        return redirect()->back()->with('success', 'Salary component removed.');
    }

    public function updateComponent(Request $request, Employee $employee, SalaryComponent $component): RedirectResponse
    {
        $this->authorize('update', $employee);

        $validated = $request->validate([
            'amount' => ['nullable', 'numeric'],
            'is_active' => ['nullable', 'boolean'],
        ]);

        $employee->salaryComponents()->updateExistingPivot($component->id, $validated);

        return redirect()->back()->with('success', 'Salary component updated.');
    }
}