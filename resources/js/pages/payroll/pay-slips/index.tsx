import { Head } from '@inertiajs/react';
import { PageHeader } from '@/components/heading';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FileText, Printer } from 'lucide-react';
import { formatCurrency, formatDate } from '@/lib/utils';
import payroll from '@/routes/payroll';

interface Props {
    slips: { data: Array<{ id: number; slip_number: string; period_start: string; period_end: string; gross_salary: number; total_deductions: number; net_salary: number; is_issued: boolean; issued_at: string | null; employee: { first_name: string; last_name: string; employee_number: string } }>; links: any[] };
}

export default function PaySlipsIndex({ slips }: Props) {
    return (
        <>
            <Head title="Pay Slips" />
            <div className="flex flex-col gap-6 p-6">
                <PageHeader title="Pay Slips" description="All issued pay slips" />
                <Card>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Slip #</TableHead><TableHead>Employee</TableHead><TableHead>Period</TableHead><TableHead className="text-right">Gross</TableHead><TableHead className="text-right">Deductions</TableHead><TableHead className="text-right">Net</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {slips.data.length === 0 ? (
                                <TableRow><TableCell colSpan={8} className="text-center py-8 text-muted-foreground">No pay slips issued yet.</TableCell></TableRow>
                            ) : slips.data.map(slip => (
                                <TableRow key={slip.id}>
                                    <TableCell className="font-mono text-xs">{slip.slip_number}</TableCell>
                                    <TableCell>
                                        <div>{slip.employee.first_name} {slip.employee.last_name}</div>
                                        <div className="text-xs text-muted-foreground">{slip.employee.employee_number}</div>
                                    </TableCell>
                                    <TableCell className="text-sm text-muted-foreground">{formatDate(slip.period_start)} - {formatDate(slip.period_end)}</TableCell>
                                    <TableCell className="text-right">{formatCurrency(slip.gross_salary)}</TableCell>
                                    <TableCell className="text-right text-red-600">-{formatCurrency(slip.total_deductions)}</TableCell>
                                    <TableCell className="text-right font-semibold">{formatCurrency(slip.net_salary)}</TableCell>
                                    <TableCell>{slip.is_issued ? <Badge className="bg-green-100 text-green-700">Issued</Badge> : <Badge variant="outline">Draft</Badge>}</TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button variant="ghost" size="icon" asChild><a href={payroll.paySlips.show(slip.id).url}><FileText className="size-4" /></a></Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </Card>
            </div>
        </>
    );
}
