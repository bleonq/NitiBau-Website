import { cn } from '@/lib/utils';
import { FC, HTMLAttributes } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {}

const Card: FC<CardProps> = ({ className, children, ...props }) => {
    return (
        <div
            className={cn(
                'group relative p-6 rounded-md flex flex-col items-start justify-start gap-lg overflow-hidden',
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
};

export default Card;
