<?php

namespace App\Http\Controllers\Payroll;

use App\Http\Controllers\Controller;
use App\Http\Requests\StorePayrollRunRequest;
use App\Models\Employee;
use App\Models\PayrollRun;
use App\Services\PaySlipGeneratorService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PayrollRunController extends Controller
{
    public function index(Request $request): Response
    {
        $this->authorize('viewAny', PayrollRun::class);

        $runs = PayrollRun::with(['processedBy'])
            ->orderBy('created_at', 'desc')
            ->paginate(15);

        return Inertia::render('payroll/payroll-runs/index', [
            'runs' => fn () => $runs,
        ]);
    }

    public function create(): Response
    {
        $this->authorize('create', PayrollRun::class);

        return Inertia::render('payroll/payroll-runs/create');
    }

    public function store(StorePayrollRunRequest $request)
    {
        $run = PayrollRun::create([
            ...$request->validated(),
            'status' => 'draft',
        ]);

        return redirect()->route('payroll.payroll-runs.show', $run)->with('success', 'Payroll run created.');
    }

    public function show(PayrollRun $payrollRun): Response
    {
        $this->authorize('view', $payrollRun);

        $payrollRun->load(['details.employee', 'processedBy']);

        return Inertia::render('payroll/payroll-runs/show', [
            'run' => $payrollRun,
        ]);
    }

    public function process(PayrollRun $payrollRun): RedirectResponse
    {
        $this->authorize('process', $payrollRun);

        if (!$payrollRun->canBeProcessed()) {
            return redirect()->back()->with('error', 'This payroll run cannot be processed.');
        }

        $employees = Employee::where('employment_status', 'active')
            ->with(['salaryComponents', 'position'])
            ->get();

        $details = $employees
            ->map(fn ($emp) => app(\App\Services\PayrollCalculationService::class, [
                'employee' => $emp,
                'payrollRun' => $payrollRun,
            ])->toPayrollDetailArray())
            ->toArray();

        $payrollRun->details()->createMany($details);
        $payrollRun->update([
            'status' => 'in_progress',
            'processed_at' => now(),
            'processed_by' => auth()->id(),
        ]);

        return redirect()->back()->with('success', 'Payroll processed successfully.');
    }

    public function complete(PayrollRun $payrollRun): RedirectResponse
    {
        $this->authorize('update', $payrollRun);

        $payrollRun->update(['status' => 'completed']);

        return redirect()->back()->with('success', 'Payroll run completed.');
    }

    public function publish(PayrollRun $payrollRun): RedirectResponse
    {
        $this->authorize('publish', $payrollRun);

        if (!$payrollRun->canBePublished()) {
            return redirect()->back()->with('error', 'This payroll run cannot be published.');
        }

        // Generate pay slips for all details
        $generator = app(PaySlipGeneratorService::class);
        $payrollRun->details->each(fn ($detail) => $generator->generate($detail));

        $payrollRun->update([
            'status' => 'published',
            'published_at' => now(),
        ]);

        return redirect()->back()->with('success', 'Payroll run published successfully.');
    }

    public function cancel(PayrollRun $payrollRun): RedirectResponse
    {
        $this->authorize('cancel', $payrollRun);

        $payrollRun->update(['status' => 'cancelled']);

        return redirect()->back()->with('success', 'Payroll run cancelled.');
    }

    public function destroy(PayrollRun $payrollRun)
    {
        $this->authorize('delete', $payrollRun);

        $payrollRun->delete();

        return redirect()->route('payroll.payroll-runs.index')->with('success', 'Payroll run deleted.');
    }
}