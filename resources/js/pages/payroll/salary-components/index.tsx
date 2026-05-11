import { Head, useForm, router } from '@inertiajs/react';
import { useState } from 'react';
import { Plus, Pencil, Trash2, ToggleLeft, ToggleRight } from 'lucide-react';
import { PageHeader } from '@/components/heading';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import payroll from '@/routes/payroll';

interface Component {
    id: number;
    name: string;
    code: string;
    type: 'earning' | 'deduction';
    calculation_type: 'fixed' | 'percentage';
    value: string;
    is_taxable: boolean;
    is_active: boolean;
    sort_order: number;
}

interface Props { components: Component[]; }

export default function SalaryComponentsIndex({ components }: Props) {
    const [dialogOpen, setDialogOpen] = useState(false);
    const [editComp, setEditComp] = useState<Component | null>(null);
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const { data, setData, post, put, processing, reset } = useForm({
        name: '', code: '', type: 'earning', calculation_type: 'fixed', value: '', is_taxable: true, is_active: true, sort_order: 0,
    });

    const earnings = components.filter(c => c.type === 'earning');
    const deductions = components.filter(c => c.type === 'deduction');

    function openCreate(type: 'earning' | 'deduction' = 'earning') {
        reset();
        setData('type', type);
        setEditComp(null);
        setDialogOpen(true);
    }
    function openEdit(comp: Component) {
        setData({ name: comp.name, code: comp.code, type: comp.type, calculation_type: comp.calculation_type, value: comp.value, is_taxable: comp.is_taxable, is_active: comp.is_active, sort_order: comp.sort_order });
        setEditComp(comp);
        setDialogOpen(true);
    }

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        const method = editComp ? put : post;
        method(editComp ? payroll.salaryComponents.update(editComp.id).url : payroll.salaryComponents.store().url, {
            onSuccess: () => { setDialogOpen(false); toast.success(editComp ? 'Updated.' : 'Created.'); },
            onError: () => toast.error('Failed.'),
        });
    }

    return (
        <>
            <Head title="Salary Components" />
            <div className="flex flex-col gap-6 p-6">
                <PageHeader title="Salary Components" description="Define earning and deduction types">
                    <div className="flex gap-2">
                        <Button variant="outline" onClick={() => openCreate('earning')}>Add Earning</Button>
                        <Button variant="outline" onClick={() => openCreate('deduction')}>Add Deduction</Button>
                    </div>
                </PageHeader>

                <div className="space-y-4">
                    {/* Earnings Table */}
                    <Card>
                        <CardContent className="pt-6">
                            <h3 className="text-sm font-semibold text-green-600 mb-3">Earnings ({earnings.length})</h3>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Code</TableHead><TableHead>Name</TableHead><TableHead>Calc Type</TableHead><TableHead>Value</TableHead><TableHead>Taxable</TableHead><TableHead>Active</TableHead><TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {earnings.length === 0 ? (
                                        <TableRow><TableCell colSpan={7} className="text-center py-4 text-muted-foreground">No earning components.</TableCell></TableRow>
                                    ) : earnings.map(comp => (
                                        <TableRow key={comp.id}>
                                            <TableCell className="font-mono text-xs">{comp.code}</TableCell>
                                            <TableCell className="font-medium">{comp.name}</TableCell>
                                            <TableCell><Badge variant="outline">{comp.calculation_type}</Badge></TableCell>
                                            <TableCell>{comp.calculation_type === 'percentage' ? `${comp.value}%` : comp.value}</TableCell>
                                            <TableCell>{comp.is_taxable ? 'Yes' : 'No'}</TableCell>
                                            <TableCell>{comp.is_active ? 'Yes' : 'No'}</TableCell>
                                            <TableCell className="text-right">
                                                <div className="flex justify-end gap-2">
                                                    <Button variant="ghost" size="icon" onClick={() => openEdit(comp)}><Pencil className="size-4" /></Button>
                                                    <Button variant="ghost" size="icon" className="text-destructive" onClick={() => setDeleteId(comp.id)}><Trash2 className="size-4" /></Button>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>

                    {/* Deductions Table */}
                    <Card>
                        <CardContent className="pt-6">
                            <h3 className="text-sm font-semibold text-red-600 mb-3">Deductions ({deductions.length})</h3>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Code</TableHead><TableHead>Name</TableHead><TableHead>Calc Type</TableHead><TableHead>Value</TableHead><TableHead>Active</TableHead><TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {deductions.length === 0 ? (
                                        <TableRow><TableCell colSpan={6} className="text-center py-4 text-muted-foreground">No deduction components.</TableCell></TableRow>
                                    ) : deductions.map(comp => (
                                        <TableRow key={comp.id}>
                                            <TableCell className="font-mono text-xs">{comp.code}</TableCell>
                                            <TableCell className="font-medium">{comp.name}</TableCell>
                                            <TableCell><Badge variant="outline">{comp.calculation_type}</Badge></TableCell>
                                            <TableCell>{comp.calculation_type === 'percentage' ? `${comp.value}%` : comp.value}</TableCell>
                                            <TableCell>{comp.is_active ? 'Yes' : 'No'}</TableCell>
                                            <TableCell className="text-right">
                                                <div className="flex justify-end gap-2">
                                                    <Button variant="ghost" size="icon" onClick={() => openEdit(comp)}><Pencil className="size-4" /></Button>
                                                    <Button variant="ghost" size="icon" className="text-destructive" onClick={() => setDeleteId(comp.id)}><Trash2 className="size-4" /></Button>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </div>
            </div>

            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogContent>
                    <DialogHeader><DialogTitle>{editComp ? 'Edit Component' : 'Add Component'}</DialogTitle></DialogHeader>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div><Label>Name *</Label><Input value={data.name} onChange={e => setData('name', e.target.value)} className="mt-1" /></div>
                            <div><Label>Code *</Label><Input value={data.code} onChange={e => setData('code', e.target.value)} className="mt-1" /></div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div><Label>Type</Label><Select value={data.type} onValueChange={v => setData('type', v as any)}><SelectTrigger className="mt-1"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="earning">Earning</SelectItem><SelectItem value="deduction">Deduction</SelectItem></SelectContent></Select></div>
                            <div><Label>Calculation</Label><Select value={data.calculation_type} onValueChange={v => setData('calculation_type', v as any)}><SelectTrigger className="mt-1"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="fixed">Fixed Amount</SelectItem><SelectItem value="percentage">Percentage</SelectItem></SelectContent></Select></div>
                        </div>
                        <div><Label>Value</Label><Input type="number" step="0.01" value={data.value} onChange={e => setData('value', e.target.value)} className="mt-1" /></div>
                        <DialogFooter>
                            <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
                            <Button type="submit" disabled={processing}>{editComp ? 'Update' : 'Create'}</Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    );
}
