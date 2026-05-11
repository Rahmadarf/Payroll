<?php

namespace App\Policies;

use App\Models\PayrollRun;
use App\Models\User;

class PayrollRunPolicy
{
    /**
     * Determine whether the user can view any models.
     */
    public function viewAny(User $user): bool
    {
        return $user->isAdmin();
    }

    /**
     * Determine whether the user can view the model.
     */
    public function view(User $user, PayrollRun $payrollRun): bool
    {
        return $user->isAdmin();
    }

    /**
     * Determine whether the user can create models.
     */
    public function create(User $user): bool
    {
        return $user->isAdmin();
    }

    /**
     * Determine whether the user can process the payroll run.
     */
    public function process(User $user, PayrollRun $payrollRun): bool
    {
        return $user->isAdmin() && $payrollRun->canBeProcessed();
    }

    /**
     * Determine whether the user can publish the payroll run.
     */
    public function publish(User $user, PayrollRun $payrollRun): bool
    {
        return $user->isAdmin() && $payrollRun->canBePublished();
    }

    /**
     * Determine whether the user can cancel the payroll run.
     */
    public function cancel(User $user, PayrollRun $payrollRun): bool
    {
        return $user->isAdmin() && !$payrollRun->isPublished();
    }

    /**
     * Determine whether the user can delete the model.
     */
    public function delete(User $user, PayrollRun $payrollRun): bool
    {
        return $user->isAdmin();
    }
}