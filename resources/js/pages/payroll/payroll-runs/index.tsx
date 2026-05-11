import { Head, useForm, router } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { Plus, Eye, Play, Send, XCircle } from 'lucide-react';
import { PageHeader } from '@/components/heading';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PayrollStatusBadge } from '@/components/payroll/payroll-status-badge';
import { formatDate } from '@/lib/utils';
import { toast } from 'sonner';
import payroll from '@/routes/payroll';

interface PayrollRun {
    id: number;
    name: string;
    period_start: string;
    period_end: string;
    status: string;
    processed_at: string | null;
    created_at: string;
    processed_by: { name: string } | null;
}

interface Props { runs: { data: PayrollRun[]; links: any[] } }

export default function PayrollRunsIndex({ runs }: Props) {
    const { post: processPost, processing } = useForm({});

    function handleProcess(id: number) {
        processPost(payroll.payrollRuns.process(id).url, {
            onSuccess: () => toast.success('Payroll processed successfully.'),
            onError: () => toast.error('Failed to process payroll.'),
        });
    }

    function handlePublish(id: number) {
        useForm({}).post(payroll.payrollRuns.publish(id).url, {
            onSuccess: () => toast.success('Payroll published.'),
            onError: () => toast.error('Failed to publish.'),
        });
    }

    function handleCancel(id: number) {
        useForm({}).post(payroll.payrollRuns.cancel(id).url, {
            onSuccess: () => toast.success('Payroll cancelled.'),
            onError: () => toast.error('Failed to cancel.'),
        });
    }

    return (
        <>
            <Head title="Payroll Runs" />
            <div className="flex flex-col gap-6 p-6">
                <PageHeader title="Payroll Runs" description="Manage payroll processing runs">
                    <Button asChild><a href={payroll.payrollRuns.create().url}>New Run</a></Button>
                </PageHeader>
                <Card>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Period</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Processed By</TableHead>
                                <TableHead>Processed At</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {runs.data.length === 0 ? (
                                <TableRow><TableCell colSpan={6} className="text-center py-8 text-muted-foreground">No payroll runs yet.</TableCell></TableRow>
                            ) : runs.data.map((run, i) => (
                                <motion.tr key={run.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                                    <TableCell className="font-medium">{run.name}</TableCell>
                                    <TableCell className="text-sm text-muted-foreground">{formatDate(run.period_start)} - {formatDate(run.period_end)}</TableCell>
                                    <TableCell><PayrollStatusBadge status={run.status as any} /></TableCell>
                                    <TableCell>{run.processed_by?.name || '-'}</TableCell>
                                    <TableCell className="text-sm text-muted-foreground">{run.processed_at ? formatDate(run.processed_at) : '-'}</TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button variant="ghost" size="icon" asChild><a href={payroll.payrollRuns.show(run.id).url}><Eye className="size-4" /></a></Button>
                                            {run.status === 'draft' && (
                                                <Button variant="ghost" size="icon" className="text-blue-600" title="Process" onClick={() => handleProcess(run.id)}><Play className="size-4" /></Button>
                                            )}
                                            {run.status === 'completed' && (
                                                <Button variant="ghost" size="icon" className="text-green-600" title="Publish" onClick={() => handlePublish(run.id)}><Send className="size-4" /></Button>
                                            )}
                                            {run.status !== 'published' && (
                                                <Button variant="ghost" size="icon" className="text-destructive" title="Cancel" onClick={() => handleCancel(run.id)}><XCircle className="size-4" /></Button>
                                            )}
                                        </div>
                                    </TableCell>
                                </motion.tr>
                            ))}
                        </TableBody>
                    </Table>
                </Card>
            </div>
        </>
    );
}
