import { Head } from '@inertiajs/react'
import { useState } from 'react'
import { PageHeader } from '@/components/heading'
import { Card } from '@/components/ui/card'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { Download } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'

interface Employee {
    id: number
    first_name: string
    last_name: string
    employee_number: string
    department: { name: string }
    position: { title: string }
    salaryComponents: Array<{
        code: string
        pivot: { amount: string | null }
        value: string
    }>
}

interface Props {
    employees: Employee[]
    departments: Array<{ id: number; name: string }>
    filters: { department_id?: string }
}

export default function ReportEmployees({ employees, departments, filters }: Props) {
    const [deptId, setDeptId] = useState(filters.department_id ? String(filters.department_id) : '')

    function handleDeptChange(v: string) {
        setDeptId(v)
        const url = v && v !== '__all__' ? `/payroll/reports/employees?department_id=${v}` : '/payroll/reports/employees'
        window.location.href = url
    }

    function handleExport() {
        const rows = [
            ['Employee #', 'Name', 'Department', 'Position', 'Basic Salary'],
            ...employees.map((emp) => {
                const basic = emp.salaryComponents.find(
                    (c) => c.code === 'BASIC',
                )
                return [
                    emp.employee_number,
                    `${emp.first_name} ${emp.last_name}`,
                    emp.department?.name ?? '',
                    emp.position?.title ?? '',
                    basic?.pivot?.amount ?? basic?.value ?? '',
                ]
            }),
        ]
        const csv = rows.map((r) => r.join(',')).join('\n')
        const blob = new Blob([csv], { type: 'text/csv' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `employee-report-${Date.now()}.csv`
        a.click()
    }

    return (
        <>
            <Head title="Employee Report" />
            <div className="flex flex-col gap-6 p-6">
                <PageHeader
                    title="Employee Report"
                    description="Employee salary overview by department"
                />
                <div className="flex justify-between items-center">
                    <Select
                        value={deptId}
                        onValueChange={handleDeptChange}
                    >
                        <SelectTrigger className="w-[200px]">
                            <SelectValue placeholder="All Departments" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="__all__">All Departments</SelectItem>
                            {departments.map((d) => (
                                <SelectItem key={d.id} value={String(d.id)}>
                                    {d.name}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <Button variant="outline" onClick={handleExport}>
                        <Download className="size-4 mr-2" />
                        Export CSV
                    </Button>
                </div>
                <Card>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Employee #</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Department</TableHead>
                                <TableHead>Position</TableHead>
                                <TableHead className="text-right">
                                    Basic Salary
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {employees.length === 0 ? (
                                <TableRow>
                                    <TableCell
                                        colSpan={5}
                                        className="text-center py-8 text-muted-foreground"
                                    >
                                        No employees found.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                employees.map((emp) => {
                                    const basic = emp.salaryComponents.find(
                                        (c) => c.code === 'BASIC',
                                    )
                                    return (
                                        <TableRow key={emp.id}>
                                            <TableCell className="font-mono text-xs">
                                                {emp.employee_number}
                                            </TableCell>
                                            <TableCell className="font-medium">
                                                {emp.first_name} {emp.last_name}
                                            </TableCell>
                                            <TableCell>
                                                {emp.department?.name}
                                            </TableCell>
                                            <TableCell>
                                                {emp.position?.title}
                                            </TableCell>
                                            <TableCell className="text-right">
                                                {basic?.pivot?.amount
                                                    ? formatCurrency(
                                                          parseFloat(
                                                              basic.pivot.amount,
                                                          ),
                                                      )
                                                    : '-'}
                                            </TableCell>
                                        </TableRow>
                                    )
                                })
                            )}
                        </TableBody>
                    </Table>
                </Card>
            </div>
        </>
    )
}
