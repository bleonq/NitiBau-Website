import { cn } from '@/lib/utils';
import { VariantProps, cva } from 'class-variance-authority';
import { FC, HTMLAttributes } from 'react';

const skewedVariants = cva('', {
    variants: {
        variant: {
            down: 'skewed-down',
            up: 'skewed-up',
            bottomUp: 'skewed-bottom-up',
        },
    },
    defaultVariants: {
        variant: 'down',
    },
});

interface SkewedProps
    extends HTMLAttributes<HTMLDivElement>,
        VariantProps<typeof skewedVariants> {}

const Skewed: FC<SkewedProps> = ({ variant, className, ...props }) => {
    return (
        <div
            className={cn(skewedVariants({ variant, className }))}
            {...props}
        />
    );
};

export default Skewed;
