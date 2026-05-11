import { Head, useForm, router } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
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
import { formatCurrency } from '@/lib/utils';

interface Position {
    id: number;
    title: string;
    level: string;
    base_salary: string;
    department_id: number;
    department: { id: number; name: string };
}

interface Props {
    positions: Position[];
    departments: { id: number; name: string }[];
}

const levelColors: Record<string, string> = {
    junior: 'bg-gray-100 text-gray-700',
    mid: 'bg-blue-100 text-blue-700',
    senior: 'bg-green-100 text-green-700',
    lead: 'bg-yellow-100 text-yellow-700',
    manager: 'bg-purple-100 text-purple-700',
    executive: 'bg-red-100 text-red-700',
};

export default function PositionsIndex({ positions, departments }: Props) {
    const [dialogOpen, setDialogOpen] = useState(false);
    const [editPos, setEditPos] = useState<Position | null>(null);
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const { data, setData, post, put, processing, reset } = useForm({
        department_id: '',
        title: '',
        level: 'mid',
        base_salary: '',
    });

    function openCreate() { reset(); setEditPos(null); setDialogOpen(true); }
    function openEdit(pos: Position) {
        setData({ department_id: String(pos.department_id), title: pos.title, level: pos.level, base_salary: pos.base_salary });
        setEditPos(pos);
        setDialogOpen(true);
    }

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (editPos) {
            put(payroll.positions.update(editPos.id).url, {
                onSuccess: () => { setDialogOpen(false); toast.success('Position updated.'); },
                onError: () => toast.error('Failed to update.'),
            });
        } else {
            post(payroll.positions.store().url, {
                onSuccess: () => { setDialogOpen(false); reset(); toast.success('Position created.'); },
                onError: () => toast.error('Failed to create.'),
            });
        }
    }

    return (
        <>
            <Head title="Positions" />
            <div className="flex flex-col gap-6 p-6">
                <PageHeader title="Positions" description="Manage job positions and levels">
                    <Button onClick={openCreate}><Plus className="size-4 mr-2" />Add Position</Button>
                </PageHeader>
                <Card>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Title</TableHead>
                                <TableHead>Department</TableHead>
                                <TableHead>Level</TableHead>
                                <TableHead>Base Salary</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {positions.length === 0 ? (
                                <TableRow><TableCell colSpan={5} className="text-center py-8 text-muted-foreground">No positions yet.</TableCell></TableRow>
                            ) : positions.map((pos, i) => (
                                <motion.tr key={pos.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                                    <TableCell className="font-medium">{pos.title}</TableCell>
                                    <TableCell>{pos.department?.name}</TableCell>
                                    <TableCell><Badge className={levelColors[pos.level] || ''}>{pos.level}</Badge></TableCell>
                                    <TableCell>{pos.base_salary ? formatCurrency(parseFloat(pos.base_salary)) : '-'}</TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button variant="ghost" size="icon" onClick={() => openEdit(pos)}><Pencil className="size-4" /></Button>
                                            <Button variant="ghost" size="icon" className="text-destructive" onClick={() => setDeleteId(pos.id)}><Trash2 className="size-4" /></Button>
                                        </div>
                                    </TableCell>
                                </motion.tr>
                            ))}
                        </TableBody>
                    </Table>
                </Card>
            </div>

            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogContent>
                    <DialogHeader><DialogTitle>{editPos ? 'Edit Position' : 'Add Position'}</DialogTitle></DialogHeader>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div><Label>Department *</Label>
                            <Select value={data.department_id} onValueChange={v => setData('department_id', v)}>
                                <SelectTrigger className="mt-1"><SelectValue placeholder="Select department" /></SelectTrigger>
                                <SelectContent>{departments.map(d => <SelectItem key={d.id} value={String(d.id)}>{d.name}</SelectItem>)}</SelectContent>
                            </Select>
                        </div>
                        <div><Label>Title *</Label><Input value={data.title} onChange={e => setData('title', e.target.value)} className="mt-1" /></div>
                        <div><Label>Level *</Label>
                            <Select value={data.level} onValueChange={v => setData('level', v)}>
                                <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="junior">Junior</SelectItem>
                                    <SelectItem value="mid">Mid</SelectItem>
                                    <SelectItem value="senior">Senior</SelectItem>
                                    <SelectItem value="lead">Lead</SelectItem>
                                    <SelectItem value="manager">Manager</SelectItem>
                                    <SelectItem value="executive">Executive</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div><Label>Base Salary</Label><Input type="number" step="0.01" value={data.base_salary} onChange={e => setData('base_salary', e.target.value)} className="mt-1" /></div>
                        <DialogFooter>
                            <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
                            <Button type="submit" disabled={processing}>{editPos ? 'Update' : 'Create'}</Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            <Dialog open={deleteId !== null} onOpenChange={() => setDeleteId(null)}>
                <DialogContent>
                    <DialogHeader><DialogTitle>Delete Position</DialogTitle></DialogHeader>
                    <p className="text-sm text-muted-foreground">Delete this position?</p>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setDeleteId(null)}>Cancel</Button>
                        <Button variant="destructive" onClick={() => deleteId && router.delete(payroll.positions.destroy(deleteId).url, { onSuccess: () => { setDeleteId(null); toast.success('Deleted.'); } })}>Delete</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}
