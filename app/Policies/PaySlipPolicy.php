<?php

namespace App\Policies;

use App\Models\PaySlip;
use App\Models\User;

class PaySlipPolicy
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
    public function view(User $user, PaySlip $paySlip): bool
    {
        return $user->isAdmin() || $user->employee?->is($paySlip->employee);
    }

    /**
     * Determine whether the user can download the pay slip.
     */
    public function download(User $user, PaySlip $paySlip): bool
    {
        return $user->isAdmin() || $user->employee?->is($paySlip->employee);
    }
}