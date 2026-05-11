import { Head, useForm, router } from '@inertiajs/react';
import { PageHeader } from '@/components/heading';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import payroll from '@/routes/payroll';

export default function PayrollRunCreate() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        period_start: '',
        period_end: '',
        notes: '',
    });

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        post(payroll.payrollRuns.store().url, {
            onSuccess: () => toast.success('Payroll run created.'),
            onError: () => toast.error('Failed to create payroll run.'),
        });
    }

    return (
        <>
            <Head title="New Payroll Run" />
            <div className="flex flex-col gap-6 p-6 max-w-xl mx-auto">
                <PageHeader title="New Payroll Run" description="Create a new payroll processing run" />
                <form onSubmit={handleSubmit} className="space-y-6">
                    <Card>
                        <CardHeader><CardTitle>Run Details</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <Label>Run Name *</Label>
                                <Input value={data.name} onChange={e => setData('name', e.target.value)} className="mt-1" placeholder="e.g. May 2025 Payroll" />
                                {errors.name && <p className="text-sm text-destructive mt-1">{errors.name}</p>}
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <Label>Period Start *</Label>
                                    <Input type="date" value={data.period_start} onChange={e => setData('period_start', e.target.value)} className="mt-1" />
                                    {errors.period_start && <p className="text-sm text-destructive mt-1">{errors.period_start}</p>}
                                </div>
                                <div>
                                    <Label>Period End *</Label>
                                    <Input type="date" value={data.period_end} onChange={e => setData('period_end', e.target.value)} className="mt-1" />
                                    {errors.period_end && <p className="text-sm text-destructive mt-1">{errors.period_end}</p>}
                                </div>
                            </div>
                            <div>
                                <Label>Notes</Label>
                                <Textarea value={data.notes || ''} onChange={e => setData('notes', e.target.value)} className="mt-1" rows={3} />
                            </div>
                        </CardContent>
                    </Card>
                    <div className="flex justify-end gap-3">
                        <Button variant="outline" asChild><a href={payroll.payrollRuns.index().url}>Cancel</a></Button>
                        <Button type="submit" disabled={processing}>Create Run</Button>
                    </div>
                </form>
            </div>
        </>
    );
}
