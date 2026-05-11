<?php

namespace Database\Seeders;

use App\Models\SalaryComponent;
use Illuminate\Database\Seeder;

class SalaryComponentSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $components = [
            // Earnings
            [
                'name' => 'Basic Salary',
                'code' => 'BASIC',
                'type' => 'earning',
                'calculation_type' => 'fixed',
                'value' => 0,
                'is_taxable' => true,
                'is_active' => true,
                'sort_order' => 1,
                'description' => 'Base monthly salary',
            ],
            [
                'name' => 'Housing Allowance',
                'code' => 'HRA',
                'type' => 'earning',
                'calculation_type' => 'percentage',
                'value' => 40,
                'is_taxable' => true,
                'is_active' => true,
                'sort_order' => 2,
                'description' => 'Housing allowance as % of basic',
            ],
            [
                'name' => 'Transport Allowance',
                'code' => 'TRANS',
                'type' => 'earning',
                'calculation_type' => 'fixed',
                'value' => 1500000,
                'is_taxable' => true,
                'is_active' => true,
                'sort_order' => 3,
                'description' => 'Monthly transport allowance',
            ],
            [
                'name' => 'Communication Allowance',
                'code' => 'COMM',
                'type' => 'earning',
                'calculation_type' => 'fixed',
                'value' => 500000,
                'is_taxable' => true,
                'is_active' => true,
                'sort_order' => 4,
                'description' => 'Monthly communication allowance',
            ],
            [
                'name' => 'Performance Bonus',
                'code' => 'BONUS',
                'type' => 'earning',
                'calculation_type' => 'percentage',
                'value' => 10,
                'is_taxable' => true,
                'is_active' => true,
                'sort_order' => 5,
                'description' => 'Performance-based bonus',
            ],

            // Deductions
            [
                'name' => 'Income Tax (PPh 21)',
                'code' => 'PTAX',
                'type' => 'deduction',
                'calculation_type' => 'percentage',
                'value' => 5,
                'is_taxable' => false,
                'is_active' => true,
                'sort_order' => 10,
                'description' => 'Employee income tax',
            ],
            [
                'name' => 'Social Security (BPJS KS)',
                'code' => 'BPJSKS',
                'type' => 'deduction',
                'calculation_type' => 'percentage',
                'value' => 1,
                'is_taxable' => false,
                'is_active' => true,
                'sort_order' => 11,
                'description' => 'BPJS Kesehatan employee contribution',
            ],
            [
                'name' => 'Pension Fund (BPJS TK)',
                'code' => 'BPJSTK',
                'type' => 'deduction',
                'calculation_type' => 'percentage',
                'value' => 1,
                'is_taxable' => false,
                'is_active' => true,
                'sort_order' => 12,
                'description' => 'BPJS Tenaga Kerja employee contribution',
            ],
        ];

        foreach ($components as $component) {
            SalaryComponent::create($component);
        }
    }
}