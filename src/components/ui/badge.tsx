import * as React from 'react';
import { cn } from '@/lib/utils';

const Badge = React.forwardRef<
    HTMLSpanElement,
    React.HTMLAttributes<HTMLSpanElement> & {
        variant?: 'default' | 'success' | 'warning' | 'error' | 'outline';
    }
>(({ className, variant = 'default', ...props }, ref) => {
    const variantClasses = {
        default: 'bg-[#FF9933]/10 text-[#FF9933] border-[#FF9933]/20',
        success: 'bg-green-50 text-green-700 border-green-200',
        warning: 'bg-amber-50 text-amber-700 border-amber-200',
        error: 'bg-red-50 text-red-700 border-red-200',
        outline: 'bg-transparent text-gray-600 border-gray-300',
    };

    return (
        <span
            ref={ref}
            className={cn(
                'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors',
                variantClasses[variant],
                className
            )}
            {...props}
        />
    );
});
Badge.displayName = 'Badge';

export { Badge };
