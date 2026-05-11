import { Head, useForm } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { PageHeader } from '@/components/heading';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PayrollStatusBadge } from '@/components/payroll/payroll-status-badge';
import { formatCurrency, formatDate } from '@/lib/utils';
import { toast } from 'sonner';
import payroll from '@/routes/payroll';

interface Props {
    run: {
        id: number;
        name: string;
        period_start: string;
        period_end: string;
        status: string;
        processed_at: string | null;
        published_at: string | null;
        notes: string | null;
        processed_by: { name: string } | null;
        details: Array<{
            id: number;
            employee_id: number;
            gross_salary: number;
            total_earnings: number;
            total_deductions: number;
            net_salary: number;
            employee: { first_name: string; last_name: string; employee_number: string };
        }>;
    };
}

export default function PayrollRunShow({ run }: Props) {
    const { post: processPost, post: publishPost, processing } = useForm({});

    const totals = run.details.reduce((acc, d) => ({
        gross: acc.gross + d.gross_salary,
        earnings: acc.earnings + d.total_earnings,
        deductions: acc.deductions + d.total_deductions,
        net: acc.net + d.net_salary,
    }), { gross: 0, earnings: 0, deductions: 0, net: 0 });

    return (
        <>
            <Head title={run.name} />
            <div className="flex flex-col gap-6 p-6">
                <PageHeader title={run.name} description={`${formatDate(run.period_start)} - ${formatDate(run.period_end)}`}>
                    {run.status === 'draft' && (
                        <Button onClick={() => processPost(payroll.payrollRuns.process(run.id).url, { onSuccess: () => toast.success('Processed.'), onError: () => toast.error('Failed.') })}>
                            Process Run
                        </Button>
                    )}
                    {run.status === 'in_progress' && (
                        <Button onClick={() => useForm({}).post(payroll.payrollRuns.complete(run.id).url, { onSuccess: () => toast.success('Completed.'), onError: () => toast.error('Failed.') })}>
                            Mark Complete
                        </Button>
                    )}
                    {run.status === 'completed' && (
                        <Button onClick={() => publishPost(payroll.payrollRuns.publish(run.id).url, { onSuccess: () => toast.success('Published!'), onError: () => toast.error('Failed.') })}>
                            Publish Pay Slips
                        </Button>
                    )}
                </PageHeader>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    <Card><CardContent className="pt-6">
                        <p className="text-sm text-muted-foreground">Status</p>
                        <div className="mt-1"><PayrollStatusBadge status={run.status as any} /></div>
                    </CardContent></Card>
                    <Card><CardContent className="pt-6">
                        <p className="text-sm text-muted-foreground">Employees Processed</p>
                        <p className="text-2xl font-bold mt-1">{run.details.length}</p>
                    </CardContent></Card>
                    <Card><CardContent className="pt-6">
                        <p className="text-sm text-muted-foreground">Total Net Salary</p>
                        <p className="text-2xl font-bold mt-1">{formatCurrency(totals.net)}</p>
                    </CardContent></Card>
                </div>

                <Card>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Employee #</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead className="text-right">Gross</TableHead>
                                <TableHead className="text-right">Earnings</TableHead>
                                <TableHead className="text-right">Deductions</TableHead>
                                <TableHead className="text-right">Net</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {run.details.length === 0 ? (
                                <TableRow><TableCell colSpan={6} className="text-center py-8 text-muted-foreground">No details yet. Process the run to generate payroll.</TableCell></TableRow>
                            ) : run.details.map((detail) => (
                                <TableRow key={detail.id}>
                                    <TableCell className="font-mono text-xs">{detail.employee.employee_number}</TableCell>
                                    <TableCell className="font-medium">{detail.employee.first_name} {detail.employee.last_name}</TableCell>
                                    <TableCell className="text-right">{formatCurrency(detail.gross_salary)}</TableCell>
                                    <TableCell className="text-right text-green-600">{formatCurrency(detail.total_earnings)}</TableCell>
                                    <TableCell className="text-right text-red-600">-{formatCurrency(detail.total_deductions)}</TableCell>
                                    <TableCell className="text-right font-semibold">{formatCurrency(detail.net_salary)}</TableCell>
                                </TableRow>
                            ))}
                            {run.details.length > 0 && (
                                <TableRow className="font-bold bg-muted/50">
                                    <TableCell colSpan={2}>TOTAL</TableCell>
                                    <TableCell className="text-right">{formatCurrency(totals.gross)}</TableCell>
                                    <TableCell className="text-right text-green-600">{formatCurrency(totals.earnings)}</TableCell>
                                    <TableCell className="text-right text-red-600">-{formatCurrency(totals.deductions)}</TableCell>
                                    <TableCell className="text-right">{formatCurrency(totals.net)}</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </Card>
            </div>
        </>
    );
}
