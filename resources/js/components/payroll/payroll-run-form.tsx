import { Form, useForm } from '@inertiajs/react'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

interface PayrollRunFormProps {
    onSuccess?: () => void
}

export function PayrollRunForm({ onSuccess }: PayrollRunFormProps) {
    const { data, setData, errors, processing, post, reset } = useForm({
        name: '',
        period_start: '',
        period_end: '',
        notes: '',
    })

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        post('/payroll/payroll-runs', {
            onSuccess: () => {
                reset()
                onSuccess?.()
            },
        })
    }

    return (
        <Form
            className="space-y-5"
            onSubmit={handleSubmit}
        >
            <div className="space-y-1.5">
                <Label htmlFor="name">Run Name *</Label>
                <Input
                    id="name"
                    value={data.name}
                    onChange={(e) => setData('name', e.target.value)}
                    placeholder="May 2026 Payroll"
                />
                {errors.name && (
                    <p className="text-xs text-destructive">{errors.name}</p>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                    <Label htmlFor="period_start">Period Start *</Label>
                    <Input
                        id="period_start"
                        type="date"
                        value={data.period_start}
                        onChange={(e) => setData('period_start', e.target.value)}
                    />
                    {errors.period_start && (
                        <p className="text-xs text-destructive">{errors.period_start}</p>
                    )}
                </div>
                <div className="space-y-1.5">
                    <Label htmlFor="period_end">Period End *</Label>
                    <Input
                        id="period_end"
                        type="date"
                        value={data.period_end}
                        onChange={(e) => setData('period_end', e.target.value)}
                    />
                    {errors.period_end && (
                        <p className="text-xs text-destructive">{errors.period_end}</p>
                    )}
                </div>
            </div>

            <div className="space-y-1.5">
                <Label htmlFor="notes">Notes</Label>
                <Input
                    id="notes"
                    value={data.notes}
                    onChange={(e) => setData('notes', e.target.value)}
                    placeholder="Optional notes about this payroll run"
                />
                {errors.notes && (
                    <p className="text-xs text-destructive">{errors.notes}</p>
                )}
            </div>

            <div className="flex justify-end gap-3 pt-2">
                <Button type="submit" disabled={processing}>
                    {processing ? 'Creating...' : 'Create Payroll Run'}
                </Button>
            </div>
        </Form>
    )
}