import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';
import { Pencil, Trash2, Eye } from 'lucide-react';
import { PageHeader } from '@/components/heading';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { EmployeeStatusBadge } from '@/components/payroll/payroll-status-badge';
import { toast } from 'sonner';
import payroll from '@/routes/payroll';
import { router } from '@inertiajs/react';

interface Employee {
    id: number;
    employee_number: string;
    first_name: string;
    last_name: string;
    email: string;
    department: { id: number; name: string };
    position: { id: number; title: string };
    employment_status: 'active' | 'on_leave' | 'terminated';
    hire_date: string;
}

interface Props {
    employees: { data: Employee[]; links: any[]; current_page: number; last_page: number; total: number };
    filters: { search?: string; department_id?: string; status?: string };
    departments: { id: number; name: string }[];
}

export default function EmployeeIndex({ employees, filters, departments }: Props) {
    const [search, setSearch] = useState(filters.search || '');
    const [departmentFilter, setDepartmentFilter] = useState(filters.department_id || '');
    const [statusFilter, setStatusFilter] = useState(filters.status || '');
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const { delete: destroy } = useForm({});

    function handleSearch() {
        router.get(payroll.employees.index().url, { search, department_id: departmentFilter === '__all__' ? '' : departmentFilter, status: statusFilter }, { preserveScroll: true });
    }

    function handleDelete(id: number) {
        destroy(payroll.employees.destroy(id).url, {
            onSuccess: () => { setDeleteId(null); toast.success('Employee deleted.'); },
            onError: () => toast.error('Failed to delete employee.'),
        });
    }

    return (
        <>
            <Head title="Employees" />
            <div className="flex flex-col gap-6 p-6">
                <PageHeader title="Employees" description="Manage employee records">
                    <Button asChild>
                        <a href={payroll.employees.create().url}>Add Employee</a>
                    </Button>
                </PageHeader>

                <Card>
                    <CardContent className="pt-6">
                        <div className="flex flex-wrap gap-3">
                            <Input placeholder="Search by name or employee number..." value={search} onChange={e => setSearch(e.target.value)} className="max-w-xs" onKeyDown={e => e.key === 'Enter' && handleSearch()} />
                            <Select value={departmentFilter} onValueChange={v => { const dept = v === '__all__' ? '' : v; setDepartmentFilter(dept); router.get(payroll.employees.index().url, { search, department_id: dept, status: statusFilter }, { preserveScroll: true }); }}>
                                <SelectTrigger className="w-[200px]"><SelectValue placeholder="All Departments" /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="__all__">All Departments</SelectItem>
                                    {departments.map(d => <SelectItem key={d.id} value={String(d.id)}>{d.name}</SelectItem>)}
                                </SelectContent>
                            </Select>
                            <div className="flex gap-1">
                                {['', 'active', 'on_leave', 'terminated'].map(s => (
                                    <Button key={s} variant={statusFilter === s ? 'default' : 'outline'} size="sm" onClick={() => { setStatusFilter(s); router.get(payroll.employees.index().url, { search, department_id: departmentFilter, status: s }, { preserveScroll: true }); }}>
                                        {s === '' ? 'All' : s === 'active' ? 'Active' : s === 'on_leave' ? 'On Leave' : 'Terminated'}
                                    </Button>
                                ))}
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Employee #</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Department</TableHead>
                                <TableHead>Position</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Hire Date</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {employees.data.length === 0 ? (
                                <TableRow><TableCell colSpan={7} className="text-center py-8 text-muted-foreground">No employees found.</TableCell></TableRow>
                            ) : employees.data.map(emp => (
                                <TableRow key={emp.id}>
                                    <TableCell className="font-mono text-xs">{emp.employee_number}</TableCell>
                                    <TableCell className="font-medium">{emp.first_name} {emp.last_name}</TableCell>
                                    <TableCell>{emp.department?.name}</TableCell>
                                    <TableCell>{emp.position?.title}</TableCell>
                                    <TableCell><EmployeeStatusBadge status={emp.employment_status} /></TableCell>
                                    <TableCell className="text-sm text-muted-foreground">{new Date(emp.hire_date).toLocaleDateString('id-ID')}</TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button variant="ghost" size="icon" asChild><a href={payroll.employees.show(emp.id).url}><Eye className="size-4" /></a></Button>
                                            <Button variant="ghost" size="icon" asChild><a href={payroll.employees.edit(emp.id).url}><Pencil className="size-4" /></a></Button>
                                            <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => setDeleteId(emp.id)}><Trash2 className="size-4" /></Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </Card>

                {employees.last_page > 1 && (
                    <div className="flex justify-center gap-2">
                        {employees.links.map((link, i) => (
                            <Button key={i} variant={link.active ? 'default' : 'outline'} size="sm" asChild={!link.active} disabled={!link.url}>
                                {link.url ? <a href={link.url}>{link.label}</a> : <span>{link.label}</span>}
                            </Button>
                        ))}
                    </div>
                )}
            </div>

            <Dialog open={deleteId !== null} onOpenChange={() => setDeleteId(null)}>
                <DialogContent>
                    <DialogHeader><DialogTitle>Delete Employee</DialogTitle></DialogHeader>
                    <p className="text-sm text-muted-foreground">Are you sure you want to delete this employee? This action cannot be undone.</p>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setDeleteId(null)}>Cancel</Button>
                        <Button variant="destructive" onClick={() => deleteId && handleDelete(deleteId)}>Delete</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}
