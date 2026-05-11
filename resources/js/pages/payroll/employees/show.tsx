import { Head } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { PageHeader } from '@/components/heading';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { EmployeeStatusBadge } from '@/components/payroll/payroll-status-badge';
import { formatCurrency, formatDate } from '@/lib/utils';
import payroll from '@/routes/payroll';
import { Button } from '@/components/ui/button';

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
        employment_status: string;
        termination_date: string | null;
        bank_name: string | null;
        bank_account_number: string | null;
        tax_id: string | null;
        national_id: string | null;
        department: { name: string };
        position: { title: string; level: string };
        salaryComponents: Array<{ id: number; name: string; code: string; type: string; calculation_type: string; value: string; pivot: { amount: string | null; is_active: boolean } }>;
    };
}

const item = { hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } };

export default function EmployeeShow({ employee }: Props) {
    return (
        <>
            <Head title={`${employee.first_name} ${employee.last_name}`} />
            <div className="flex flex-col gap-6 p-6">
                <PageHeader
                    title={`${employee.first_name} ${employee.last_name}`}
                    description={`Employee #${employee.employee_number}`}
                >
                    <Button variant="outline" asChild><a href={payroll.employees.edit(employee.id).url}>Edit</a></Button>
                </PageHeader>

                <motion.div variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.06 } } }} initial="hidden" animate="show" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <motion.div variants={item}>
                        <Card>
                            <CardHeader><CardTitle>Personal Information</CardTitle></CardHeader>
                            <CardContent className="space-y-3">
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                    <div><span className="text-muted-foreground">Employee #</span><p className="font-mono font-medium">{employee.employee_number}</p></div>
                                    <div><span className="text-muted-foreground">Email</span><p className="font-medium">{employee.email}</p></div>
                                    <div><span className="text-muted-foreground">Phone</span><p className="font-medium">{employee.phone || '-'}</p></div>
                                    <div><span className="text-muted-foreground">Date of Birth</span><p className="font-medium">{employee.date_of_birth ? formatDate(employee.date_of_birth) : '-'}</p></div>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    <motion.div variants={item}>
                        <Card>
                            <CardHeader><CardTitle>Employment</CardTitle></CardHeader>
                            <CardContent className="space-y-3">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-muted-foreground">Department</span>
                                    <span className="font-medium">{employee.department?.name}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-muted-foreground">Position</span>
                                    <span className="font-medium">{employee.position?.title}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-muted-foreground">Level</span>
                                    <Badge variant="outline">{employee.position?.level}</Badge>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-muted-foreground">Hire Date</span>
                                    <span className="font-medium">{formatDate(employee.hire_date)}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-muted-foreground">Status</span>
                                    <EmployeeStatusBadge status={employee.employment_status as any} />
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    <motion.div variants={item}>
                        <Card>
                            <CardHeader><CardTitle>Bank & Tax</CardTitle></CardHeader>
                            <CardContent className="space-y-3">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-muted-foreground">Bank Name</span><span className="font-medium">{employee.bank_name || '-'}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-muted-foreground">Bank Account</span><span className="font-medium">{employee.bank_account_number || '-'}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-muted-foreground">Tax ID</span><span className="font-medium">{employee.tax_id || '-'}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-muted-foreground">National ID</span><span className="font-medium">{employee.national_id || '-'}</span>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    <motion.div variants={item}>
                        <Card>
                            <CardHeader>
                                <div className="flex justify-between items-center">
                                    <CardTitle>Salary Components</CardTitle>
                                    <Button size="sm" variant="outline" asChild><a href={payroll.employees.salary.index(employee.id).url}>Manage</a></Button>
                                </div>
                            </CardHeader>
                            <CardContent>
                                {employee.salaryComponents.length === 0 ? (
                                    <p className="text-muted-foreground text-sm">No salary components assigned.</p>
                                ) : (
                                    <div className="space-y-2">
                                        {employee.salaryComponents.map((comp) => (
                                            <div key={comp.id} className="flex justify-between items-center text-sm py-1 border-b last:border-0">
                                                <div>
                                                    <span className="font-medium">{comp.name}</span>
                                                    <span className="text-muted-foreground ml-2 text-xs">({comp.code})</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Badge variant={comp.type === 'earning' ? 'default' : 'destructive'} className="text-xs">{comp.type}</Badge>
                                                    <span className="font-medium">{comp.pivot?.amount ? formatCurrency(parseFloat(comp.pivot.amount)) : formatCurrency(parseFloat(comp.value))}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </motion.div>
                </motion.div>
            </div>
        </>
    );
}
