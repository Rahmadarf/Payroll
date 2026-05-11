import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';
import { PageHeader } from '@/components/heading';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import payroll from '@/routes/payroll';

interface Props {
    employee: {
        id: number;
        employee_number: string;
        first_name: string;
        last_name: string;
        email: string;
        phone: string | null;
        date_of_birth: string | null;
        hire_date: string;
        department_id: number;
        position_id: number;
        employment_status: string;
        termination_date: string | null;
        bank_name: string | null;
        bank_account_number: string | null;
        tax_id: string | null;
        national_id: string | null;
        department: { id: number; name: string };
        position: { id: number; title: string };
    };
    departments: { id: number; name: string }[];
}

export default function EmployeeEdit({ employee, departments }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        first_name: employee.first_name,
        last_name: employee.last_name,
        email: employee.email,
        phone: employee.phone || '',
        date_of_birth: employee.date_of_birth || '',
        hire_date: employee.hire_date,
        department_id: String(employee.department_id),
        position_id: String(employee.position_id),
        employment_status: employee.employment_status,
        termination_date: employee.termination_date || '',
        bank_name: employee.bank_name || '',
        bank_account_number: employee.bank_account_number || '',
        tax_id: employee.tax_id || '',
        national_id: employee.national_id || '',
    });

    const [positions, setPositions] = useState<{ id: number; title: string }[]>([]);

    function handleDepartmentChange(deptId: string) {
        setData('department_id', deptId);
        setData('position_id', '');
        fetchPositions(deptId);
    }

    async function fetchPositions(deptId: string) {
        try {
            const res = await fetch(`/api/positions?department_id=${deptId}`);
            const data = await res.json();
            setPositions(data);
        } catch {
            setPositions([]);
        }
    }

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        put(payroll.employees.update(employee.id).url, {
            onSuccess: () => toast.success('Employee updated successfully.'),
            onError: () => toast.error('Failed to update employee.'),
        });
    }

    return (
        <>
            <Head title="Edit Employee" />
            <div className="flex flex-col gap-6 p-6 max-w-2xl mx-auto">
                <PageHeader title="Edit Employee" description="Update employee information" />
                <form onSubmit={handleSubmit} className="space-y-6">
                    <Card>
                        <CardHeader><CardTitle>Personal Information</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <Label>Employee Number</Label>
                                <Input value={employee.employee_number} disabled className="mt-1 bg-muted" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="first_name">First Name *</Label>
                                    <Input id="first_name" value={data.first_name} onChange={e => setData('first_name', e.target.value)} className="mt-1" />
                                    {errors.first_name && <p className="text-sm text-destructive mt-1">{errors.first_name}</p>}
                                </div>
                                <div>
                                    <Label htmlFor="last_name">Last Name *</Label>
                                    <Input id="last_name" value={data.last_name} onChange={e => setData('last_name', e.target.value)} className="mt-1" />
                                    {errors.last_name && <p className="text-sm text-destructive mt-1">{errors.last_name}</p>}
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="email">Email *</Label>
                                    <Input id="email" type="email" value={data.email} onChange={e => setData('email', e.target.value)} className="mt-1" />
                                    {errors.email && <p className="text-sm text-destructive mt-1">{errors.email}</p>}
                                </div>
                                <div>
                                    <Label htmlFor="phone">Phone</Label>
                                    <Input id="phone" value={data.phone || ''} onChange={e => setData('phone', e.target.value)} className="mt-1" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader><CardTitle>Employment Details</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="hire_date">Hire Date *</Label>
                                    <Input id="hire_date" type="date" value={data.hire_date} onChange={e => setData('hire_date', e.target.value)} className="mt-1" />
                                </div>
                                <div>
                                    <Label htmlFor="employment_status">Status</Label>
                                    <Select value={data.employment_status} onValueChange={v => setData('employment_status', v)}>
                                        <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="active">Active</SelectItem>
                                            <SelectItem value="on_leave">On Leave</SelectItem>
                                            <SelectItem value="terminated">Terminated</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="department_id">Department *</Label>
                                    <Select value={data.department_id} onValueChange={handleDepartmentChange}>
                                        <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                                        <SelectContent>
                                            {departments.map(d => <SelectItem key={d.id} value={String(d.id)}>{d.name}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div>
                                    <Label htmlFor="position_id">Position *</Label>
                                    <Select value={data.position_id} onValueChange={v => setData('position_id', v)}>
                                        <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                                        <SelectContent>
                                            {positions.map(p => <SelectItem key={p.id} value={String(p.id)}>{p.title}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader><CardTitle>Bank & Tax</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="bank_name">Bank Name</Label>
                                    <Input id="bank_name" value={data.bank_name || ''} onChange={e => setData('bank_name', e.target.value)} className="mt-1" />
                                </div>
                                <div>
                                    <Label htmlFor="bank_account_number">Bank Account</Label>
                                    <Input id="bank_account_number" value={data.bank_account_number || ''} onChange={e => setData('bank_account_number', e.target.value)} className="mt-1" />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="tax_id">Tax ID (NPWP)</Label>
                                    <Input id="tax_id" value={data.tax_id || ''} onChange={e => setData('tax_id', e.target.value)} className="mt-1" />
                                </div>
                                <div>
                                    <Label htmlFor="national_id">National ID (KTP)</Label>
                                    <Input id="national_id" value={data.national_id || ''} onChange={e => setData('national_id', e.target.value)} className="mt-1" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex justify-end gap-3">
                        <Button variant="outline" asChild><a href={payroll.employees.index().url}>Cancel</a></Button>
                        <Button type="submit" disabled={processing}>Save Changes</Button>
                    </div>
                </form>
            </div>
        </>
    );
}
