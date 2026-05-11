import { motion } from 'framer-motion';
import { type LucideIcon } from 'lucide-react';

interface StatCardProps {
    title: string;
    value: string | number;
    icon: LucideIcon;
    description?: string;
    variant?: 'default' | 'success' | 'warning' | 'danger';
}

const variantStyles = {
    default: 'bg-primary/10 text-primary',
    success: 'bg-green-500/10 text-green-600',
    warning: 'bg-yellow-500/10 text-yellow-600',
    danger: 'bg-red-500/10 text-red-600',
};

export function StatCard({ title, value, icon: Icon, description, variant = 'default' }: StatCardProps) {
    return (
        <motion.div
            variants={{
                hidden: { opacity: 0, y: 12 },
                show: { opacity: 1, y: 0 },
            }}
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.15 }}
            className="flex items-center gap-4 rounded-xl border border-sidebar-border/70 bg-sidebar p-4 dark:border-sidebar-border"
        >
            <div className={`rounded-lg p-3 ${variantStyles[variant]}`}>
                <Icon className="size-5" />
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-sm text-muted-foreground">{title}</p>
                <p className="text-2xl font-bold truncate">{value}</p>
                {description && (
                    <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
                )}
            </div>
        </motion.div>
    );
}
