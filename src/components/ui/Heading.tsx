import { FC } from 'react';

import { cn } from '@/lib/utils';
import { cva, VariantProps } from 'class-variance-authority';

const headingVariants = cva(
    'text-zinc-900 font-semibold leading-tight tracking-tight',
    {
        variants: {
            size: {
                default: 'text-2xl md:text-3xl lg:text-4xl',
                lg: 'text-4xl md:text-6xl lg:text-7xl',
                sm: 'text-lg md:text-xl lg:text-2xl',
            },
        },
        defaultVariants: {
            size: 'default',
        },
    }
);

interface HeadingProps
    extends React.HTMLAttributes<HTMLHeadingElement>,
    VariantProps<typeof headingVariants> { }

const Heading: FC<HeadingProps> = ({ children, className, size, ...props }) => {
    return (
        <h1 className={cn(headingVariants({ size, className }))} {...props}>
            {children}
        </h1>
    );
};

export default Heading;
