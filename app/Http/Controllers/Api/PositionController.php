<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Position;
use Illuminate\Http\Request;

class PositionController extends Controller
{
    public function index(Request $request)
    {
        $positions = Position::when($request->department_id, fn ($q) => $q->where('department_id', $request->department_id))
            ->orderBy('title')
            ->get(['id', 'title']);

        return response()->json($positions);
    }
}
