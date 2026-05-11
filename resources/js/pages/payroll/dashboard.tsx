import { Head } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Users, Building2, CheckCircle2, TrendingUp } from 'lucide-react';
import { StatCard } from '@/components/payroll/stat-card';
import { PayrollStatusBadge } from '@/components/payroll/payroll-status-badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { formatCurrency } from '@/lib/utils';

interface Props {
    stats: {
        total_employees: number;
        active_employees: number;
        total_departments: number;
        latest_run: { name: string; status: string } | null;
        this_month_total: number;
    };
    recentEmployees: Array<{
        id: number;
        first_name: string;
        last_name: string;
        employee_number: string;
        department: { name: string };
        position: { title: string };
    }>;
    recentRuns: Array<{
        id: number;
        name: string;
        status: string;
        period_start: string;
        period_end: string;
        created_at: string;
    }>;
}

function formatDate(dateStr: string) {
    return new Date(dateStr).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
}

const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const item = {
    hidden: { opacity: 0, y: 12 },
    show: { opacity: 1, y: 0 },
};

export default function PayrollDashboard({ stats, recentEmployees, recentRuns }: Props) {
    return (
        <>
            <Head title="Payroll Dashboard" />
            <div className="flex flex-col gap-6 p-6">
                <div>
                    <h1 className="text-2xl font-bold">Payroll Dashboard</h1>
                    <p className="text-muted-foreground">Overview of your payroll system</p>
                </div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
                >
                    <motion.div variants={item}>
                        <StatCard title="Total Employees" value={stats.total_employees} icon={Users} />
                    </motion.div>
                    <motion.div variants={item}>
                        <StatCard title="Active Employees" value={stats.active_employees} icon={CheckCircle2} variant="success" />
                    </motion.div>
                    <motion.div variants={item}>
                        <StatCard title="Total Departments" value={stats.total_departments} icon={Building2} />
                    </motion.div>
                    <motion.div variants={item}>
                        <StatCard
                            title="This Month Payroll"
                            value={formatCurrency(stats.this_month_total)}
                            icon={TrendingUp}
                            variant={stats.this_month_total > 0 ? 'success' : 'default'}
                        />
                    </motion.div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Recent Employees</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {recentEmployees.length === 0 ? (
                                <p className="text-muted-foreground text-sm">No employees yet.</p>
                            ) : (
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Employee #</TableHead>
                                            <TableHead>Name</TableHead>
                                            <TableHead>Department</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {recentEmployees.map((emp) => (
                                            <TableRow key={emp.id}>
                                                <TableCell className="font-mono text-xs">{emp.employee_number}</TableCell>
                                                <TableCell>{emp.first_name} {emp.last_name}</TableCell>
                                                <TableCell>{emp.department?.name}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Recent Payroll Runs</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {recentRuns.length === 0 ? (
                                <p className="text-muted-foreground text-sm">No payroll runs yet.</p>
                            ) : (
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Name</TableHead>
                                            <TableHead>Period</TableHead>
                                            <TableHead>Status</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {recentRuns.map((run) => (
                                            <TableRow key={run.id}>
                                                <TableCell className="font-medium">{run.name}</TableCell>
                                                <TableCell className="text-sm text-muted-foreground">
                                                    {formatDate(run.period_start)} - {formatDate(run.period_end)}
                                                </TableCell>
                                                <TableCell>
                                                    <PayrollStatusBadge status={run.status as any} />
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}
