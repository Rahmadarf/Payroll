<?php

return [
    /*
    |--------------------------------------------------------------------------
    | Payroll Configuration
    |--------------------------------------------------------------------------
    |
    | Configuration settings for the payroll system, including company
    | information that appears on pay slips and other documents.
    |
    */

    'company' => [
        'name' => env('PAYROLL_COMPANY_NAME', 'Payrolll Inc.'),
        'address' => env('PAYROLL_COMPANY_ADDRESS', 'Jl. Sudirman No. 123, Jakarta Pusat, Indonesia'),
        'phone' => env('PAYROLL_COMPANY_PHONE', '+62 21 1234 5678'),
        'email' => env('PAYROLL_COMPANY_EMAIL', 'info@payrolll.com'),
        'logo_url' => env('PAYROLL_COMPANY_LOGO'),
        'tax_id' => env('PAYROLL_COMPANY_TAX_ID', '01.123.456.7-891.000'),
    ],

    /*
    |--------------------------------------------------------------------------
    | Pay Slip Settings
    |--------------------------------------------------------------------------
    |
    | Settings for pay slip generation and formatting.
    |
    */
    'pay_slip' => [
        'prefix' => 'PS',
        'date_format' => 'd M Y',
        'currency' => 'IDR',
        'locale' => 'id_ID',
        'show_bank_details' => true,
        'show_tax_details' => true,
        'show_earnings_breakdown' => true,
        'show_deductions_breakdown' => true,
    ],

    /*
    |--------------------------------------------------------------------------
    | Payroll Calculation Settings
    |--------------------------------------------------------------------------
    |
    | Global settings for payroll calculations.
    |
    */
    'calculation' => [
        'rounding_precision' => 2,
        'rounding_mode' => PHP_ROUND_HALF_UP,
        'overtime_multiplier' => 1.5,
        'holiday_multiplier' => 2.0,
    ],

    /*
    |--------------------------------------------------------------------------
    | Employment Settings
    |--------------------------------------------------------------------------
    |
    | Default employment settings and thresholds.
    |
    */
    'employment' => [
        'probation_period_days' => 90,
        'annual_leave_days' => 12,
        'sick_leave_days' => 14,
        'notice_period_days' => 30,
    ],
];
