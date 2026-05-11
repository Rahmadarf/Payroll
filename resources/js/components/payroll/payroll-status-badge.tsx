import { Badge } from '@/components/ui/badge';
import { Circle, CheckCircle2, XCircle, Loader2 } from 'lucide-react';

interface PayrollStatusBadgeProps {
    status: 'draft' | 'in_progress' | 'completed' | 'published' | 'cancelled';
}

const statusConfig = {
    draft: { label: 'Draft', className: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300', icon: Circle },
    in_progress: { label: 'In Progress', className: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300', icon: Loader2 },
    completed: { label: 'Completed', className: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300', icon: CheckCircle2 },
    published: { label: 'Published', className: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300', icon: CheckCircle2 },
    cancelled: { label: 'Cancelled', className: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300', icon: XCircle },
};

export function PayrollStatusBadge({ status }: PayrollStatusBadgeProps) {
    const config = statusConfig[status];
    const Icon = config.icon;
    return (
        <Badge className={`gap-1 ${config.className}`}>
            <Icon className="size-3" />
            {config.label}
        </Badge>
    );
}

export function EmployeeStatusBadge({ status }: { status: 'active' | 'on_leave' | 'terminated' }) {
    const map = {
        active: { label: 'Active', className: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' },
        on_leave: { label: 'On Leave', className: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300' },
        terminated: { label: 'Terminated', className: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300' },
    };
    return <Badge className={map[status].className}>{map[status].label}</Badge>;
}
