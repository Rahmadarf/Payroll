<?php

namespace Database\Seeders;

use App\Models\Department;
use Illuminate\Database\Seeder;

class DepartmentSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $departments = [
            ['name' => 'Engineering', 'code' => 'ENG', 'description' => 'Software development and technical operations'],
            ['name' => 'Human Resources', 'code' => 'HR', 'description' => 'People operations and talent management'],
            ['name' => 'Finance', 'code' => 'FIN', 'description' => 'Financial planning, accounting, and reporting'],
            ['name' => 'Sales', 'code' => 'SLS', 'description' => 'Sales, marketing, and customer acquisition'],
            ['name' => 'Operations', 'code' => 'OPS', 'description' => 'Business operations and logistics'],
        ];

        foreach ($departments as $dept) {
            Department::create($dept);
        }
    }
}