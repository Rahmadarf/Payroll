<?php

namespace Database\Seeders;

use App\Models\Department;
use App\Models\Position;
use Illuminate\Database\Seeder;

class PositionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $departments = Department::all();
        $levels = [
            'junior' => 5000000,
            'mid' => 8500000,
            'senior' => 12000000,
            'lead' => 15000000,
            'manager' => 20000000,
            'executive' => 35000000,
        ];

        $titles = [
            'Engineering' => ['Software Engineer', 'Senior Software Engineer', 'Tech Lead', 'Engineering Manager', 'VP of Engineering'],
            'Human Resources' => ['HR Coordinator', 'HR Specialist', 'HR Manager', 'Senior HR Manager', 'HR Director'],
            'Finance' => ['Finance Associate', 'Financial Analyst', 'Finance Manager', 'Senior Finance Manager', 'CFO'],
            'Sales' => ['Sales Representative', 'Account Executive', 'Sales Manager', 'Regional Sales Manager', 'VP of Sales'],
            'Operations' => ['Operations Associate', 'Operations Coordinator', 'Operations Manager', 'Senior Operations Manager', 'COO'],
        ];

        $departmentTitles = [
            'Engineering' => ['Software Engineer', 'Senior Software Engineer', 'Tech Lead', 'Engineering Manager', 'VP of Engineering'],
            'Human Resources' => ['HR Coordinator', 'HR Specialist', 'HR Manager', 'Senior HR Manager', 'HR Director'],
            'Finance' => ['Finance Associate', 'Financial Analyst', 'Finance Manager', 'Senior Finance Manager', 'CFO'],
            'Sales' => ['Sales Representative', 'Account Executive', 'Sales Manager', 'Regional Sales Manager', 'VP of Sales'],
            'Operations' => ['Operations Associate', 'Operations Coordinator', 'Operations Manager', 'Senior Operations Manager', 'COO'],
        ];

        foreach ($departments as $dept) {
            $deptTitles = $departmentTitles[$dept->name] ?? [];
            $levelKeys = array_keys($levels);

            foreach ($deptTitles as $i => $title) {
                Position::create([
                    'department_id' => $dept->id,
                    'title' => $title,
                    'level' => $levelKeys[$i],
                    'base_salary' => $levels[$levelKeys[$i]],
                ]);
            }
        }
    }
}