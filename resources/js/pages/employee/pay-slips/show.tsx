import { Head, Link } from '@inertiajs/react'
import { motion } from 'framer-motion'
import {
    ChevronLeft,
    Printer,
    Download,
    Building2,
    User,
    Calendar,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { SalaryBreakdown } from '@/components/payroll/salary-breakdown'
import { formatCurrency, formatDate } from '@/lib/utils'
import employee from '@/routes/employee'

interface PaySlipDetail {
    id: number
    slip_number: string
    period_start: string
    period_end: string
    gross_salary: number
    total_deductions: number
    net_salary: number
    is_issued: boolean
    issued_at: string | null
    created_at: string
    employee: {
        id: number
        employee_number: string
        first_name: string
        last_name: string
        email: string
        department: { name: string }
        position: { title: string }
        bank_name: string | null
        bank_account_number: string | null
    }
    breakdown: {
        earnings: Array<{ name: string; amount: number }>
        deductions: Array<{ name: string; amount: number }>
    }
}

interface Props {
    slip: PaySlipDetail
}

const COMPANY = {
    name: 'Payrolll Inc.',
    address: 'Jl. Sudirman No. 123, Jakarta Pusat',
    phone: '+62 21 1234 5678',
    email: 'info@payrolll.com',
}

const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.05 } },
}
const item = {
    hidden: { opacity: 0, y: 12 },
    show: { opacity: 1, y: 0 },
}

export default function EmployeePaySlipsShow({ slip }: Props) {
    function handlePrint() {
        window.print()
    }

    const earnings = slip.breakdown?.earnings ?? []
    const deductions = slip.breakdown?.deductions ?? []

    return (
        <>
            <Head title={`Pay Slip ${slip.slip_number}`} />
            <div className="flex flex-col gap-6 p-6">
                {/* Toolbar */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href={employee.paySlips.index()}>
                            <Button variant="ghost" size="icon">
                                <ChevronLeft className="size-5" />
                            </Button>
                        </Link>
                        <div>
                            <h1 className="text-2xl font-bold">Pay Slip</h1>
                            <p className="text-muted-foreground">
                                {slip.slip_number}
                            </p>
                        </div>
                    </div>
                    <div className="flex gap-2 print:hidden">
                        {slip.is_issued && (
                            <Button variant="outline" asChild>
                                <a
                                    href={`/employee/pay-slips/${slip.id}/download`}
                                    target="_blank"
                                >
                                    <Download className="size-4 mr-2" />
                                    Download
                                </a>
                            </Button>
                        )}
                        <Button onClick={handlePrint}>
                            <Printer className="size-4 mr-2" />
                            Print
                        </Button>
                    </div>
                </div>

                <motion.div variants={container} initial="hidden" animate="show">
                    {/* Company Header */}
                    <motion.div variants={item} className="print:mb-8">
                        <Card className="print:border print:shadow-none">
                            <CardContent className="flex items-start justify-between py-6">
                                <div className="flex items-start gap-4">
                                    <div className="rounded-lg bg-primary/10 p-3">
                                        <Building2 className="size-6 text-primary" />
                                    </div>
                                    <div>
                                        <h2 className="font-bold text-lg">
                                            {COMPANY.name}
                                        </h2>
                                        <p className="text-sm text-muted-foreground">
                                            {COMPANY.address}
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                            {COMPANY.phone} &middot; {COMPANY.email}
                                        </p>
                                    </div>
                                </div>
                                <div className="text-right print:text-black">
                                    <h3 className="font-bold text-primary print:text-black">
                                        PAY SLIP
                                    </h3>
                                    <p className="text-xs text-muted-foreground font-mono">
                                        {slip.slip_number}
                                    </p>
                                    <p
                                        className={`text-sm font-semibold ${
                                            slip.is_issued
                                                ? 'text-green-600'
                                                : 'text-amber-600'
                                        }`}
                                    >
                                        {slip.is_issued ? 'Issued' : 'Draft'}
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Employee Details */}
                    <motion.div
                        variants={item}
                        className="grid grid-cols-1 md:grid-cols-2 gap-4"
                    >
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-sm flex items-center gap-2">
                                    <User className="size-4" />
                                    Employee
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2 text-sm">
                                <div className="grid grid-cols-2 gap-2">
                                    <div>
                                        <p className="text-muted-foreground text-xs">
                                            Name
                                        </p>
                                        <p className="font-medium">
                                            {slip.employee.first_name}{' '}
                                            {slip.employee.last_name}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-muted-foreground text-xs">
                                            Employee #
                                        </p>
                                        <p className="font-mono">
                                            {slip.employee.employee_number}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-muted-foreground text-xs">
                                            Department
                                        </p>
                                        <p className="font-medium">
                                            {slip.employee.department?.name ?? '—'}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-muted-foreground text-xs">
                                            Position
                                        </p>
                                        <p className="font-medium">
                                            {slip.employee.position?.title ?? '—'}
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-sm flex items-center gap-2">
                                    <Calendar className="size-4" />
                                    Period
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2 text-sm">
                                <div className="grid grid-cols-2 gap-2">
                                    <div>
                                        <p className="text-muted-foreground text-xs">
                                            Period Start
                                        </p>
                                        <p className="font-medium">
                                            {formatDate(slip.period_start)}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-muted-foreground text-xs">
                                            Period End
                                        </p>
                                        <p className="font-medium">
                                            {formatDate(slip.period_end)}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-muted-foreground text-xs">
                                            Issued Date
                                        </p>
                                        <p className="font-medium">
                                            {slip.issued_at
                                                ? formatDate(slip.issued_at)
                                                : '—'}
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Salary Breakdown */}
                    <motion.div variants={item}>
                        <SalaryBreakdown
                            earnings={earnings}
                            deductions={deductions}
                            totalEarnings={slip.gross_salary}
                            totalDeductions={slip.total_deductions}
                            netSalary={slip.net_salary}
                        />
                    </motion.div>

                    {/* Footer */}
                    <motion.div variants={item} className="print:mt-8">
                        <p className="text-center text-xs text-muted-foreground py-4 border-t">
                            This is a computer-generated pay slip. No signature required.
                        </p>
                    </motion.div>
                </motion.div>
            </div>

            <style>{`
                @media print {
                    body * { visibility: hidden }
                    body, body * { visibility: visible }
                    .print\\:hidden { display: none !important }
                    .print\\:mb-8 { margin-bottom: 2rem }
                    .print\\:mt-8 { margin-top: 2rem }
                    .print\\:border { border: 1px solid #e5e7eb }
                    .print\\:shadow-none { box-shadow: none }
                    .print\\:text-black { color: #000 }
                }
            `}</style>
        </>
    )
}
