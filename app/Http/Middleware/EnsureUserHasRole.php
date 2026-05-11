<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureUserHasRole
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     * @param  string|null  $role
     */
    public function handle(Request $request, Closure $next, ?string $role = null): Response
    {
        if (!$request->user()) {
            abort(403);
        }

        if ($role === null) {
            // No role parameter means only admin access
            if (!$request->user()->isAdmin()) {
                abort(403);
            }
        } else {
            // Check specific role
            if ($request->user()->role !== $role) {
                abort(403);
            }
        }

        return $next($request);
    }
}