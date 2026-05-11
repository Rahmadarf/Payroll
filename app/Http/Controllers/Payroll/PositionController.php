<?php

namespace App\Http\Controllers\Payroll;

use App\Http\Controllers\Controller;
use App\Http\Requests\StorePositionRequest;
use App\Http\Requests\UpdatePositionRequest;
use App\Models\Department;
use App\Models\Position;
use Inertia\Inertia;
use Inertia\Response;

class PositionController extends Controller
{
    public function index(): Response
    {
        $this->authorize('viewAny', Position::class);

        $positions = Position::with('department')
            ->orderBy('department_id')
            ->orderBy('title')
            ->get();

        $departments = Department::select(['id', 'name'])->orderBy('name')->get();

        return Inertia::render('payroll/positions/index', [
            'positions' => $positions,
            'departments' => $departments,
        ]);
    }

    public function store(StorePositionRequest $request)
    {
        Position::create($request->validated());

        return redirect()->back()->with('success', 'Position created successfully.');
    }

    public function update(UpdatePositionRequest $request, Position $position)
    {
        $position->update($request->validated());

        return redirect()->back()->with('success', 'Position updated successfully.');
    }

    public function destroy(Position $position)
    {
        $this->authorize('delete', $position);

        $position->delete();

        return redirect()->back()->with('success', 'Position deleted successfully.');
    }
}