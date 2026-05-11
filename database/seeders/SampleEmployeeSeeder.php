<?php

namespace Database\Seeders;

use App\Models\Department;
use App\Models\Employee;
use App\Models\Position;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class SampleEmployeeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $departments = Department::all();
        $engDept = $departments->firstWhere('name', 'Engineering');
        $hrDept = $departments->firstWhere('name', 'Human Resources');
        $finDept = $departments->firstWhere('name', 'Finance');
        $salesDept = $departments->firstWhere('name', 'Sales');
        $opsDept = $departments->firstWhere('name', 'Operations');

        $positions = Position::all();

        $employeesData = [
            [
                'first_name' => 'Budi',
                'last_name' => 'Santoso',
                'email' => 'budi@payrolll.com',
                'phone' => '081234567890',
                'hire_date' => now()->subMonths(24),
                'department_id' => $engDept?->id,
                'position_id' => $positions->where('title', 'Senior Software Engineer')->first()?->id,
                'employee_number' => 'EMP001',
            ],
            [
                'first_name' => 'Siti',
                'last_name' => 'Rahayu',
                'email' => 'siti@payrolll.com',
                'phone' => '081234567891',
                'hire_date' => now()->subMonths(18),
                'department_id' => $hrDept?->id,
                'position_id' => $positions->where('title', 'HR Manager')->first()?->id,
                'employee_number' => 'EMP002',
            ],
            [
                'first_name' => 'Ahmad',
                'last_name' => 'Hidayat',
                'email' => 'ahmad@payrolll.com',
                'phone' => '081234567892',
                'hire_date' => now()->subMonths(12),
                'department_id' => $finDept?->id,
                'position_id' => $positions->where('title', 'Finance Manager')->first()?->id,
                'employee_number' => 'EMP003',
            ],
            [
                'first_name' => 'Dewi',
                'last_name' => 'Kusuma',
                'email' => 'dewi@payrolll.com',
                'phone' => '081234567893',
                'hire_date' => now()->subMonths(6),
                'department_id' => $salesDept?->id,
                'position_id' => $positions->where('title', 'Account Executive')->first()?->id,
                'employee_number' => 'EMP004',
            ],
            [
                'first_name' => 'Rudi',
                'last_name' => 'Wijaya',
                'email' => 'rudi@payrolll.com',
                'phone' => '081234567894',
                'hire_date' => now()->subMonths(3),
                'department_id' => $opsDept?->id,
                'position_id' => $positions->where('title', 'Operations Coordinator')->first()?->id,
                'employee_number' => 'EMP005',
            ],
        ];

        foreach ($employeesData as $data) {
            $employee = Employee::create([
                ...$data,
                'employment_status' => 'active',
                'tax_id' => '01.' . Str::random(8),
                'national_id' => Str::random(16),
            ]);

            // Create user account for employee
            $user = User::create([
                'name' => "{$data['first_name']} {$data['last_name']}",
                'email' => $data['email'],
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
                'role' => 'employee',
                'employee_id' => $employee->id,
            ]);

            // Assign default salary components with basic salary from position
            $position = Position::find($data['position_id']);
            if ($position && $position->base_salary) {
                $basicComponent = \App\Models\SalaryComponent::where('code', 'BASIC')->first();
                $basicComponent2 = \App\Models\SalaryComponent::where('code', 'BASIC')->first();

                // For basic salary - use fixed from position base_salary
                $employee->salaryComponents()->attach(
                    \App\Models\SalaryComponent::where('code', 'BASIC')->first()->id,
                    ['amount' => $position->base_salary, 'is_active' => true]
                );

                // Assign HRA (40% of basic)
                $employee->salaryComponents()->attach(
                    \App\Models\SalaryComponent::where('code', 'HRA')->first()->id,
                    ['amount' => null, 'is_active' => true]
                );

                // Assign Transport
                $employee->salaryComponents()->attach(
                    \App\Models\SalaryComponent::where('code', 'TRANS')->first()->id,
                    ['amount' => null, 'is_active' => true]
                );

                // Assign Communication
                $employee->salaryComponents()->attach(
                    \App\Models\SalaryComponent::where('code', 'COMM')->first()->id,
                    ['amount' => null, 'is_active' => true]
                );

                // Assign deductions
                foreach (['PTAX', 'BPJSKS', 'BPJSTK'] as $code) {
                    $employee->salaryComponents()->attach(
                        \App\Models\SalaryComponent::where('code', $code)->first()->id,
                        ['amount' => null, 'is_active' => true]
                    );
                }
            }
        }
    }
}