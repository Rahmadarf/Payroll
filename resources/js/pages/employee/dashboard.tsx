import { Head } from '@inertiajs/react'
import { motion } from 'framer-motion'
import { FileText, TrendingUp } from 'lucide-react'
import { PageHeader } from '@/components/heading'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Link } from '@inertiajs/react'
import empRoutes from '@/routes/employee'
import { formatCurrency } from '@/lib/utils'

interface PaySlip {
    id: number
    slip_number: string
    period_start: string
    period_end: string
    gross_salary: number
    total_deductions: number
    net_salary: number
    is_issued: boolean
    issued_at?: string
}

interface Employee {
    id: number
    employee_number: string
    first_name: string
    last_name: string
    department: { name: string }
    position: { title: string }
    paySlips?: Array<{ id: number; slip_number: string; net_salary: number; period_start: string }>
}

interface Stats {
    latest_slip: PaySlip | null
    ytd_earnings: number
}

interface Props {
    stats: Stats
    employee: Employee
}

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }
const item = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }

export default function EmployeeDashboard({ stats, employee }: Props) {
    return (
        <>
            <Head title="My Payroll" />
            <div className="flex flex-col gap-6 p-6">
                <PageHeader
                    title={`Welcome, ${employee.first_name} ${employee.last_name}`}
                    description={`${employee.department?.name} · ${employee.position?.title}`}
                />

                <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <motion.div variants={item}>
                        <Card>
                            <CardHeader className="flex flex-row items-center gap-3">
                                <div className="rounded-lg bg-primary/10 p-2">
                                    <FileText className="size-5 text-primary" />
                                </div>
                                <div>
                                    <CardTitle className="text-sm">Latest Pay Slip</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                {stats.latest_slip ? (
                                    <>
                                        <p className="text-2xl font-bold">{formatCurrency(stats.latest_slip.net_salary)}</p>
                                        <p className="text-sm text-muted-foreground">
                                            {new Date(stats.latest_slip.period_start).toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}
                                        </p>
                                        <Button variant="outline" size="sm" asChild>
                                            <Link href={empRoutes.paySlips.show(stats.latest_slip.id)}>View Details</Link>
                                        </Button>
                                    </>
                                ) : (
                                    <p className="text-sm text-muted-foreground">No pay slips yet.</p>
                                )}
                            </CardContent>
                        </Card>
                    </motion.div>

                    <motion.div variants={item}>
                        <Card>
                            <CardHeader className="flex flex-row items-center gap-3">
                                <div className="rounded-lg bg-green-500/10 p-2">
                                    <TrendingUp className="size-5 text-green-600" />
                                </div>
                                <div>
                                    <CardTitle className="text-sm">YTD Earnings</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <p className="text-2xl font-bold">{formatCurrency(stats.ytd_earnings)}</p>
                                <p className="text-sm text-muted-foreground">Year-to-date total earnings</p>
                                <Button variant="outline" size="sm" asChild>
                                    <Link href={empRoutes.paySlips.index()}>View Pay Slips</Link>
                                </Button>
                            </CardContent>
                        </Card>
                    </motion.div>
                </motion.div>
            </div>
        </>
    )
}

EmployeeDashboard.layout = {
    breadcrumbs: [
        { title: 'My Payroll', href: empRoutes.dashboard() },
        { title: 'Dashboard', href: empRoutes.dashboard() },
    ],
}