import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface SalaryBreakdownProps {
    earnings: { name: string; amount: number }[];
    deductions: { name: string; amount: number }[];
    totalEarnings: number;
    totalDeductions: number;
    netSalary: number;
}

function formatCurrency(amount: number) {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(amount);
}

export function SalaryBreakdown({ earnings, deductions, totalEarnings, totalDeductions, netSalary }: SalaryBreakdownProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
                <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-green-600">Earnings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                    {earnings.map((item, i) => (
                        <div key={i} className="flex justify-between text-sm">
                            <span className="text-muted-foreground">{item.name}</span>
                            <span className="font-medium text-green-600">{formatCurrency(item.amount)}</span>
                        </div>
                    ))}
                    {earnings.length === 0 && <p className="text-sm text-muted-foreground">No earnings</p>}
                    <div className="border-t pt-2 mt-2">
                        <div className="flex justify-between font-semibold">
                            <span>Total</span>
                            <span className="text-green-600">{formatCurrency(totalEarnings)}</span>
                        </div>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-red-600">Deductions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                    {deductions.map((item, i) => (
                        <div key={i} className="flex justify-between text-sm">
                            <span className="text-muted-foreground">{item.name}</span>
                            <span className="font-medium text-red-600">- {formatCurrency(item.amount)}</span>
                        </div>
                    ))}
                    {deductions.length === 0 && <p className="text-sm text-muted-foreground">No deductions</p>}
                    <div className="border-t pt-2 mt-2">
                        <div className="flex justify-between font-semibold">
                            <span>Total</span>
                            <span className="text-red-600">- {formatCurrency(totalDeductions)}</span>
                        </div>
                    </div>
                </CardContent>
            </Card>
            <div className="md:col-span-2">
                <Card className="bg-primary/5 border-primary/20">
                    <CardContent className="flex justify-between items-center py-4">
                        <span className="font-semibold text-lg">Net Salary</span>
                        <span className="text-2xl font-bold text-primary">{formatCurrency(netSalary)}</span>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
