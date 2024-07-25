import { cn } from '@/lib/utils';
import { FC, HTMLAttributes } from 'react';

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {}

const Container: FC<ContainerProps> = ({ className, children, ...props }) => {
    return (
        <div className={cn('container mx-auto', className)} {...props}>
            {children}
        </div>
    );
};

export default Container;
