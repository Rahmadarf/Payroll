import { Head, router } from '@inertiajs/react'
import { useState } from 'react'
import { PageHeader } from '@/components/heading'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { Download } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'

interface Props {
    runs: Array<{ id: number; name: string; period_start: string; period_end: string }>
    selectedRun: null | {
        details: Array<{
            gross_salary: number
            total_earnings: number
            total_deductions: number
            net_salary: number
        }>
    }
    summary: null | {
        total_employees: number
        total_gross: number
        total_earnings: number
        total_deductions: number
        total_net: number
    }
    filters: { payroll_run_id?: string }
}

export default function ReportSummary({ runs, summary, filters }: Props) {
    const [runId, setRunId] = useState(filters.payroll_run_id || '')

    function handleExport() {
        if (!summary) return
        const rows = [
            ['Metric', 'Amount'],
            ['Total Employees', String(summary.total_employees)],
            ['Total Gross Salary', String(summary.total_gross)],
            ['Total Earnings', String(summary.total_earnings)],
            ['Total Deductions', String(summary.total_deductions)],
            ['Total Net Salary', String(summary.total_net)],
        ]
        const csv = rows.map(r => r.join(',')).join('\n')
        const blob = new Blob([csv], { type: 'text/csv' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `payroll-summary-${Date.now()}.csv`
        a.click()
    }

    return (
        <>
            <Head title="Payroll Summary Report" />
            <div className="flex flex-col gap-6 p-6">
                <PageHeader
                    title="Payroll Summary"
                    description="Payroll run summary report"
                />

                <Card>
                    <CardHeader>
                        <CardTitle>Select Payroll Run</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex gap-4 items-center flex-wrap">
                            <Select
                                value={runId}
                                onValueChange={(v) => {
                                    setRunId(v)
                                    router.get('/payroll/reports/summary', { payroll_run_id: v }, { preserveScroll: true })
                                }}
                            >
                                <SelectTrigger className="w-[300px]">
                                    <SelectValue placeholder="Select a payroll run" />
                                </SelectTrigger>
                                <SelectContent>
                                    {runs.map((run) => (
                                        <SelectItem
                                            key={run.id}
                                            value={String(run.id)}
                                        >
                                            {run.name} ({new Date(run.period_start).toLocaleDateString()})
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            {summary && (
                                <Button variant="outline" onClick={handleExport}>
                                    <Download className="size-4 mr-2" />
                                    Export CSV
                                </Button>
                            )}
                        </div>
                    </CardContent>
                </Card>

                {summary && (
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
                        <Card>
                            <CardContent className="pt-6 text-center">
                                <p className="text-sm text-muted-foreground">Employees</p>
                                <p className="text-3xl font-bold">{summary.total_employees}</p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardContent className="pt-6 text-center">
                                <p className="text-sm text-muted-foreground">Gross Salary</p>
                                <p className="text-2xl font-bold">
                                    {formatCurrency(summary.total_gross)}
                                </p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardContent className="pt-6 text-center">
                                <p className="text-sm text-muted-foreground">Total Earnings</p>
                                <p className="text-2xl font-bold text-green-600">
                                    {formatCurrency(summary.total_earnings)}
                                </p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardContent className="pt-6 text-center">
                                <p className="text-sm text-muted-foreground">Total Deductions</p>
                                <p className="text-2xl font-bold text-red-600">
                                    {formatCurrency(summary.total_deductions)}
                                </p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardContent className="pt-6 text-center">
                                <p className="text-sm text-muted-foreground">Net Salary</p>
                                <p className="text-2xl font-bold">
                                    {formatCurrency(summary.total_net)}
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                )}
            </div>
        </>
    )
}
