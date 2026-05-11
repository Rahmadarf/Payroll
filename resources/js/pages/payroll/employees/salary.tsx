import { Head, useForm, router } from '@inertiajs/react'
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
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import payroll from '@/routes/payroll'
import { formatCurrency } from '@/lib/utils'

interface SalaryComponent {
    id: number
    name: string
    code: string
    type: string
    calculation_type: string
    value: string
    pivot: { amount: string | null; is_active: boolean }
}

interface Props {
    employee: {
        id: number
        first_name: string
        last_name: string
        employee_number: string
        salaryComponents: SalaryComponent[]
    }
    allComponents: Array<{ id: number; name: string; code: string; type: string }>
}

export default function EmployeeSalary({ employee, allComponents }: Props) {
    const [dialogOpen, setDialogOpen] = useState(false)
    const [selectedComponent, setSelectedComponent] = useState('')
    const [customAmount, setCustomAmount] = useState('')

    function handleAssign(e: React.FormEvent) {
        e.preventDefault()
        if (!selectedComponent) return
        router.post(
            payroll.employees.salary.assign(employee.id).url,
            {
                salary_component_id: selectedComponent,
                amount: customAmount || null,
            },
            {
                onSuccess: () => {
                    setDialogOpen(false)
                    setSelectedComponent('')
                    setCustomAmount('')
                    toast.success('Component assigned.')
                },
                onError: () => toast.error('Failed to assign component.'),
            },
        )
    }

    const assignedIds = new Set(employee.salaryComponents.map((c) => c.id))
    const unassigned = allComponents.filter((c) => !assignedIds.has(c.id))

    return (
        <>
            <Head title={`Salary - ${employee.first_name} ${employee.last_name}`} />
            <div className="flex flex-col gap-6 p-6 max-w-3xl mx-auto">
                <PageHeader
                    title="Salary Components"
                    description={`${employee.first_name} ${employee.last_name} (${employee.employee_number})`}
                >
                    <Button onClick={() => setDialogOpen(true)}>
                        Assign Component
                    </Button>
                </PageHeader>

                <Card>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Code</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead className="text-right">Amount</TableHead>
                                <TableHead>Active</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {employee.salaryComponents.length === 0 ? (
                                <TableRow>
                                    <TableCell
                                        colSpan={5}
                                        className="text-center py-8 text-muted-foreground"
                                    >
                                        No salary components assigned.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                employee.salaryComponents.map((comp) => (
                                    <TableRow key={comp.id}>
                                        <TableCell className="font-mono text-xs">
                                            {comp.code}
                                        </TableCell>
                                        <TableCell className="font-medium">
                                            {comp.name}
                                        </TableCell>
                                        <TableCell>
                                            <Badge
                                                variant={
                                                    comp.type === 'earning'
                                                        ? 'default'
                                                        : 'destructive'
                                                }
                                            >
                                                {comp.type}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            {comp.pivot.amount
                                                ? formatCurrency(
                                                      parseFloat(comp.pivot.amount),
                                                  )
                                                : formatCurrency(
                                                      parseFloat(comp.value),
                                                  )}
                                        </TableCell>
                                        <TableCell>
                                            {comp.pivot.is_active
                                                ? 'Yes'
                                                : 'No'}
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </Card>
            </div>

            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Assign Salary Component</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleAssign} className="space-y-4">
                        <div>
                            <Label>Component *</Label>
                            <Select
                                value={selectedComponent}
                                onValueChange={setSelectedComponent}
                            >
                                <SelectTrigger className="mt-1">
                                    <SelectValue placeholder="Select component" />
                                </SelectTrigger>
                                <SelectContent>
                                    {unassigned.map((c) => (
                                        <SelectItem
                                            key={c.id}
                                            value={String(c.id)}
                                        >
                                            {c.name} ({c.code})
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div>
                            <Label>Override Amount (optional)</Label>
                            <Input
                                type="number"
                                step="0.01"
                                value={customAmount}
                                onChange={(e) =>
                                    setCustomAmount(e.target.value)
                                }
                                className="mt-1"
                                placeholder="Leave empty to use default"
                            />
                        </div>
                        <DialogFooter>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setDialogOpen(false)}
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                disabled={
                                    !selectedComponent
                                }
                            >
                                Assign
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    )
}
