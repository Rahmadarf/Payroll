import { Form, useForm } from '@inertiajs/react'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { useState } from 'react'

interface Department {
    id: number
    name: string
}

interface Position {
    id: number
    department_id: number
    title: string
    level: string
}

interface Employee {
    id?: number
    first_name: string
    last_name: string
    email: string
    phone?: string
    date_of_birth?: string
    hire_date: string
    department_id: number
    position_id: number
    employment_status: string
    bank_name?: string
    bank_account_number?: string
    tax_id?: string
    national_id?: string
}

interface EmployeeFormProps {
    departments: Department[]
    positions: Position[]
    employee?: Employee
    onSuccess?: () => void
}

const EMPLOYMENT_STATUSES = ['full_time', 'part_time', 'contract', 'intern', 'probation']

export function EmployeeForm({ departments, positions, employee, onSuccess }: EmployeeFormProps) {
    const { data, setData, errors, processing, post, put, reset } = useForm({
        first_name: employee?.first_name ?? '',
        last_name: employee?.last_name ?? '',
        email: employee?.email ?? '',
        phone: employee?.phone ?? '',
        date_of_birth: employee?.date_of_birth ?? '',
        hire_date: employee?.hire_date ?? '',
        department_id: employee?.department_id?.toString() ?? '',
        position_id: employee?.position_id?.toString() ?? '',
        employment_status: employee?.employment_status ?? 'full_time',
        bank_name: employee?.bank_name ?? '',
        bank_account_number: employee?.bank_account_number ?? '',
        tax_id: employee?.tax_id ?? '',
        national_id: employee?.national_id ?? '',
    })

    const [selectedDept, setSelectedDept] = useState(data.department_id)

    const filteredPositions = positions.filter(
        (p) => p.department_id.toString() === selectedDept
    )

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        const url = employee
            ? `/payroll/employees/${employee.id}`
            : '/payroll/employees'
        const method = employee ? 'put' : 'post'

        if (employee) {
            put(url, {
                onSuccess: () => {
                    onSuccess?.()
                },
            })
        } else {
            post(url, {
                onSuccess: () => {
                    reset()
                    onSuccess?.()
                },
            })
        }
    }

    return (
        <Form
            className="space-y-6"
            onSubmit={handleSubmit}
        >
            {/* Personal Information */}
            <div>
                <h3 className="text-sm font-semibold mb-3">Personal Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                        <Label htmlFor="first_name">First Name *</Label>
                        <Input
                            id="first_name"
                            value={data.first_name}
                            onChange={(e) => setData('first_name', e.target.value)}
                            placeholder="John"
                        />
                        {errors.first_name && (
                            <p className="text-xs text-destructive">{errors.first_name}</p>
                        )}
                    </div>
                    <div className="space-y-1.5">
                        <Label htmlFor="last_name">Last Name *</Label>
                        <Input
                            id="last_name"
                            value={data.last_name}
                            onChange={(e) => setData('last_name', e.target.value)}
                            placeholder="Doe"
                        />
                        {errors.last_name && (
                            <p className="text-xs text-destructive">{errors.last_name}</p>
                        )}
                    </div>
                    <div className="space-y-1.5">
                        <Label htmlFor="email">Email *</Label>
                        <Input
                            id="email"
                            type="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            placeholder="john@example.com"
                        />
                        {errors.email && (
                            <p className="text-xs text-destructive">{errors.email}</p>
                        )}
                    </div>
                    <div className="space-y-1.5">
                        <Label htmlFor="phone">Phone</Label>
                        <Input
                            id="phone"
                            type="tel"
                            value={data.phone}
                            onChange={(e) => setData('phone', e.target.value)}
                            placeholder="+62 812 3456 7890"
                        />
                    </div>
                    <div className="space-y-1.5">
                        <Label htmlFor="date_of_birth">Date of Birth</Label>
                        <Input
                            id="date_of_birth"
                            type="date"
                            value={data.date_of_birth}
                            onChange={(e) => setData('date_of_birth', e.target.value)}
                        />
                    </div>
                    <div className="space-y-1.5">
                        <Label htmlFor="national_id">National ID</Label>
                        <Input
                            id="national_id"
                            value={data.national_id}
                            onChange={(e) => setData('national_id', e.target.value)}
                            placeholder="3301xxxxx"
                        />
                    </div>
                </div>
            </div>

            {/* Employment Information */}
            <div>
                <h3 className="text-sm font-semibold mb-3">Employment Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                        <Label htmlFor="hire_date">Hire Date *</Label>
                        <Input
                            id="hire_date"
                            type="date"
                            value={data.hire_date}
                            onChange={(e) => setData('hire_date', e.target.value)}
                        />
                        {errors.hire_date && (
                            <p className="text-xs text-destructive">{errors.hire_date}</p>
                        )}
                    </div>
                    <div className="space-y-1.5">
                        <Label htmlFor="department_id">Department *</Label>
                        <Select
                            value={data.department_id}
                            onValueChange={(val) => {
                                setData('department_id', val)
                                setSelectedDept(val)
                                setData('position_id', '')
                            }}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select department" />
                            </SelectTrigger>
                            <SelectContent>
                                {departments.map((dept) => (
                                    <SelectItem key={dept.id} value={dept.id.toString()}>
                                        {dept.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        {errors.department_id && (
                            <p className="text-xs text-destructive">{errors.department_id}</p>
                        )}
                    </div>
                    <div className="space-y-1.5">
                        <Label htmlFor="position_id">Position *</Label>
                        <Select
                            value={data.position_id}
                            onValueChange={(val) => setData('position_id', val)}
                            disabled={!data.department_id}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select position" />
                            </SelectTrigger>
                            <SelectContent>
                                {filteredPositions.map((pos) => (
                                    <SelectItem key={pos.id} value={pos.id.toString()}>
                                        {pos.title} ({pos.level})
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        {errors.position_id && (
                            <p className="text-xs text-destructive">{errors.position_id}</p>
                        )}
                    </div>
                    <div className="space-y-1.5">
                        <Label htmlFor="employment_status">Employment Status *</Label>
                        <Select
                            value={data.employment_status}
                            onValueChange={(val) => setData('employment_status', val)}
                        >
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {EMPLOYMENT_STATUSES.map((status) => (
                                    <SelectItem key={status} value={status}>
                                        {status.replace('_', ' ').replace(/\b\w/g, (c) => c.toUpperCase())}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        {errors.employment_status && (
                            <p className="text-xs text-destructive">{errors.employment_status}</p>
                        )}
                    </div>
                </div>
            </div>

            {/* Banking Information */}
            <div>
                <h3 className="text-sm font-semibold mb-3">Banking Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                        <Label htmlFor="bank_name">Bank Name</Label>
                        <Input
                            id="bank_name"
                            value={data.bank_name}
                            onChange={(e) => setData('bank_name', e.target.value)}
                            placeholder="Bank Central Asia (BCA)"
                        />
                    </div>
                    <div className="space-y-1.5">
                        <Label htmlFor="bank_account_number">Bank Account Number</Label>
                        <Input
                            id="bank_account_number"
                            value={data.bank_account_number}
                            onChange={(e) => setData('bank_account_number', e.target.value)}
                            placeholder="1234567890"
                        />
                    </div>
                    <div className="space-y-1.5">
                        <Label htmlFor="tax_id">Tax ID (NPWP)</Label>
                        <Input
                            id="tax_id"
                            value={data.tax_id}
                            onChange={(e) => setData('tax_id', e.target.value)}
                            placeholder="01.xxx.xxx.x-xxx.xxx"
                        />
                    </div>
                </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
                <Button type="submit" disabled={processing}>
                    {processing ? 'Saving...' : employee ? 'Update Employee' : 'Create Employee'}
                </Button>
            </div>
        </Form>
    )
}