import { cn } from '@/lib/utils';
import { VariantProps, cva } from 'class-variance-authority';
import { FC, HTMLAttributes } from 'react';

export const sectionVariants = cva(
    'relative overflow-hidden py-20 flex items-center justify-center',
    {
        variants: {
            variant: {
                default: '',
                intro: 'pt-40',
            },
        },
        defaultVariants: {
            variant: 'default',
        },
    }
);

interface SectionProps
    extends HTMLAttributes<HTMLDivElement>,
        VariantProps<typeof sectionVariants> {}

const Section: FC<SectionProps> = ({
    className,
    children,
    variant,
    ...props
}) => {
    return (
        <div className={cn(sectionVariants({ variant, className }))} {...props}>
            {children}
        </div>
    );
};

export default Section;
