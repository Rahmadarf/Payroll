import { Head, Link } from '@inertiajs/react'
import { motion } from 'framer-motion'
import { FileText, Download } from 'lucide-react'
import { PageHeader } from '@/components/heading'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
import { PayrollStatusBadge } from '@/components/payroll/payroll-status-badge'
import { formatCurrency, formatDate } from '@/lib/utils'
import employee from '@/routes/employee'

interface PaySlip {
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
}

interface PaginatedSlips {
    data: PaySlip[]
    links: Array<{
        url: string | null
        label: string
        active: boolean
    }>
    current_page: number
    last_page: number
    total: number
}

interface Props {
    slips: PaginatedSlips
}

const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.05 } },
}
const item = {
    hidden: { opacity: 0, y: 12 },
    show: { opacity: 1, y: 0 },
}

export default function EmployeePaySlipsIndex({ slips }: Props) {
    return (
        <>
            <Head title="My Pay Slips" />
            <div className="flex flex-col gap-6 p-6">
                <PageHeader
                    title="My Pay Slips"
                    description="View your pay history"
                />

                <motion.div variants={container} initial="hidden" animate="show">
                    <Card>
                        <CardContent className="p-0">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Slip #</TableHead>
                                        <TableHead>Period</TableHead>
                                        <TableHead className="text-right">Gross</TableHead>
                                        <TableHead className="text-right">Deductions</TableHead>
                                        <TableHead className="text-right">Net</TableHead>
                                        <TableHead>Issued</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {slips.data.length === 0 ? (
                                        <TableRow>
                                            <TableCell
                                                colSpan={7}
                                                className="text-center py-8 text-muted-foreground"
                                            >
                                                No pay slips found
                                            </TableCell>
                                        </TableRow>
                                    ) : (
                                        slips.data.map((slip) => (
                                            <TableRow key={slip.id}>
                                                <TableCell className="font-mono text-xs">
                                                    {slip.slip_number}
                                                </TableCell>
                                                <TableCell className="text-sm">
                                                    {formatDate(slip.period_start)}{' '}
                                                    &mdash;{' '}
                                                    {formatDate(slip.period_end)}
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    {formatCurrency(slip.gross_salary)}
                                                </TableCell>
                                                <TableCell className="text-right text-red-600">
                                                    -{formatCurrency(slip.total_deductions)}
                                                </TableCell>
                                                <TableCell className="text-right font-semibold">
                                                    {formatCurrency(slip.net_salary)}
                                                </TableCell>
                                                <TableCell>
                                                    <PayrollStatusBadge
                                                        status={
                                                            slip.is_issued
                                                                ? 'published'
                                                                : 'draft'
                                                        }
                                                    />
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <div className="flex justify-end gap-2">
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            asChild
                                                        >
                                                            <Link
                                                                href={employee.paySlips.show(
                                                                    slip.id,
                                                                )}
                                                            >
                                                                <FileText className="size-4" />
                                                            </Link>
                                                        </Button>
                                                        {slip.is_issued && (
                                                            <Button
                                                                variant="ghost"
                                                                size="icon"
                                                                asChild
                                                            >
                                                                <a
                                                                    href={`/employee/pay-slips/${slip.id}/download`}
                                                                    target="_blank"
                                                                >
                                                                    <Download className="size-4" />
                                                                </a>
                                                            </Button>
                                                        )}
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    )}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </motion.div>

                {slips.last_page > 1 && (
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-muted-foreground">
                            Showing{' '}
                            {(slips.current_page - 1) * 10 + 1} to{' '}
                            {Math.min(slips.current_page * 10, slips.total)} of{' '}
                            {slips.total}
                        </p>
                        <div className="flex gap-2">
                            {slips.links.map((link, i) =>
                                link.url ? (
                                    <Button
                                        key={i}
                                        variant={
                                            link.active ? 'default' : 'outline'
                                        }
                                        size="sm"
                                        asChild
                                    >
                                        <a href={link.url}>{link.label}</a>
                                    </Button>
                                ) : (
                                    <Button
                                        key={i}
                                        variant="outline"
                                        size="sm"
                                        disabled
                                    >
                                        {link.label}
                                    </Button>
                                ),
                            )}
                        </div>
                    </div>
                )}
            </div>
        </>
    )
}
