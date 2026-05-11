import * as React from 'react'

export function PageHeader({
    title,
    description,
    variant = 'default',
    children,
}: {
    title: string
    description?: string
    variant?: 'default' | 'small'
    children?: React.ReactNode
}) {
    return (
        <header className={variant === 'small' ? '' : 'mb-6 space-y-0.5'}>
            <div className="flex items-center justify-between">
                <div>
                    <h2
                        className={
                            variant === 'small'
                                ? 'mb-0.5 text-base font-medium'
                                : 'text-xl font-semibold tracking-tight'
                        }
                    >
                        {title}
                    </h2>
                    {description && (
                        <p className="text-sm text-muted-foreground">{description}</p>
                    )}
                </div>
                {children && <div className="flex items-center gap-2">{children}</div>}
            </div>
        </header>
    )
}

export default PageHeader