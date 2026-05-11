import { Head } from '@inertiajs/react';
import { PageHeader } from '@/components/heading';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Printer, Download } from 'lucide-react';
import { formatCurrency, formatDate } from '@/lib/utils';
import payroll from '@/routes/payroll';
import { useEffect } from 'react';

interface Props {
    slip: {
        slip_number: string;
        period_start: string;
        period_end: string;
        gross_salary: number;
        total_earnings: number;
        total_deductions: number;
        net_salary: number;
        issued_at: string | null;
        employee: { first_name: string; last_name: string; employee_number: string; email: string; phone: string | null; department: { name: string }; position: { title: string } };
        payrollDetail: null | { gross_salary: number; total_earnings: number; total_deductions: number; net_salary: number };
    };
}

export default function PaySlipShow({ slip }: Props) {
    function handlePrint() {
        window.print();
    }

    return (
        <>
            <Head title={`Pay Slip - ${slip.slip_number}`} />
            <div className="flex flex-col gap-6 p-6 print:p-0 max-w-3xl mx-auto">
                <div className="flex justify-between items-center print:hidden">
                    <PageHeader title="Pay Slip" description={`${slip.slip_number}`} />
                    <div className="flex gap-2">
                        <Button variant="outline" onClick={handlePrint}><Printer className="size-4 mr-2" />Print</Button>
                    </div>
                </div>

                <Card className="print:border-none print:shadow-none print:p-0">
                    <CardContent className="p-8 print:p-0">
                        <div className="text-center mb-8">
                            <h1 className="text-2xl font-bold">PAYROLLL INC.</h1>
                            <p className="text-sm text-muted-foreground">Jl. Sudirman No. 123, Jakarta Pusat</p>
                            <p className="text-sm text-muted-foreground">info@payrolll.com | +62 21 1234 5678</p>
                        </div>

                        <div className="border-b pb-4 mb-4">
                            <h2 className="text-lg font-semibold">PAY SLIP</h2>
                            <div className="flex justify-between mt-2 text-sm">
                                <div>
                                    <p className="text-muted-foreground">Slip Number: <span className="font-medium">{slip.slip_number}</span></p>
                                    <p className="text-muted-foreground">Period: <span className="font-medium">{formatDate(slip.period_start)} - {formatDate(slip.period_end)}</span></p>
                                </div>
                                <div>
                                    <p className="text-muted-foreground">Issued: <span className="font-medium">{slip.issued_at ? formatDate(slip.issued_at) : 'N/A'}</span></p>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6 mb-6">
                            <div>
                                <h3 className="font-semibold mb-2">Employee Details</h3>
                                <p className="text-sm">{slip.employee.first_name} {slip.employee.last_name}</p>
                                <p className="text-sm text-muted-foreground">{slip.employee.employee_number}</p>
                                <p className="text-sm">{slip.employee.department.name} - {slip.employee.position.title}</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div className="flex justify-between py-2 border-b"><span>Gross Salary</span><span className="font-medium">{formatCurrency(slip.gross_salary)}</span></div>
                                <div className="flex justify-between py-2 border-b"><span>Total Earnings</span><span className="font-medium text-green-600">{formatCurrency(slip.total_earnings)}</span></div>
                                <div className="flex justify-between py-2 border-b"><span>Total Deductions</span><span className="font-medium text-red-600">- {formatCurrency(slip.total_deductions)}</span></div>
                            </div>
                            <div className="flex justify-between py-3 bg-muted rounded-lg px-4">
                                <span className="font-bold text-lg">NET SALARY</span>
                                <span className="font-bold text-lg">{formatCurrency(slip.net_salary)}</span>
                            </div>
                        </div>

                        <div className="mt-8 pt-4 border-t text-center text-xs text-muted-foreground print:block">
                            <p>This is a computer-generated pay slip. No signature required.</p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
