<?php

namespace App\Http\Controllers\Payroll;

use App\Http\Controllers\Controller;
use App\Models\SalaryComponent;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SalaryComponentController extends Controller
{
    public function index(): Response
    {
        $components = SalaryComponent::orderBy('sort_order')->orderBy('name')->get();

        return Inertia::render('payroll/salary-components/index', [
            'components' => $components,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'code' => ['required', 'string', 'max:30', 'unique:salary_components,code'],
            'type' => ['required', 'in:earning,deduction'],
            'calculation_type' => ['required', 'in:fixed,percentage'],
            'value' => ['required', 'numeric'],
            'is_taxable' => ['nullable', 'boolean'],
            'is_active' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer'],
        ]);

        SalaryComponent::create($validated);

        return redirect()->back()->with('success', 'Salary component created successfully.');
    }

    public function update(Request $request, SalaryComponent $component)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'code' => ['required', 'string', 'max:30', 'unique:salary_components,code,' . $component->id],
            'type' => ['required', 'in:earning,deduction'],
            'calculation_type' => ['required', 'in:fixed,percentage'],
            'value' => ['required', 'numeric'],
            'is_taxable' => ['nullable', 'boolean'],
            'is_active' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer'],
        ]);

        $component->update($validated);

        return redirect()->back()->with('success', 'Salary component updated successfully.');
    }

    public function destroy(SalaryComponent $component)
    {
        $component->delete();

        return redirect()->back()->with('success', 'Salary component deleted successfully.');
    }

    public function toggleActive(Request $request, SalaryComponent $component)
    {
        $component->update(['is_active' => !$component->is_active]);

        return redirect()->back()->with('success', 'Salary component status updated.');
    }
}