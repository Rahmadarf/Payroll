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
import { toast } from 'sonner';
import payroll from '@/routes/payroll';
import * as PayrollActions from '@/actions/App/Http/Controllers/Payroll';

interface Department {
    id: number;
    name: string;
    code: string;
    description: string | null;
    is_active: boolean;
    employees_count: number;
}

interface Props {
    departments: Department[];
}

export default function DepartmentsIndex({ departments }: Props) {
    const [dialogOpen, setDialogOpen] = useState(false);
    const [editDept, setEditDept] = useState<Department | null>(null);
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const { data, setData, post, put, processing, errors, reset } = useForm({
        name: '',
        code: '',
        description: '',
        is_active: true,
    });

    function openCreate() {
        reset();
        setEditDept(null);
        setDialogOpen(true);
    }

    function openEdit(dept: Department) {
        setData({ name: dept.name, code: dept.code, description: dept.description || '', is_active: dept.is_active });
        setEditDept(dept);
        setDialogOpen(true);
    }

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (editDept) {
            put(payroll.departments.update(editDept.id).url, {
                onSuccess: () => { setDialogOpen(false); toast.success('Department updated.'); },
                onError: () => toast.error('Failed to update department.'),
            });
        } else {
            post(payroll.departments.store().url, {
                onSuccess: () => { setDialogOpen(false); reset(); toast.success('Department created.'); },
                onError: () => toast.error('Failed to create department.'),
            });
        }
    }

    function handleDelete(id: number) {
        router.delete(payroll.departments.destroy(id).url, {
            onSuccess: () => { setDeleteId(null); toast.success('Department deleted.'); },
            onError: () => toast.error('Failed to delete department.'),
        });
    }

    return (
        <>
            <Head title="Departments" />
            <div className="flex flex-col gap-6 p-6">
                <PageHeader title="Departments" description="Manage organizational departments">
                    <Button onClick={openCreate}><Plus className="size-4 mr-2" />Add Department</Button>
                </PageHeader>
                <Card>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Code</TableHead>
                                <TableHead>Employees</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {departments.length === 0 ? (
                                <TableRow><TableCell colSpan={5} className="text-center py-8 text-muted-foreground">No departments yet.</TableCell></TableRow>
                            ) : departments.map((dept, i) => (
                                <motion.tr key={dept.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                                    <TableCell className="font-medium">{dept.name}</TableCell>
                                    <TableCell className="font-mono text-xs">{dept.code}</TableCell>
                                    <TableCell>{dept.employees_count}</TableCell>
                                    <TableCell>
                                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${dept.is_active ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'}`}>
                                            {dept.is_active ? 'Active' : 'Inactive'}
                                        </span>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button variant="ghost" size="icon" onClick={() => openEdit(dept)}><Pencil className="size-4" /></Button>
                                            <Button variant="ghost" size="icon" className="text-destructive" onClick={() => setDeleteId(dept.id)}><Trash2 className="size-4" /></Button>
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
                    <DialogHeader><DialogTitle>{editDept ? 'Edit Department' : 'Add Department'}</DialogTitle></DialogHeader>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <Label>Name *</Label>
                            <Input value={data.name} onChange={e => setData('name', e.target.value)} className="mt-1" />
                        </div>
                        <div>
                            <Label>Code *</Label>
                            <Input value={data.code} onChange={e => setData('code', e.target.value)} className="mt-1" />
                        </div>
                        <div>
                            <Label>Description</Label>
                            <Input value={data.description} onChange={e => setData('description', e.target.value)} className="mt-1" />
                        </div>
                        <DialogFooter>
                            <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
                            <Button type="submit" disabled={processing}>{editDept ? 'Update' : 'Create'}</Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            <Dialog open={deleteId !== null} onOpenChange={() => setDeleteId(null)}>
                <DialogContent>
                    <DialogHeader><DialogTitle>Delete Department</DialogTitle></DialogHeader>
                    <p className="text-sm text-muted-foreground">Are you sure? This may affect employees assigned to this department.</p>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setDeleteId(null)}>Cancel</Button>
                        <Button variant="destructive" onClick={() => deleteId && handleDelete(deleteId)}>Delete</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}
